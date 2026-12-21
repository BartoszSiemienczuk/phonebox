using System.Net;
using System.Text.Json;

namespace PhoneBox.Agent;

/// <summary>An error from GitLab itself, with a message the phone can show and no secret in it.</summary>
internal sealed class GitLabErrorException(string message, bool auth = false, bool retry = false) : Exception(message)
{
    /// <summary>GitLab refused the token: nothing is asked until the token changes.</summary>
    public bool Auth { get; } = auth;
    /// <summary>GitLab is limiting requests or failing: the reading is not used, and the next one waits longer.</summary>
    public bool Retry { get; } = retry;
}

/// <summary>
/// Reads GitLab.com or the user's own GitLab server (API v4), read-only, with the personal access token in Settings › Connections ›
/// GitLab: only while a Gitea widget with the GitLab source is on an enabled page, every <see cref="PollEvery"/>, one reading
/// however many phones ask. Four requests a reading (the account, the two merge request lists, the pending to-do count),
/// one more for the to-dos themselves when a widget lists them, and one for each merge request whose pipeline state is
/// wanted. Nothing is created, changed or commented on. Everything stays in memory; a phone request only reads the last
/// snapshot. The snapshot has the Gitea widget's shape (merge requests as <see cref="GiteaPr"/>, to-dos as
/// <see cref="GiteaNote"/>), so the panel draws both the same way.
/// </summary>
public sealed class GitLabMonitor : BackgroundService
{
    /// <summary>The Gitea widget's Source choice that shows GitLab: there is no widget of its own.</summary>
    internal const string Source = "gitlab";
    /// <summary>How many merge requests each list may hold.</summary>
    internal const int MaxPrs = 8;
    /// <summary>How many pending to-dos the phone may see.</summary>
    internal const int MaxNotes = 12;
    /// <summary>How many merge requests get a pipeline state: each one costs one more request.</summary>
    internal const int MaxCi = 4;
    internal static readonly TimeSpan PollEvery = TimeSpan.FromMinutes(5);

    private sealed record Published(GiteaSnapshot Value, string? Account, IReadOnlyList<GiteaNote>? Notes = null);
    /// <summary>A merge request as read, with the ids its pipeline state is asked by (never sent to the phone).</summary>
    private sealed record Mr(GiteaPr Pr, long ProjectId);

    private readonly ConfigStore _config;
    private readonly ILogger<GitLabMonitor> _log;
    private readonly HttpClient _http;
    private readonly TimeProvider _time;
    private volatile Published _published = new(GiteaMonitor.Empty(null), null);
    private string? _account;
    private DateTimeOffset _nextPoll = DateTimeOffset.MinValue;
    private int _failures;
    private volatile string? _rejectedAccount; // the address and token GitLab refused: no call with them until either changes

    public GitLabMonitor(ConfigStore config, ILogger<GitLabMonitor> log)
        : this(config, log, new HttpClientHandler { AllowAutoRedirect = false }, TimeProvider.System) { }

    /// <summary>No redirects: the token goes to the server the user named and nowhere else.</summary>
    internal GitLabMonitor(ConfigStore config, ILogger<GitLabMonitor> log, HttpMessageHandler handler, TimeProvider time)
    {
        _config = config;
        _log = log;
        _time = time;
        _http = new HttpClient(handler) { Timeout = TimeSpan.FromSeconds(20), MaxResponseContentBufferSize = 4 * 1024 * 1024 };
        _http.DefaultRequestHeaders.UserAgent.ParseAdd("PhoneBox/" + AppPaths.Version);
    }

    private const string RefusedMessage =
        "GitLab refused the access token. Make a new one in GitLab (Preferences › Access tokens, read_api scope) and paste it in Settings › Connections › GitLab.";

    /// <summary>A Gitea widget with the GitLab source on an enabled page.</summary>
    internal static bool Wanted(AgentConfig c) =>
        c.Widgets(enabledPagesOnly: true).Any(w => GiteaMonitor.Shows(w, Source));

    /// <summary>Such a widget has "List the pending to-dos" on (off by default).</summary>
    internal static bool NotesWanted(AgentConfig c) =>
        c.Widgets(enabledPagesOnly: true).Any(w => GiteaMonitor.Shows(w, Source) && w.Bool("todos") == true);

    private static string AccountOf(AgentConfig c) => c.GitLab.EffectiveHost + ":" + (c.GitLab.Token ?? "");

    private static bool IsActive(AgentConfig c, string account) => c.GitLab.Enabled && Wanted(c) && AccountOf(c) == account;

    /// <summary>The cached snapshot for the phone; never calls GitLab. Empty while GitLab is off or unused, or after the address or token changed.</summary>
    public GiteaSnapshot Snapshot()
    {
        var c = _config.Get();
        var published = _published;
        if (!c.GitLab.Enabled || !Wanted(c) || published.Account != AccountOf(c)) return GiteaMonitor.Empty(null);
        // the to-do titles only travel while a widget asks for them
        return NotesWanted(c) ? published.Value : published.Value with { NotificationItems = [] };
    }

    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        while (!ct.IsCancellationRequested)
        {
            await Tick(ct);
            try { await Task.Delay(TimeSpan.FromSeconds(5), _time, ct); } catch (OperationCanceledException) { return; }
        }
    }

    /// <summary>One turn of the loop: start, stop or switch server, and read when a reading is due.</summary>
    internal async Task Tick(CancellationToken ct)
    {
        var c = _config.Get();
        if (!c.GitLab.Enabled || !Wanted(c))
        {
            Reset(null);
            return;
        }
        var account = AccountOf(c);
        if (account != _account) Reset(account);
        if (GiteaConfig.CleanHost(c.GitLab.EffectiveHost) is not { } host || !GitLabConfig.ValidToken(c.GitLab.Token))
        {
            _published = new(GiteaMonitor.Empty(c.GitLab.Token is null
                ? "Paste a GitLab access token in Settings › Connections › GitLab."
                : "The GitLab address or access token does not look right. See docs/GITLAB.md."), account);
            return;
        }
        if (_rejectedAccount == account)
        {
            // still refused (GitLab was turned off and on, or the widget came back): say so instead of an empty list
            if (_published.Value.Error is null) _published = new(GiteaMonitor.Empty(RefusedMessage), account);
            return;
        }
        if (_time.GetUtcNow() < _nextPoll) return;
        try
        {
            var notes = NotesWanted(_config.Get());
            var snapshot = await Read(host, c.GitLab.Token!, notes, ct);
            // GitLab was turned off, or the token changed, while it read: the next turn starts over
            if (!IsActive(_config.Get(), account)) return;
            var end = _time.GetUtcNow();
            _published = new(snapshot with { UpdatedAt = end.ToUnixTimeMilliseconds() }, account, snapshot.NotificationItems);
            _failures = 0;
            _nextPoll = end + PollEvery;
        }
        catch (OperationCanceledException) when (ct.IsCancellationRequested) { throw; }
        catch (Exception ex)
        {
            // a refusal counts even when GitLab was turned off meanwhile: turning it on again must not resend that token
            if (ex is GitLabErrorException { Auth: true }) _rejectedAccount = account;
            if (!IsActive(_config.Get(), account)) return;
            var end = _time.GetUtcNow();
            if (ex is GitLabErrorException { Auth: true })
            {
                Reset(account); // the merge requests leave the phone
                _rejectedAccount = account;
            }
            _failures++;
            _nextPoll = end + SteamMonitor.RateLimitDelay(_failures, null);
            var message = UserError(ex);
            var kept = _published.Account == account ? _published.Value : GiteaMonitor.Empty(null);
            _published = new(kept with { Error = message }, account, _published.Account == account ? _published.Notes : null);
            _log.LogInformation("gitlab: {Msg}", message); // never the address or the token
        }
    }

    /// <summary>The display starts over. A refused token stays refused (<see cref="_rejectedAccount"/>) until another token or address.</summary>
    private void Reset(string? account)
    {
        _account = account;
        _failures = 0;
        _nextPoll = DateTimeOffset.MinValue;
        _published = new(GiteaMonitor.Empty(null), account);
    }

    /// <summary>One reading: the account, the merge requests waiting for the user's review, the user's own open ones and the pending to-dos.</summary>
    private async Task<GiteaSnapshot> Read(string host, string token, bool withNotes, CancellationToken ct)
    {
        var (user, _) = await Get("/api/v4/user", host, token, ct);
        string? login;
        using (user) login = user.RootElement.ValueKind == JsonValueKind.Object ? Str(user.RootElement, "username") : null;

        var reviews = await Search(host, token, "scope=reviews_for_me", ct);
        var mine = await Search(host, token, "scope=created_by_me", ct);

        var (list, total) = await Get("/api/v4/todos?state=pending&per_page=1", host, token, ct);
        int todos;
        // GitLab leaves X-Total out above 10,000 results; one row then still says "some"
        using (list) todos = total >= 0 ? (int)Math.Min(total, int.MaxValue) : list.RootElement.ValueKind == JsonValueKind.Array ? list.RootElement.GetArrayLength() : 0;

        IReadOnlyList<GiteaNote> notes = [];
        if (withNotes)
        {
            var (items, _) = await Get("/api/v4/todos?state=pending&per_page=" + MaxNotes, host, token, ct);
            using (items) notes = ParseTodos(items.RootElement);
        }

        // the pipeline state of the newest of the user's own merge requests: one more request each, and a failure there is
        // only a blank icon. The budget goes to the user's own merge requests, the ones whose pipeline they watch.
        var cis = new Dictionary<(string Repo, int Number), string>();
        foreach (var mr in mine.Take(MaxCi))
            if (await PipelineState(host, token, mr, ct) is { } ci) cis[(mr.Pr.Repo, mr.Pr.Number)] = ci;
        GiteaPr WithCi(Mr m) => cis.TryGetValue((m.Pr.Repo, m.Pr.Number), out var ci) ? m.Pr with { Ci = ci } : m.Pr;

        return new GiteaSnapshot(login, todos, reviews.Select(WithCi).ToList(), mine.Select(WithCi).ToList(), null, null)
            { NotificationItems = notes };
    }

    /// <summary>The open merge requests of a scope, most recently changed first.</summary>
    private async Task<List<Mr>> Search(string host, string token, string scope, CancellationToken ct)
    {
        var (doc, _) = await Get("/api/v4/merge_requests?" + scope + "&state=opened&order_by=updated_at&sort=desc&per_page=" + MaxPrs,
            host, token, ct);
        using (doc)
        {
            var list = new List<Mr>();
            if (doc.RootElement.ValueKind != JsonValueKind.Array) return list;
            foreach (var item in doc.RootElement.EnumerateArray())
            {
                if (list.Count >= MaxPrs) break;
                if (Pr(item) is { } pr) list.Add(new Mr(pr, item.TryGetProperty("project_id", out var p) && p.TryGetInt64(out var id) ? id : 0));
            }
            return list;
        }
    }

    /// <summary>A merge request as the phone gets it, or null when the answer is not one. The project is its full path, from references.full ("group/project!12").</summary>
    internal static GiteaPr? Pr(JsonElement item)
    {
        if (item.ValueKind != JsonValueKind.Object) return null;
        if (!item.TryGetProperty("iid", out var iid) || !iid.TryGetInt32(out var number)) return null;
        var full = item.TryGetProperty("references", out var r) && r.ValueKind == JsonValueKind.Object ? Str(r, "full") : null;
        var bang = full?.LastIndexOf('!') ?? -1;
        if (bang <= 0) return null;
        var author = item.TryGetProperty("author", out var a) && a.ValueKind == JsonValueKind.Object ? Str(a, "username") : null;
        var draft = item.TryGetProperty("draft", out var d) && d.ValueKind == JsonValueKind.True;
        return new GiteaPr(full![..bang], number, Str(item, "title") ?? "", author, draft, null,
            DateTimeOffset.TryParse(Str(item, "updated_at"), out var when) ? when.ToUnixTimeMilliseconds() : 0);
    }

    /// <summary>The pending to-dos as widget rows: the project, what the to-do is about and why.</summary>
    internal static List<GiteaNote> ParseTodos(JsonElement list)
    {
        var notes = new List<GiteaNote>();
        if (list.ValueKind != JsonValueKind.Array) return notes;
        foreach (var n in list.EnumerateArray())
        {
            if (notes.Count >= MaxNotes) break;
            if (n.ValueKind != JsonValueKind.Object) continue;
            var project = n.TryGetProperty("project", out var p) && p.ValueKind == JsonValueKind.Object ? Str(p, "path_with_namespace") ?? "" : "";
            var title = n.TryGetProperty("target", out var t) && t.ValueKind == JsonValueKind.Object ? Str(t, "title") ?? "" : "";
            notes.Add(new GiteaNote(project, title, Str(n, "target_type") ?? "",
                DateTimeOffset.TryParse(Str(n, "updated_at"), out var when) ? when.ToUnixTimeMilliseconds() : 0));
        }
        return notes;
    }

    /// <summary>The state of a merge request's head pipeline, as the GitHub and Gitea widgets name it.</summary>
    private async Task<string?> PipelineState(string host, string token, Mr mr, CancellationToken ct)
    {
        if (mr.ProjectId <= 0) return null;
        try
        {
            var (doc, _) = await Get("/api/v4/projects/" + mr.ProjectId + "/merge_requests/" + mr.Pr.Number, host, token, ct);
            using (doc)
            {
                if (doc.RootElement.ValueKind != JsonValueKind.Object) return null;
                return doc.RootElement.TryGetProperty("head_pipeline", out var hp) && hp.ValueKind == JsonValueKind.Object
                    ? CiName(Str(hp, "status")) : null;
            }
        }
        catch (OperationCanceledException) when (ct.IsCancellationRequested) { throw; }
        // a refused token is an error, not a blank icon; so is a server that limits or fails
        catch (GitLabErrorException ex) when (ex.Auth || ex.Retry) { throw; }
        catch { return null; } // a merge request without a pipeline state shows a blank icon, not an error
    }

    /// <summary>GitLab's pipeline states, mapped to the widget's classes.</summary>
    internal static string? CiName(string? status) => status?.Trim().ToLowerInvariant() switch
    {
        "success" => "SUCCESS",
        "failed" => "FAILURE",
        "created" or "waiting_for_resource" or "preparing" or "pending" or "running" or "scheduled" => "PENDING",
        "manual" => "WARNING", // waits for someone to start a job
        "canceled" or "skipped" => "SKIPPED",
        _ => null,
    };

    /// <summary>One GET to GitLab: the answer as JSON, and the number of results the server counted (X-Total).</summary>
    private async Task<(JsonDocument Doc, long Total)> Get(string path, string host, string token, CancellationToken ct)
    {
        // GitLab was turned off, the widget removed or the token changed since the reading began: nothing more is asked
        if (_account is not { } reading || !IsActive(_config.Get(), reading))
            throw new GitLabErrorException("GitLab was turned off while it was being read.");
        using var request = new HttpRequestMessage(HttpMethod.Get, host + path);
        // in a header, never in the address: an address can end up in a proxy's or a crash report's log
        request.Headers.TryAddWithoutValidation("PRIVATE-TOKEN", token);
        request.Headers.TryAddWithoutValidation("Accept", "application/json");
        using var response = await _http.SendAsync(request, ct);
        long total = -1;
        if (response.Headers.TryGetValues("X-Total", out var counts) && long.TryParse(counts.FirstOrDefault(), out var n)) total = n;
        var code = (int)response.StatusCode;
        if (response.StatusCode == HttpStatusCode.Unauthorized)
            throw new GitLabErrorException(RefusedMessage, auth: true);
        if (response.StatusCode == HttpStatusCode.Forbidden)
            throw new GitLabErrorException("GitLab refused the request. The token needs the read_api scope.");
        if (response.StatusCode == HttpStatusCode.NotFound)
            throw new GitLabErrorException("GitLab has no answer at that address. Check the server address in Settings › Connections › GitLab.");
        if (code is >= 300 and < 400)
            throw new GitLabErrorException("GitLab sent the request somewhere else. Use the address the server answers on.");
        if (response.StatusCode == HttpStatusCode.TooManyRequests)
            throw new GitLabErrorException("GitLab is rate limiting requests. The agent will retry automatically.", retry: true);
        if (!response.IsSuccessStatusCode)
            throw new GitLabErrorException($"GitLab is temporarily unavailable (HTTP {code}).", retry: true);
        try { return (JsonDocument.Parse(await response.Content.ReadAsStringAsync(ct)), total); }
        catch (JsonException) { throw new GitLabErrorException("GitLab returned an unreadable answer."); }
    }

    internal static string UserError(Exception ex) => ex switch
    {
        GitLabErrorException safe => safe.Message,
        HttpRequestException => "Could not reach GitLab. Check the server address and the network, and try again.",
        OperationCanceledException => "GitLab did not respond in time. Try again later.",
        _ => "Could not read GitLab. Check the GitLab settings and try again.",
    };

    private static string? Str(JsonElement e, string p) => e.TryGetProperty(p, out var v) && v.ValueKind == JsonValueKind.String ? v.GetString() : null;
}

using System.Net;
using System.Text;
using System.Text.Json;
using Microsoft.AspNetCore.Http;
using PhoneBox.Agent;
using Xunit;

public sealed class GitLabMonitorTests : IDisposable
{
    private const string Host = "https://gitlab.example.com";
    private const string Token = "test-token-not-real-0123456789abc";
    private readonly string _dir = Path.Combine(Path.GetTempPath(), "pb-gitlab-" + Guid.NewGuid().ToString("N"));
    private readonly FakeTime _time = new(DateTimeOffset.Parse("2026-12-17T12:00:00Z"));
    private readonly FakeGitLab _gitlab = new();
    private readonly ListLogger<GitLabMonitor> _log = new();

    public GitLabMonitorTests() => Directory.CreateDirectory(_dir);

    public void Dispose()
    {
        try { Directory.Delete(_dir, true); } catch { }
    }

    // ---------------------------------------------------------------- set-up

    private static string Json(bool enabled = true, string? host = Host, string? token = Token, bool widget = true,
        bool pageEnabled = true, bool todos = false, string? source = "gitlab") =>
        JsonSerializer.Serialize(new
        {
            gitlab = new { enabled, host, token },
            pages = new[]
            {
                new { id = "home", title = "Home", enabled = true, widgets = Array.Empty<object>() },
                new { id = "p", title = "P", enabled = pageEnabled, widgets = widget ? new object[] { new { id = "g", type = "gitea", x = 0, y = 0, w = 4, h = 4, options = new { source, todos } } } : [] },
            },
        });

    private (ConfigStore Store, GitLabMonitor Monitor) Start(string json)
    {
        var path = Path.Combine(_dir, Guid.NewGuid().ToString("N") + ".json");
        File.WriteAllText(path, json);
        var store = new ConfigStore(path);
        return (store, new GitLabMonitor(store, _log, _gitlab, _time));
    }

    private static void Save(ConfigStore store, string json)
    {
        File.WriteAllText(store.Path, json);
        File.SetLastWriteTimeUtc(store.Path, DateTime.UtcNow.AddSeconds(5)); // a new stamp, so the store reads it again
    }

    // ---------------------------------------------------------------- when it asks, and where

    [Theory]
    [InlineData(false, Host, Token, true, true)]             // GitLab off
    [InlineData(true, Host, null, true, true)]               // no token
    [InlineData(true, Host, Token, false, true)]             // no widget
    [InlineData(true, Host, Token, true, false)]             // the widget's page is off
    [InlineData(true, "gitlab.example.com", Token, true, true)] // an address without a scheme: never sent, not even to GitLab.com
    [InlineData(true, "http://gitlab.example.com", Token, true, true)] // plain http to a public server
    [InlineData(true, Host, "with\"quote-0123456789abc", true, true)] // a token that could end the header early
    public async Task NoRequestWithoutAUsableAddressATokenOrAWidget(bool enabled, string? host, string? token, bool widget, bool pageEnabled)
    {
        var (_, monitor) = Start(Json(enabled, host, token, widget, pageEnabled));
        await monitor.Tick(CancellationToken.None);
        Assert.Empty(_gitlab.Calls);
        Assert.Empty(monitor.Snapshot().ReviewRequests);
        Assert.Empty(monitor.Snapshot().MyPrs);
    }

    [Fact]
    public async Task OnlyGetRequestsToThatServerWithTheTokenInAHeaderNeverInTheAddress()
    {
        var (_, monitor) = Start(Json());
        await monitor.Tick(CancellationToken.None);
        Assert.NotEmpty(_gitlab.Calls);
        foreach (var call in _gitlab.Calls)
        {
            Assert.Equal(HttpMethod.Get, call.Method);
            Assert.Equal("gitlab.example.com", call.Uri.Host);
            Assert.StartsWith("/api/v4/", call.Uri.AbsolutePath);
            Assert.DoesNotContain(Token, call.Uri.AbsoluteUri);
            Assert.Equal(Token, call.Token);
        }
    }

    [Theory]
    [InlineData(null)]
    [InlineData("")]
    [InlineData("   ")]
    public async Task NoAddressMeansGitLabCom(string? host)
    {
        var (_, monitor) = Start(Json(host: host));
        await monitor.Tick(CancellationToken.None);
        Assert.NotEmpty(_gitlab.Calls);
        Assert.All(_gitlab.Calls, c => Assert.Equal("gitlab.com", c.Uri.Host));
    }

    [Fact]
    public async Task AGitLabUnderASubfolderKeepsItsPath()
    {
        var (_, monitor) = Start(Json(host: "https://example.com/gitlab/"));
        await monitor.Tick(CancellationToken.None);
        Assert.All(_gitlab.Calls, c => Assert.StartsWith("/gitlab/api/v4/", c.Uri.AbsolutePath));
    }

    [Fact]
    public async Task OneReadingEveryFiveMinutesHoweverManyAsk()
    {
        var (_, monitor) = Start(Json());
        await monitor.Tick(CancellationToken.None);
        var calls = _gitlab.Calls.Count;
        for (var i = 0; i < 5; i++) { monitor.Snapshot(); await monitor.Tick(CancellationToken.None); }
        Assert.Equal(calls, _gitlab.Calls.Count);
        _time.Now += GitLabMonitor.PollEvery;
        await monitor.Tick(CancellationToken.None);
        Assert.Equal(calls * 2, _gitlab.Calls.Count);
    }

    // ---------------------------------------------------------------- what the phone gets

    [Fact]
    public async Task TheMergeRequestsAndTheToDoCountWithNoAddressAndNoToken()
    {
        var (_, monitor) = Start(Json());
        await monitor.Tick(CancellationToken.None);
        var s = monitor.Snapshot();
        Assert.Equal("jdoe", s.User);
        Assert.Equal(7, s.Notifications);
        Assert.Equal("platform/backend/api", s.ReviewRequests[0].Repo); // nested groups kept, "!12" cut off
        Assert.Equal(12, s.ReviewRequests[0].Number);
        Assert.Equal("Cache the fare rules", s.ReviewRequests[0].Title);
        Assert.Equal("someone", s.ReviewRequests[0].Author);
        Assert.Null(s.ReviewRequests[0].Ci);       // the pipeline budget is for the user's own merge requests
        Assert.Equal("FAILURE", s.MyPrs[0].Ci);
        Assert.True(s.MyPrs[1].Draft);
        Assert.Equal("PENDING", s.MyPrs[1].Ci);
        Assert.Null(s.Error);

        var json = JsonSerializer.Serialize(s);
        Assert.DoesNotContain("gitlab.example.com", json); // never the address or a link
        Assert.DoesNotContain(Token, json);
        Assert.DoesNotContain("feature-branch", json);     // never a branch name
    }

    [Fact]
    public async Task TheToDoTitlesOnlyTravelWithTheWidgetsOwnOption()
    {
        var (_, monitor) = Start(Json());
        await monitor.Tick(CancellationToken.None);
        Assert.Empty(monitor.Snapshot().NotificationItems);
        Assert.DoesNotContain(_gitlab.Calls, c => c.Uri.Query.Contains("per_page=" + GitLabMonitor.MaxNotes));

        var (_, withOption) = Start(Json(todos: true));
        await withOption.Tick(CancellationToken.None);
        var items = withOption.Snapshot().NotificationItems;
        Assert.Single(items);
        Assert.Equal("platform/backend/api", items[0].Repo);
        Assert.Equal("Cache the fare rules", items[0].Title);
        Assert.Equal("MergeRequest", items[0].Type);
    }

    [Theory]
    [InlineData("success", "SUCCESS")]
    [InlineData("failed", "FAILURE")]
    [InlineData("running", "PENDING")]
    [InlineData("pending", "PENDING")]
    [InlineData("created", "PENDING")]
    [InlineData("manual", "WARNING")]
    [InlineData("canceled", "SKIPPED")]
    [InlineData("skipped", "SKIPPED")]
    [InlineData("something-new", null)]
    [InlineData(null, null)]
    public void PipelineStatesMapToTheWidgetsClasses(string? status, string? expected) =>
        Assert.Equal(expected, GitLabMonitor.CiName(status));

    [Fact]
    public void AnItemWithoutAReferenceIsNoMergeRequest()
    {
        using var doc = JsonDocument.Parse("""{"iid":3,"title":"x"}""");
        Assert.Null(GitLabMonitor.Pr(doc.RootElement));
    }

    // ---------------------------------------------------------------- the token

    [Fact]
    public async Task TheTokenNeverReachesThePhoneTheSettingsPageOrTheLog()
    {
        var (store, monitor) = Start(Json());
        await monitor.Tick(CancellationToken.None);
        var cfg = store.Get();
        Assert.Equal(Token, cfg.GitLab.Token);

        var pub = JsonSerializer.Serialize(cfg.ToPublic());
        Assert.DoesNotContain(Token, pub);
        Assert.DoesNotContain(Host, pub);

        var settings = JsonSerializer.SerializeToNode(cfg, ConfigStore.WriteOpts)!.AsObject();
        GitLabConfig.Redact(settings);
        Assert.DoesNotContain(Token, settings.ToJsonString());
        Assert.True(settings["gitlab"]!["tokenSet"]!.GetValue<bool>());

        _gitlab.Status = HttpStatusCode.Unauthorized;
        _time.Now += GitLabMonitor.PollEvery;
        await monitor.Tick(CancellationToken.None);
        Assert.All(_log.Lines, l => { Assert.DoesNotContain(Token, l); Assert.DoesNotContain(Host, l); });
        Assert.DoesNotContain(Token, monitor.Snapshot().Error ?? "");
    }

    [Fact]
    public void ASaveWithoutTheTokenKeepsItAndAnEmptyOneRemovesIt()
    {
        var stored = new GitLabConfig { Enabled = true, Host = Host, Token = Token };
        var proposed = new AgentConfig { GitLab = new GitLabConfig { Enabled = true, Host = Host } };
        Assert.True(GitLabConfig.KeepSecrets(proposed, stored));
        Assert.Equal(Token, proposed.GitLab.Token);

        var removed = new AgentConfig { GitLab = new GitLabConfig { Enabled = true, Host = Host, Token = "" } };
        GitLabConfig.KeepSecrets(removed, stored);
        Assert.Null(GitLabConfig.Normalized(removed.GitLab).Token);
    }

    [Theory]
    [InlineData(null, Host)]                     // GitLab.com to a server of one's own
    [InlineData(Host, null)]                     // and back
    [InlineData(Host, "https://other.example.com")]
    [InlineData(Host, "gitlab.example.com")]     // to an address that does not look right
    public void AChangedServerDropsTheStoredToken(string? before, string? after)
    {
        var stored = GitLabConfig.Normalized(new GitLabConfig { Enabled = true, Host = before, Token = Token });
        var proposed = new AgentConfig { GitLab = new GitLabConfig { Enabled = true, Host = after } };
        Assert.False(GitLabConfig.KeepSecrets(proposed, stored));
        Assert.Null(proposed.GitLab.Token);
    }

    [Fact]
    public void GitLabComWrittenOutOrLeftEmptyIsTheSameServer()
    {
        var stored = new GitLabConfig { Enabled = true, Host = null, Token = Token };
        var proposed = new AgentConfig { GitLab = new GitLabConfig { Enabled = true, Host = "https://gitlab.com" } };
        Assert.True(GitLabConfig.KeepSecrets(proposed, stored));
    }

    [Fact]
    public void AnAddressThatDoesNotLookRightIsKeptSoItNeverMeansGitLabCom()
    {
        var c = GitLabConfig.Normalized(new GitLabConfig { Host = "  gitlab.example.com  " });
        Assert.Equal("gitlab.example.com", c.Host);
        Assert.Null(GitLabConfig.Normalized(new GitLabConfig { Host = "   " }).Host);
        Assert.Equal(Host, GitLabConfig.Normalized(new GitLabConfig { Host = Host + "/" }).Host);
    }

    [Fact]
    public async Task ARefusedTokenClearsTheMergeRequestsAndStopsAskingUntilItChanges()
    {
        var (store, monitor) = Start(Json());
        await monitor.Tick(CancellationToken.None);
        Assert.NotEmpty(monitor.Snapshot().MyPrs);

        _gitlab.Status = HttpStatusCode.Unauthorized;
        _time.Now += GitLabMonitor.PollEvery;
        await monitor.Tick(CancellationToken.None);
        Assert.Empty(monitor.Snapshot().MyPrs);
        Assert.Contains("refused", monitor.Snapshot().Error);

        var calls = _gitlab.Calls.Count;
        _time.Now += TimeSpan.FromHours(1);
        await monitor.Tick(CancellationToken.None);
        Assert.Equal(calls, _gitlab.Calls.Count);

        _gitlab.Status = HttpStatusCode.OK;
        Save(store, Json(token: "test-token-another-0123456789abc"));
        await monitor.Tick(CancellationToken.None);
        Assert.True(_gitlab.Calls.Count > calls);
        Assert.NotEmpty(monitor.Snapshot().MyPrs);
    }

    [Fact]
    public async Task ALimitedPipelineRequestKeepsTheLastReadingAndBacksOff()
    {
        var (_, monitor) = Start(Json());
        await monitor.Tick(CancellationToken.None);
        var before = monitor.Snapshot();

        _gitlab.Override = uri => uri.AbsolutePath.StartsWith("/api/v4/projects/") ? HttpStatusCode.TooManyRequests : null;
        _time.Now += GitLabMonitor.PollEvery;
        await monitor.Tick(CancellationToken.None);
        var after = monitor.Snapshot();
        Assert.Equal(before.MyPrs, after.MyPrs);
        Assert.Contains("rate limiting", after.Error);

        var calls = _gitlab.Calls.Count;
        await monitor.Tick(CancellationToken.None); // backing off: not asked again at once
        Assert.Equal(calls, _gitlab.Calls.Count);
    }

    [Fact]
    public async Task TurningGitLabOffEmptiesTheList()
    {
        var (store, monitor) = Start(Json());
        await monitor.Tick(CancellationToken.None);
        Assert.NotEmpty(monitor.Snapshot().MyPrs);
        Save(store, Json(enabled: false));
        Assert.Empty(monitor.Snapshot().MyPrs);
    }

    [Fact]
    public void ThePhoneMayAskTheAgentForTheGitLabAnswer() =>
        Assert.True(Lan.AllowedOverLan(new PathString("/api/gitlab")));

    [Fact]
    public void GitLabIsASourceOfTheGiteaWidgetNotAWidgetOfItsOwn()
    {
        Assert.False(Catalog.IsWidget("gitlab"));
        Assert.True(Catalog.IsWidget(GiteaMonitor.WidgetType));
    }

    [Theory]
    [InlineData(null, true, false)] // pages saved before the Source option keep Gitea
    [InlineData("gitea", true, false)]
    [InlineData("gitlab", false, true)]
    [InlineData("bitbucket", true, false)] // an unknown source falls back to Gitea, like the panel
    public void TheSourceOptionPicksWhichServerIsRead(string? source, bool gitea, bool gitlab)
    {
        var (store, _) = Start(Json(source: source));
        Assert.Equal(gitea, GiteaMonitor.Wanted(store.Get()));
        Assert.Equal(gitlab, GitLabMonitor.Wanted(store.Get()));
    }

    [Fact]
    public async Task AGiteaSourcedWidgetSendsNothingToGitLab()
    {
        var (_, monitor) = Start(Json(source: "gitea"));
        await monitor.Tick(CancellationToken.None);
        Assert.Empty(_gitlab.Calls);
    }

    [Fact]
    public void EachSourceHasItsOwnListOption()
    {
        var (store, _) = Start(Json(todos: true));
        Assert.True(GitLabMonitor.NotesWanted(store.Get()));
        Assert.False(GiteaMonitor.NotesWanted(store.Get()));
    }

    // ---------------------------------------------------------------- fakes

    private sealed class FakeTime(DateTimeOffset now) : TimeProvider
    {
        public DateTimeOffset Now { get; set; } = now;
        public override DateTimeOffset GetUtcNow() => Now;
    }

    /// <summary>GitLab's API v4 as far as the monitor uses it.</summary>
    private sealed class FakeGitLab : HttpMessageHandler
    {
        public readonly List<(HttpMethod Method, Uri Uri, string? Token)> Calls = [];
        public HttpStatusCode Status = HttpStatusCode.OK;
        /// <summary>An answer of its own for some calls: a status for the call, or null for the usual answer.</summary>
        public Func<Uri, HttpStatusCode?>? Override;

        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken ct)
        {
            var uri = request.RequestUri!;
            lock (Calls) Calls.Add((request.Method, uri, request.Headers.TryGetValues("PRIVATE-TOKEN", out var a) ? a.Single() : null));
            if (Override?.Invoke(uri) is { } own)
                return Task.FromResult(new HttpResponseMessage(own) { Content = new StringContent("") });
            if (Status != HttpStatusCode.OK)
                return Task.FromResult(new HttpResponseMessage(Status) { Content = new StringContent(Status == HttpStatusCode.Unauthorized ? $"invalid token {Token}" : "") });

            // the path after the server's own prefix (a GitLab under a subfolder)
            var full = uri.AbsolutePath;
            var path = full[full.IndexOf("/api/v4/", StringComparison.Ordinal)..];
            var query = uri.Query;
            string body;
            long total = -1;
            if (path == "/api/v4/user") body = """{"id":5,"username":"jdoe","name":"Jane Doe"}""";
            else if (path == "/api/v4/merge_requests" && query.Contains("scope=reviews_for_me"))
                body = """[{"id":101,"iid":12,"project_id":40,"title":"Cache the fare rules","updated_at":"2026-12-17T09:00:00Z","draft":false,"source_branch":"feature-branch","author":{"username":"someone"},"web_url":"https://gitlab.example.com/platform/backend/api/-/merge_requests/12","references":{"short":"!12","full":"platform/backend/api!12"}}]""";
            else if (path == "/api/v4/merge_requests" && query.Contains("scope=created_by_me"))
                body = """[{"id":201,"iid":1,"project_id":41,"title":"Read merge requests","updated_at":"2026-12-17T10:00:00Z","draft":false,"source_branch":"feature-branch","author":{"username":"jdoe"},"references":{"full":"jdoe/phonebox!1"}},{"id":202,"iid":2,"project_id":41,"title":"Document the token","updated_at":"2026-12-17T10:00:00Z","draft":true,"author":{"username":"jdoe"},"references":{"full":"jdoe/phonebox!2"}}]""";
            else if (path == "/api/v4/todos" && query.Contains("per_page=1&") || path == "/api/v4/todos" && query.EndsWith("per_page=1"))
            {
                body = "[]";
                total = 7;
            }
            else if (path == "/api/v4/todos")
                body = """[{"id":1,"action_name":"review_requested","target_type":"MergeRequest","updated_at":"2026-12-17T08:00:00Z","project":{"path_with_namespace":"platform/backend/api"},"target":{"title":"Cache the fare rules","web_url":"https://gitlab.example.com/x"}}]""";
            else if (path == "/api/v4/projects/41/merge_requests/1")
                body = """{"iid":1,"head_pipeline":{"id":9,"status":"failed","ref":"feature-branch"}}""";
            else if (path == "/api/v4/projects/41/merge_requests/2")
                body = """{"iid":2,"head_pipeline":{"id":10,"status":"running"}}""";
            else throw new InvalidOperationException("unexpected call " + path + query);

            var response = new HttpResponseMessage(HttpStatusCode.OK) { Content = new StringContent(body, Encoding.UTF8, "application/json") };
            if (total >= 0) response.Headers.TryAddWithoutValidation("X-Total", total.ToString());
            return Task.FromResult(response);
        }
    }
}

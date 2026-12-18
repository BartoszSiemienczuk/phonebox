using System.Text.Json.Nodes;

namespace PhoneBox.Agent;

/// <summary>
/// GitLab for the Gitea widget with the GitLab source (off by default): GitLab.com or the user's own GitLab server, and a personal access token.
/// The token is write-only, like the Gitea token: the settings page never gets it back, it never reaches the phone or the
/// log, and it goes only to that server, in a header. The phone gets the merge requests' project, number, title, author and
/// pipeline state, never the address, the token or a link.
/// </summary>
public sealed class GitLabConfig
{
    /// <summary>The server read when no address is written down.</summary>
    internal const string DefaultHost = "https://gitlab.com";

    public bool Enabled { get; set; }
    /// <summary>The server's address, such as https://gitlab.example.com; none means GitLab.com. Settings may write it; the phone never gets it.</summary>
    public string? Host { get; set; }
    /// <summary>The personal access token the user made in GitLab (read_api scope). Write-only: Settings may write it but never read it.</summary>
    public string? Token { get; set; }

    /// <summary>The server the reader asks: the address written down, or GitLab.com.</summary>
    [System.Text.Json.Serialization.JsonIgnore]
    public string EffectiveHost => Host ?? DefaultHost;

    // The address and token rules are Gitea's: an https address (plain http only on this computer or in the local network),
    // a path allowed for a GitLab under a subfolder, and a token that cannot end a header early.
    internal static bool ValidToken(string? token) => GiteaConfig.ValidToken(token);

    /// <summary>
    /// Trimmed, with an empty address as none (GitLab.com) and an empty token as none. An address that does not look right
    /// is kept as typed, not dropped: dropping it would mean GitLab.com, and the token for the user's own server would go there.
    /// The reader refuses to use it and says so.
    /// </summary>
    internal static GitLabConfig Normalized(GitLabConfig? c)
    {
        c ??= new();
        var host = c.Host?.Trim();
        c.Host = string.IsNullOrEmpty(host) ? null
            : GiteaConfig.CleanHost(host) ?? (host.Length > GiteaConfig.MaxHost ? host[..GiteaConfig.MaxHost] : host);
        var token = c.Token?.Trim();
        c.Token = string.IsNullOrWhiteSpace(token) ? null : token!.Length > GiteaConfig.MaxToken ? token[..GiteaConfig.MaxToken] : token;
        return c;
    }

    /// <summary>The settings page's copy: "tokenSet" instead of the token.</summary>
    internal static void Redact(JsonObject config)
    {
        if (config["gitlab"] is not JsonObject gitlab) return;
        var set = gitlab["token"] is JsonValue v && v.TryGetValue<string>(out var s) && s.Length > 0;
        gitlab.Remove("token");
        gitlab["tokenSet"] = set;
    }

    /// <summary>A save without the token (the page never had it) keeps the stored one; "" clears it.</summary>
    internal static bool KeepSecrets(AgentConfig? proposed, GitLabConfig stored)
    {
        if (proposed?.GitLab is not { } gitlab) return false;
        if (gitlab.Token is not null) return false;
        if (stored.Token is null) return false;
        // A token belongs to one server: when the address changes (an empty one is GitLab.com), the stored token is not
        // kept, or it would be sent to the new server.
        if (!GiteaConfig.SameHost(Effective(gitlab.Host), Effective(stored.Host))) { gitlab.Token = null; return false; }
        gitlab.Token = stored.Token;
        return true;
    }

    // an address that does not look right stays itself, so it never matches GitLab.com or another server
    private static string Effective(string? host) => string.IsNullOrWhiteSpace(host) ? DefaultHost : host;
}

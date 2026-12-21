# GitLab

The **Gitea or GitLab** widget, with its **Source** set to **GitLab**, shows the merge requests of GitLab.com or your own GitLab server: the ones waiting for your
review, your own open merge requests with their pipeline state, and how many to-dos are pending.

It is read-only. The agent only reads; it never creates, changes, comments on, approves or merges anything in GitLab.
The phone cannot open a merge request either, so the widget only shows them.

## Set it up

1. In GitLab, open **Preferences › Access tokens** (on GitLab.com: your avatar › **Edit profile** › **Access tokens**),
   select **Add new token**, give it a name and an expiry date, tick only the **`read_api`** scope and create it. Copy the
   token: GitLab shows it only once.
2. In **Settings › Connections › GitLab**, turn on **Connect GitLab**. Leave **Server address** empty for GitLab.com, or enter
   the address of your own GitLab server (for example `https://gitlab.example.com`). Paste the token and save.
3. Add a **Gitea or GitLab** widget (AI & code) to a page and set its **Source** to **GitLab**.

The address is the one you open GitLab in, with the scheme. A GitLab under a subfolder
(`https://example.com/gitlab`) works as well. It must be `https://`, unless the server is on this computer or in the
local network. An address that does not look right (one without `https://`, say) is never replaced by GitLab.com: the
widget says the address is wrong and nothing is sent anywhere.

## What it reads, and what reaches the phone

- Every 5 minutes after a good reading (after a failed one 1 minute later, then 2, 4, 8 and 15 minutes while the
  failures go on), only while GitLab is on and a widget with the GitLab source is on an enabled page, the agent asks the GitLab API (v4):
  who you are, the open merge requests where you are a reviewer, your own open merge requests and the number of pending
  to-dos. For the four newest of your own merge requests it asks for the head pipeline as well. One reading serves every
  phone.
- The token goes in the `PRIVATE-TOKEN` header, never in an address. It is write-only: the settings page never shows it
  again, and it never reaches the phone, the log or an error message. Redirects are not followed, so the token only
  reaches the server you named. Changing the server address clears the saved token, so it is never sent to another server.
- The phone gets, for each merge request: the project's path, its number, its title, its author, whether it is a draft,
  its pipeline state and when it changed. The pending to-dos' titles come only with the widget's own option on. Never
  the server's address, the token, a branch name or a link.
- After GitLab refuses the token, the merge requests are cleared and nothing is asked again until you change the token or
  the server address (or restart the agent).

## Widget options

- **Source**: **Gitea** (the default) or **GitLab**. Choose **GitLab** for this page.
- **List the pending to-dos** (off by default, shown with the GitLab source): the titles of the newest pending to-dos also reach the phone. They can
  name a private project, which is why this is off by default.

## Pipeline states

| GitLab | Widget |
|---|---|
| `success` | ✓ |
| `failed` | ✗ |
| `created`, `waiting_for_resource`, `preparing`, `pending`, `running`, `scheduled` | ● |
| `manual` (a job waits to be started) | ! |
| `canceled`, `skipped` | – |

## Turning it off

Turn off **Connect GitLab**, clear the token, or remove the widget (or set its **Source** back to Gitea). Turning GitLab off or removing the widget stops the
requests but keeps the token in `config.json`. To remove it from this computer, clear the token and save: the previous
copy stays in `config.json.bak` until the save after that. To retire a token, revoke it in GitLab too.

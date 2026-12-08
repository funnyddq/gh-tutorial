# Authentication & Tokens

## Typical workflow: log in, then authenticate a script

```bash
# Interactive browser login for daily terminal use
gh auth login
gh auth status

# Scripts use a scoped token through GH_TOKEN (shell syntax differs by platform)
gh auth login --with-token < token.txt     # macOS / Linux
export GH_TOKEN="$(cat token.txt)"
```

## What the browser flow creates

`gh auth login` does not create an SSH key, and it does not ask for your GitHub password. The browser flow issues a **GitHub OAuth App access token** that `gh` stores locally and uses on your behalf.

This page explains what that token is, how it differs from personal access tokens, what scopes mean, and where the credential is stored.

## What the browser flow creates

A typical interactive login looks like this:

```text
gh auth login
? Where do you use GitHub? GitHub.com
? What is your preferred protocol for Git operations? HTTPS
? Authenticate Git with your GitHub credentials? Yes
? How would you like to authenticate GitHub CLI? Login with a web browser

! First copy your one-time code: XXXX-XXXX
Press Enter to open github.com in your browser...
```

In the browser you sign in, enter the one-time code, and approve the request. GitHub then issues an access token to GitHub CLI.

The token usually starts with `gho_`, the prefix for OAuth App user access tokens:

```text
gho_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

So the browser flow produces an **OAuth access token**, not a fine-grained PAT and not an SSH private key.

## Token types and prefixes

GitHub tokens are not interchangeable. The prefix tells you what kind of credential you are looking at:

| Token type | Common prefix | Meaning |
|-----------|---------------|---------|
| Personal access token (classic) | `ghp_` | Legacy personal token created by a user |
| Fine-grained personal access token | `github_pat_` | Personal token scoped to an owner and selected repositories |
| OAuth App user access token | `gho_` | Token issued to an OAuth App on behalf of a user |
| GitHub App user access token | `ghu_` | Token issued to a GitHub App on behalf of a user |
| GitHub App installation token | `ghs_` | Token issued to a GitHub App installation |
| GitHub App refresh token | `ghr_` | Token used to renew a GitHub App user token |

All of them can call the GitHub API, but their authorization models differ. In particular:

- `gho_` means an OAuth App received a user's authorization.
- `ghp_` means a user created a classic PAT.
- `github_pat_` means a user created a fine-grained PAT.

## How the token is issued

The device authorization flow works like this:

1. GitHub CLI uses GitHub's registered OAuth App to request a device code.
2. You sign in in the browser and enter the one-time code.
3. You approve the authorization request.
4. GitHub validates the approval and issues an access token.
5. GitHub CLI stores the token and uses it for later commands.

You never hand your password to `gh`. The CLI holds a token that represents your authorization and calls the REST and GraphQL APIs with it:

```bash
gh api user               # current authenticated user
gh api repos/OWNER/REPO   # a specific repository
gh api user/repos         # repositories you can access
```

## Scopes are a ceiling, not a grant

An OAuth token carries scopes, for example:

```text
Token scopes: 'delete_repo', 'gist', 'read:org', 'repo', 'workflow'
```

A basic call such as `gh api user` only needs authentication. Reading a private repository needs the matching repository scope.

Scopes define the **upper bound** of what the token may do. They do not override repository roles, organization policies, or SAML SSO. A token with `repo` can still be denied access to a repository your account cannot reach.

Request extra scopes for the browser flow with `gh auth login -s <scope>`.

## Expiring and non-expiring tokens

Plain `gh auth login` normally receives a long-lived, non-expiring token. It stays valid until you revoke the authorization, so treat it as a durable credential.

Newer GitHub CLI versions can request credentials that expire and refresh automatically:

```bash
gh auth login --expiring
```

Key points:

- The access token is short-lived and `gh` renews it in the background.
- `--expiring` is a preference, not a guarantee. Whether expiring tokens are issued depends on the host and the OAuth app configuration. GitHub Enterprise Server needs 3.23 or later.
- A host configured for expiring credentials may issue them even without the flag. Use `--expiring=false` when you specifically need a non-expiring token.
- For git operations, git 2.46 or newer is recommended so an expired token is not cached and reused.

Check `gh auth login --help` for the behavior of your installed version.

## Where the token is stored

`gh` prefers the operating system credential store:

| OS | Typical store |
|----|---------------|
| Windows | Windows Credential Manager |
| Linux | Secret Service / GNOME Keyring |
| macOS | macOS Keychain |

If no credential store is available, `gh` falls back to a plain-text config file. Use `gh auth status` to see the active account and storage location.

`gh auth token` prints the raw token. Avoid pasting its output into screenshots, public sites, or Git commits.

## Browser login vs `--with-token`

| | Browser login | `--with-token` |
|---|---|---|
| Command | `gh auth login` | `gh auth login --with-token < token.txt` |
| Token source | GitHub OAuth service | You create it in advance |
| Token type | OAuth access token | Personal access token (classic) |
| Common prefix | `gho_` | `ghp_` |
| Authorization | OAuth scopes | PAT scopes |
| Automatic refresh | Available with expiring credentials | PATs are not refreshed by `gh` |

For example:

```bash
gh auth login --with-token < mytoken.txt
```

Here `gh` does not generate a token; it only reads and stores the one you supplied. For fine-grained PATs, GitHub recommends setting `GH_TOKEN` instead of passing the token through `--with-token`.

## SSH keys vs HTTPS tokens

SSH keys and tokens solve different problems:

- An SSH key authenticates the Git SSH protocol: `git clone git@github.com:OWNER/REPO.git`
- A token authenticates GitHub API calls and Git over HTTPS.

`gh auth login` can upload an existing SSH key when you choose SSH as the Git protocol, but the CLI login itself is token-based. The two credentials are not interchangeable.

::: tip Further reading
- `gh auth login` manual: <https://cli.github.com/manual/gh_auth_login>
- OAuth scopes: <https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps>
- Managing personal access tokens: <https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens>
:::

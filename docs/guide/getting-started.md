# Getting Started

## Installation

::: code-group

```powershell [Windows]
# Winget
winget install --id GitHub.cli

# Chocolatey
choco install gh
```

```bash [Linux]
# Debian / Ubuntu
(type -p wget >/dev/null || (sudo apt update && sudo apt-get install wget -y)) \
  && sudo mkdir -p -m 755 /etc/apt/keyrings \
  && wget -qO- https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo tee /etc/apt/keyrings/githubcli-archive-keyring.gpg > /dev/null \
  && sudo chmod go+r /etc/apt/keyrings/githubcli-archive-keyring.gpg \
  && echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null \
  && sudo apt update \
  && sudo apt install gh -y

# Fedora / RHEL / CentOS (DNF 4)
sudo dnf install 'dnf-command(config-manager)'
sudo dnf config-manager --add-repo https://cli.github.com/packages/rpm/gh-cli.repo
sudo dnf install gh

# Arch / Manjaro
sudo pacman -S github-cli

# Alpine
apk add github-cli

# openSUSE
sudo zypper addrepo https://cli.github.com/packages/rpm/gh-cli.repo
sudo zypper ref
sudo zypper install gh
```

```bash [macOS]
brew install gh
```

:::

## Update

gh has no built-in upgrade command; update it through your package manager:

::: code-group

```powershell [Windows]
# Winget
winget upgrade GitHub.cli

# Chocolatey
choco upgrade gh
```

```bash [Linux]
# Debian / Ubuntu
sudo apt update && sudo apt install gh

# Fedora / RHEL / CentOS
sudo dnf update gh

# Arch / Manjaro
sudo pacman -S github-cli

# Alpine
apk upgrade github-cli

# openSUSE
sudo zypper update gh
```

```bash [macOS]
brew upgrade gh
```

:::

Show the version with:

```bash
gh --version
```

## Login & Authentication

```bash
# Interactive login (choose GitHub.com / Enterprise, HTTPS or SSH, browser or token auth)
gh auth login

# Show current login status and account
gh auth status

# Refresh credentials
gh auth refresh

# Switch the currently active GitHub account
gh auth switch

# Print the auth token gh uses for a host/account
gh auth token
gh auth token --hostname github.com --user monalisa

# Log out
gh auth logout

# Log in to GitHub Enterprise Server
gh auth login --hostname github.example.com

# Configure git to use gh as the credential helper (usually set up on login)
gh auth setup-git
```

Log in non-interactively with a token from an environment variable. Shell syntax differs by platform:

::: code-group

```bash [macOS / Linux]
echo "$GITHUB_TOKEN" | gh auth login --with-token
```

```powershell [Windows PowerShell]
$env:GITHUB_TOKEN | gh auth login --with-token
```

```bat [Windows CMD]
echo %GITHUB_TOKEN% | gh auth login --with-token
```

:::

## Authentication & Permissions

These terms are related but describe different things:

| Concept | What it is | What controls access | Where you meet it in `gh` |
|---------|-----------|----------------------|---------------------------|
| GitHub CLI login | A session `gh` creates for a host | The active account and where its credential is stored | `gh auth login`, `gh auth status`, `gh auth switch`, `gh auth logout` |
| Classic PAT | A legacy personal access token with broad reach | Scopes such as `repo`, `read:org`, `gist`; applies to every repository you can access | `gh auth login --with-token` needs at least `repo`, `read:org`, `gist` |
| Fine-grained PAT | A token tied to one owner and selected repositories | Fine-grained permissions such as `contents: read` or `issues: write` | Prefer `GH_TOKEN`; `--with-token` can behave confusingly because the token is scoped to specific resources |
| OAuth scopes | Permission labels requested during OAuth authorization | What the issued OAuth token is allowed to do | `gh auth login -s <scope>` requests additional scopes for the browser flow |

Common sources of confusion:

- `gh auth login` normally runs a browser-based OAuth flow and stores the resulting token in the system credential store (falling back to a plain-text file). It does **not** create a PAT.
- A token is a credential; scopes (classic PATs) or permissions (fine-grained PATs) define what that credential can do.
- For scripts and CI, prefer environment variables: `GH_TOKEN` / `GITHUB_TOKEN` for github.com, `GH_ENTERPRISE_TOKEN` for GitHub Enterprise Server. In GitHub Actions, pass the built-in `github.token` as `GH_TOKEN`.
- GitHub recommends fine-grained PATs over classic PATs whenever possible. Use a classic PAT only when a fine-grained one cannot reach the resource you need.

For token prefixes, the device authorization flow, scope details, expiration, credential storage, and SSH vs HTTPS, see [Authentication & Tokens](/guide/authentication).

::: tip Further reading
- `gh auth login` manual: <https://cli.github.com/manual/gh_auth_login>
- Managing personal access tokens: <https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens>
- OAuth scopes: <https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps>
:::

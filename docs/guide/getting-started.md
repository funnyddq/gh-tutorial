# Getting Started

This guide follows seven everyday scenarios end to end — from an empty folder to a merged pull request with CI. Each scenario links to the command pages where you can dig deeper. Together they cover most of what people do with `gh`.

## Before you start

### Installation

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

### Update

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

Show the version with `gh --version`.

### Login

```bash
gh auth login          # browser flow; stores the token in the system credential store
gh auth status         # confirm the active account
```

For scripts and CI, use a token from an environment variable instead of an interactive login. Shell syntax differs by platform:

::: code-group

```bash [macOS / Linux]
gh auth login --with-token < token.txt
export GH_TOKEN="$(cat token.txt)"
```

```powershell [Windows PowerShell]
$env:GH_TOKEN = Get-Content token.txt
gh auth login --with-token
```

```bat [Windows CMD]
set /p GH_TOKEN=<token.txt
gh auth login --with-token
```

:::

For token types, scopes, expiration and storage, see [Authentication & Tokens](/guide/authentication).

## 1. Create a project from scratch

Start with an empty folder and end with a repository on GitHub containing your first commit.

```bash
mkdir my-app && cd my-app
git init
echo "# My App" > README.md
git add README.md && git commit -m "chore: initial commit"

gh repo create my-app --public --source=. --remote=origin --push
```

`--source=.` uses the current folder, `--remote=origin` wires up the remote, and `--push` publishes the first commit in one step. Use `--private` for a private repository.

To start from a template instead:

```bash
gh repo create my-app --template cli/cli --public --clone
```

More commands (view, list, rename, sync, delete): [Repository Management](/guide/repositories).

## 2. Create a token

For scripts and CI you need a credential that can be revoked and scoped. The recommended choice is a **fine-grained personal access token**:

1. Open <https://github.com/settings/personal-access-tokens/new>.
2. Pick a resource owner and only the repositories the token needs.
3. Grant the minimum permissions, e.g. `Contents: read`, `Issues: write`.
4. Copy the value once — GitHub will not show it again.

Use it through an environment variable rather than storing it in a file in your repository:

::: code-group

```bash [macOS / Linux]
export GH_TOKEN="github_pat_xxx"
gh repo list
```

```powershell [Windows PowerShell]
$env:GH_TOKEN = "github_pat_xxx"
gh repo list
```

```bat [Windows CMD]
set GH_TOKEN=github_pat_xxx
gh repo list
```

:::

`gh` reads `GH_TOKEN` automatically. Classic PATs (`ghp_`) work too, but carry broader scopes; browser login produces an OAuth token (`gho_`). See [Authentication & Tokens](/guide/authentication) for the differences.

## 3. Push a local project to GitHub

You already have a folder with code and want to publish it.

```bash
cd ~/projects/my-app
gh repo create my-app --private --source=. --remote=origin --push
```

If the repository already exists on GitHub, skip `repo create` and just push:

```bash
git remote add origin https://github.com/your-user/my-app.git
git push -u origin main
```

To clone an existing project instead, see scenario 7.

## 4. Work with issues

Triage incoming reports, claim one, and link the branch you use to fix it.

```bash
gh issue list --label bug --limit 20
gh issue view 42 --comments
gh issue comment 42 --body "Reproduced on v1.2 — I'll take this."
gh issue develop 42 --name fix-login --base main
```

`gh issue develop` creates a branch linked to the issue, so the eventual PR closes it automatically. When the fix is merged, close it explicitly if needed:

```bash
gh issue close 42 --comment "Fixed in #321"
```

More commands (edit, transfer, lock, artifacts): [Issue Management](/guide/issues).

## 5. Open and review a pull request

Push your branch, open a PR, and review someone else's.

```bash
git push -u origin fix-login
gh pr create --fill --reviewer your-teammate --assignee @me
```

`--fill` reuses the commit message and body. For a draft PR:

```bash
gh pr create --draft --title "Fix login" --body "Closes #42"
```

Reviewing an incoming PR:

```bash
gh pr list --search "is:open review-requested:@me"
gh pr checkout 321
gh pr diff 321
gh pr review 321 --approve --body "LGTM"
gh pr merge 321 --squash --delete-branch
```

Check CI before merging with `gh pr checks 321 --watch`. More commands: [Pull Request Management](/guide/pull-requests).

## 6. Set up CI/CD

Add a workflow file to `.github/workflows/ci.yml`, then drive it from the terminal.

```bash
gh workflow list
gh workflow run ci.yml -f environment=staging
gh run list --workflow ci.yml
gh run view <run-id> --log-failed
gh run rerun <run-id> --failed
gh run watch <run-id>
```

Store credentials the workflow needs as secrets — never in the YAML:

::: code-group

```bash [macOS / Linux]
echo "ci-secret-value" | gh secret set DEPLOY_TOKEN
```

```powershell [Windows PowerShell]
"ci-secret-value" | gh secret set DEPLOY_TOKEN
```

```bat [Windows CMD]
echo ci-secret-value | gh secret set DEPLOY_TOKEN
```

:::

When CI is green, cut a release from the built artifacts:

```bash
git tag v1.0.0 && git push origin v1.0.0
gh release create v1.0.0 --generate-notes ./dist/*.tar.gz
```

More commands (cache, variables, search): [Actions, Secrets & Search](/guide/actions-secrets-search) and [Releases & Gists](/guide/releases-gists).

## 7. Clone or fork someone else's project

To just use a project:

```bash
gh repo clone cli/cli
cd cli
```

To contribute back, fork it and add the original as `upstream`:

```bash
gh repo fork cli/cli --clone --remote
cd cli
git remote -v    # origin = your fork, upstream = cli/cli

git fetch upstream
git switch -c fix-some-bug upstream/trunk
# ...edit, commit...
git push -u origin fix-some-bug
gh pr create --repo cli/cli --base trunk --head your-user:fix-some-bug
```

The full explanation is in [Forking and upstream remotes](/guide/repositories#forking-and-upstream-remotes).

## Where to go next

- [Authentication & Tokens](/guide/authentication) — token types, scopes, expiration, credential storage
- [Repository Management](/guide/repositories) — clone, create, fork, sync, settings
- [Issue Management](/guide/issues) — create, triage, develop, artifacts
- [Pull Request Management](/guide/pull-requests) — create, review, merge, checks
- [Actions, Secrets & Search](/guide/actions-secrets-search) — runs, workflows, secrets, search
- [Reference](/guide/reference) — output formatting, aliases, environment variables

# Repository Management

## Typical workflow: publish a local folder

You have a folder with a first commit and want it on GitHub under your account.

```bash
cd ~/projects/my-app
gh repo create my-app --private --source=. --remote=origin --push
gh repo view --web           # confirm what was published
```

`--source=.` uses the current folder, `--remote=origin` wires up the remote, and `--push` publishes the first commit. Use `--public` for a public repository.

## Command reference

```bash
# Clone a repository (just owner/repo; the URL is completed automatically)
gh repo clone cli/cli
gh repo clone cli/cli -- --depth 1          # pass git arguments

# Create a repository
gh repo create my-repo                       # private repository
gh repo create my-repo --public              # public repository
gh repo create my-repo --clone               # clone after creating
gh repo create my-repo --template owner/template-repo   # create from a template

# View repository information
gh repo view cli/cli
gh repo view owner/repo --web                # open in the browser

# Fork a repository
gh repo fork cli/cli
gh repo fork cli/cli --clone                 # clone right after forking
gh repo fork cli/cli --remote                # add an upstream remote

# List repositories owned by the current user
gh repo list
gh repo list octocat                          # list a specific user's repositories

# Delete a repository
gh repo delete owner/repo --yes

# Rename a repository
gh repo rename new-name

# Edit repository settings (description, homepage, topics, default branch, etc.)
gh repo edit --description "Project description"
gh repo edit --add-topic cli,github
gh repo edit --default-branch main

# Archive / unarchive a repository
gh repo archive owner/repo --yes
gh repo unarchive owner/repo --yes

# Sync a fork with its upstream repository
gh repo sync owner/repo
gh repo sync owner/repo --branch main --force

# Set the default repository for the current directory
gh repo set-default owner/repo

# Manage deploy keys
gh repo deploy-key list
gh repo deploy-key delete <key-id>
```

Add a deploy key from a local file — the home directory path differs by platform:

::: code-group

```bash [macOS / Linux]
gh repo deploy-key add ~/.ssh/id_ed25519.pub --title "CI"
```

```powershell [Windows PowerShell]
gh repo deploy-key add "$HOME\.ssh\id_ed25519.pub" --title "CI"
```

```bat [Windows CMD]
gh repo deploy-key add "%USERPROFILE%\.ssh\id_ed25519.pub" --title "CI"
```

:::

```bash
# Manage autolink references
gh repo autolink list
gh repo autolink create TICKET- "https://example.com/TICKET?query=<num>"        # alphanumeric (A-Z/0-9/-)
gh repo autolink create STORY- "https://example.com/STORY?id=<num>" --numeric   # numeric only
gh repo autolink view <id>
gh repo autolink delete <id>

# View gitignore templates
gh repo gitignore list
gh repo gitignore view Go

# View available open-source licenses
gh repo license list
gh repo license view mit

# Read a directory/file in a repository directly (preview)
gh repo read-dir owner/repo path/to/dir
gh repo read-file owner/repo path/to/file.md
```

## Forking and upstream remotes

`gh repo fork cli/cli --remote` forks `cli/cli` (the GitHub CLI source repository) into your account and adds the original repository as an extra remote in your local clone. Here `cli/cli` means owner `cli`, repository `cli`; `--remote` registers that original repository as an upstream remote.

Assume your GitHub username is `your-user`:

```text
cli/cli            # upstream (the original repository)
your-user/cli      # your fork
```

If the current directory is not already a clone of that repository, `gh` will normally offer to clone your fork locally as well. Afterwards `git remote -v` shows both remotes:

```text
origin    https://github.com/your-user/cli.git (fetch)
origin    https://github.com/your-user/cli.git (push)
upstream  https://github.com/cli/cli.git (fetch)
upstream  https://github.com/cli/cli.git (push)
```

| Remote | Points to | Purpose |
|--------|-----------|---------|
| `origin` | your fork | push your own changes |
| `upstream` | the original `cli/cli` | fetch updates from the original project |

`--remote` adds the **upstream** remote, not your fork. Your fork is normally already configured as `origin`.

### A typical contribution workflow

Suppose you want to fix a bug in GitHub CLI:

```bash
# 1. Fetch the latest upstream code
git fetch upstream

# 2. Create a topic branch from the upstream default branch
git switch -c fix-some-bug upstream/trunk

# 3. Make changes and commit
git add .
git commit -m "fix: resolve some bug"

# 4. Push the branch to your fork
git push -u origin fix-some-bug

# 5. Open a pull request against the original repository
gh pr create \
  --repo cli/cli \
  --base trunk \
  --head your-user:fix-some-bug
```

### `--remote` vs `--clone`

| Flag | Effect |
|------|--------|
| `--remote` | add the upstream remote to your local repository |
| `--clone` | clone the fork into a local directory |
| `--remote --clone` | clone the fork and add the upstream remote |

```bash
gh repo fork cli/cli --clone --remote
```

::: tip Use case
`gh repo fork cli/cli --remote` is the usual starting point for contributing to someone else's open-source project. `gh` creates the fork and configures both `origin` and `upstream`, so you can develop on your fork while keeping track of the original project.
:::

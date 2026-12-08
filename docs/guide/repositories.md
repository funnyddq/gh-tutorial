# Repository Management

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

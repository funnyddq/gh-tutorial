# SSH/GPG Keys, Status & Codespaces

## Typical workflow: from a new laptop to a cloud dev environment

```bash
# Register your SSH key so git over SSH works
gh ssh-key add ~/.ssh/id_ed25519.pub --title "My laptop"

# See everything waiting for you across repositories
gh status

# Spin up a codespace and open it in VS Code
gh codespace create --repo cli/cli --branch trunk
gh codespace code

# Forward a local dev server and stop the codespace when done
gh codespace ports forward 3000:3000
gh codespace stop
```

## SSH & GPG Keys

```bash
# List SSH keys
gh ssh-key list

# Delete an SSH key
gh ssh-key delete <key-id>

# GPG keys
gh gpg-key list
gh gpg-key delete <key-id>
```

Add an SSH or GPG key from a local file — the home directory path differs by platform:

::: code-group

```bash [macOS / Linux]
gh ssh-key add ~/.ssh/id_ed25519.pub
gh ssh-key add ~/.ssh/id_ed25519.pub --title "My computer"
gh gpg-key add ~/public-key.asc
```

```powershell [Windows PowerShell]
gh ssh-key add "$HOME\.ssh\id_ed25519.pub"
gh ssh-key add "$HOME\.ssh\id_ed25519.pub" --title "My computer"
gh gpg-key add "$HOME\public-key.asc"
```

```bat [Windows CMD]
gh ssh-key add "%USERPROFILE%\.ssh\id_ed25519.pub"
gh ssh-key add "%USERPROFILE%\.ssh\id_ed25519.pub" --title "My computer"
gh gpg-key add "%USERPROFILE%\public-key.asc"
```

:::

## Browse & Status

```bash
# Open the current repository's homepage in the browser
gh browse

# Open a specific resource
gh browse owner/repo
gh browse owner/repo/issues/42
gh browse owner/repo/pulls/321
gh browse owner/repo --branch main         # open a specific branch
gh browse --commit <sha>                   # open a specific commit

# View issues, PRs and notifications related to the current repository
gh status
gh status --org my-org                     # only report status within an org
gh status --exclude owner/repo1,owner/repo2   # exclude specific repositories
```

## Codespaces

```bash
# Create a codespace
gh codespace create
gh codespace create --repo owner/repo --branch main
gh codespace create --machine standardLinux32gb

# List codespaces
gh codespace list

# Connect to a codespace
gh codespace ssh
gh codespace ssh --codespace <name>

# Open in the browser
gh codespace code

# View codespace logs
gh codespace logs

# View details / edit config
gh codespace view --codespace <name>
gh codespace view --json displayName,machineDisplayName,state   # JSON output
gh codespace edit --codespace <name> --display-name "my-cs"
gh codespace edit --codespace <name> --machine standardLinux32gb   # change hardware spec

# Rebuild the container
gh codespace rebuild --codespace <name>
gh codespace rebuild --codespace <name> --full   # full rebuild (clear cached images)

# Copy files between local and the codespace
gh codespace cp local-file.txt remote:/workspaces/repo/
gh codespace cp -r local-dir remote:/workspaces/repo/    # use -r for directories
```

Expand a glob on the remote (`~` is the remote home). Quoting differs in CMD:

::: code-group

```bash [macOS / Linux / PowerShell]
gh codespace cp -e 'remote:~/*.go' ./gofiles/
```

```bat [Windows CMD]
gh codespace cp -e "remote:~/*.go" ./gofiles/
```

:::

```bash
# Open JupyterLab
gh codespace jupyter --codespace <name>

# Stop / delete
gh codespace stop
gh codespace delete --codespace <name>

# View ports
gh codespace ports
gh codespace ports forward 3000:4000       # forward a port
gh codespace ports visibility 3000:public           # change port visibility (public/private/org)
gh codespace ports visibility 80:org 3000:private 8000:public   # change multiple ports at once
```

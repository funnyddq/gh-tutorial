# SSH/GPG Keys, Status & Codespaces

## SSH & GPG Keys

```bash
# List SSH keys
gh ssh-key list

# Add an SSH key
gh ssh-key add ~/.ssh/id_ed25519.pub
gh ssh-key add ~/.ssh/id_ed25519.pub --title "My computer"

# Delete an SSH key
gh ssh-key delete <key-id>

# GPG keys
gh gpg-key list
gh gpg-key add ~/public-key.asc
gh gpg-key delete <key-id>
```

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
gh codespace cp -e 'remote:~/*.go' ./gofiles/            # -e expands globs on the remote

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

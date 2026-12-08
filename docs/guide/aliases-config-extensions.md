# Aliases, Config & Extensions

## Typical workflow: customize your daily setup

```bash
# Clone over SSH, use VS Code as the editor
gh config set git_protocol ssh
gh config set editor "code --wait"

# Shortcuts for commands you run constantly
gh alias set co 'pr checkout'
gh alias set bugs 'issue list --label bug'
gh co 321          # same as: gh pr checkout 321

# Add a dashboard extension and update everything later
gh extension install dlvhdr/gh-dash
gh extension upgrade --all
```

## Aliases

```bash
# Create an alias
gh alias set co 'pr checkout'
gh alias set pv 'pr view'
gh alias set bugs 'issue list --label bug'

# List aliases
gh alias list

# Delete an alias
gh alias delete bugs

# Import aliases in bulk from a YAML file
gh alias import aliases.yml

# Shell aliases (prefixed with !)
gh alias set issues '!gh issue list | head -n 5'
```

> `gh co` is a built-in alias equivalent to `gh pr checkout`.

## Config

```bash
# View config
gh config list

# Set config
gh config set git_protocol ssh          # clone over SSH
gh config set editor "code --wait"      # set the editor
gh config set browser "chrome"          # set the default browser
gh config set prompt enabled            # enable/disable interactive prompts

# Read a single config value
gh config get git_protocol

# Clear the local config cache (login info, etc.)
gh config clear-cache
```

## Extensions

```bash
# Install an extension (e.g. gh-dash, gh-copilot, etc.)
gh extension install owner/gh-extension-name
gh extension install dlvhdr/gh-dash

# List installed extensions
gh extension list

# Upgrade extensions
gh extension upgrade gh-dash
gh extension upgrade --all

# Remove an extension
gh extension remove gh-dash

# Search extensions
gh extension search dashboard

# Open an extension's repository page in the browser
gh extension browse gh-dash

# Run an installed extension directly as a standalone program
gh extension exec gh-dash --flag

# Create a new extension
gh extension create my-extension
```

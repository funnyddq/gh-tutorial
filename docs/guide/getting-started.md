# Getting Started

## Installation & Update

```bash
# Windows (Winget)
winget install --id GitHub.cli

# Windows (Chocolatey)
choco install gh

# macOS (Homebrew)
brew install gh

# Linux (Debian/Ubuntu)
(type -p wget >/dev/null || (sudo apt update && sudo apt-get install wget -y)) \
  && sudo mkdir -p -m 755 /etc/apt/keyrings \
  && wget -qO- https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo tee /etc/apt/keyrings/githubcli-archive-keyring.gpg > /dev/null \
  && sudo chmod go+r /etc/apt/keyrings/githubcli-archive-keyring.gpg \
  && echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null \
  && sudo apt update \
  && sudo apt install gh -y

# Update to the latest version (gh has no built-in upgrade command)
# brew upgrade gh
# winget upgrade GitHub.cli
# choco upgrade gh
# sudo apt update && sudo apt install gh -y

# Show the version
gh --version
```

## Login & Authentication

```bash
# Interactive login (choose GitHub.com / Enterprise, HTTPS or SSH, browser or token auth)
gh auth login

# Log in directly with a token (via pipe)
echo "$GITHUB_TOKEN" | gh auth login --with-token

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

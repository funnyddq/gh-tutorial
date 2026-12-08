# Getting Started

## Installation & Update

::: code-group

```powershell [Windows (Winget)]
winget install --id GitHub.cli
# update: winget upgrade GitHub.cli
```

```powershell [Windows (Chocolatey)]
choco install gh
# update: choco upgrade gh
```

```bash [macOS (Homebrew)]
brew install gh
# update: brew upgrade gh
```

```bash [Linux (Debian/Ubuntu)]
(type -p wget >/dev/null || (sudo apt update && sudo apt-get install wget -y)) \
  && sudo mkdir -p -m 755 /etc/apt/keyrings \
  && wget -qO- https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo tee /etc/apt/keyrings/githubcli-archive-keyring.gpg > /dev/null \
  && sudo chmod go+r /etc/apt/keyrings/githubcli-archive-keyring.gpg \
  && echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null \
  && sudo apt update \
  && sudo apt install gh -y
# update: sudo apt update && sudo apt install gh -y
```

:::

gh has no built-in upgrade command; use the install command again to update. Show the version with:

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

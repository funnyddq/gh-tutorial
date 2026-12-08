# 快速开始

## 安装与更新

::: code-group

```powershell [Windows（Winget）]
winget install --id GitHub.cli
# 更新：winget upgrade GitHub.cli
```

```powershell [Windows（Chocolatey）]
choco install gh
# 更新：choco upgrade gh
```

```bash [macOS（Homebrew）]
brew install gh
# 更新：brew upgrade gh
```

```bash [Linux（Debian/Ubuntu）]
(type -p wget >/dev/null || (sudo apt update && sudo apt-get install wget -y)) \
  && sudo mkdir -p -m 755 /etc/apt/keyrings \
  && wget -qO- https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo tee /etc/apt/keyrings/githubcli-archive-keyring.gpg > /dev/null \
  && sudo chmod go+r /etc/apt/keyrings/githubcli-archive-keyring.gpg \
  && echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null \
  && sudo apt update \
  && sudo apt install gh -y
# 更新：sudo apt update && sudo apt install gh -y
```

:::

gh 本身没有内置升级命令，重新执行安装命令即为更新。查看版本：

```bash
gh --version
```

## 登录与认证

```bash
# 交互式登录（按提示选择 GitHub.com / 企业版、HTTPS 或 SSH、浏览器或 token 认证）
gh auth login

# 查看当前登录状态和账号
gh auth status

# 刷新凭证
gh auth refresh

# 切换当前使用的 GitHub 账号
gh auth switch

# 打印 gh 用于某主机/账号的认证 token
gh auth token
gh auth token --hostname github.com --user monalisa

# 注销
gh auth logout

# 登录企业 GitHub Server
gh auth login --hostname github.example.com

# 设置 git 使用 gh 作为凭证助手（登录时通常已自动配置）
gh auth setup-git
```

通过环境变量中的 token 非交互登录，管道语法因平台而异：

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

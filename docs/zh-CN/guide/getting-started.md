# 快速开始

## 安装与更新

```bash
# Windows（Winget）
winget install --id GitHub.cli

# Windows（Chocolatey）
choco install gh

# macOS（Homebrew）
brew install gh

# Linux（Debian/Ubuntu）
(type -p wget >/dev/null || (sudo apt update && sudo apt-get install wget -y)) \
  && sudo mkdir -p -m 755 /etc/apt/keyrings \
  && wget -qO- https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo tee /etc/apt/keyrings/githubcli-archive-keyring.gpg > /dev/null \
  && sudo chmod go+r /etc/apt/keyrings/githubcli-archive-keyring.gpg \
  && echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null \
  && sudo apt update \
  && sudo apt install gh -y

# 更新到最新版本（gh 本身没有内置升级命令）
# brew upgrade gh
# winget upgrade GitHub.cli
# choco upgrade gh
# sudo apt update && sudo apt install gh -y

# 查看版本
gh --version
```

## 登录与认证

```bash
# 交互式登录（按提示选择 GitHub.com / 企业版、HTTPS 或 SSH、浏览器或 token 认证）
gh auth login

# 使用 token 直接登录（通过管道）
echo "$GITHUB_TOKEN" | gh auth login --with-token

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

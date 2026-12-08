# 快速开始

## 安装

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

# Fedora / RHEL / CentOS（DNF 4）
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

## 更新

gh 本身没有内置升级命令，需通过包管理器更新：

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

查看版本：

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

## 认证与权限

这几个概念互相关联，但指的是不同的东西：

| 概念 | 它是什么 | 由什么决定权限 | 在 `gh` 里如何遇到 |
|------|---------|---------------|-------------------|
| GitHub CLI 登录 | `gh` 针对某个主机建立的会话 | 当前生效的账号，以及凭据保存在哪里 | `gh auth login`、`gh auth status`、`gh auth switch`、`gh auth logout` |
| Classic PAT（经典个人访问令牌） | 访问范围很宽的旧式令牌 | `repo`、`read:org`、`gist` 等 scope，能访问你有权访问的所有仓库 | `gh auth login --with-token` 至少需要 `repo`、`read:org`、`gist` |
| Fine-grained PAT（细粒度个人访问令牌） | 限定到单一所有者与指定仓库的令牌 | `contents: read`、`issues: write` 等细粒度权限 | 优先用 `GH_TOKEN`；`--with-token` 可能因令牌只覆盖部分资源而表现异常 |
| OAuth scopes | OAuth 授权时申请的权限标签 | 决定签发的 OAuth token 能做什么 | `gh auth login -s <scope>` 为浏览器登录流程追加 scope |

初学者容易混淆的点：

- `gh auth login` 默认走浏览器 OAuth 流程，并把拿到的 token 存入系统凭据库（找不到凭据库时回退到明文文件）。它**不会**创建 PAT。
- token 是凭据本身；scope（Classic PAT）或 permission（Fine-grained PAT）决定这个凭据能做什么。
- 脚本与 CI 优先用环境变量：github.com 用 `GH_TOKEN` / `GITHUB_TOKEN`，GitHub Enterprise Server 用 `GH_ENTERPRISE_TOKEN`。在 GitHub Actions 里可把内置的 `github.token` 传给 `GH_TOKEN`。
- GitHub 建议尽可能用 Fine-grained PAT 代替 Classic PAT；只有细粒度令牌够不到目标资源时才用经典令牌。

关于令牌前缀、设备授权流程、scope、有效期、凭据存储以及 SSH 与 HTTPS 的区别，详见[认证与令牌](/zh-CN/guide/authentication)。

::: tip 延伸阅读
- `gh auth login` 手册：<https://cli.github.com/manual/gh_auth_login>
- 管理个人访问令牌：<https://docs.github.com/zh/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens>
- OAuth scopes：<https://docs.github.com/zh/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps>
:::

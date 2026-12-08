# 认证与令牌

## 典型流程：先登录，再给脚本配置凭据

```bash
# 日常终端使用：浏览器交互式登录
gh auth login
gh auth status

# 脚本使用限定范围的令牌（不同平台写法不同）
gh auth login --with-token < token.txt     # macOS / Linux
export GH_TOKEN="$(cat token.txt)"
```

## 浏览器登录生成的是什么

`gh auth login` 不会生成 SSH Key，也不会索要 GitHub 用户密码。浏览器登录流程签发的是一个 **GitHub OAuth App 访问令牌**，由 `gh` 保存在本机并代表你使用。

本页说明这个令牌到底是什么、它与个人访问令牌有何区别、scope 意味着什么，以及凭据保存在哪里。

## 浏览器登录生成的是什么

一次典型的交互式登录如下：

```text
gh auth login
? Where do you use GitHub? GitHub.com
? What is your preferred protocol for Git operations? HTTPS
? Authenticate Git with your GitHub credentials? Yes
? How would you like to authenticate GitHub CLI? Login with a web browser

! First copy your one-time code: XXXX-XXXX
Press Enter to open github.com in your browser...
```

在浏览器里登录 GitHub、输入一次性验证码并确认授权后，GitHub 就会向 GitHub CLI 发放访问令牌。

这个令牌通常以 `gho_` 开头，这是 OAuth App 用户访问令牌的前缀：

```text
gho_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

因此，浏览器登录方式得到的是 **OAuth 访问令牌**，既不是 Fine-grained PAT，也不是 SSH 私钥。

## Token 类型与前缀

GitHub 的多种令牌并不是同一种东西，前缀可以帮你快速识别：

| Token 类型 | 常见前缀 | 说明 |
|-----------|---------|------|
| Personal Access Token (classic) | `ghp_` | 用户创建的传统个人访问令牌 |
| Fine-grained PAT | `github_pat_` | 限定到单一所有者与指定仓库的个人访问令牌 |
| OAuth App 用户访问令牌 | `gho_` | OAuth App 代表用户获得的令牌 |
| GitHub App 用户访问令牌 | `ghu_` | GitHub App 代表用户获得的令牌 |
| GitHub App 安装访问令牌 | `ghs_` | 发放给 GitHub App 安装的令牌 |
| GitHub App 刷新令牌 | `ghr_` | 用于刷新 GitHub App 用户令牌 |

它们都能访问 GitHub API，但授权机制与权限模型不同。尤其要区分：

- `gho_`：OAuth App 获得了用户授权。
- `ghp_`：用户创建的传统 PAT。
- `github_pat_`：用户创建的细粒度 PAT。

## 令牌是如何签发的

设备授权流程可以理解为以下几步：

1. GitHub CLI 使用 GitHub 官方注册的 OAuth App，向 GitHub 的 OAuth 服务申请设备验证码。
2. 你在浏览器里登录 GitHub，输入一次性验证码。
3. 你确认授权 GitHub CLI。
4. GitHub 验证授权，向 CLI 发放访问令牌。
5. GitHub CLI 保存令牌，供后续命令使用。

你并没有把 GitHub 密码交给 `gh`，而是授权 GitHub 的 OAuth 应用代表你访问资源。之后 `gh` 可以用这个令牌调用 REST API、GraphQL API 等服务：

```bash
gh api user               # 当前认证用户
gh api repos/OWNER/REPO   # 指定仓库信息
gh api user/repos         # 当前用户有权访问的仓库
```

## Scope 是上限，不是实际权限

OAuth 令牌携带 scope，例如：

```text
Token scopes: 'delete_repo', 'gist', 'read:org', 'repo', 'workflow'
```

像 `gh api user` 这样的调用只需要基本身份认证，而访问私有仓库则需要相应的仓库访问权限。

Scope 只是授权范围的**上限**，并不代表你一定能够操作所有仓库。实际权限还受仓库角色、组织策略、SAML SSO 等因素限制：即使令牌带有 `repo`，你的账号无权访问的仓库依然会被拒绝。

可以用 `gh auth login -s <scope>` 为浏览器登录流程追加 scope。

## 令牌会不会过期

普通执行 `gh auth login`，在默认非过期凭据模式下通常得到长期有效的 OAuth 令牌：不会在几个小时后自动失效，可以持续使用，但泄露后会一直可用，直到你撤销授权。

较新版本的 GitHub CLI 支持主动请求可过期凭据：

```bash
gh auth login --expiring
```

要点：

- Access Token 短期有效，`gh` 会在需要时自动刷新。
- `--expiring` 是**请求偏好，不保证一定生效**：是否签发过期凭据取决于主机与 OAuth App 配置；GitHub Enterprise Server 需要 3.23 或更高版本。
- 配置了过期凭据的主机即使不加该参数也可能签发过期令牌；如果确实需要非过期令牌，可显式使用 `--expiring=false`。
- 用于 Git 操作时建议 git 2.46 或更新版本，避免凭据辅助工具缓存并复用已过期的令牌。

请以当前版本的 `gh auth login --help` 为准。

## 令牌保存在哪里

`gh` 优先使用操作系统的安全凭据存储：

| 操作系统 | 常见凭据存储 |
|---------|-------------|
| Windows | Windows Credential Manager |
| Linux | Secret Service / GNOME Keyring 等 |
| macOS | macOS Keychain |

如果找不到可用的凭据存储，`gh` 会回退到明文配置文件。可用 `gh auth status` 查看当前账号与保存位置。

`gh auth token` 会直接输出完整令牌，不要随意截图、复制到公开网站或提交到 Git 仓库。

## 浏览器登录与 `--with-token` 的区别

| 对比 | 浏览器登录 | `--with-token` |
|------|-----------|----------------|
| 命令 | `gh auth login` | `gh auth login --with-token < token.txt` |
| Token 来源 | GitHub OAuth 授权服务 | 用户提前创建 |
| Token 类型 | OAuth 访问令牌 | Personal Access Token (classic) |
| 常见前缀 | `gho_` | `ghp_` |
| 授权方式 | OAuth scopes | PAT scopes |
| 自动刷新 | 可过期凭据模式下支持 | `gh` 不会自动刷新 PAT |

例如：

```bash
gh auth login --with-token < mytoken.txt
```

这里 `gh` 并没有生成令牌，只是读取并保存你提供的令牌。另外，GitHub 建议 Fine-grained PAT 优先通过 `GH_TOKEN` 环境变量使用，而不是通过 `--with-token`。

## SSH Key 与 HTTPS Token 的区别

SSH Key 和令牌解决的是不同问题：

- SSH Key 用于 Git SSH 协议，例如 `git clone git@github.com:OWNER/REPO.git`
- 令牌用于 GitHub API 调用以及基于 HTTPS 的 Git 操作。

当你选择 SSH 作为 Git 协议时，`gh auth login` 可以检测并上传已有的 SSH Key，但 CLI 登录本身仍然是基于令牌的。两者不能混为一谈。

::: tip 延伸阅读
- `gh auth login` 手册：<https://cli.github.com/manual/gh_auth_login>
- OAuth scopes：<https://docs.github.com/zh/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps>
- 管理个人访问令牌：<https://docs.github.com/zh/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens>
:::

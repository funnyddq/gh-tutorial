# 快速开始

本指南用七个日常场景串起完整流程——从空目录到带着 CI 的合并 PR，每个场景都链接到对应的命令详情页。掌握这些就能覆盖日常使用 `gh` 的绝大部分需求。

## 开始前

### 安装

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

### 更新

`gh` 没有内置的升级命令，需要通过包管理器更新：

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

用 `gh --version` 查看版本。

### 登录

```bash
gh auth login          # 浏览器授权；令牌存入系统凭据库
gh auth status         # 确认当前账号
```

脚本与 CI 场景应改用环境变量中的令牌，而不是交互式登录。不同平台的写法不同：

::: code-group

```bash [macOS / Linux]
gh auth login --with-token < token.txt
export GH_TOKEN="$(cat token.txt)"
```

```powershell [Windows PowerShell]
$env:GH_TOKEN = Get-Content token.txt
gh auth login --with-token
```

```bat [Windows CMD]
set /p GH_TOKEN=<token.txt
gh auth login --with-token
```

:::

令牌类型、scope、有效期与存储位置详见[认证与令牌](/zh-CN/guide/authentication)。

## 1. 从零创建一个项目

从空目录开始，最后得到 GitHub 上带首次提交的仓库。

```bash
mkdir my-app && cd my-app
git init
echo "# My App" > README.md
git add README.md && git commit -m "chore: initial commit"

gh repo create my-app --public --source=. --remote=origin --push
```

`--source=.` 使用当前目录，`--remote=origin` 配置远程，`--push` 一步推送首次提交。私有仓库把 `--public` 换成 `--private`。

从模板创建：

```bash
gh repo create my-app --template cli/cli --public --clone
```

更多命令（查看、列表、重命名、同步、删除）：[仓库管理](/zh-CN/guide/repositories)。

## 2. 创建令牌

脚本与 CI 需要一个可撤销、可限定范围的凭据，推荐用 **细粒度个人访问令牌（Fine-grained PAT）**：

1. 打开 <https://github.com/settings/personal-access-tokens/new>。
2. 选择资源所有者和令牌需要的仓库。
3. 只授予必需权限，例如 `Contents: read`、`Issues: write`。
4. 立即复制令牌值——GitHub 不会再显示第二次。

通过环境变量使用，不要把令牌写进仓库里的文件：

::: code-group

```bash [macOS / Linux]
export GH_TOKEN="github_pat_xxx"
gh repo list
```

```powershell [Windows PowerShell]
$env:GH_TOKEN = "github_pat_xxx"
gh repo list
```

```bat [Windows CMD]
set GH_TOKEN=github_pat_xxx
gh repo list
```

:::

`gh` 会自动读取 `GH_TOKEN`。经典 PAT（`ghp_`）也能用，但 scope 更宽；浏览器登录产生的是 OAuth 令牌（`gho_`）。区别详见[认证与令牌](/zh-CN/guide/authentication)。

## 3. 推送本地项目到 GitHub

已经有代码目录，想把它发布出去。

```bash
cd ~/projects/my-app
gh repo create my-app --private --source=. --remote=origin --push
```

如果 GitHub 上已有该仓库，跳过 `repo create`，直接推送：

```bash
git remote add origin https://github.com/your-user/my-app.git
git push -u origin main
```

如果是想克隆别人的项目，看场景 7。

## 4. 处理 Issue

分诊新报告、认领一个，并关联你用来修复的分支。

```bash
gh issue list --label bug --limit 20
gh issue view 42 --comments
gh issue comment 42 --body "在 v1.2 上复现了 —— 我来处理。"
gh issue develop 42 --name fix-login --base main
```

`gh issue develop` 会创建与 Issue 关联的分支，之后的 PR 合并时会自动关闭该 Issue。如果合并后仍需显式关闭：

```bash
gh issue close 42 --comment "已在 #321 修复"
```

更多命令（编辑、转移、锁定、artifact）：[Issue 管理](/zh-CN/guide/issues)。

## 5. 创建与审查 Pull Request

推送分支、创建 PR，以及审查他人的 PR。

```bash
git push -u origin fix-login
gh pr create --fill --reviewer your-teammate --assignee @me
```

`--fill` 复用提交信息作为标题和正文。创建草稿 PR：

```bash
gh pr create --draft --title "修复登录" --body "关闭 #42"
```

审查收到的 PR：

```bash
gh pr list --search "is:open review-requested:@me"
gh pr checkout 321
gh pr diff 321
gh pr review 321 --approve --body "LGTM"
gh pr merge 321 --squash --delete-branch
```

合并前用 `gh pr checks 321 --watch` 等待 CI 完成。更多命令：[Pull Request 管理](/zh-CN/guide/pull-requests)。

## 6. 实现 CI/CD

把工作流文件放进 `.github/workflows/ci.yml`，然后在终端里驱动它。

```bash
gh workflow list
gh workflow run ci.yml -f environment=staging
gh run list --workflow ci.yml
gh run view <run-id> --log-failed
gh run rerun <run-id> --failed
gh run watch <run-id>
```

工作流需要的凭据存为 secret，不要写进 YAML：

::: code-group

```bash [macOS / Linux]
echo "ci-secret-value" | gh secret set DEPLOY_TOKEN
```

```powershell [Windows PowerShell]
"ci-secret-value" | gh secret set DEPLOY_TOKEN
```

```bat [Windows CMD]
echo ci-secret-value | gh secret set DEPLOY_TOKEN
```

:::

CI 通过后用构建产物发布版本：

```bash
git tag v1.0.0 && git push origin v1.0.0
gh release create v1.0.0 --generate-notes ./dist/*.tar.gz
```

### 发布静态站点到 GitHub Pages

GitHub Pages 能把仓库里的静态文件发布成网站。`gh` 没有 `pages` 子命令，用 `gh api` 配置发布源、触发部署并查看状态。

**方式一：GitHub Actions 构建（推荐）**

先加入 `.github/workflows/deploy-pages.yml`：

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
      - id: deployment
        uses: actions/deploy-pages@v4
```

把 Pages 的构建来源设为 workflow，推送文件并手动触发一次：

```bash
gh api -X POST repos/your-user/my-app/pages -f build_type=workflow
git add .github/workflows/deploy-pages.yml
git commit -m "ci: deploy pages" && git push
gh workflow run deploy-pages.yml
```

拿到站点地址并确认构建结果：

```bash
gh api repos/your-user/my-app/pages --jq '.html_url'
gh api repos/your-user/my-app/pages/builds/latest --jq '.status'
```

**方式二：从分支发布**

如果站点已是纯静态文件（例如把 VitePress 的构建产物推到 `gh-pages` 分支），直接从该分支发布，无需 Actions：

```bash
gh api -X POST repos/your-user/my-app/pages \
  -F 'source[branch]=gh-pages' \
  -F 'source[path]=/'
```

默认站点地址是 `https://your-user.github.io/my-app/`，自定义域名在仓库 Settings → Pages 里配置。若返回 422，多半是站点已启用——用 `gh api repos/your-user/my-app/pages` 查看现状，已启用时改用 `-X PATCH` 更新配置。

更多命令（缓存、变量、搜索）：[Actions、密钥与搜索](/zh-CN/guide/actions-secrets-search)和[Release 与 Gist](/zh-CN/guide/releases-gists)。

## 7. 克隆或 Fork 别人的项目

只想用某个项目：

```bash
gh repo clone cli/cli
cd cli
```

想贡献代码，就 Fork 并添加上游仓库为 `upstream`：

```bash
gh repo fork cli/cli --clone --remote
cd cli
git remote -v    # origin = 你的 Fork，upstream = cli/cli

git fetch upstream
git switch -c fix-some-bug upstream/trunk
# ...修改、提交...
git push -u origin fix-some-bug
gh pr create --repo cli/cli --base trunk --head your-user:fix-some-bug
```

完整说明见[Fork 与上游远程](/zh-CN/guide/repositories#fork-与上游远程)。

## 接下来读什么

- [认证与令牌](/zh-CN/guide/authentication) —— 令牌类型、scope、有效期、凭据存储
- [仓库管理](/zh-CN/guide/repositories) —— 克隆、创建、Fork、同步、设置
- [Issue 管理](/zh-CN/guide/issues) —— 创建、分诊、关联分支、artifact
- [Pull Request 管理](/zh-CN/guide/pull-requests) —— 创建、审查、合并、检查
- [Actions、密钥与搜索](/zh-CN/guide/actions-secrets-search) —— 运行、工作流、密钥、搜索
- [参考](/zh-CN/guide/reference) —— 输出格式化、别名、环境变量

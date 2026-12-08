# 仓库管理

## 典型流程：发布一个本地目录

你有一个已完成首次提交的目录，想把它发布到自己的 GitHub 账户下。

```bash
cd ~/projects/my-app
gh repo create my-app --private --source=. --remote=origin --push
gh repo view --web           # 确认发布结果
```

`--source=.` 使用当前目录，`--remote=origin` 配置远程，`--push` 推送首次提交。公开仓库把 `--private` 换成 `--public`。

## 命令速查

```bash
# 克隆仓库（只需 owner/repo，自动补全 URL）
gh repo clone cli/cli
gh repo clone cli/cli -- --depth 1          # 传递 git 参数

# 创建仓库
gh repo create my-repo                       # 私有仓库
gh repo create my-repo --public              # 公开仓库
gh repo create my-repo --clone               # 创建后立即克隆
gh repo create my-repo --template owner/template-repo   # 从模板创建

# 查看仓库信息
gh repo view cli/cli
gh repo view owner/repo --web                # 在浏览器中打开

# Fork 仓库
gh repo fork cli/cli
gh repo fork cli/cli --clone                 # fork 后立即克隆
gh repo fork cli/cli --remote                # 添加 upstream 远程

# 列出当前用户拥有的仓库
gh repo list
gh repo list octocat                          # 列出指定用户的仓库

# 删除仓库
gh repo delete owner/repo --yes

# 重命名仓库
gh repo rename new-name

# 编辑仓库设置（描述、主页、主题、默认分支等）
gh repo edit --description "项目描述"
gh repo edit --add-topic cli,github
gh repo edit --default-branch main

# 归档 / 取消归档仓库
gh repo archive owner/repo --yes
gh repo unarchive owner/repo --yes

# 同步 fork 与上游仓库
gh repo sync owner/repo
gh repo sync owner/repo --branch main --force

# 配置当前目录的默认仓库
gh repo set-default owner/repo

# 管理部署密钥
gh repo deploy-key list
gh repo deploy-key delete <key-id>
```

从本地文件添加部署密钥，主目录路径写法因平台而异：

::: code-group

```bash [macOS / Linux]
gh repo deploy-key add ~/.ssh/id_ed25519.pub --title "CI"
```

```powershell [Windows PowerShell]
gh repo deploy-key add "$HOME\.ssh\id_ed25519.pub" --title "CI"
```

```bat [Windows CMD]
gh repo deploy-key add "%USERPROFILE%\.ssh\id_ed25519.pub" --title "CI"
```

:::

```bash
# 管理 autolink 引用
gh repo autolink list
gh repo autolink create TICKET- "https://example.com/TICKET?query=<num>"        # 字母数字（A-Z/0-9/-）
gh repo autolink create STORY- "https://example.com/STORY?id=<num>" --numeric   # 纯数字
gh repo autolink view <id>
gh repo autolink delete <id>

# 查看 gitignore 模板
gh repo gitignore list
gh repo gitignore view Go

# 查看可用开源许可证
gh repo license list
gh repo license view mit

# 直接读取仓库中的目录/文件（preview）
gh repo read-dir owner/repo path/to/dir
gh repo read-file owner/repo path/to/file.md
```

## Fork 与上游远程

`gh repo fork cli/cli --remote` 会把 `cli/cli`（GitHub CLI 自身的源代码仓库）Fork 到你自己的 GitHub 账户，并在本地 Git 仓库中添加一个指向原始仓库的远程（remote）。这里 `cli/cli` 表示所有者是 `cli`、仓库名是 `cli`；`--remote` 负责添加上游远程。

假设你的 GitHub 用户名是 `your-user`：

```text
cli/cli            # 原始仓库（Upstream）
your-user/cli      # 你的 Fork（Origin）
```

如果当前目录下没有对应的本地仓库，`gh` 通常还会把你的 Fork 克隆到本地。之后查看远程仓库：

```text
origin    https://github.com/your-user/cli.git (fetch)
origin    https://github.com/your-user/cli.git (push)
upstream  https://github.com/cli/cli.git (fetch)
upstream  https://github.com/cli/cli.git (push)
```

| Remote | 指向 | 用途 |
|--------|------|------|
| `origin` | 你的 Fork | 推送自己的修改 |
| `upstream` | 原始仓库 `cli/cli` | 获取上游更新 |

注意：`--remote` 添加的是上游仓库 `upstream`，不是你的 Fork。你的 Fork 通常已经作为 `origin` 配置好了。

### 实际开发示例

假设你想给 GitHub CLI 修复一个 Bug：

```bash
# 第一步：从上游获取最新代码
git fetch upstream

# 第二步：创建功能分支
git switch -c fix-some-bug upstream/trunk

# 第三步：修改代码并提交
git add .
git commit -m "fix: resolve some bug"

# 第四步：推送到自己的 Fork
git push -u origin fix-some-bug

# 第五步：向原始仓库创建 Pull Request
gh pr create \
  --repo cli/cli \
  --base trunk \
  --head your-user:fix-some-bug
```

### `--remote` 与 `--clone` 的区别

| 参数 | 作用 |
|------|------|
| `--remote` | 在本地仓库添加上游 remote |
| `--clone` | 将 Fork 克隆到本地 |
| `--remote --clone` | 克隆 Fork，并添加上游 remote |

```bash
gh repo fork cli/cli --clone --remote
```

::: tip 适用场景
`gh repo fork cli/cli --remote` 适合参与其他人的开源项目：它不仅帮你创建 Fork，还配置好 `origin` 和 `upstream` 两个远程仓库，方便你在自己的 Fork 上开发，同时跟踪原项目的更新。
:::

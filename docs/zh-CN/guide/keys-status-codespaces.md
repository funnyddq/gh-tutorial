# SSH/GPG 密钥、状态与 Codespaces

## 典型流程：从新电脑到云端开发环境

```bash
# 注册 SSH Key，让基于 SSH 的 git 操作可用
gh ssh-key add ~/.ssh/id_ed25519.pub --title "我的笔记本"

# 查看各仓库里与你相关的事项
gh status

# 创建 codespace 并在 VS Code 中打开
gh codespace create --repo cli/cli --branch trunk
gh codespace code

# 转发本地开发端口，用完停止
gh codespace ports forward 3000:3000
gh codespace stop
```

## SSH 与 GPG 密钥

```bash
# 列出 SSH 密钥
gh ssh-key list

# 删除 SSH 密钥
gh ssh-key delete <key-id>

# GPG 密钥
gh gpg-key list
gh gpg-key delete <key-id>
```

从本地文件添加 SSH / GPG 密钥，主目录路径写法因平台而异：

::: code-group

```bash [macOS / Linux]
gh ssh-key add ~/.ssh/id_ed25519.pub
gh ssh-key add ~/.ssh/id_ed25519.pub --title "我的电脑"
gh gpg-key add ~/public-key.asc
```

```powershell [Windows PowerShell]
gh ssh-key add "$HOME\.ssh\id_ed25519.pub"
gh ssh-key add "$HOME\.ssh\id_ed25519.pub" --title "我的电脑"
gh gpg-key add "$HOME\public-key.asc"
```

```bat [Windows CMD]
gh ssh-key add "%USERPROFILE%\.ssh\id_ed25519.pub"
gh ssh-key add "%USERPROFILE%\.ssh\id_ed25519.pub" --title "我的电脑"
gh gpg-key add "%USERPROFILE%\public-key.asc"
```

:::

## 浏览器与状态

```bash
# 在浏览器中打开当前仓库主页
gh browse

# 打开指定资源
gh browse owner/repo
gh browse owner/repo/issues/42
gh browse owner/repo/pulls/321
gh browse owner/repo --branch main         # 打开指定分支
gh browse --commit <sha>                   # 打开指定提交

# 查看与当前仓库相关的 Issue、PR 和通知
gh status
gh status --org my-org                     # 仅报告某组织内的状态
gh status --exclude owner/repo1,owner/repo2   # 排除指定仓库
```

## Codespaces

```bash
# 创建 Codespace
gh codespace create
gh codespace create --repo owner/repo --branch main
gh codespace create --machine standardLinux32gb

# 列出 Codespaces
gh codespace list

# 连接到 Codespace
gh codespace ssh
gh codespace ssh --codespace <name>

# 在浏览器中打开
gh codespace code

# 查看 Codespace 日志
gh codespace logs

# 查看详情 / 编辑配置
gh codespace view --codespace <name>
gh codespace view --json displayName,machineDisplayName,state   # JSON 输出
gh codespace edit --codespace <name> --display-name "my-cs"
gh codespace edit --codespace <name> --machine standardLinux32gb   # 修改硬件规格

# 重建容器
gh codespace rebuild --codespace <name>
gh codespace rebuild --codespace <name> --full   # 完全重建（清除缓存镜像）

# 在本地与 Codespace 之间复制文件
gh codespace cp local-file.txt remote:/workspaces/repo/
gh codespace cp -r local-dir remote:/workspaces/repo/    # 复制目录需 -r
```

在远端展开通配符（`~` 为远端主目录），引号写法在 CMD 中不同：

::: code-group

```bash [macOS / Linux / PowerShell]
gh codespace cp -e 'remote:~/*.go' ./gofiles/
```

```bat [Windows CMD]
gh codespace cp -e "remote:~/*.go" ./gofiles/
```

:::

```bash
# 打开 JupyterLab
gh codespace jupyter --codespace <name>

# 停止 / 删除
gh codespace stop
gh codespace delete --codespace <name>

# 查看端口
gh codespace ports
gh codespace ports forward 3000:4000       # 转发端口
gh codespace ports visibility 3000:public           # 修改端口可见性（public/private/org）
gh codespace ports visibility 80:org 3000:private 8000:public   # 一次修改多个端口
```

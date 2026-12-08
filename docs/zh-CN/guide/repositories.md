# 仓库管理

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

# 参考

## 典型流程：给脚本准备结构化输出

```bash
# 用 jq 提取字段（无需本地安装 jq）
gh pr list --json number,title --jq '.[] | "\(.number): \(.title)"'

# 用 Go 模板渲染表格
gh pr list --json number,title,headRefName --template \
  '{{range .}}{{tablerow (printf "#%v" .number) .title .headRefName}}{{end}}'

# 自动化场景中禁用交互提示
export GH_PROMPT_DISABLED=1
gh pr create --title "自动生成 PR" --body "由 CI 创建"
```

## 其他命令

生成 shell 补全脚本（命令因 shell 而异）：

::: code-group

```bash [Bash]
gh completion -s bash > ~/.bash_completion
```

```bash [Zsh]
gh completion -s zsh > ~/.zshrc
```

```powershell [PowerShell]
gh completion -s powershell | Out-String | Invoke-Expression
```

:::

查看第三方许可证、预览实验性功能：

```bash
# 查看第三方许可证
gh licenses

# 预览实验性功能
gh preview --help
gh preview prompter           # 实验性交互式提示器（不指定类型则运行全部）
gh preview prompter select   # 类型：select / multi-select / input / password / confirm / markdown-editor 等
```

## 帮助主题

gh 内置了多个帮助主题，可通过 `gh help <topic>` 查看：

```bash
gh help reference        # 所有命令的完整参考
gh help environment      # 环境变量说明
gh help formatting       # --json / --jq / --template 输出格式说明
gh help exit-codes       # 退出码说明
gh help actions          # GitHub Actions 使用说明
gh help mintty           # 在 MinTTY 中使用 gh 的说明
gh help telemetry        # 遥测数据说明
gh help accessibility    # 无障碍体验说明
```

### 退出码

| 退出码 | 含义 |
|-------|------|
| 0 | 命令成功执行 |
| 1 | 命令因错误失败 |
| 2 | 命令运行中被取消 |
| 4 | 命令需要认证但未提供 |

> 部分命令可能有额外的退出码，依赖退出码控制脚本行为时建议查阅具体命令文档。

### 输出格式化（--jq / --template）

`--json` 输出原始 JSON，`--jq` 用 jq 表达式提取字段（无需本地安装 jq），`--template` 用 Go 模板自定义输出。

```bash
# 用 jq 提取并二次处理
gh issue list --json number,title,labels --jq \
  'map(select((.labels | length) > 0)) | map(.labels = (.labels | map(.name)))'

# 用 Go 模板输出表格
gh pr list --json number,title,headRefName,updatedAt --template \
  '{{range .}}{{tablerow (printf "#%v" .number) .title .headRefName (timeago .updatedAt)}}{{end}}'

# 渲染终端超链接
gh issue list --json title,url --template '{{range .}}{{hyperlink .url .title}}{{"\n"}}{{end}}'
```

`--template` 提供的内置函数包括：`autocolor`、`color`、`join`、`pluck`、`tablerow`、`tablerender`、`timeago`、`timefmt`、`truncate`、`hyperlink`，以及 Sprig 模板库函数（如 `contains`、`hasPrefix`、`hasSuffix`、`regexMatch`）。

## 常用技巧

### 通用参数

```bash
# 指定仓库（无需 cd 到仓库目录）
gh pr list --repo cli/cli

# 查看 JSON 原始输出
gh pr view 321 --json number,title,state,url

# 配合 --jq 提取字段
gh pr list --json title,author --jq '.[] | .title'

# 使用模板输出
gh issue list --template '{{.number}}: {{.title}}'
```

脚本中使用的非交互模式（语法因平台而异）：

::: code-group

```bash [macOS / Linux]
GH_PROMPT_DISABLED=1 gh pr create --title "x" --body "y"
# 或让 stdin 保持非交互
gh pr create --title "x" --body "y" </dev/null
```

```powershell [Windows PowerShell]
$env:GH_PROMPT_DISABLED = 1
gh pr create --title "x" --body "y"
```

```bat [Windows CMD]
set GH_PROMPT_DISABLED=1
gh pr create --title "x" --body "y"
```

:::

### 常用环境变量

| 变量 | 说明 |
|------|------|
| `GH_TOKEN` / `GITHUB_TOKEN` | github.com 的认证 token（按此优先级） |
| `GH_ENTERPRISE_TOKEN` / `GITHUB_ENTERPRISE_TOKEN` | GitHub Enterprise Server 的认证 token |
| `GH_HOST` | 未指定主机时的默认 GitHub 主机名 |
| `GH_REPO` | 以 `[HOST/]OWNER/REPO` 格式指定操作目标仓库 |
| `GH_EDITOR` / `GIT_EDITOR` / `VISUAL` / `EDITOR` | 文本编辑器（按此优先级） |
| `GH_BROWSER` / `BROWSER` | 打开链接使用的浏览器（按此优先级） |
| `GH_PAGER` / `PAGER` | 终端分页器（按此优先级） |
| `GH_DEBUG` | 设为真值开启 verbose 输出；设为 `api` 额外记录 HTTP 流量 |
| `GH_PROMPT_DISABLED` | 设为真值禁用交互式提示 |
| `GH_FORCE_TTY` | 强制终端样式输出（即使输出被重定向） |
| `GH_CONFIG_DIR` | gh 配置文件的存储目录 |
| `GH_EXTENSION` | gh 调用扩展时自动设为 `1`，供扩展判断运行方式 |
| `GH_PATH` | 指定 gh 可执行文件路径 |
| `GH_NO_UPDATE_NOTIFIER` | 禁用 gh 更新通知 |
| `GH_NO_EXTENSION_UPDATE_NOTIFIER` | 禁用扩展更新通知 |
| `GH_COLOR_LABELS` | 在支持 truecolor 的终端以 RGB 色显示标签 |
| `GH_MDWIDTH` | Markdown 渲染换行的最大宽度 |
| `GH_TELEMETRY` | 设为 `log` 打印遥测、`false`/`0` 禁用遥测 |
| `DO_NOT_TRACK` | 设为 `true`/`1` 禁用遥测 |
| `GH_SPINNER_DISABLED` | 用文本进度指示替代动画 |
| `NO_COLOR` | 禁用 ANSI 颜色输出 |
| `CLICOLOR` / `CLICOLOR_FORCE` | 控制颜色输出的开关/强制 |
| `GLAMOUR_STYLE` | Markdown 渲染样式 |

### 实用组合示例

```bash
# 一键创建 PR 并请求审查
gh pr create --fill --reviewer octocat --assignee @me

# 查看所有失败的 Actions 运行
gh run list --status failure

# 搜索并批量查看 PR
gh pr list --search "is:pr is:open draft:true"

# 获取组织下所有仓库名
gh repo list my-org --limit 1000 --json name --jq '.[].name'
```

## 参考链接

- 官方手册：<https://cli.github.com/manual>
- GitHub CLI 仓库：<https://github.com/cli/cli>
- 环境变量说明：`gh help environment`
- 完整命令参考：`gh help reference`

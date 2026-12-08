# 产物证明、事件与 Copilot

## 典型流程：验证下载产物

```bash
# 确认构建产物来自预期仓库且未被篡改
gh attestation verify ./dist/app.tar.gz --repo your-user/my-app

# 让 Copilot 总结近期工作（用 -- 避免 gh 拦截参数）
gh copilot -p "总结本周的提交" --allow-tool 'shell(git)'
gh copilot -- --help
```

## 产物证明

下载并验证构建产物的 provenance 证明。别名 `gh at`。

```bash
# 验证产物的完整性
gh attestation verify <artifact-file> --repo owner/repo
gh attestation verify ./dist/*.tar.gz --owner org-name

# 下载产物的证明信息（供离线验证）
gh attestation download <artifact-file> --repo owner/repo

# 输出 trusted_root.jsonl 内容（用于离线验证）
gh attestation trusted-root
```

## 事件监听

以流式方式监听 GitHub 资源上的事件（preview），而不是轮询。监听开始前发生的变化不会上报。

```bash
# 监听某个资源的事件
gh event listen <resource>

# 管理事件订阅
gh event subscription list
gh event subscription create --resource <resource-url> --event <event-type>
gh event subscription view <id>
gh event subscription delete <id>
```

## Agent Skills 与 Agent Tasks

### Skills（preview）

安装和管理 GitHub 仓库中的 agent skills。别名 `gh skills`。

```bash
# 搜索 skill
gh skill search terraform

# 安装 skill
gh skill install github/awesome-copilot documentation-writer

# 预览（安装前查看）
gh skill preview github/awesome-copilot documentation-writer

# 列出已安装的 skill
gh skill list

# 更新 skill
gh skill update --all
gh skill update --dry-run          # 只报告可用的更新

# 校验并发布 skill
gh skill publish --dry-run
```

### Agent Tasks（preview）

与 GitHub 上的 agent 任务交互。别名 `gh agent-tasks` / `gh agent` / `gh agents`。

```bash
# 创建 agent 任务
gh agent-task create "Improve the performance of the pipeline"

# 列出最近的 agent 任务
gh agent-task list

# 查看任务详情（按 PR 编号或 session ID）
gh agent-task view 123
gh agent-task view 12345abc-12345-12345-12345-12345abc
```

任务可通过 PR 编号、session ID 或 URL 指定。

## Copilot CLI

通过 `gh` 运行 GitHub Copilot CLI（preview）。若未安装会自动下载，也可用 `--remove` 移除。

```bash
# 下载并运行 Copilot CLI
gh copilot

# 运行并传入提示词
gh copilot -p "Summarize this week's commits" --allow-tool 'shell(git)'

# 查看 Copilot 帮助（用 -- 防止 gh 拦截参数）
gh copilot -- --help

# 移除通过 gh 下载的 Copilot CLI
gh copilot --remove
```

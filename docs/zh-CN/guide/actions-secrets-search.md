# Actions、密钥与搜索

## 典型流程：排查一次失败的部署

推送到 `main` 后 CI 挂了。你找到失败的运行、只看失败作业的日志、重跑这些作业，然后确认修复。

```bash
# 找出失败的运行
gh run list --branch main --status failure --limit 10

# 只查看失败作业的日志
gh run view 48066893315 --log-failed

# 只重跑失败的作业，然后观察
gh run rerun 48066893315 --failed
gh run watch 48066893315
```

工作流需要凭据时，把它存为 secret，不要写进 YAML：

```bash
gh secret set DEPLOY_TOKEN --body "token-value"
gh run view 48066893315 --log-failed   # 验证运行能读取到
```

## GitHub Actions

### 工作流运行（run）

```bash
# 查看最近的运行
gh run list
gh run list --workflow build.yml          # 按工作流筛选
gh run list --branch main                 # 按分支筛选
gh run list --status failure              # 按状态筛选

# 查看运行详情
gh run view <run-id>
gh run view <run-id> --log                # 查看日志
gh run view <run-id> --job 123            # 查看指定作业

# 只查看失败作业的日志
gh run view <run-id> --log-failed

# 下载运行产生的 artifact
gh run download <run-id>
gh run download <run-id> --dir ./artifacts
gh run download <run-id> --name artifact-name

# 重新运行
gh run rerun <run-id>
gh run rerun <run-id> --failed            # 只重跑失败的作业

# 取消 / 删除运行
gh run cancel <run-id>
gh run delete <run-id>

# 等待运行完成
gh run watch <run-id>
```

### 工作流定义（workflow）

```bash
# 列出工作流
gh workflow list

# 查看工作流
gh workflow view build.yml

# 手动触发工作流
gh workflow run build.yml
gh workflow run build.yml -f param1=value1 -f param2=value2   # 传入输入参数

# 启用 / 停用工作流
gh workflow enable build.yml
gh workflow disable build.yml
```

### 缓存（cache）

```bash
# 列出缓存
gh cache list

# 删除缓存
gh cache delete <cache-id>
gh cache delete --all
```

## 密钥与变量

```bash
# 列出仓库密钥
gh secret list

# 设置密钥
gh secret set API_KEY
gh secret set API_KEY --body "secret-value"         # 直接传值
gh secret set API_KEY --env production              # 环境级密钥
gh secret set API_KEY --org my-org                  # 组织级密钥
```

通过管道从标准输入读取（不同平台写法不同）：

::: code-group

```bash [macOS / Linux]
echo "secret-value" | gh secret set API_KEY
```

```powershell [Windows PowerShell]
"secret-value" | gh secret set API_KEY
```

```bat [Windows CMD]
echo secret-value | gh secret set API_KEY
```

:::

```bash
# 删除密钥
gh secret delete API_KEY

# 变量（不加密，供 Actions 使用）
gh variable list
gh variable set MY_VAR --body "value"
gh variable get MY_VAR
gh variable delete MY_VAR
```

## 搜索

在终端里搜索仓库、Issue、PR、代码和提交：

```bash
# 搜索仓库：star 数超过 1000 的 Python 项目
gh search repos "language:python stars:>1000"
gh search repos "topic:cli"

# 搜索 Issue
gh search issues "bug"
gh search issues "label:bug repo:cli/cli"

# 搜索 PR
gh search prs "fix"
gh search prs "is:open author:octocat"

# 搜索代码 / 提交
gh search code "class Foo"
gh search commits "fix typo"

# 限制数量并格式化输出
gh search repos "topic:cli" --limit 20 --json fullName,stargazersCount
```

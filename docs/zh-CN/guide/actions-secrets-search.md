# Actions、密钥与搜索

## GitHub Actions

### 工作流运行（run）

```bash
# 查看最近的运行记录
gh run list
gh run list --workflow build.yml          # 按工作流筛选
gh run list --branch main                 # 按分支筛选
gh run list --status failure              # 按状态筛选

# 查看运行详情
gh run view <run-id>
gh run view <run-id> --log                # 查看日志
gh run view <run-id> --job 123            # 查看特定 job

# 查看日志（失败时仅显示失败日志）
gh run view <run-id> --log-failed

# 下载运行产生的工件（artifact）
gh run download <run-id>
gh run download <run-id> --dir ./artifacts
gh run download <run-id> --name artifact-name

# 重新运行
gh run rerun <run-id>
gh run rerun <run-id> --failed            # 只重跑失败的任务

# 取消 / 删除运行
gh run cancel <run-id>
gh run delete <run-id>

# 实时监视一次运行直到完成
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
gh workflow run build.yml -f param1=value1 -f param2=value2   # 传参

# 启用 / 禁用工作流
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

通过管道从 stdin 读取值（语法因平台而异）：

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

# 变量（非加密，用于 Actions）
gh variable list
gh variable set MY_VAR --body "value"
gh variable get MY_VAR
gh variable delete MY_VAR
```

## 搜索

```bash
# 搜索仓库
gh search repos "language:python stars:>1000"
gh search repos "topic:cli"

# 搜索 Issue
gh search issues "bug"
gh search issues "label:bug repo:cli/cli"

# 搜索 PR
gh search prs "fix"
gh search prs "is:open author:octocat"

# 搜索代码
gh search code "class Foo"

# 搜索提交
gh search commits "fix typo"

# 限制结果数量与输出格式
gh search repos "topic:cli" --limit 20 --json fullName,stargazersCount
```

# API 调用

## 典型流程：用 API 查询与创建

读取单个字段、翻页列出 Issue，再创建一条 Issue——全部复用当前登录凭据。

```bash
# 读取仓库的 star 数
gh api repos/cli/cli --jq '.stargazers_count'

# 翻页列出所有 Issue 标题
gh api --paginate "repos/cli/cli/issues?state=all" --jq '.[].title'

# 通过 REST 创建 Issue，再用 GraphQL 确认身份
gh api repos/cli/cli/issues --method POST \
  -f title="Bug：登录失败" -f body="复现步骤……"
gh api graphql -f query='{ viewer { login } }'
```

## 命令速查

```bash
# 直接调用 GitHub REST API
gh api repos/cli/cli
gh api /user
gh api repos/cli/cli/issues

# 带查询参数
gh api "search/repositories?q=cli&sort=stars"

# 使用 --jq 提取 JSON 字段
gh api repos/cli/cli --jq '.stargazers_count'

# 遍历分页结果
gh api --paginate repos/cli/cli/issues?state=all --jq '.[].title'

# 发送 POST 请求
gh api repos/cli/cli/issues --method POST \
  --field title="API 创建的 issue" --field body="内容"

# 调用 GraphQL
gh api graphql -f query='{ viewer { login } }'

# 使用自定义请求头
gh api /user -H "Accept: application/vnd.github+json"
```

::: tip 说明
`gh api` 默认使用当前登录的凭证进行认证，并自动处理 REST 的 `GET` / `POST` / `PATCH` / `DELETE` 等方法；GraphQL 请求需以 `gh api graphql` 形式发起。
:::

# API 调用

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

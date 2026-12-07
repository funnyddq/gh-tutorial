# API Calls

```bash
# Call the GitHub REST API directly
gh api repos/cli/cli
gh api /user
gh api repos/cli/cli/issues

# With query parameters
gh api "search/repositories?q=cli&sort=stars"

# Extract JSON fields with --jq
gh api repos/cli/cli --jq '.stargazers_count'

# Iterate over paginated results
gh api --paginate repos/cli/cli/issues?state=all --jq '.[].title'

# Send a POST request
gh api repos/cli/cli/issues --method POST \
  --field title="Issue created via API" --field body="Content"

# Call GraphQL
gh api graphql -f query='{ viewer { login } }'

# Use a custom header
gh api /user -H "Accept: application/vnd.github+json"
```

::: tip Note
`gh api` authenticates with your current login credentials and handles REST methods such as `GET` / `POST` / `PATCH` / `DELETE` automatically. GraphQL requests must be made via `gh api graphql`.
:::

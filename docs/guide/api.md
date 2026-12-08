# API Calls

## Typical workflow: query and post with the API

Read a value, page through a list, then create an issue — all authenticated with your current login.

```bash
# Read a single field from a repository
gh api repos/cli/cli --jq '.stargazers_count'

# Page through every issue title
gh api --paginate "repos/cli/cli/issues?state=all" --jq '.[].title'

# Create an issue via REST, then confirm with GraphQL
gh api repos/cli/cli/issues --method POST \
  -f title="Bug: login fails" -f body="Steps to reproduce..."
gh api graphql -f query='{ viewer { login } }'
```

## Command reference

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

# Actions, Secrets & Search

## GitHub Actions

### Workflow Runs (run)

```bash
# View recent runs
gh run list
gh run list --workflow build.yml          # filter by workflow
gh run list --branch main                 # filter by branch
gh run list --status failure              # filter by status

# View run details
gh run view <run-id>
gh run view <run-id> --log                # view logs
gh run view <run-id> --job 123            # view a specific job

# View logs (only failed logs on failure)
gh run view <run-id> --log-failed

# Download artifacts produced by a run
gh run download <run-id>
gh run download <run-id> --dir ./artifacts
gh run download <run-id> --name artifact-name

# Re-run
gh run rerun <run-id>
gh run rerun <run-id> --failed            # re-run only failed jobs

# Cancel / delete a run
gh run cancel <run-id>
gh run delete <run-id>

# Watch a run until it completes
gh run watch <run-id>
```

### Workflow Definitions (workflow)

```bash
# List workflows
gh workflow list

# View a workflow
gh workflow view build.yml

# Manually trigger a workflow
gh workflow run build.yml
gh workflow run build.yml -f param1=value1 -f param2=value2   # pass inputs

# Enable / disable a workflow
gh workflow enable build.yml
gh workflow disable build.yml
```

### Caches (cache)

```bash
# List caches
gh cache list

# Delete a cache
gh cache delete <cache-id>
gh cache delete --all
```

## Secrets & Variables

```bash
# List repository secrets
gh secret list

# Set a secret
gh secret set API_KEY
gh secret set API_KEY --body "secret-value"         # pass the value directly
gh secret set API_KEY --env production              # environment-level secret
gh secret set API_KEY --org my-org                  # organization-level secret
```

Read the value from stdin via a pipe (syntax differs by platform):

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
# Delete a secret
gh secret delete API_KEY

# Variables (unencrypted, for Actions)
gh variable list
gh variable set MY_VAR --body "value"
gh variable get MY_VAR
gh variable delete MY_VAR
```

## Search

```bash
# Search repositories
gh search repos "language:python stars:>1000"
gh search repos "topic:cli"

# Search issues
gh search issues "bug"
gh search issues "label:bug repo:cli/cli"

# Search PRs
gh search prs "fix"
gh search prs "is:open author:octocat"

# Search code
gh search code "class Foo"

# Search commits
gh search commits "fix typo"

# Limit the count and format output
gh search repos "topic:cli" --limit 20 --json fullName,stargazersCount
```

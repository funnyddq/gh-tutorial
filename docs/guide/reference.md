# Reference

## Other Commands

Generate a shell completion script (command differs by shell):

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

View third-party licenses and preview experimental features:

```bash
# View third-party licenses
gh licenses

# Preview experimental features
gh preview --help
gh preview prompter           # experimental interactive prompter (runs all types if none specified)
gh preview prompter select   # types: select / multi-select / input / password / confirm / markdown-editor, etc.
```

## Help Topics

gh ships several help topics that can be viewed with `gh help <topic>`:

```bash
gh help reference        # full reference for all commands
gh help environment      # environment variable docs
gh help formatting       # --json / --jq / --template output format docs
gh help exit-codes       # exit code docs
gh help actions          # GitHub Actions docs
gh help mintty           # using gh in MinTTY
gh help telemetry        # telemetry docs
gh help accessibility    # accessibility docs
```

### Exit Codes

| Code | Meaning |
|------|---------|
| 0 | The command completed successfully |
| 1 | The command failed due to an error |
| 2 | The command was cancelled while running |
| 4 | The command required authentication but none was provided |

> Some commands may use additional exit codes. Consult the specific command's docs if your script depends on exit codes.

### Output Formatting (--jq / --template)

`--json` prints raw JSON, `--jq` extracts fields with a jq expression (no local jq needed), and `--template` customizes output with a Go template.

```bash
# Extract and post-process with jq
gh issue list --json number,title,labels --jq \
  'map(select((.labels | length) > 0)) | map(.labels = (.labels | map(.name)))'

# Render a table with a Go template
gh pr list --json number,title,headRefName,updatedAt --template \
  '{{range .}}{{tablerow (printf "#%v" .number) .title .headRefName (timeago .updatedAt)}}{{end}}'

# Render terminal hyperlinks
gh issue list --json title,url --template '{{range .}}{{hyperlink .url .title}}{{"\n"}}{{end}}'
```

Built-in `--template` functions include: `autocolor`, `color`, `join`, `pluck`, `tablerow`, `tablerender`, `timeago`, `timefmt`, `truncate`, `hyperlink`, plus the Sprig template library functions (such as `contains`, `hasPrefix`, `hasSuffix`, `regexMatch`).

## Tips

### Common Flags

```bash
# Specify a repository (no need to cd into the repo directory)
gh pr list --repo cli/cli

# View raw JSON output
gh pr view 321 --json number,title,state,url

# Extract fields with --jq
gh pr list --json title,author --jq '.[] | .title'

# Use template output
gh issue list --template '{{.number}}: {{.title}}'
```

Non-interactive mode for scripts (syntax differs by platform):

::: code-group

```bash [macOS / Linux]
GH_PROMPT_DISABLED=1 gh pr create --title "x" --body "y"
# or keep stdin non-interactive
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

### Common Environment Variables

| Variable | Description |
|----------|-------------|
| `GH_TOKEN` / `GITHUB_TOKEN` | Auth token for github.com (in this order of precedence) |
| `GH_ENTERPRISE_TOKEN` / `GITHUB_ENTERPRISE_TOKEN` | Auth token for GitHub Enterprise Server |
| `GH_HOST` | Default GitHub hostname when no host is specified |
| `GH_REPO` | Target repository in `[HOST/]OWNER/REPO` format |
| `GH_EDITOR` / `GIT_EDITOR` / `VISUAL` / `EDITOR` | Text editor (in this order of precedence) |
| `GH_BROWSER` / `BROWSER` | Browser used to open links (in this order of precedence) |
| `GH_PAGER` / `PAGER` | Terminal pager (in this order of precedence) |
| `GH_DEBUG` | Set to a truthy value for verbose output; `api` additionally logs HTTP traffic |
| `GH_PROMPT_DISABLED` | Set to a truthy value to disable interactive prompts |
| `GH_FORCE_TTY` | Force terminal-style output even when redirected |
| `GH_CONFIG_DIR` | Directory where gh config files are stored |
| `GH_EXTENSION` | Automatically set to `1` when gh invokes an extension |
| `GH_PATH` | Path to the gh executable |
| `GH_NO_UPDATE_NOTIFIER` | Disable gh update notifications |
| `GH_NO_EXTENSION_UPDATE_NOTIFIER` | Disable extension update notifications |
| `GH_COLOR_LABELS` | Show labels in RGB color on truecolor terminals |
| `GH_MDWIDTH` | Maximum width for Markdown rendering line breaks |
| `GH_TELEMETRY` | Set to `log` to print telemetry, `false`/`0` to disable |
| `DO_NOT_TRACK` | Set to `true`/`1` to disable telemetry |
| `GH_SPINNER_DISABLED` | Replace the spinner animation with text progress |
| `NO_COLOR` | Disable ANSI color output |
| `CLICOLOR` / `CLICOLOR_FORCE` | Control color output on/off/force |
| `GLAMOUR_STYLE` | Markdown rendering style |

### Useful Combinations

```bash
# Create a PR and request review in one go
gh pr create --fill --reviewer octocat --assignee @me

# View all failed Actions runs
gh run list --status failure

# Search and batch-view PRs
gh pr list --search "is:pr is:open draft:true"

# Get all repository names under an organization
gh repo list my-org --limit 1000 --json name --jq '.[].name'
```

## Reference Links

- Official manual: <https://cli.github.com/manual>
- GitHub CLI repository: <https://github.com/cli/cli>
- Environment variable docs: `gh help environment`
- Full command reference: `gh help reference`

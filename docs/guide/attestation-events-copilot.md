# Attestation, Events & Copilot

## Typical workflow: verify a downloaded artifact

```bash
# Confirm a build came from the expected repository and was not tampered with
gh attestation verify ./dist/app.tar.gz --repo your-user/my-app

# Ask Copilot to summarize recent work (use -- so gh does not intercept flags)
gh copilot -p "Summarize this week's commits" --allow-tool 'shell(git)'
gh copilot -- --help
```

## Attestation

Download and verify the provenance attestation of build artifacts. Alias `gh at`.

```bash
# Verify artifact integrity
gh attestation verify <artifact-file> --repo owner/repo
gh attestation verify ./dist/*.tar.gz --owner org-name

# Download artifact attestations (for offline verification)
gh attestation download <artifact-file> --repo owner/repo

# Print the trusted_root.jsonl contents (for offline verification)
gh attestation trusted-root
```

## Event Subscriptions

Stream events on GitHub resources (preview) instead of polling. Changes that happen before listening starts are not reported.

```bash
# Listen for events on a resource
gh event listen <resource>

# Manage event subscriptions
gh event subscription list
gh event subscription create --resource <resource-url> --event <event-type>
gh event subscription view <id>
gh event subscription delete <id>
```

## Agent Skills & Agent Tasks

### Skills (preview)

Install and manage agent skills from GitHub repositories. Alias `gh skills`.

```bash
# Search for a skill
gh skill search terraform

# Install a skill
gh skill install github/awesome-copilot documentation-writer

# Preview before installing
gh skill preview github/awesome-copilot documentation-writer

# List installed skills
gh skill list

# Update skills
gh skill update --all
gh skill update --dry-run          # only report available updates

# Validate and publish a skill
gh skill publish --dry-run
```

### Agent Tasks (preview)

Interact with agent tasks on GitHub. Aliases `gh agent-tasks` / `gh agent` / `gh agents`.

```bash
# Create an agent task
gh agent-task create "Improve the performance of the pipeline"

# List recent agent tasks
gh agent-task list

# View task details (by PR number or session ID)
gh agent-task view 123
gh agent-task view 12345abc-12345-12345-12345-12345abc
```

Tasks can be specified by PR number, session ID, or URL.

## Copilot CLI

Run the GitHub Copilot CLI through `gh` (preview). It is downloaded automatically if not installed, and can be removed with `--remove`.

```bash
# Download and run the Copilot CLI
gh copilot

# Run with a prompt
gh copilot -p "Summarize this week's commits" --allow-tool 'shell(git)'

# View Copilot help (use -- to prevent gh from intercepting arguments)
gh copilot -- --help

# Remove the Copilot CLI downloaded through gh
gh copilot --remove
```

# Projects & Rule Sets

## Typical workflow: track an issue on a project board

```bash
# Projects need the additional "project" scope
gh auth refresh -s project

# Create a board and add an existing issue to it
gh project create --owner my-org --title "Q1 Roadmap"
gh project item-add 1 --owner my-org --url https://github.com/your-user/my-app/issues/42

# Check which branch rules apply before pushing
gh ruleset check main --repo your-user/my-app
```

## Project Management

Manage GitHub Projects. The `project` permission scope is required:

```bash
gh auth refresh -s project
```

```bash
# Create a project
gh project create --owner my-org --title "Roadmap"

# List projects
gh project list --owner my-org

# View a project
gh project view 1 --owner my-org
gh project view 1 --owner my-org --web

# Edit / close / copy / delete
gh project edit 1 --owner my-org --title "New title"
gh project close 1 --owner my-org
gh project copy 1 --owner my-org --target-owner target-org
gh project delete 1 --owner my-org

# Field management
gh project field-list 1 --owner my-org
gh project field-create 1 --owner my-org --name "Priority" --data-type TEXT
gh project field-delete 1 --owner my-org --id <field-id>

# Item management
gh project item-list 1 --owner my-org
gh project item-add 1 --owner my-org --url https://github.com/owner/repo/issues/42
gh project item-create 1 --owner my-org --title "Draft item"
gh project item-edit 1 --owner my-org --id <item-id> --field-id <field-id> --text "value"
gh project item-archive 1 --owner my-org --id <item-id>
gh project item-delete 1 --owner my-org --id <item-id>

# Link / unlink repositories or teams
gh project link 1 --owner my-org --repo owner/repo
gh project unlink 1 --owner my-org --repo owner/repo

# Mark as a template
gh project mark-template 1 --owner my-org
```

## Rule Sets

View ruleset information for a repository or organization. Alias `gh rs`.

```bash
# List rule sets
gh ruleset list
gh ruleset list --repo owner/repo

# View ruleset details
gh ruleset view <ruleset-id>
gh ruleset view <ruleset-id> --web

# Check which rules apply to a branch
gh ruleset check branch-name
gh ruleset check main --repo owner/repo
```

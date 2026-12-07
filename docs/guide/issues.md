# Issue Management

```bash
# Create an issue
gh issue create --title "Bug: xxx" --body "Detailed description"

# List issues
gh issue list
gh issue list --state open                    # open / closed / all
gh issue list --label "bug"                   # filter by label
gh issue list --assignee @me                  # assigned to me
gh issue list --author @me                    # created by me
gh issue list --limit 50                      # limit the count

# View issue details
gh issue view 42
gh issue view 42 --web                        # open in the browser
gh issue view 42 --comments                   # show comments

# View issues relevant to the current user
gh issue status

# Close / reopen
gh issue close 42
gh issue reopen 42

# Edit an issue
gh issue edit 42 --title "New title" --body "New body"
gh issue edit 42 --add-label "bug" --remove-label "todo"

# Comment
gh issue comment 42 --body "I'll take this"

# Delete an issue
gh issue delete 42

# Pin / unpin
gh issue pin 42
gh issue unpin 42

# Manage branches linked to an issue
gh issue develop 42 --list                    # list linked branches
gh issue develop 42 --name feature-x --base main   # create and check out a linked branch

# Work with issue artifacts (preview)
gh issue artifact list 42
gh issue artifact list 42 --type link                    # list links only

# Create artifacts (file -> document, URL -> link)
gh issue artifact create 42 signin-plan.md
gh issue artifact create 42 'docs/signin-plan.md#Sign-in plan'   # custom name
gh issue artifact create 42 https://example.com/runbook --name 'OAuth runbook'
gh issue artifact create 42 --body "content" --name "note"        # create a single document from text

# View artifacts
gh issue artifact view 42 2
gh issue artifact view 42 2 --web

# Edit artifacts (rename / replace content / restore a version)
gh issue artifact edit 42 2 --name "New name"
gh issue artifact edit 42 2 --body-file new-content.md
gh issue artifact edit 42 2 --restore-version 5

# Download artifacts
gh issue artifact download 42
gh issue artifact download 42 2 --dir notes
gh issue artifact download 42 2 --output -        # print a single artifact's content

# Delete artifacts
gh issue artifact delete 42 2
gh issue artifact delete 42 2 5 --yes

# Transfer an issue to another repository
gh issue transfer 42 owner/target-repo

# Lock / unlock the conversation
gh issue lock 42
gh issue unlock 42

# Open the issue list in the browser
gh issue list --web
```

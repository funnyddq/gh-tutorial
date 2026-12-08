# Issue Management

## Typical workflow: triage and fix a bug

A user reports a login failure. You find the issue, claim it, create a linked branch, and close it when the fix merges.

```bash
# Find open bug reports assigned to nobody
gh issue list --label bug --state open --limit 20

# Read the report and its discussion
gh issue view 42 --comments

# Acknowledge and claim it
gh issue comment 42 --body "Reproduced on v1.2 — I'll take this."
gh issue edit 42 --add-assignee @me --add-label "in progress"

# Create a branch linked to the issue (default branch as base)
gh issue develop 42 --name fix-login --base main
# ...commit and push; the PR body will reference #42 automatically...

# After the PR merges
gh issue close 42 --comment "Fixed in #321"
```

## Command reference

```bash
# Create an issue
gh issue create --title "Bug: login fails on Safari" --body "Steps to reproduce..."
gh issue create --title "Feature request" --body-file request.md   # body from a file
gh issue create --web                                              # fill in the browser

# List issues
gh issue list
gh issue list --state open                    # open / closed / all
gh issue list --label "bug"                   # filter by label
gh issue list --assignee @me                  # assigned to me
gh issue list --author @me                    # created by me
gh issue list --limit 50                      # limit the count
gh issue list --web                           # open the list in the browser

# View issue details
gh issue view 42
gh issue view 42 --web                        # open in the browser
gh issue view 42 --comments                   # show comments

# View issues relevant to the current user
gh issue status

# Close / reopen
gh issue close 42
gh issue close 42 --comment "Fixed in #321"
gh issue reopen 42

# Edit an issue
gh issue edit 42 --title "New title" --body "New body"
gh issue edit 42 --add-label "bug" --remove-label "todo"
gh issue edit 42 --add-assignee @me

# Comment
gh issue comment 42 --body "I'll take this"
gh issue comment 42 --body-file update.md

# Pin / unpin
gh issue pin 42
gh issue unpin 42

# Manage branches linked to an issue
gh issue develop 42 --list                    # list linked branches
gh issue develop 42 --name feature-x --base main   # create and check out a linked branch

# Transfer an issue to another repository
gh issue transfer 42 owner/target-repo

# Lock / unlock the conversation
gh issue lock 42
gh issue unlock 42

# Delete an issue
gh issue delete 42
```

## Issue artifacts (preview)

Attach a document or link to an issue, then read it back:

```bash
# Create artifacts (file -> document, URL -> link)
gh issue artifact create 42 signin-plan.md
gh issue artifact create 42 'docs/signin-plan.md#Sign-in plan'   # custom name
gh issue artifact create 42 https://example.com/runbook --name 'OAuth runbook'
gh issue artifact create 42 --body "Investigation notes" --name "note"

# List / view
gh issue artifact list 42
gh issue artifact list 42 --type link                    # links only
gh issue artifact view 42 2
gh issue artifact view 42 2 --web

# Edit (rename / replace content / restore a version)
gh issue artifact edit 42 2 --name "New name"
gh issue artifact edit 42 2 --body-file new-content.md
gh issue artifact edit 42 2 --restore-version 5

# Download
gh issue artifact download 42
gh issue artifact download 42 2 --dir notes
gh issue artifact download 42 2 --output -        # print a single artifact's content

# Delete
gh issue artifact delete 42 2
gh issue artifact delete 42 2 5 --yes
```

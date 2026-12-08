# Pull Request Management

## Typical workflow: ship a fix through review

You pushed a branch for issue #42. Now you open a PR, wait for CI, address a review comment, and squash-merge it.

```bash
# Open a PR reusing the commit message; request a review
gh pr create --fill --reviewer your-teammate --assignee @me

# Watch required checks until they finish
gh pr checks 321 --watch

# A reviewer asks for changes: read them and push a fix
gh pr view 321 --comments
# ...commit and push the fix...

# Re-request review and merge
gh pr review 321 --request-changes --body "Please check the edge case"
gh pr ready 321
gh pr merge 321 --squash --delete-branch
```

For a draft PR, use `gh pr create --draft --title "Fix login" --body "Closes #42"`.

## Command reference

```bash
# Create a PR (push the current branch to the remote and open a PR)
gh pr create
gh pr create --title "Fix login crash" --body "Closes #42"
gh pr create --base main --head feature-branch   # specify target and source branches
gh pr create --draft                             # create a draft PR
gh pr create --fill                              # auto-fill title and body
gh pr create --web                               # fill in the browser
gh pr create --reviewer your-teammate --assignee @me

# List PRs
gh pr list
gh pr list --state all
gh pr list --assignee @me
gh pr list --author @me
gh pr list --label "enhancement"
gh pr list --base main
gh pr list --search "is:open review-requested:@me"   # review requests for me

# View a PR
gh pr view 321
gh pr view 321 --comments                        # show comments
gh pr view 321 --web                             # open in the browser

# View PRs relevant to the current user
gh pr status

# Check out a PR's local branch
gh pr checkout 321

# Check out locally and view a PR's diff (without switching branches)
gh pr diff 321

# Edit a PR
gh pr edit 321 --title "New title" --body "New body"
gh pr edit 321 --add-label "enhancement" --remove-label "todo"

# Update the PR branch (merge the latest commits from the base branch)
gh pr update-branch 321

# Review a PR
gh pr review 321 --approve                        # approve
gh pr review 321 --comment --body "Needs changes" # comment
gh pr review 321 --request-changes                # request changes

# Check CI status
gh pr checks 321
gh pr checks 321 --watch                          # watch until complete

# Mark as ready for review (remove draft state)
gh pr ready 321

# Merge a PR
gh pr merge 321                                   # interactively choose a merge method
gh pr merge 321 --merge                           # merge commit
gh pr merge 321 --squash                          # squash merge
gh pr merge 321 --rebase                          # rebase merge
gh pr merge 321 --delete-branch                   # delete branch after merge
gh pr merge --auto --squash 321                   # auto-merge once checks pass

# Comment on a PR
gh pr comment 321 --body "Reviewed"

# Close / reopen / revert
gh pr close 321
gh pr reopen 321
gh pr revert 321

# Lock / unlock the conversation
gh pr lock 321
gh pr unlock 321
```

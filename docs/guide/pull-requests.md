# Pull Request Management

```bash
# Create a PR (push the current branch to the remote and open a PR)
gh pr create
gh pr create --title "Title" --body "Description"
gh pr create --base main --head feature-branch   # specify target and source branches
gh pr create --draft                             # create a draft PR
gh pr create --fill                              # auto-fill title and body
gh pr create --web                               # fill in the browser

# List PRs
gh pr list
gh pr list --state all
gh pr list --assignee @me
gh pr list --author @me
gh pr list --label "enhancement"
gh pr list --base main
gh pr list --search "keyword"                     # search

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

# Merge a PR
gh pr merge 321                                   # interactively choose a merge method
gh pr merge 321 --merge                           # merge commit
gh pr merge 321 --squash                          # squash merge
gh pr merge 321 --rebase                          # rebase merge
gh pr merge 321 --delete-branch                   # delete branch after merge

# Close / reopen a PR
gh pr close 321
gh pr reopen 321

# Lock / unlock the conversation
gh pr lock 321
gh pr unlock 321

# Revert a merged PR
gh pr revert 321

# Mark as ready for review (remove draft state)
gh pr ready 321

# Comment on a PR
gh pr comment 321 --body "Reviewed"

# Check CI status
gh pr checks 321
gh pr checks 321 --watch                          # watch until complete

# Auto-merge once all required PRs are merged
gh pr merge --auto --squash 321
```

# Organizations, Labels & Discussions

## Typical workflow: standardize labels in a new repository

```bash
# See which organizations you belong to
gh org list

# Copy the label scheme from a well-labeled repository
gh label clone cli/cli --force

# Add a project-specific label
gh label create "good first issue" --color "7057ff" --description "Good for newcomers"

# Announce it in Discussions
gh discussion create --category "Announcements" --title "Contributing guide updated" --body "See CONTRIBUTING.md"
```

## Organization Management

```bash
# List organizations the current user belongs to
gh org list

# View organization members (via the API)
gh api orgs/my-org/members --paginate --jq '.[].login'
```

## Label Management

```bash
# List labels
gh label list

# Create a label
gh label create bug --description "Bug" --color "d73a4a"
gh label create "help wanted" --color "008672"

# Edit a label
gh label edit bug --color "ff0000" --description "New description"

# Delete a label
gh label delete bug

# Clone labels to another repository
gh label clone owner/source-repo
gh label clone owner/source-repo --force
```

## Discussion Management

GitHub Discussions commands are currently in preview and may change at any time.

```bash
# Create a discussion
gh discussion create --category "General" --title "Idea" --body "Content"

# List discussions
gh discussion list

# View a discussion
gh discussion view 123
gh discussion view 123 --web

# Edit a discussion
gh discussion edit 123 --title "New title" --body "New body"

# Comment on a discussion (including replies)
gh discussion comment 123 --body "Reply content"

# Specify a repository
gh discussion list --repo owner/repo
```

Discussions can be specified by number or URL, e.g. `123` or `https://github.com/OWNER/REPO/discussions/123`.

# Releases & Gists

## Typical workflow: publish a release from build artifacts

```bash
# Tag the commit and push it
git tag v1.0.0 && git push origin v1.0.0

# Create a release with generated notes and attach the build outputs
gh release create v1.0.0 --generate-notes ./dist/*.tar.gz

# Verify what was published
gh release view v1.0.0 --web

# Share a short diagnostic snippet as a gist
gh gist create debug.log --desc "Login failure log"
```

## Release Management

```bash
# Create a release
gh release create v1.0.0
gh release create v1.0.0 --title "v1.0.0" --notes "Release notes"
gh release create v1.0.0 --notes-file CHANGELOG.md
gh release create v1.0.0 --generate-notes        # auto-generate release notes
gh release create v1.0.0 ./dist/*.tar.gz         # attach asset files
gh release create v1.0.0 --draft                 # draft
gh release create v1.0.0 --prerelease            # prerelease
gh release create v1.0.0 --latest                # mark as latest
gh release create v1.0.0 --target main           # specify target branch/commit

# List releases
gh release list
gh release list --limit 20

# View a release
gh release view v1.0.0
gh release view v1.0.0 --web

# Download release assets
gh release download v1.0.0
gh release download v1.0.0 --pattern "*.tar.gz"
gh release download v1.0.0 --dir ./downloads

# Upload assets to an existing release
gh release upload v1.0.0 ./dist/new-asset.zip

# Edit / delete a release
gh release edit v1.0.0 --title "New title"
gh release delete v1.0.0

# Delete an asset from a release
gh release delete-asset v1.0.0 <asset-name>

# Verify a release and its assets' provenance
gh release verify v1.0.0 --repo owner/repo
gh release verify-asset ./dist/asset.tar.gz --repo owner/repo
```

## Gist Management

```bash
# Create a gist
gh gist create file.txt
gh gist create file1.txt file2.py
gh gist create file.txt --public               # public (private by default)
gh gist create file.txt --desc "Description"

# List gists
gh gist list
gh gist list --public
gh gist list --secret
gh gist list --limit 10

# View a gist
gh gist view <gist-id>
gh gist view <gist-id> --web
gh gist view <gist-id> --files                 # list files

# Edit a gist
gh gist edit <gist-id>
gh gist edit <gist-id> --add new-file.txt      # add a file
gh gist edit <gist-id> --filename old.txt --add new-content.txt   # replace file contents

# Rename a file in a gist
gh gist rename <gist-id> old.txt new.txt

# Delete a gist
gh gist delete <gist-id>

# Clone a gist
gh gist clone <gist-id>
```

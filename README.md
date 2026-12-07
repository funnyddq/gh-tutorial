# gh-tutorial

**Read this in other languages:** **English** | [简体中文](README.zh-CN.md)

GitHub CLI (`gh`) usage guide — a bilingual docs site (Chinese / English), based on **gh v2.106.1**.

Online docs: <https://funnyddq.github.io/gh-tutorial/>

## Content Overview

| Topic | Coverage |
|------|----------|
| Getting Started | Install & update, login & auth |
| Repositories | Create, clone, fork, configure repos |
| Issue | Create, view, manage issues |
| Pull Request | Create, review, merge PRs |
| Releases & Gists | Publish releases, manage gists |
| Orgs, Labels & Discussions | Org management, labels, discussions |
| Projects & Rulesets | Project management, repo rulesets |
| Actions, Secrets & Search | Workflows, secrets & variables, search |
| API Calls | `gh api` usage |
| Aliases, Config & Extensions | alias, config, extension |
| SSH/GPG, Browser, Status & Codespaces | Key management, auth status, Codespaces |
| Attestation, Events & Copilot | attestation, event listeners, Skills/Tasks, copilot |
| Reference | Exit codes, env vars, examples |

## Local Development

```bash
npm install
npm run docs:dev      # dev server (hot reload)
npm run docs:build    # build static site to docs/.vitepress/dist
npm run docs:preview  # preview the build
```

## Directory Structure

- `docs/`: English docs
- `docs/zh-CN/`: Chinese docs
- `docs/.vitepress/config.mts`: site config (i18n, nav, sidebar)
- `.github/workflows/deploy.yml`: GitHub Actions auto-deploy to GitHub Pages

## Deployment

After pushing to `master`, GitHub Actions automatically builds and deploys to GitHub Pages. On first use, set Source to "GitHub Actions" in repo Settings → Pages.

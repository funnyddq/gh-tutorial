# gh-tutorial

GitHub CLI（`gh`）使用指南，双语文档站点（中文 / English），基于 **gh v2.106.1** 整理。

在线文档：<https://<你的GitHub用户名>.github.io/gh-tutorial/>

## 内容概览

覆盖 `gh` 常用命令：安装与更新、登录与认证、仓库、Issue、Pull Request、Release、Gist、组织、标签、Discussion、Projects、规则集、GitHub Actions、密钥与变量、搜索、API 调用、别名与配置、扩展、SSH/GPG、浏览器与状态、Codespaces、产物证明、事件监听、Agent Skills/Tasks、Copilot CLI，以及退出码、环境变量、实用组合示例等。

## 本地运行

```bash
npm install
npm run docs:dev      # 开发服务器（热更新）
npm run docs:build    # 构建静态站点到 docs/.vitepress/dist
npm run docs:preview  # 预览构建结果
```

## 目录结构

- `docs/`：英文文档
- `docs/zh-CN/`：中文文档
- `docs/.vitepress/config.mts`：站点配置（多语言、导航、侧边栏）
- `.github/workflows/deploy.yml`：GitHub Actions 自动部署到 GitHub Pages

## 部署

推送 `main` 分支后，GitHub Actions 会自动构建并部署到 GitHub Pages。首次使用需在仓库 Settings → Pages 中将 Source 设为 “GitHub Actions”。

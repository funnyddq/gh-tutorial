# gh-tutorial

**其他语言版本：** [English](README.md) | **简体中文**

GitHub CLI（`gh`）使用指南，双语文档站点（中文 / English），基于 **gh v2.106.1** 整理。

在线文档：<https://funnyddq.github.io/gh-tutorial/>

## 内容概览

| 主题 | 涵盖内容 |
|------|----------|
| 快速开始 | 安装与更新、登录与认证 |
| 仓库 | 创建、克隆、fork、配置仓库 |
| Issue | 创建、查看、管理 Issue |
| Pull Request | 创建、审查、合并 PR |
| Release 与 Gist | 发布版本、管理代码片段 |
| 组织、标签与 Discussion | 组织管理、标签、讨论 |
| Projects 与规则集 | 项目管理、仓库规则集 |
| Actions、密钥与搜索 | 工作流、密钥与变量、搜索 |
| API 调用 | `gh api` 用法 |
| 别名、配置与扩展 | alias、config、extension |
| SSH/GPG、浏览器与状态、Codespaces | 密钥管理、登录状态、Codespaces |
| 产物证明、事件与 Copilot | attestation、事件监听、Skills/Tasks、copilot |
| 参考 | 退出码、环境变量、组合示例 |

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

推送 `master` 分支后，GitHub Actions 会自动构建并部署到 GitHub Pages。首次使用需在仓库 Settings → Pages 中将 Source 设为 “GitHub Actions”。

import { defineConfig } from 'vitepress'
import { readFileSync } from 'node:fs'
import { execSync } from 'node:child_process'
import { resolve } from 'node:path'

const base = '/gh-tutorial/'
const repo = 'https://github.com/funnyddq/gh-tutorial'

const { version } = JSON.parse(readFileSync(resolve(process.cwd(), 'package.json'), 'utf-8')) as {
  version: string
}
const runNo = process.env.GITHUB_RUN_NUMBER || 'local'
let sha = process.env.GITHUB_SHA || ''
if (!sha) {
  try {
    sha = execSync('git rev-parse HEAD', { stdio: 'pipe' }).toString().trim()
  } catch {
    sha = ''
  }
}
const shortSha = sha.slice(0, 7) || 'dev'
const buildTag =
  runNo === 'local'
    ? `build local (${shortSha})`
    : `build <a href="${repo}/commit/${sha}" target="_blank" rel="noopener">${runNo} (${shortSha})</a>`
const footer = { copyright: `© ${new Date().getFullYear()} funnyddq · v${version} · ${buildTag}` }

export default defineConfig({
  title: 'gh-tutorial',
  description: 'GitHub CLI (gh) tutorial',
  base,

  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      link: '/',
      themeConfig: {
        footer,
        nav: [
          { text: 'Home', link: '/' },
          { text: 'Guide', link: '/guide/getting-started' }
        ],
        sidebar: [
          { text: 'Introduction', link: '/' },
          {
            text: 'Guide',
            items: [
              { text: 'Getting Started', link: '/guide/getting-started' },
              { text: 'Authentication & Tokens', link: '/guide/authentication' },
              { text: 'Repositories', link: '/guide/repositories' },
              { text: 'Issues', link: '/guide/issues' },
              { text: 'Pull Requests', link: '/guide/pull-requests' },
              { text: 'Releases & Gists', link: '/guide/releases-gists' },
              { text: 'Organizations, Labels & Discussions', link: '/guide/orgs-labels-discussions' },
              { text: 'Projects & Rule Sets', link: '/guide/projects-rulesets' },
              { text: 'Actions, Secrets & Search', link: '/guide/actions-secrets-search' },
              { text: 'API Calls', link: '/guide/api' },
              { text: 'Aliases, Config & Extensions', link: '/guide/aliases-config-extensions' },
              { text: 'SSH/GPG, Status & Codespaces', link: '/guide/keys-status-codespaces' },
              { text: 'Attestation, Events & Copilot', link: '/guide/attestation-events-copilot' },
              { text: 'Reference', link: '/guide/reference' }
            ]
          }
        ],
        search: {
          provider: 'local'
        }
      }
    },

    'zh-CN': {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh-CN/',
      themeConfig: {
        footer,
        nav: [
          { text: '首页', link: '/zh-CN/' },
          { text: '指南', link: '/zh-CN/guide/getting-started' }
        ],
        sidebar: [
          { text: '简介', link: '/zh-CN/' },
          {
            text: '指南',
            items: [
              { text: '快速开始', link: '/zh-CN/guide/getting-started' },
              { text: '认证与令牌', link: '/zh-CN/guide/authentication' },
              { text: '仓库管理', link: '/zh-CN/guide/repositories' },
              { text: 'Issue 管理', link: '/zh-CN/guide/issues' },
              { text: 'Pull Request 管理', link: '/zh-CN/guide/pull-requests' },
              { text: 'Release 与 Gist', link: '/zh-CN/guide/releases-gists' },
              { text: '组织、标签与 Discussion', link: '/zh-CN/guide/orgs-labels-discussions' },
              { text: 'Projects 与规则集', link: '/zh-CN/guide/projects-rulesets' },
              { text: 'Actions、密钥与搜索', link: '/zh-CN/guide/actions-secrets-search' },
              { text: 'API 调用', link: '/zh-CN/guide/api' },
              { text: '别名、配置与扩展', link: '/zh-CN/guide/aliases-config-extensions' },
              { text: 'SSH/GPG、状态与 Codespaces', link: '/zh-CN/guide/keys-status-codespaces' },
              { text: '产物证明、事件与 Copilot', link: '/zh-CN/guide/attestation-events-copilot' },
              { text: '参考', link: '/zh-CN/guide/reference' }
            ]
          }
        ],
        search: {
          provider: 'local'
        }
      }
    }
  }
})

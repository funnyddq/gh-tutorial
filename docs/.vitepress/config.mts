import { defineConfig } from 'vitepress'

const base = '/gh-tutorial/'

export default defineConfig({
  title: 'gh-tutorial',
  description: 'GitHub CLI (gh) tutorial',
  base,

  head: [
    [
      'script',
      {},
      `(function () {
  var KEY = 'gh-tutorial-lang'
  var base = ${JSON.stringify(base)}
  var p = location.pathname
  var zh = base + 'zh-CN/'
  var isZh = p.indexOf(zh) === 0
  var isRoot = p === base || p === base + 'index.html'

  if (isZh) {
    localStorage.setItem(KEY, 'zh-CN')
  } else if (isRoot) {
    var saved = localStorage.getItem(KEY)
    var preferZh = saved === 'zh-CN' || (saved === null && /^zh/i.test(navigator.language || ''))
    if (preferZh) {
      location.replace(zh)
      return
    }
    localStorage.setItem(KEY, 'en')
  } else {
    localStorage.setItem(KEY, 'en')
  }
})()`
    ]
  ],

  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      link: '/',
      themeConfig: {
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

import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './style.css'

const KEY = 'gh-tutorial-lang'

function zhPrefix(base: string): string {
  return base + 'zh-CN/'
}

function localeOf(path: string, base: string): 'zh-CN' | 'en' {
  return path.startsWith(zhPrefix(base)) ? 'zh-CN' : 'en'
}

function toZh(path: string, base: string): string {
  const zh = zhPrefix(base)
  if (path === base || path === base + 'index.html') return zh
  return zh + path.slice(base.length)
}

function toEn(path: string, base: string): string {
  const zh = zhPrefix(base)
  if (path === zh || path === zh + 'index.html') return base
  return base + path.slice(zh.length)
}

function targetFor(locale: 'zh-CN' | 'en', path: string, base: string): string {
  return locale === 'zh-CN' ? toZh(path, base) : toEn(path, base)
}

export default {
  extends: DefaultTheme,

  enhanceApp({ router, siteData }) {
    if (typeof window === 'undefined') {
      return
    }
    // VitePress passes siteData as a Ref; .base lives on .value.
    const base = siteData.value.base || import.meta.env.BASE_URL

    function init() {
      const path = location.pathname
      const locale = localeOf(path, base)
      const saved = localStorage.getItem(KEY)

      if (saved === 'zh-CN' || saved === 'en') {
        if (locale !== saved) {
          location.replace(targetFor(saved, path, base))
        }
        return
      }

      // No saved choice: follow the browser language on any entry page.
      const preferred: 'zh-CN' | 'en' = /^zh/i.test(navigator.language || '')
        ? 'zh-CN'
        : 'en'
      localStorage.setItem(KEY, preferred)
      if (locale !== preferred) {
        location.replace(targetFor(preferred, path, base))
      }
    }

    init()

    // Marker comments inside code blocks become styled groove dividers.
    function markGrooveDividers() {
      document.querySelectorAll('pre.shiki code .line').forEach((line) => {
        if (line.textContent?.includes('═══')) {
          line.classList.add('code-groove')
        }
      })
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', markGrooveDividers, { once: true })
    } else {
      markGrooveDividers()
    }

    // The language switcher navigates client-side, so this hook (fired after
    // every route change) is what keeps the stored preference in sync.
    router.onAfterRouteChange = () => {
      localStorage.setItem(KEY, localeOf(location.pathname, base))
      markGrooveDividers()
    }

    // VitePress marks the first code-group tab as checked on load, so CSS
    // cannot tell "initial" from "user picked". Mark the box only when the
    // user actually changes a tab; the selected panel then gains contrast.
    // Delegated on document so it survives client-side route changes.
    document.addEventListener('change', (event) => {
      const input = event.target as HTMLInputElement | null
      if (!input || input.type !== 'radio') return
      const group = input.closest('.vp-code-group')
      if (!group) return
      // Only the most recently clicked group keeps the "picked" look.
      document.querySelectorAll('.vp-code-group.tab-picked').forEach((el) => {
        if (el !== group) el.classList.remove('tab-picked')
      })
      group.classList.add('tab-picked')
    })

    // Follow language changes made in another tab or window.
    window.addEventListener('storage', (event) => {
      const value = event.newValue
      if (event.key !== KEY || (value !== 'zh-CN' && value !== 'en')) {
        return
      }
      const locale = value as 'zh-CN' | 'en'
      if (localeOf(location.pathname, base) !== locale) {
        location.replace(targetFor(locale, location.pathname, base))
      }
    })
  }
} satisfies Theme
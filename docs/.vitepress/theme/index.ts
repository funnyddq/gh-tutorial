import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'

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

function isRoot(path: string, base: string): boolean {
  return path === base || path === base + 'index.html'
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
    const base = siteData.base
    const zh = zhPrefix(base)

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

      if (isRoot(path, base)) {
        if (/^zh/i.test(navigator.language || '')) {
          localStorage.setItem(KEY, 'zh-CN')
          location.replace(zh)
          return
        }
        localStorage.setItem(KEY, 'en')
        return
      }

      localStorage.setItem(KEY, locale)
    }

    init()

    // The language switcher links to a locale root and can trigger a full page
    // reload, so persist the target locale before the navigation happens. This
    // keeps init() from bouncing the user straight back to the previous locale.
    document.addEventListener(
      'click',
      (event) => {
        const target = event.target as Element | null
        const anchor = target && typeof target.closest === 'function' ? target.closest('a') : null
        if (!anchor) return
        const href = anchor.getAttribute('href')
        if (!href) return
        if (href === base || href === base + 'index.html') {
          localStorage.setItem(KEY, 'en')
        } else if (href === zh || href === zh + 'index.html') {
          localStorage.setItem(KEY, 'zh-CN')
        }
      },
      true
    )

    // Record the chosen locale on every SPA route change.
    router.afterEach(() => {
      localStorage.setItem(KEY, localeOf(location.pathname, base))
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
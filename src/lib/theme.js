/**
 * 主题工具模块
 * 管理亮/暗/系统三种模式 + 强调色切换
 */

import { useUIStore } from '../store/useStore'

const ACCENTS = ['indigo', 'emerald', 'rose', 'amber', 'sky']

/** 应用主题到 <html> 元素 */
export function applyTheme(theme) {
  const root = document.documentElement
  const isDark =
    theme === 'dark' ||
    (theme === 'system' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches)
  root.classList.toggle('dark', isDark)
}

/** 应用强调色到 <html> 元素 */
export function applyAccent(accent) {
  document.documentElement.setAttribute('data-accent', accent)
}

/** 初始化主题：监听系统色变化 */
let mediaQuery = null
export function initThemeListener() {
  if (mediaQuery) return
  mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  mediaQuery.addEventListener('change', () => {
    const { theme } = useUIStore.getState()
    if (theme === 'system') {
      applyTheme('system')
    }
  })
}

/** 初始化时调用 */
export function initTheme() {
  const { theme, accent } = useUIStore.getState()
  applyTheme(theme)
  applyAccent(accent)
  initThemeListener()
}

export { ACCENTS }

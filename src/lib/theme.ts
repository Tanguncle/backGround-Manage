import { useUIStore } from '../store/useStore'
import type { Accent, Theme } from '../types'

const ACCENTS: Accent[] = ['indigo', 'emerald', 'rose', 'amber', 'sky']

/** 判断是否应该使用深色模式 */
function shouldUseDark(theme: Theme): boolean {
  if (theme === 'dark') return true
  if (theme === 'light') return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

/** 应用主题到 <html> 元素 */
export function applyTheme(theme: Theme): void {
  const root = document.documentElement
  const isDark = shouldUseDark(theme)
  root.classList.toggle('dark', isDark)
  root.classList.toggle('glass', theme === 'glass')
}

/** 应用强调色到 <html> 元素 */
export function applyAccent(accent: Accent): void {
  document.documentElement.setAttribute('data-accent', accent)
}

let mediaQuery: MediaQueryList | null = null

/** 初始化主题监听：系统色变化时实时切换（system / glass 模式） */
export function initThemeListener(): void {
  if (mediaQuery) return
  mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  mediaQuery.addEventListener('change', () => {
    const { theme } = useUIStore.getState()
    if (theme === 'system' || theme === 'glass') {
      applyTheme(theme)
    }
  })
}

/** 初始化时调用：从 store 读取并应用主题 + 强调色 */
export function initTheme(): void {
  const { theme, accent } = useUIStore.getState()
  applyTheme(theme)
  applyAccent(accent)
  initThemeListener()
}

export { ACCENTS }

import { useCallback } from 'react'
import { useUIStore } from '../store/useStore'
import { applyTheme, applyAccent } from '../lib/theme'
import type { Theme, Accent } from '../types'

/**
 * 统一的主题操作 hook
 * 封装 setTheme + applyTheme 和 setAccent + applyAccent 两个常见组合
 */
export function useThemeActions() {
  const setTheme = useUIStore((s) => s.setTheme)
  const setAccent = useUIStore((s) => s.setAccent)

  const setThemeAndApply = useCallback(
    (theme: Theme) => {
      setTheme(theme)
      applyTheme(theme)
    },
    [setTheme]
  )

  const setAccentAndApply = useCallback(
    (accent: Accent) => {
      setAccent(accent)
      applyAccent(accent)
    },
    [setAccent]
  )

  /** 亮/暗 快速切换 */
  const toggleTheme = useCallback(() => {
    const { theme } = useUIStore.getState()
    const isDark =
      theme === 'dark' ||
      (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
    setThemeAndApply(isDark ? 'light' : 'dark')
  }, [setThemeAndApply])

  return { setThemeAndApply, setAccentAndApply, toggleTheme }
}

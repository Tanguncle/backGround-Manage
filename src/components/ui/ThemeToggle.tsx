import { Sun, Moon, Monitor, Sparkles } from 'lucide-react'
import { useUIStore } from '../../store/useStore'
import { useThemeActions } from '../../hooks/useThemeActions'
import type { Theme } from '../../types'

const THEMES: { id: Theme; label: string; icon: typeof Sun }[] = [
  { id: 'light',  label: '浅色', icon: Sun },
  { id: 'dark',   label: '深色', icon: Moon },
  { id: 'system', label: '系统', icon: Monitor },
  { id: 'glass',  label: '玻璃', icon: Sparkles },
]

/** 主题切换组件（四选一） */
export default function ThemeToggle() {
  const theme = useUIStore((s) => s.theme)
  const { setThemeAndApply } = useThemeActions()

  return (
    <div className="flex gap-1 rounded-lg bg-neutral-100 p-1 dark:bg-neutral-800">
      {THEMES.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => setThemeAndApply(id)}
          className={`flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-all ${
            theme === id
              ? 'bg-white text-neutral-900 shadow-sm dark:bg-neutral-700 dark:text-white'
              : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
          }`}
        >
          <Icon className="h-3.5 w-3.5" />
          {label}
        </button>
      ))}
    </div>
  )
}

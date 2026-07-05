import { useState, useRef, type CSSProperties } from 'react'
import { Settings, Check } from 'lucide-react'
import { useUIStore } from '../../store/useStore'
import { useClickOutside } from '../../hooks/useClickOutside'
import { useThemeActions } from '../../hooks/useThemeActions'
import { ACCENT_COLORS } from '../../utils/colors'
import ThemeToggle from '../ui/ThemeToggle'

interface SettingsMenuProps {
  collapsed: boolean
}

export default function SettingsMenu({ collapsed }: SettingsMenuProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const accent = useUIStore((s) => s.accent)
  const sidebarCollapsed = useUIStore((s) => s.sidebarCollapsed)
  const setSidebarCollapsed = useUIStore((s) => s.setSidebarCollapsed)
  const { setAccentAndApply } = useThemeActions()

  useClickOutside(ref, () => setOpen(false))

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-neutral-200/60 dark:hover:bg-neutral-800"
        aria-label="设置"
        aria-expanded={open}
      >
        <Settings className="h-4 w-4 text-neutral-500" />
      </button>

      {open && (
        <div className="glass-dropdown absolute bottom-full right-0 mb-2 w-72 rounded-xl border border-neutral-200 bg-white p-3 shadow-pop animate-slide-up dark:border-neutral-800 dark:bg-neutral-900 z-50 space-y-4">
          <div>
            <div className="mb-2 text-xs font-medium text-neutral-400 uppercase tracking-wider">外观</div>
            <ThemeToggle />
          </div>

          <div>
            <div className="mb-2 text-xs font-medium text-neutral-400 uppercase tracking-wider">强调色</div>
            <div className="flex items-center gap-2">
              {ACCENT_COLORS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setAccentAndApply(c.id)}
                  className={`h-7 w-7 rounded-full ring-offset-2 ring-offset-white dark:ring-offset-neutral-900 transition-all ${
                    accent === c.id ? 'ring-2' : 'hover:scale-110'
                  }`}
                  style={{
                    backgroundColor: c.hex,
                    '--tw-ring-color': c.hex,
                  } as CSSProperties}
                  aria-label={c.label}
                >
                  {accent === c.id && <Check className="h-3 w-3 text-white mx-auto" />}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2 text-xs font-medium text-neutral-400 uppercase tracking-wider">侧边栏</div>
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-neutral-100 p-1 dark:bg-neutral-800">
              <button
                onClick={() => setSidebarCollapsed(false)}
                className={`rounded-md py-1.5 text-xs font-medium transition-all ${
                  !sidebarCollapsed
                    ? 'bg-white text-neutral-900 shadow-sm dark:bg-neutral-700 dark:text-white'
                    : 'text-neutral-500'
                }`}
              >
                展开
              </button>
              <button
                onClick={() => setSidebarCollapsed(true)}
                className={`rounded-md py-1.5 text-xs font-medium transition-all ${
                  sidebarCollapsed
                    ? 'bg-white text-neutral-900 shadow-sm dark:bg-neutral-700 dark:text-white'
                    : 'text-neutral-500'
                }`}
              >
                折叠
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-neutral-100 pt-2 dark:border-neutral-800">
            <span className="text-xs text-neutral-400">CollabDeck v1.0.0</span>
            <button className="text-xs text-accent-600 hover:underline">关于</button>
          </div>
        </div>
      )}
    </div>
  )
}

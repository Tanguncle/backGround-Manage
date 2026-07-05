import { useState, useRef, useEffect } from 'react'
import { Settings, Sun, Moon, Monitor, Check } from 'lucide-react'
import { useUIStore } from '../../store/useStore'
import { applyTheme, applyAccent, ACCENTS } from '../../lib/theme'

export default function SettingsMenu({ collapsed }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  const theme = useUIStore((s) => s.theme)
  const accent = useUIStore((s) => s.accent)
  const setTheme = useUIStore((s) => s.setTheme)
  const setAccent = useUIStore((s) => s.setAccent)
  const sidebarCollapsed = useUIStore((s) => s.sidebarCollapsed)
  const setSidebarCollapsed = useUIStore((s) => s.setSidebarCollapsed)

  // 点击外部关闭
  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const handleSetTheme = (t) => {
    setTheme(t)
    applyTheme(t)
  }

  const handleSetAccent = (a) => {
    setAccent(a)
    applyAccent(a)
  }

  return (
    <div className="relative" ref={ref}>
      {/* 触发按钮 */}
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center justify-center rounded-lg hover:bg-neutral-200/60 dark:hover:bg-neutral-800 ${
          collapsed ? 'h-8 w-8' : 'h-8 w-8'
        }`}
        aria-label="设置"
        aria-expanded={open}
      >
        <Settings className="h-4 w-4 text-neutral-500" />
      </button>

      {/* 弹出面板（向上展开） */}
      {open && (
        <div className="absolute bottom-full right-0 mb-2 w-72 rounded-xl border border-neutral-200 bg-white p-3 shadow-pop animate-slide-up dark:border-neutral-800 dark:bg-neutral-900 z-50 space-y-4">
          {/* 外观 / 主题 */}
          <div>
            <div className="mb-2 text-xs font-medium text-neutral-400 uppercase tracking-wider">外观</div>
            <div className="grid grid-cols-3 gap-1 rounded-lg bg-neutral-100 p-1 dark:bg-neutral-800">
              <button
                onClick={() => handleSetTheme('light')}
                className={`flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-all ${
                  theme === 'light'
                    ? 'bg-white text-neutral-900 shadow-sm dark:bg-neutral-700 dark:text-white'
                    : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
                }`}
              >
                <Sun className="h-3.5 w-3.5" />
                浅色
              </button>
              <button
                onClick={() => handleSetTheme('dark')}
                className={`flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-all ${
                  theme === 'dark'
                    ? 'bg-white text-neutral-900 shadow-sm dark:bg-neutral-700 dark:text-white'
                    : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
                }`}
              >
                <Moon className="h-3.5 w-3.5" />
                深色
              </button>
              <button
                onClick={() => handleSetTheme('system')}
                className={`flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-all ${
                  theme === 'system'
                    ? 'bg-white text-neutral-900 shadow-sm dark:bg-neutral-700 dark:text-white'
                    : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                系统
              </button>
            </div>
          </div>

          {/* 强调色 */}
          <div>
            <div className="mb-2 text-xs font-medium text-neutral-400 uppercase tracking-wider">强调色</div>
            <div className="flex items-center gap-2">
              {ACCENTS.map((a) => (
                <button
                  key={a}
                  onClick={() => handleSetAccent(a)}
                  className={`h-7 w-7 rounded-full ring-offset-2 ring-offset-white dark:ring-offset-neutral-900 transition-all ${
                    accent === a ? 'ring-2' : 'hover:scale-110'
                  }`}
                  style={{
                    backgroundColor: accentColorMap[a],
                    // @ts-ignore - CSS variable for ring color
                    '--tw-ring-color': accentColorMap[a],
                  }}
                  aria-label={a}
                >
                  {accent === a && <Check className="h-3 w-3 text-white mx-auto" />}
                </button>
              ))}
            </div>
          </div>

          {/* 侧边栏默认状态 */}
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

          {/* 版本信息 */}
          <div className="flex items-center justify-between border-t border-neutral-100 pt-2 dark:border-neutral-800">
            <span className="text-xs text-neutral-400">CollabDeck v1.0.0</span>
            <button className="text-xs text-accent-600 hover:underline">关于</button>
          </div>
        </div>
      )}
    </div>
  )
}

/** 强调色色值映射 */
const accentColorMap = {
  indigo: '#4f46e5',
  emerald: '#059669',
  rose: '#e11d48',
  amber: '#d97706',
  sky: '#0284c7',
}

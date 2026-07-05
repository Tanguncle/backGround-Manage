import { useLocation } from 'react-router-dom'
import { Search, Bell, Plus, Menu as MenuIcon, Sun, Moon } from 'lucide-react'
import { useUIStore } from '../../store/useStore'
import { applyTheme } from '../../lib/theme'

const ROUTE_LABELS = {
  '/app': '工作台',
  '/app/projects': '项目',
  '/app/tasks': '任务',
  '/app/calendar': '日历',
  '/app/documents': '文档',
  '/app/team': '团队',
}

export default function TopBar() {
  const location = useLocation()
  const collapsed = useUIStore((s) => s.sidebarCollapsed)
  const toggleSidebar = useUIStore((s) => s.toggleSidebar)
  const setMobileSidebarOpen = useUIStore((s) => s.setMobileSidebarOpen)
  const theme = useUIStore((s) => s.theme)

  const currentLabel = ROUTE_LABELS[location.pathname] || ''

  const toggleThemeQuick = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    useUIStore.getState().setTheme(next)
    applyTheme(next)
  }

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-neutral-200 bg-white px-4 dark:border-neutral-800 dark:bg-neutral-900">
      {/* 左侧：折叠按钮 + 面包屑 */}
      <div className="flex items-center gap-2">
        {collapsed && (
          <button
            onClick={toggleSidebar}
            className="hidden h-9 w-9 items-center justify-center rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 md:flex"
            aria-label="展开侧边栏"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
        )}
        <button
          onClick={() => setMobileSidebarOpen(true)}
          className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 md:hidden"
          aria-label="打开菜单"
        >
          <MenuIcon className="h-5 w-5" />
        </button>
        <div className="text-sm">
          <span className="text-neutral-400">CollabDeck</span>
          <span className="mx-2 text-neutral-300 dark:text-neutral-600">/</span>
          <span className="font-medium">{currentLabel}</span>
        </div>
      </div>

      {/* 右侧：搜索 + 通知 + 主题 + 新建 */}
      <div className="flex items-center gap-2">
        <div className="relative hidden sm:block">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="搜索… (⌘K)"
            className="h-9 w-40 rounded-lg border border-neutral-200 bg-neutral-100 pl-8 pr-3 text-sm focus:w-56 focus:outline-none focus:ring-2 focus:ring-accent/30 dark:border-neutral-700 dark:bg-neutral-800 transition-all"
            onKeyDown={(e) => {
              if (e.key === 'Escape') e.target.blur()
            }}
          />
        </div>

        {/* 通知 */}
        <button className="relative flex h-9 w-9 items-center justify-center rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500" />
        </button>

        {/* 主题快捷切换 */}
        <button
          onClick={toggleThemeQuick}
          className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800"
          aria-label="切换主题"
        >
          {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>

        {/* 新建按钮 */}
        <button className="flex h-9 items-center gap-1.5 rounded-lg bg-accent-600 px-3 text-sm font-medium text-white hover:bg-accent-700">
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">新建</span>
        </button>
      </div>
    </header>
  )
}

import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Settings, LogOut, Sun, Moon, Monitor, ChevronUp } from 'lucide-react'
import { useAuthStore, useUIStore } from '../../store/useStore'
import { applyTheme } from '../../lib/theme'
import { logout } from '../../lib/auth'

export default function UserMenu({ collapsed, user }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const navigate = useNavigate()
  const theme = useUIStore((s) => s.theme)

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

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const quickSetTheme = (t) => {
    useUIStore.getState().setTheme(t)
    applyTheme(t)
  }

  // 获取姓名首字母
  const getInitials = (name) => {
    if (!name) return '?'
    return name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
  }

  return (
    <div className="relative flex-1" ref={ref}>
      {/* 触发按钮 */}
      <button
        onClick={() => setOpen(!open)}
        className={`
          flex items-center gap-2 rounded-lg p-1.5 hover:bg-neutral-200/60 dark:hover:bg-neutral-800 w-full
          ${collapsed ? 'justify-center' : ''}
        `}
        aria-label="用户菜单"
        aria-expanded={open}
      >
        <div className="relative shrink-0">
          {user?.avatar ? (
            <img src={user.avatar} alt={user.name} className="h-8 w-8 rounded-full" />
          ) : (
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent-400 to-accent-600 text-white text-xs font-semibold">
              {getInitials(user?.name)}
            </div>
          )}
          <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 border-2 border-neutral-50 dark:border-neutral-950" />
        </div>
        {!collapsed && user && (
          <div className="min-w-0 flex-1 text-left">
            <div className="truncate text-xs font-medium">{user.name}</div>
            <div className="truncate text-[10px] text-neutral-400">{user.email}</div>
          </div>
        )}
        {!collapsed && (
          <ChevronUp className={`h-4 w-4 text-neutral-400 transition-transform ${open ? '' : 'rotate-180'}`} />
        )}
      </button>

      {/* 弹出菜单（向上展开） */}
      {open && (
        <div className="absolute bottom-full left-0 mb-2 w-56 rounded-xl border border-neutral-200 bg-white p-1.5 shadow-pop animate-slide-up dark:border-neutral-800 dark:bg-neutral-900 z-50">
          {/* 用户信息头部 */}
          <div className="border-b border-neutral-100 px-3 py-2.5 mb-1 dark:border-neutral-800">
            <div className="text-sm font-semibold truncate">{user?.name || '用户'}</div>
            <div className="text-xs text-neutral-400 truncate">{user?.email || ''}</div>
          </div>

          {/* 菜单项 */}
          <button className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800">
            <User className="h-4 w-4 text-neutral-400" />
            个人资料
          </button>
          <button className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800">
            <Settings className="h-4 w-4 text-neutral-400" />
            账户设置
          </button>

          {/* 主题快捷切换 */}
          <div className="my-1 px-2.5 py-1.5">
            <div className="mb-1.5 text-xs text-neutral-400">主题</div>
            <div className="flex gap-1">
              <button
                onClick={() => quickSetTheme('light')}
                className={`flex-1 flex items-center justify-center gap-1 rounded-md py-1.5 text-xs ${theme === 'light' ? 'bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-300' : 'hover:bg-neutral-100 dark:hover:bg-neutral-800'}`}
              >
                <Sun className="h-3 w-3" /> 浅色
              </button>
              <button
                onClick={() => quickSetTheme('dark')}
                className={`flex-1 flex items-center justify-center gap-1 rounded-md py-1.5 text-xs ${theme === 'dark' ? 'bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-300' : 'hover:bg-neutral-100 dark:hover:bg-neutral-800'}`}
              >
                <Moon className="h-3 w-3" /> 深色
              </button>
              <button
                onClick={() => quickSetTheme('system')}
                className={`flex-1 flex items-center justify-center gap-1 rounded-md py-1.5 text-xs ${theme === 'system' ? 'bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-300' : 'hover:bg-neutral-100 dark:hover:bg-neutral-800'}`}
              >
                <Monitor className="h-3 w-3" /> 系统
              </button>
            </div>
          </div>

          <div className="my-1 h-px bg-neutral-100 dark:bg-neutral-800" />

          {/* 退出登录 */}
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/30"
          >
            <LogOut className="h-4 w-4" />
            退出登录
          </button>
        </div>
      )}
    </div>
  )
}

import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Settings, LogOut, ChevronUp } from 'lucide-react'
import { useAuthStore } from '../../store/useStore'
import { logout } from '../../lib/auth'
import { useClickOutside } from '../../hooks/useClickOutside'
import type { User as UserType } from '../../types'
import Avatar from '../ui/Avatar'
import ThemeToggle from '../ui/ThemeToggle'

interface UserMenuProps {
  collapsed: boolean
  user: UserType | null
}

export default function UserMenu({ collapsed, user }: UserMenuProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useClickOutside(ref, () => setOpen(false))

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="relative flex-1" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className={`
          flex items-center gap-2 rounded-lg p-1.5 hover:bg-neutral-200/60 dark:hover:bg-neutral-800 w-full
          ${collapsed ? 'justify-center' : ''}
        `}
        aria-label="用户菜单"
        aria-expanded={open}
      >
        <Avatar name={user?.name} src={user?.avatar} size="md" online className="border-2 border-neutral-50 dark:border-neutral-950" />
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

      {open && (
        <div className="glass-dropdown absolute bottom-full left-0 mb-2 w-56 rounded-xl border border-neutral-200 bg-white p-1.5 shadow-pop animate-slide-up dark:border-neutral-800 dark:bg-neutral-900 z-50">
          <div className="border-b border-neutral-100 px-3 py-2.5 mb-1 dark:border-neutral-800">
            <div className="text-sm font-semibold truncate">{user?.name || '用户'}</div>
            <div className="text-xs text-neutral-400 truncate">{user?.email || ''}</div>
          </div>

          <button className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800">
            <User className="h-4 w-4 text-neutral-400" />
            个人资料
          </button>
          <button className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800">
            <Settings className="h-4 w-4 text-neutral-400" />
            账户设置
          </button>

          <div className="my-1 px-2.5 py-1.5">
            <div className="mb-1.5 text-xs text-neutral-400">主题</div>
            <ThemeToggle />
          </div>

          <div className="my-1 h-px bg-neutral-100 dark:bg-neutral-800" />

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

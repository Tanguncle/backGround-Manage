import { NavLink } from 'react-router-dom'
import { ChevronLeft, ChevronRight, FolderKanban } from 'lucide-react'
import { useUIStore, useAuthStore } from '../../store/useStore'
import { MENU_ITEMS } from '../../config/navigation'
import type { User, MenuItem } from '../../types'
import UserMenu from './UserMenu'
import SettingsMenu from './SettingsMenu'

interface CollapsedItemProps extends MenuItem {}

function CollapsedItem({ to, label, icon: Icon, end }: CollapsedItemProps) {
  return (
    <div className="group relative">
      <NavLink
        to={to}
        end={end}
        className={({ isActive }) =>
          `flex h-10 w-full items-center justify-center rounded-lg transition-colors relative ${
            isActive
              ? 'bg-accent-50 dark:bg-accent-900/30 text-accent-600 dark:text-accent-300'
              : 'text-neutral-500 hover:bg-neutral-200/60 dark:hover:bg-neutral-800'
          }`
        }
      >
        {({ isActive }) => (
          <>
            {isActive && (
              <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-0.5 rounded-full bg-accent-600" />
            )}
            <Icon className="h-5 w-5" />
          </>
        )}
      </NavLink>
      <span className="pointer-events-none absolute left-full top-1/2 z-50 ml-2 -translate-y-1/2 whitespace-nowrap rounded-md bg-neutral-900 px-2 py-1 text-xs text-white opacity-0 transition-opacity duration-100 group-hover:opacity-100 dark:bg-neutral-700">
        {label}
      </span>
    </div>
  )
}

interface ExpandedItemProps extends MenuItem {
  badge?: string
}

function ExpandedItem({ to, label, icon: Icon, end, badge }: ExpandedItemProps) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors relative ${
          isActive
            ? 'bg-accent-50 dark:bg-accent-900/30 text-accent-700 dark:text-accent-300 font-medium'
            : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/60 dark:hover:bg-neutral-800'
        }`
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-0.5 rounded-full bg-accent-600" />
          )}
          <Icon className="h-5 w-5 flex-shrink-0" />
          <span className="flex-1 truncate">{label}</span>
          {badge && (
            <span className="rounded bg-accent-100 px-1.5 py-0.5 text-xs text-accent-600 dark:bg-accent-900/40">
              {badge}
            </span>
          )}
        </>
      )}
    </NavLink>
  )
}

export default function Sidebar() {
  const collapsed = useUIStore((s) => s.sidebarCollapsed)
  const toggleSidebar = useUIStore((s) => s.toggleSidebar)
  const mobileSidebarOpen = useUIStore((s) => s.mobileSidebarOpen)
  const setMobileSidebarOpen = useUIStore((s) => s.setMobileSidebarOpen)
  const user = useAuthStore((s) => s.user)

  return (
    <>
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      <aside
        className={`glass-sidebar ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } fixed inset-y-0 left-0 z-40 flex flex-col border-r border-neutral-200 bg-neutral-50 transition-transform duration-200 dark:border-neutral-800 dark:bg-neutral-950 md:relative md:translate-x-0 ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="flex h-14 items-center justify-between border-b border-neutral-200 px-4 dark:border-neutral-800">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-600 text-white">
              <FolderKanban className="h-4 w-4" />
            </div>
            {!collapsed && <span className="text-sm font-semibold">CollabDeck</span>}
          </div>
          {!collapsed ? (
            <button
              onClick={toggleSidebar}
              aria-label="折叠侧边栏"
              className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-neutral-200 dark:hover:bg-neutral-800"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={toggleSidebar}
              aria-label="展开侧边栏"
              className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-neutral-200 dark:hover:bg-neutral-800"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto p-2">
          {MENU_ITEMS.map((item) =>
            collapsed ? (
              <CollapsedItem key={item.to} {...item} />
            ) : (
              <ExpandedItem key={item.to} {...item} />
            )
          )}
        </nav>

        <div className="border-t border-neutral-200 p-2 dark:border-neutral-800">
          <div className={`flex items-center gap-2 ${collapsed ? 'flex-col' : ''}`}>
            <UserMenu collapsed={collapsed} user={user} />
            <SettingsMenu collapsed={collapsed} />
          </div>
        </div>
      </aside>
    </>
  )
}

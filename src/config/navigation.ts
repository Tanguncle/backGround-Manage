import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Calendar,
  FileText,
  Users,
} from 'lucide-react'
import type { MenuItem } from '../types'

/** 侧边栏菜单项配置 */
export const MENU_ITEMS: MenuItem[] = [
  { to: '/app',           label: '工作台', icon: LayoutDashboard, end: true },
  { to: '/app/projects',  label: '项目',   icon: FolderKanban },
  { to: '/app/tasks',     label: '任务',   icon: CheckSquare },
  { to: '/app/calendar',  label: '日历',   icon: Calendar },
  { to: '/app/documents', label: '文档',   icon: FileText },
  { to: '/app/team',      label: '团队',   icon: Users },
]

/** 路由路径 → 中文名 映射（面包屑用） */
export const ROUTE_LABELS: Record<string, string> = Object.fromEntries(
  MENU_ITEMS.map((item) => [item.to, item.label])
)

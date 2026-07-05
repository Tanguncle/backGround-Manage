import type { ReactNode } from 'react'
import { Plus, type LucideIcon } from 'lucide-react'

interface PageHeaderProps {
  title: string
  subtitle?: string
  actionLabel?: string
  actionIcon?: LucideIcon
  onAction?: () => void
  children?: ReactNode
}

/** 页头组件（标题 + 副标题 + 操作按钮） */
export default function PageHeader({
  title,
  subtitle,
  actionLabel = '新建',
  actionIcon: Icon = Plus,
  onAction,
  children,
}: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-neutral-500">{subtitle}</p>}
      </div>
      {children ? children : onAction && (
        <button
          onClick={onAction}
          className="flex items-center gap-1.5 rounded-lg bg-accent-600 px-3 py-2 text-sm font-medium text-white hover:bg-accent-700"
        >
          <Icon className="h-4 w-4" /> {actionLabel}
        </button>
      )}
    </div>
  )
}

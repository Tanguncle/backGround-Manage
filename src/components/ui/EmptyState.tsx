import type { LucideIcon } from 'lucide-react'

interface EmptyStateProps {
  icon?: LucideIcon
  message?: string
}

/** 空状态组件 */
export default function EmptyState({ icon: Icon, message = '暂无数据' }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      {Icon && <Icon className="mb-3 h-12 w-12 text-neutral-300" />}
      <p className="text-sm text-neutral-400">{message}</p>
    </div>
  )
}

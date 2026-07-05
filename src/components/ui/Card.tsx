import type { ReactNode, HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  className?: string
  padding?: string
  hover?: boolean
}

/** 通用卡片组件，支持玻璃主题 */
export default function Card({ children, className = '', padding = 'p-5', hover = false, ...props }: CardProps) {
  const hoverClass = hover ? 'transition-all hover:shadow-card' : ''
  return (
    <div
      className={`glass-card rounded-xl border border-neutral-200 bg-white shadow-soft dark:border-neutral-800 dark:bg-neutral-900 ${padding} ${hoverClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

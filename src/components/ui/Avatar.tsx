import { getInitials } from '../../utils/helpers'

type AvatarSize = 'sm' | 'md' | 'lg' | 'xl'

interface AvatarProps {
  name?: string
  src?: string
  size?: AvatarSize
  online?: boolean
  gradient?: string
  className?: string
}

const sizeClasses: Record<AvatarSize, string> = {
  sm: 'h-6 w-6 text-[10px]',
  md: 'h-8 w-8 text-xs',
  lg: 'h-10 w-10 text-sm',
  xl: 'h-16 w-16 text-xl',
}

/** 头像组件：支持图片 / 首字母 / 在线状态点 */
export default function Avatar({
  name,
  src,
  size = 'md',
  online,
  gradient = 'from-accent-400 to-accent-600',
  className = '',
}: AvatarProps) {
  return (
    <div className={`relative shrink-0 ${className}`}>
      {src ? (
        <img src={src} alt={name} className={`rounded-full ${sizeClasses[size]}`} />
      ) : (
        <div className={`flex items-center justify-center rounded-full bg-gradient-to-br ${gradient} font-semibold text-white ${sizeClasses[size]}`}>
          {getInitials(name)}
        </div>
      )}
      {online !== undefined && (
        <span
          className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-neutral-900 ${
            online ? 'bg-emerald-500' : 'bg-neutral-300 dark:bg-neutral-600'
          }`}
        />
      )}
    </div>
  )
}

import type { ChangeEvent } from 'react'
import { Search } from 'lucide-react'

interface SearchInputProps {
  value: string
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  className?: string
}

/** 通用搜索输入框 */
export default function SearchInput({ value, onChange, placeholder = '搜索...', className = '' }: SearchInputProps) {
  return (
    <div className={`relative max-w-xs flex-1 ${className}`}>
      <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="h-9 w-full rounded-lg border border-neutral-200 bg-white pl-8 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/30 dark:border-neutral-800 dark:bg-neutral-900"
      />
    </div>
  )
}

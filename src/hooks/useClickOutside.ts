import { useEffect, type RefObject } from 'react'

/**
 * 点击外部关闭下拉菜单 / 弹层
 * @param ref - 容器 ref
 * @param handler - 外部点击时的回调
 */
export function useClickOutside<T extends HTMLElement>(
  ref: RefObject<T | null>,
  handler: () => void
): void {
  useEffect(() => {
    function listener(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        handler()
      }
    }
    document.addEventListener('mousedown', listener)
    return () => document.removeEventListener('mousedown', listener)
  }, [ref, handler])
}

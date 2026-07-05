/** 懒加载 fallback 加载状态 */
export default function PageLoader() {
  return (
    <div className="flex h-full min-h-[400px] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-neutral-200 border-t-accent dark:border-neutral-700" />
        <p className="text-sm text-neutral-400">加载中...</p>
      </div>
    </div>
  )
}

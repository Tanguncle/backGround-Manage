import { useNavigate } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-neutral-50 px-8 text-center dark:bg-neutral-950">
      {/* 404 大字 */}
      <div className="mb-6 text-8xl font-bold text-neutral-200 dark:text-neutral-800">
        404
      </div>

      {/* 描述 */}
      <h1 className="mb-2 text-2xl font-bold">页面未找到</h1>
      <p className="mb-8 max-w-md text-sm text-neutral-500 dark:text-neutral-400">
        你访问的页面可能已被删除、移动，或从未存在。
      </p>

      {/* 操作按钮 */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 rounded-lg border border-neutral-200 px-4 py-2 text-sm font-medium hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900"
        >
          <ArrowLeft className="h-4 w-4" />
          返回上一页
        </button>
        <button
          onClick={() => navigate('/app')}
          className="flex items-center gap-2 rounded-lg bg-accent-600 px-4 py-2 text-sm font-medium text-white hover:bg-accent-700"
        >
          <Home className="h-4 w-4" />
          回到工作台
        </button>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Loader2, AlertCircle, FolderKanban, Mail } from 'lucide-react'
import { useAuthStore } from '../../store/useStore'
import { loginWithGoogle, loginWithGitHub } from '../../lib/auth'

export default function LoginPage() {
  const navigate = useNavigate()
  const login = useAuthStore((s) => s.login)

  const [loading, setLoading] = useState(null) // 'google' | 'github' | null
  const [error, setError] = useState('')

  const handleGoogle = async () => {
    setError('')
    setLoading('google')
    try {
      await loginWithGoogle()
      navigate('/app')
    } catch (e) {
      setError(e.message || 'Google 登录失败')
    } finally {
      setLoading(null)
    }
  }

  const handleGitHub = async () => {
    setError('')
    setLoading('github')
    try {
      const result = await loginWithGitHub()
      if (result) {
        navigate('/app')
      }
      // 如果是真实 OAuth，会跳转到 GitHub，这里不会执行
    } catch (e) {
      setError(e.message || 'GitHub 登录失败')
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* 左侧品牌区 */}
      <div className="relative hidden w-[55%] flex-col justify-between overflow-hidden bg-gradient-to-br from-accent-600 via-accent-700 to-indigo-900 p-12 text-white md:flex">
        {/* 装饰圆 */}
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-xl" />

        {/* Logo */}
        <div className="relative flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
            <FolderKanban className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold">CollabDeck</span>
        </div>

        {/* 主张 */}
        <div className="relative">
          <h2 className="mb-3 text-4xl font-bold leading-tight">
            让团队协作<br />回归简单
          </h2>
          <p className="max-w-sm text-white/80">
            聚合项目、任务、日历与文档，一个工作台搞定团队所有协作流程。
          </p>
        </div>

        {/* 社会证明 */}
        <div className="relative flex items-center gap-2 text-sm text-white/70">
          <div className="flex -space-x-2">
            <div className="h-7 w-7 rounded-full border-2 border-accent-700 bg-white/30" />
            <div className="h-7 w-7 rounded-full border-2 border-accent-700 bg-white/40" />
            <div className="h-7 w-7 rounded-full border-2 border-accent-700 bg-white/30" />
          </div>
          已有 2,400+ 团队加入
        </div>
      </div>

      {/* 右侧登录卡片 */}
      <div className="flex flex-1 items-center justify-center bg-white p-8 dark:bg-neutral-900">
        <div className="w-full max-w-sm">
          {/* 移动端 Logo */}
          <div className="mb-8 flex items-center justify-center gap-2 md:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-600 text-white">
              <FolderKanban className="h-5 w-5" />
            </div>
            <span className="text-lg font-semibold">CollabDeck</span>
          </div>

          <h3 className="text-2xl font-bold">欢迎回来 👋</h3>
          <p className="mb-6 text-sm text-neutral-500 dark:text-neutral-400">使用你的社交账户继续</p>

          {/* 错误提示 */}
          {error && (
            <div className="mb-4 flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm text-rose-700 dark:border-rose-800 dark:bg-rose-900/30 dark:text-rose-300 animate-fade-in">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          {/* Google 登录 */}
          <button
            onClick={handleGoogle}
            disabled={loading !== null}
            className="mb-3 flex h-11 w-full items-center justify-center gap-3 rounded-lg border border-neutral-300 bg-white text-sm font-medium hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-neutral-700 dark:bg-neutral-800 dark:hover:bg-neutral-700 transition-colors"
          >
            {loading === 'google' ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
            )}
            {loading === 'google' ? '登录中...' : '使用 Google 继续'}
          </button>

          {/* GitHub 登录 */}
          <button
            onClick={handleGitHub}
            disabled={loading !== null}
            className="mb-3 flex h-11 w-full items-center justify-center gap-3 rounded-lg bg-neutral-900 text-sm font-medium text-white hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-black dark:hover:bg-neutral-800 transition-colors"
          >
            {loading === 'github' ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            )}
            {loading === 'github' ? '登录中...' : '使用 GitHub 继续'}
          </button>

          {/* 分隔线 */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-neutral-200 dark:bg-neutral-800" />
            <span className="text-xs text-neutral-400">或</span>
            <div className="h-px flex-1 bg-neutral-200 dark:bg-neutral-800" />
          </div>

          {/* 邮箱占位 */}
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
            <input
              type="email"
              disabled
              placeholder="邮箱登录即将开放"
              className="h-11 w-full rounded-lg border border-neutral-200 bg-neutral-50 pl-9 pr-3 text-sm text-neutral-400 cursor-not-allowed dark:border-neutral-800 dark:bg-neutral-800/50"
            />
          </div>

          {/* 条款 */}
          <p className="mt-6 text-center text-xs text-neutral-400">
            继续即代表同意{' '}
            <a className="text-accent-600 underline">《服务条款》</a>
            {' '}与{' '}
            <a className="text-accent-600 underline">《隐私政策》</a>
          </p>

          {/* Mock 提示 */}
          <p className="mt-4 text-center text-xs text-neutral-300 dark:text-neutral-600">
            未配置 OAuth Client ID，将使用 Mock 模式登录
          </p>
        </div>
      </div>
    </div>
  )
}

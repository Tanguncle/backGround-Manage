import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { Suspense, lazy, useEffect } from 'react'
import { useAuthStore } from './store/useStore'
import AppShell from './components/layout/AppShell'
import LoginPage from './components/login/LoginPage'

// 路由级懒加载
const Dashboard = lazy(() => import('./components/pages/Dashboard'))
const Projects = lazy(() => import('./components/pages/Projects'))
const Tasks = lazy(() => import('./components/pages/Tasks'))
const Calendar = lazy(() => import('./components/pages/Calendar'))
const Documents = lazy(() => import('./components/pages/Documents'))
const Team = lazy(() => import('./components/pages/Team'))
const NotFound = lazy(() => import('./components/pages/NotFound'))

/** 路由守卫：未登录跳转登录页 */
function ProtectedRoute({ children }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }
  return children
}

/** 已登录时访问 /login 跳转工作台 */
function PublicOnlyRoute({ children }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  if (isAuthenticated) {
    return <Navigate to="/app" replace />
  }
  return children
}

/** 懒加载 fallback */
function PageLoader() {
  return (
    <div className="flex items-center justify-center h-full min-h-[400px]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-neutral-200 dark:border-neutral-700 border-t-accent rounded-full animate-spin" />
        <p className="text-sm text-neutral-400">加载中...</p>
      </div>
    </div>
  )
}

export default function App() {
  const location = useLocation()

  // 滚动到顶部 on route change
  useEffect(() => {
    const main = document.querySelector('main[data-scroll]')
    if (main) main.scrollTop = 0
  }, [location.pathname])

  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <LoginPage />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route
          index
          element={
            <Suspense fallback={<PageLoader />}>
              <Dashboard />
            </Suspense>
          }
        />
        <Route
          path="projects"
          element={
            <Suspense fallback={<PageLoader />}>
              <Projects />
            </Suspense>
          }
        />
        <Route
          path="tasks"
          element={
            <Suspense fallback={<PageLoader />}>
              <Tasks />
            </Suspense>
          }
        />
        <Route
          path="calendar"
          element={
            <Suspense fallback={<PageLoader />}>
              <Calendar />
            </Suspense>
          }
        />
        <Route
          path="documents"
          element={
            <Suspense fallback={<PageLoader />}>
              <Documents />
            </Suspense>
          }
        />
        <Route
          path="team"
          element={
            <Suspense fallback={<PageLoader />}>
              <Team />
            </Suspense>
          }
        />
      </Route>
      <Route path="/" element={<Navigate to="/app" replace />} />
      <Route
        path="*"
        element={
          <Suspense fallback={<PageLoader />}>
            <NotFound />
          </Suspense>
        }
      />
    </Routes>
  )
}

import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { Suspense, lazy, useEffect, type ReactNode } from 'react'
import { useAuthStore } from './store/useStore'
import AppShell from './components/layout/AppShell'
import LoginPage from './components/login/LoginPage'
import PageLoader from './components/ui/PageLoader'

const Dashboard = lazy(() => import('./components/pages/Dashboard'))
const Projects = lazy(() => import('./components/pages/Projects'))
const Tasks = lazy(() => import('./components/pages/Tasks'))
const Calendar = lazy(() => import('./components/pages/Calendar'))
const Documents = lazy(() => import('./components/pages/Documents'))
const Team = lazy(() => import('./components/pages/Team'))
const NotFound = lazy(() => import('./components/pages/NotFound'))

function ProtectedRoute({ children }: { children: ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const location = useLocation()
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }
  return <>{children}</>
}

function PublicOnlyRoute({ children }: { children: ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  if (isAuthenticated) {
    return <Navigate to="/app" replace />
  }
  return <>{children}</>
}

export default function App() {
  const location = useLocation()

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
        <Route index element={<Suspense fallback={<PageLoader />}><Dashboard /></Suspense>} />
        <Route path="projects" element={<Suspense fallback={<PageLoader />}><Projects /></Suspense>} />
        <Route path="tasks" element={<Suspense fallback={<PageLoader />}><Tasks /></Suspense>} />
        <Route path="calendar" element={<Suspense fallback={<PageLoader />}><Calendar /></Suspense>} />
        <Route path="documents" element={<Suspense fallback={<PageLoader />}><Documents /></Suspense>} />
        <Route path="team" element={<Suspense fallback={<PageLoader />}><Team /></Suspense>} />
      </Route>
      <Route path="/" element={<Navigate to="/app" replace />} />
      <Route path="*" element={<Suspense fallback={<PageLoader />}><NotFound /></Suspense>} />
    </Routes>
  )
}

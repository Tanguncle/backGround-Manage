import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/useStore'

/**
 * 路由守卫：未登录访问 /app/* 重定向到登录页
 */
export default function ProtectedRoute() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}

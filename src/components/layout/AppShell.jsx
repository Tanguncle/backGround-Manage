import { Outlet } from 'react-router-dom'
import { useEffect } from 'react'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import { initThemeListener } from '../../lib/theme'

export default function AppShell() {
  // 确保主题监听器已初始化
  useEffect(() => {
    initThemeListener()
  }, [])

  return (
    <div className="flex h-screen overflow-hidden bg-neutral-50 dark:bg-neutral-950">
      {/* 侧边栏 */}
      <Sidebar />

      {/* 右侧主区域 */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar />
        <main
          data-scroll
          className="flex-1 overflow-y-auto p-6"
        >
          <Outlet />
        </main>
      </div>
    </div>
  )
}

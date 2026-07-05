import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// ==================== Auth Store ====================
export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: 'collabdeck-auth',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)

// ==================== UI Store ====================
export const useUIStore = create(
  persist(
    (set) => ({
      // 侧边栏折叠状态
      sidebarCollapsed: false,
      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),

      // 主题: 'light' | 'dark' | 'system'
      theme: 'system',
      setTheme: (theme) => set({ theme }),

      // 强调色: 'indigo' | 'emerald' | 'rose' | 'amber' | 'sky'
      accent: 'indigo',
      setAccent: (accent) => set({ accent }),

      // 移动端抽屉
      mobileSidebarOpen: false,
      setMobileSidebarOpen: (open) => set({ mobileSidebarOpen: open }),
    }),
    {
      name: 'collabdeck-ui',
      partialize: (state) => ({
        sidebarCollapsed: state.sidebarCollapsed,
        theme: state.theme,
        accent: state.accent,
      }),
    }
  )
)

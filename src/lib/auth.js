import { useAuthStore } from '../store/useStore'

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID
const GITHUB_CLIENT_ID = import.meta.env.VITE_GITHUB_CLIENT_ID

/** 是否有真实 OAuth 配置 */
export const hasGoogleOAuth = !!GOOGLE_CLIENT_ID
export const hasGitHubOAuth = !!GITHUB_CLIENT_ID

/** Mock 用户数据 */
const MOCK_USERS = {
  google: {
    name: 'Alex Chen',
    email: 'alex.chen@gmail.com',
    avatar: 'https://i.pravatar.cc/128?img=12',
    provider: 'google',
  },
  github: {
    name: 'Dev Morgan',
    email: 'dev.morgan@users.noreply.github.com',
    avatar: 'https://i.pravatar.cc/128?img=15',
    provider: 'github',
  },
}

/**
 * 模拟登录延迟
 */
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Google 登录
 * 真实环境使用 Google Identity Services，无配置时走 Mock
 */
export async function loginWithGoogle() {
  if (hasGoogleOAuth) {
    // 真实 OAuth 流程：加载 Google Identity Services
    return new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = 'https://accounts.google.com/gsi/client'
      script.async = true
      script.onload = () => {
        if (window.google) {
          window.google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: async (response) => {
              try {
                // 解码 credential JWT
                const payload = JSON.parse(
                  atob(response.credential.split('.')[1])
                )
                const user = {
                  name: payload.name,
                  email: payload.email,
                  avatar: payload.picture,
                  provider: 'google',
                }
                useAuthStore.getState().login(user)
                resolve(user)
              } catch (e) {
                reject(new Error('Google OAuth 解析失败'))
              }
            },
          })
          window.google.accounts.id.prompt()
        }
      }
      script.onerror = () => reject(new Error('Google SDK 加载失败'))
      document.head.appendChild(script)
    })
  }

  // Mock 兜底
  console.info('[Auth] 使用 Mock 模式登录 Google，请配置 VITE_GOOGLE_CLIENT_ID 启用真实 OAuth')
  await delay(800)
  const user = MOCK_USERS.google
  useAuthStore.getState().login(user)
  return user
}

/**
 * GitHub 登录
 * 真实环境跳转 GitHub 授权页，无配置时走 Mock
 */
export async function loginWithGitHub() {
  if (hasGitHubOAuth) {
    // 真实 OAuth：跳转 GitHub 授权页
    const redirectUri = window.location.origin + '/auth/github/callback'
    const scope = 'read:user user:email'
    const state = Math.random().toString(36).substring(2)
    sessionStorage.setItem('oauth_state', state)
    window.location.href =
      `https://github.com/login/oauth/authorize?client_id=${GITHUB_CLIENT_ID}` +
      `&redirect_uri=${encodeURIComponent(redirectUri)}` +
      `&scope=${encodeURIComponent(scope)}&state=${state}`
    return
  }

  // Mock 兜底
  console.info('[Auth] 使用 Mock 模式登录 GitHub，请配置 VITE_GITHUB_CLIENT_ID 启用真实 OAuth')
  await delay(800)
  const user = MOCK_USERS.github
  useAuthStore.getState().login(user)
  return user
}

/**
 * 退出登录
 */
export function logout() {
  useAuthStore.getState().logout()
}

/**
 * 获取当前登录状态
 */
export function isAuthenticated() {
  return useAuthStore.getState().isAuthenticated
}

/**
 * 获取当前用户
 */
export function getCurrentUser() {
  return useAuthStore.getState().user
}

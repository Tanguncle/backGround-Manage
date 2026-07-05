import { useAuthStore } from '../store/useStore'
import { delay, parseJwt, generateState } from '../utils/helpers'
import { MOCK_USERS } from '../data/mockUsers'
import type { User } from '../types'

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID
const GITHUB_CLIENT_ID = import.meta.env.VITE_GITHUB_CLIENT_ID

/** 是否有真实 OAuth 配置 */
export const hasGoogleOAuth: boolean = !!GOOGLE_CLIENT_ID
export const hasGitHubOAuth: boolean = !!GITHUB_CLIENT_ID

interface GoogleJwtPayload {
  name: string
  email: string
  picture: string
}

/**
 * Google 登录
 * 真实环境使用 Google Identity Services，无配置时走 Mock
 */
export async function loginWithGoogle(): Promise<User> {
  if (hasGoogleOAuth) {
    return new Promise<User>((resolve, reject) => {
      const script = document.createElement('script')
      script.src = 'https://accounts.google.com/gsi/client'
      script.async = true
      script.onload = () => {
        if (window.google) {
          window.google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID!,
            callback: async (response: { credential: string }) => {
              try {
                const payload = parseJwt(response.credential) as unknown as GoogleJwtPayload
                const user: User = {
                  name: payload.name,
                  email: payload.email,
                  avatar: payload.picture,
                  provider: 'google',
                }
                useAuthStore.getState().login(user)
                resolve(user)
              } catch {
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
export async function loginWithGitHub(): Promise<User | void> {
  if (hasGitHubOAuth) {
    const redirectUri = window.location.origin + '/auth/github/callback'
    const scope = 'read:user user:email'
    const state = generateState()
    sessionStorage.setItem('oauth_state', state)
    window.location.href =
      `https://github.com/login/oauth/authorize?client_id=${GITHUB_CLIENT_ID}` +
      `&redirect_uri=${encodeURIComponent(redirectUri)}` +
      `&scope=${encodeURIComponent(scope)}&state=${state}`
    return
  }

  console.info('[Auth] 使用 Mock 模式登录 GitHub，请配置 VITE_GITHUB_CLIENT_ID 启用真实 OAuth')
  await delay(800)
  const user = MOCK_USERS.github
  useAuthStore.getState().login(user)
  return user
}

/** 退出登录 */
export function logout(): void {
  useAuthStore.getState().logout()
}

/** 获取当前登录状态 */
export function isAuthenticated(): boolean {
  return useAuthStore.getState().isAuthenticated
}

/** 获取当前用户 */
export function getCurrentUser(): User | null {
  return useAuthStore.getState().user
}

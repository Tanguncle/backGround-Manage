import type { User } from '../types'

/** Mock 用户数据（未配置 OAuth 时使用） */
export const MOCK_USERS: Record<'google' | 'github', User> = {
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

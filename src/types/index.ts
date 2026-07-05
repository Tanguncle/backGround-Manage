import type { LucideIcon } from 'lucide-react'

/** 主题模式 */
export type Theme = 'light' | 'dark' | 'system' | 'glass'

/** 强调色 ID（设置项） */
export type Accent = 'indigo' | 'emerald' | 'rose' | 'amber' | 'sky'

/** 数据中使用的颜色名（'accent' 表示跟随当前强调色） */
export type ColorName = 'accent' | 'emerald' | 'amber' | 'rose' | 'sky'

/** OAuth 提供商 */
export type OAuthProvider = 'google' | 'github'

/** 用户信息 */
export interface User {
  name: string
  email: string
  avatar?: string
  provider: OAuthProvider
}

// ==================== Dashboard ====================
export interface StatItem {
  label: string
  value: string
  trend: 'up' | 'up-warn' | 'neutral'
  change: string
  icon: LucideIcon
  color: ColorName
}

export interface TodayTask {
  id: number
  title: string
  priority: 'high' | 'medium' | 'low'
  done: boolean
  tag?: string
}

export interface Activity {
  id: number
  user: string
  action: string
  time: string
}

// ==================== Projects ====================
export interface Project {
  id: number
  name: string
  desc: string
  progress: number
  members: number
  tasks: number
  color: ColorName
}

// ==================== Tasks ====================
export interface TaskColumn {
  id: string
  title: string
  color: string
}

export interface TaskItem {
  id: number
  title: string
  tag: string
  assignee: string
  due: string
}

// ==================== Calendar ====================
export interface CalendarEvent {
  title: string
  time: string
  color: ColorName
}

// ==================== Documents ====================
export type DocStatus = 'published' | 'reviewing' | 'draft' | 'editing' | 'review'

export interface DocItem {
  id: number
  title: string
  editor: string
  updated: string
  status: DocStatus
  words: number
}

// ==================== Team ====================
export interface TeamMember {
  id: number
  name: string
  role: string
  email: string
  online: boolean
  color: ColorName
  tasks: number
}

// ==================== Navigation ====================
export interface MenuItem {
  to: string
  label: string
  icon: LucideIcon
  end?: boolean
}

// ==================== Color Styles ====================
export interface ColorStyle {
  bar: string
  bg: string
  badge: string
  dot: string
  gradient: string
  hex: string
}

export interface StatusConfig {
  label: string
  class: string
}

export interface OnlineStatusConfig {
  dot: string
  label: string
  text: string
}

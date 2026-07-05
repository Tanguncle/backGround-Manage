import type { ColorName, ColorStyle, StatusConfig, OnlineStatusConfig, Accent } from '../types'

export const ACCENT_COLORS: { id: Accent; label: string; hex: string }[] = [
  { id: 'indigo',  label: '靛蓝', hex: '#4f46e5' },
  { id: 'emerald', label: '翠绿', hex: '#059669' },
  { id: 'rose',    label: '玫红', hex: '#e11d48' },
  { id: 'amber',   label: '琥珀', hex: '#d97706' },
  { id: 'sky',     label: '天蓝', hex: '#0284c7' },
]

export const COLOR_STYLES: Record<ColorName, ColorStyle> = {
  accent: {
    bar:      'bg-accent-500',
    bg:       'bg-accent-50 dark:bg-accent-900/30 text-accent-600',
    badge:    'bg-accent-100 text-accent-600 dark:bg-accent-900/40',
    dot:      'bg-accent-500',
    gradient: 'from-accent-400 to-accent-600',
    hex:      '#4f46e5',
  },
  emerald: {
    bar:      'bg-emerald-500',
    bg:       'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600',
    badge:    'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40',
    dot:      'bg-emerald-500',
    gradient: 'from-emerald-400 to-emerald-600',
    hex:      '#059669',
  },
  amber: {
    bar:      'bg-amber-500',
    bg:       'bg-amber-50 dark:bg-amber-900/30 text-amber-600',
    badge:    'bg-amber-100 text-amber-600 dark:bg-amber-900/40',
    dot:      'bg-amber-500',
    gradient: 'from-amber-400 to-amber-600',
    hex:      '#d97706',
  },
  rose: {
    bar:      'bg-rose-500',
    bg:       'bg-rose-50 dark:bg-rose-900/30 text-rose-600',
    badge:    'bg-rose-100 text-rose-600 dark:bg-rose-900/40',
    dot:      'bg-rose-500',
    gradient: 'from-rose-400 to-rose-600',
    hex:      '#e11d48',
  },
  sky: {
    bar:      'bg-sky-500',
    bg:       'bg-sky-50 dark:bg-sky-900/30 text-sky-600',
    badge:    'bg-sky-100 text-sky-600 dark:bg-sky-900/40',
    dot:      'bg-sky-500',
    gradient: 'from-sky-400 to-sky-600',
    hex:      '#0284c7',
  },
}

export const TAG_COLORS: Record<string, string> = {
  '设计': 'bg-accent-100 text-accent-600 dark:bg-accent-900/40',
  '文档': 'bg-sky-100 text-sky-600 dark:bg-sky-900/40',
  '研究': 'bg-amber-100 text-amber-600 dark:bg-amber-900/40',
  '前端': 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40',
  '后端': 'bg-rose-100 text-rose-600 dark:bg-rose-900/40',
  '规划': 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800',
  'Bug':  'bg-rose-100 text-rose-600 dark:bg-rose-900/40',
  '紧急': 'bg-rose-100 text-rose-600 dark:bg-rose-900/40',
}

export const STATUS_CONFIG: Record<string, StatusConfig> = {
  published: { label: '已发布', class: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300' },
  reviewing: { label: '评审中', class: 'bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300' },
  draft:     { label: '草稿',   class: 'bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400' },
  editing:   { label: '编辑中', class: 'bg-amber-100 text-amber-600 dark:bg-amber-900/40' },
  review:    { label: '评审中', class: 'bg-sky-100 text-sky-600 dark:bg-sky-900/40' },
}

export const ONLINE_STATUS: Record<string, OnlineStatusConfig> = {
  online:  { dot: 'bg-emerald-500', label: '在线', text: 'text-emerald-600' },
  away:    { dot: 'bg-amber-500',   label: '离开', text: 'text-amber-600' },
  offline: { dot: 'bg-neutral-400', label: '离线', text: 'text-neutral-400' },
}

import type { CalendarEvent } from '../types'

export const MONTHS: string[] = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月']
export const WEEKDAYS: string[] = ['日', '一', '二', '三', '四', '五', '六']

export const EVENTS: Record<string, CalendarEvent[]> = {
  '2026-07-03': [{ title: '项目评审',     time: '10:00', color: 'accent' }],
  '2026-07-05': [
    { title: '团队周会',     time: '09:30', color: 'accent' },
    { title: '产品同步',     time: '14:00', color: 'emerald' },
  ],
  '2026-07-08': [{ title: '设计评审',     time: '15:00', color: 'amber' }],
  '2026-07-12': [{ title: '客户演示',     time: '11:00', color: 'rose' }],
  '2026-07-15': [{ title: 'Sprint 回顾',  time: '16:00', color: 'accent' }],
  '2026-07-20': [{ title: '版本发布',     time: '10:00', color: 'emerald' }],
  '2026-07-25': [{ title: '月度总结',     time: '14:00', color: 'amber' }],
}

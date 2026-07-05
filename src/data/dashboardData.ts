import { FolderKanban, CheckSquare, Calendar, FileText } from 'lucide-react'
import type { StatItem, TodayTask, Activity } from '../types'

export const STATS: StatItem[] = [
  { label: '进行中项目', value: '8',  trend: 'up',      change: '2 较上周',     icon: FolderKanban, color: 'accent' },
  { label: '待办任务',   value: '23', trend: 'up-warn', change: '5 较昨日',     icon: CheckSquare,  color: 'amber' },
  { label: '今日会议',   value: '2',  trend: 'neutral', change: '下一场 14:00', icon: Calendar,      color: 'emerald' },
  { label: '未读文档',   value: '6',  trend: 'neutral', change: '3 份需评审',   icon: FileText,     color: 'sky' },
]

export const TODAY_TASKS: TodayTask[] = [
  { id: 1, title: '完成 Q3 路线图评审文档',     priority: 'high',   done: false },
  { id: 2, title: '回复客户反馈邮件',           priority: 'medium', done: true },
  { id: 3, title: '前端组件库重构 - 第二阶段',   priority: 'medium', done: false, tag: '设计' },
  { id: 4, title: '与产品同步本周进度',         priority: 'low',    done: false },
  { id: 5, title: '更新 API 文档',              priority: 'low',    done: false, tag: '文档' },
]

export const ACTIVITIES: Activity[] = [
  { id: 1, user: 'Alice', action: '完成了任务「设计登录页原型」',           time: '10 分钟前' },
  { id: 2, user: 'Bob',   action: '在项目「CollabDeck v2」中新建了 3 个任务', time: '1 小时前' },
  { id: 3, user: 'Carol', action: '上传了文档「Q3 产品规划」',               time: '3 小时前' },
  { id: 4, user: 'David', action: '评论了任务「API 接口设计」',             time: '5 小时前' },
  { id: 5, user: 'Eve',   action: '加入了团队',                              time: '昨天' },
]

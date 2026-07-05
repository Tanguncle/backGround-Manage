import type { Project } from '../types'

export const PROJECTS: Project[] = [
  { id: 1, name: 'CollabDeck v2.0',  desc: '下一代协作平台重构',   progress: 67, members: 5, tasks: 24, color: 'accent' },
  { id: 2, name: '移动端 App',        desc: 'iOS / Android 客户端', progress: 35, members: 4, tasks: 18, color: 'emerald' },
  { id: 3, name: '数据看板',          desc: '实时数据可视化与报表', progress: 90, members: 3, tasks: 12, color: 'amber' },
  { id: 4, name: 'API 网关',          desc: '微服务 API 统一接入层', progress: 50, members: 6, tasks: 31, color: 'rose' },
  { id: 5, name: '设计系统',          desc: '组件库与设计规范',     progress: 80, members: 2, tasks: 15, color: 'sky' },
  { id: 6, name: '用户反馈系统',      desc: '工单与客户反馈管理',   progress: 15, members: 3, tasks: 8,  color: 'accent' },
]

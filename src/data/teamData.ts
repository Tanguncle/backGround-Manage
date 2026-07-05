import type { TeamMember } from '../types'

export const MEMBERS: TeamMember[] = [
  { id: 1, name: '张三', role: '产品经理',    email: 'zhangsan@team.io', online: true,  color: 'accent',  tasks: 8 },
  { id: 2, name: '李四', role: '前端工程师',  email: 'lisi@team.io',     online: true,  color: 'emerald', tasks: 12 },
  { id: 3, name: '王五', role: '后端工程师',  email: 'wangwu@team.io',   online: false, color: 'amber',   tasks: 6 },
  { id: 4, name: '赵六', role: 'UI 设计师',   email: 'zhaoliu@team.io',  online: true,  color: 'rose',    tasks: 5 },
  { id: 5, name: '孙七', role: '测试工程师',  email: 'sunqi@team.io',    online: false, color: 'sky',     tasks: 9 },
  { id: 6, name: '周八', role: '运维工程师',  email: 'zhouba@team.io',   online: true,  color: 'accent',  tasks: 3 },
  { id: 7, name: '吴九', role: '数据分析师',  email: 'wujiu@team.io',    online: false, color: 'emerald', tasks: 4 },
  { id: 8, name: '郑十', role: '产品经理',    email: 'zhengshi@team.io', online: true,  color: 'amber',   tasks: 7 },
]

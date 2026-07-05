import type { TaskColumn, TaskItem } from '../types'

export const COLUMNS: TaskColumn[] = [
  { id: 'todo',  title: '待办',   color: 'bg-neutral-400' },
  { id: 'doing', title: '进行中', color: 'bg-accent-600' },
  { id: 'done',  title: '已完成', color: 'bg-emerald-500' },
]

export const INITIAL_TASKS: Record<string, TaskItem[]> = {
  todo: [
    { id: 1, title: '设计新版登录页原型', tag: '设计', assignee: 'Alice', due: '7/8' },
    { id: 2, title: 'API 接口文档编写',    tag: '文档', assignee: 'Bob',   due: '7/10' },
    { id: 3, title: '用户调研报告',        tag: '研究', assignee: 'Carol',  due: '7/12' },
  ],
  doing: [
    { id: 4, title: '前端组件库重构',      tag: '前端', assignee: 'David', due: '7/7' },
    { id: 5, title: '数据库迁移方案',      tag: '后端', assignee: 'Eve',   due: '7/9' },
  ],
  done: [
    { id: 6, title: 'Q3 路线图评审',       tag: '规划', assignee: 'Frank', due: '7/5' },
    { id: 7, title: '修复登录页样式问题',  tag: 'Bug',  assignee: 'Grace', due: '7/4' },
  ],
}

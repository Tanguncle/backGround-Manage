import type { DocItem } from '../types'

export const DOCUMENTS: DocItem[] = [
  { id: 1, title: 'Q3 产品路线图',       editor: '张三', updated: '2 小时前', status: 'reviewing', words: 3200 },
  { id: 2, title: 'API 接口设计文档 v2',  editor: '李四', updated: '5 小时前', status: 'published', words: 5800 },
  { id: 3, title: '用户调研报告',         editor: '王五', updated: '昨天',     status: 'published', words: 2400 },
  { id: 4, title: '技术架构方案',         editor: '赵六', updated: '2 天前',   status: 'draft',     words: 4100 },
  { id: 5, title: '设计规范与组件库',     editor: '孙七', updated: '3 天前',   status: 'published', words: 8900 },
  { id: 6, title: '部署运维手册',         editor: '周八', updated: '1 周前',   status: 'published', words: 6200 },
  { id: 7, title: '新员工入职指南',       editor: '吴九', updated: '2 周前',   status: 'published', words: 1500 },
]

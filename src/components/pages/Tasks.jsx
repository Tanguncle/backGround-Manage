import { useState } from 'react'
import { Plus, MoreHorizontal, Calendar as CalendarIcon } from 'lucide-react'

const COLUMNS = [
  { id: 'todo', title: '待办', color: 'bg-neutral-400' },
  { id: 'doing', title: '进行中', color: 'bg-accent-600' },
  { id: 'done', title: '已完成', color: 'bg-emerald-500' },
]

const INITIAL_TASKS = {
  todo: [
    { id: 1, title: '设计新版登录页原型', tag: '设计', assignee: 'Alice', due: '7/8' },
    { id: 2, title: 'API 接口文档编写', tag: '文档', assignee: 'Bob', due: '7/10' },
    { id: 3, title: '用户调研报告', tag: '研究', assignee: 'Carol', due: '7/12' },
  ],
  doing: [
    { id: 4, title: '前端组件库重构', tag: '前端', assignee: 'David', due: '7/7' },
    { id: 5, title: '数据库迁移方案', tag: '后端', assignee: 'Eve', due: '7/9' },
  ],
  done: [
    { id: 6, title: 'Q3 路线图评审', tag: '规划', assignee: 'Frank', due: '7/5' },
    { id: 7, title: '修复登录页样式问题', tag: 'Bug', assignee: 'Grace', due: '7/4' },
  ],
}

const TAG_COLORS = {
  '设计': 'bg-accent-100 text-accent-600 dark:bg-accent-900/40',
  '文档': 'bg-sky-100 text-sky-600 dark:bg-sky-900/40',
  '研究': 'bg-amber-100 text-amber-600 dark:bg-amber-900/40',
  '前端': 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40',
  '后端': 'bg-rose-100 text-rose-600 dark:bg-rose-900/40',
  '规划': 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800',
  'Bug': 'bg-rose-100 text-rose-600 dark:bg-rose-900/40',
}

export default function Tasks() {
  const [tasks, setTasks] = useState(INITIAL_TASKS)
  const [draggedId, setDraggedId] = useState(null)
  const [draggedFrom, setDraggedFrom] = useState(null)

  const handleDragStart = (id, from) => {
    setDraggedId(id)
    setDraggedFrom(from)
  }

  const handleDrop = (toCol) => {
    if (draggedId === null || !draggedFrom) return
    const task = tasks[draggedFrom].find((t) => t.id === draggedId)
    if (!task) return
    setTasks((prev) => ({
      ...prev,
      [draggedFrom]: prev[draggedFrom].filter((t) => t.id !== draggedId),
      [toCol]: [...prev[toCol], task],
    }))
    setDraggedId(null)
    setDraggedFrom(null)
  }

  return (
    <div className="space-y-6">
      {/* 页头 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">任务看板</h1>
          <p className="mt-1 text-sm text-neutral-500">拖拽任务卡片即可改变状态</p>
        </div>
        <button className="flex items-center gap-1.5 rounded-lg bg-accent-600 px-3 py-2 text-sm font-medium text-white hover:bg-accent-700">
          <Plus className="h-4 w-4" /> 新建任务
        </button>
      </div>

      {/* 看板 */}
      <div className="grid gap-4 md:grid-cols-3">
        {COLUMNS.map((col) => (
          <div
            key={col.id}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(col.id)}
            className="rounded-xl border border-neutral-200 bg-neutral-50/50 dark:border-neutral-800 dark:bg-neutral-900/50"
          >
            {/* 列头 */}
            <div className="flex items-center justify-between p-3">
              <div className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${col.color}`} />
                <span className="text-sm font-medium">{col.title}</span>
                <span className="text-xs text-neutral-400">{tasks[col.id].length}</span>
              </div>
              <button className="rounded p-1 hover:bg-neutral-200 dark:hover:bg-neutral-800">
                <MoreHorizontal className="h-4 w-4 text-neutral-400" />
              </button>
            </div>

            {/* 任务卡片 */}
            <div className="space-y-2 p-2 pt-0">
              {tasks[col.id].map((task) => (
                <div
                  key={task.id}
                  draggable
                  onDragStart={() => handleDragStart(task.id, col.id)}
                  className="cursor-move rounded-lg border border-neutral-200 bg-white p-3 shadow-soft transition-all hover:shadow-card dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <span className="text-sm font-medium">{task.title}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`rounded px-1.5 py-0.5 text-xs ${TAG_COLORS[task.tag] || TAG_COLORS['规划']}`}>
                      {task.tag}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1 text-xs text-neutral-400">
                        <CalendarIcon className="h-3 w-3" />
                        {task.due}
                      </span>
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-accent-400 to-accent-600 text-[10px] font-semibold text-white">
                        {task.assignee[0]}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* 添加按钮 */}
              <button className="flex w-full items-center justify-center gap-1 rounded-lg border border-dashed border-neutral-300 py-2 text-xs text-neutral-400 hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800">
                <Plus className="h-3 w-3" /> 添加任务
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

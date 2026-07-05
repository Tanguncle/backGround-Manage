import { useState } from 'react'
import { MoreHorizontal, Calendar as CalendarIcon } from 'lucide-react'
import { TAG_COLORS } from '../../utils/colors'
import { COLUMNS, INITIAL_TASKS } from '../../data/tasksData'
import type { TaskItem } from '../../types'
import PageHeader from '../ui/PageHeader'
import Card from '../ui/Card'

export default function Tasks() {
  const [tasks, setTasks] = useState<Record<string, TaskItem[]>>(INITIAL_TASKS)
  const [draggedId, setDraggedId] = useState<number | null>(null)
  const [draggedFrom, setDraggedFrom] = useState<string | null>(null)

  const handleDragStart = (id: number, from: string) => {
    setDraggedId(id)
    setDraggedFrom(from)
  }

  const handleDrop = (toCol: string) => {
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
      <PageHeader title="任务看板" subtitle="拖拽任务卡片即可改变状态" actionLabel="新建任务" />

      <div className="grid gap-4 md:grid-cols-3">
        {COLUMNS.map((col) => (
          <div
            key={col.id}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(col.id)}
            className="glass-card rounded-xl border border-neutral-200 bg-neutral-50/50 dark:border-neutral-800 dark:bg-neutral-900/50"
          >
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

            <div className="space-y-2 p-2 pt-0">
              {tasks[col.id].map((task) => (
                <Card key={task.id} padding="p-3" hover className="cursor-move" draggable onDragStart={() => handleDragStart(task.id, col.id)}>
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
                </Card>
              ))}

              <button className="flex w-full items-center justify-center gap-1 rounded-lg border border-dashed border-neutral-300 py-2 text-xs text-neutral-400 hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800">
                + 添加任务
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

import { useState } from 'react'
import { useAuthStore } from '../../store/useStore'
import { ArrowRight, Clock, CheckCircle2, Circle, TrendingUp } from 'lucide-react'
import { getGreeting } from '../../utils/helpers'
import { COLOR_STYLES } from '../../utils/colors'
import { STATS, TODAY_TASKS, ACTIVITIES } from '../../data/dashboardData'
import type { TodayTask } from '../../types'
import Card from '../ui/Card'

export default function Dashboard() {
  const user = useAuthStore((s) => s.user)
  const [tasks, setTasks] = useState<TodayTask[]>(TODAY_TASKS)

  const toggleTask = (id: number) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  const userName = user?.name?.split(' ')[0] || '朋友'
  const doneCount = tasks.filter((t) => t.done).length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          {getGreeting()}，{userName} 👋
        </h1>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          今天有 {tasks.length - doneCount} 个待办任务和 2 场会议
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((stat) => {
          const Icon = stat.icon
          const trendColor =
            stat.trend === 'up' ? 'text-emerald-600'
            : stat.trend === 'up-warn' ? 'text-rose-600'
            : 'text-neutral-400'
          return (
            <Card key={stat.label} padding="p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs text-neutral-500">{stat.label}</span>
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${COLOR_STYLES[stat.color].bg}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className={`mt-1 flex items-center gap-1 text-xs ${trendColor}`}>
                {stat.trend !== 'neutral' && <TrendingUp className="h-3 w-3" />}
                {stat.change}
              </div>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold">今日任务</h3>
              <button className="flex items-center gap-1 text-xs text-accent-600 hover:underline">
                查看全部 <ArrowRight className="h-3 w-3" />
              </button>
            </div>
            <div className="space-y-1">
              {tasks.map((task) => (
                <label
                  key={task.id}
                  className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2.5 hover:bg-neutral-50 dark:hover:bg-neutral-800"
                >
                  <button onClick={() => toggleTask(task.id)} className="shrink-0">
                    {task.done ? (
                      <CheckCircle2 className="h-5 w-5 text-accent-600" />
                    ) : (
                      <Circle className="h-5 w-5 text-neutral-300 dark:text-neutral-600" />
                    )}
                  </button>
                  <span className={`flex-1 text-sm ${task.done ? 'text-neutral-400 line-through' : ''}`}>
                    {task.title}
                  </span>
                  {task.tag && (
                    <span className="rounded bg-accent-100 px-2 py-0.5 text-xs text-accent-600 dark:bg-accent-900/40">
                      {task.tag}
                    </span>
                  )}
                  {task.priority === 'high' && !task.done && (
                    <span className="rounded bg-rose-100 px-2 py-0.5 text-xs text-rose-600 dark:bg-rose-900/40">
                      紧急
                    </span>
                  )}
                </label>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 border-t border-neutral-100 pt-3 text-xs text-neutral-400 dark:border-neutral-800">
              <CheckCircle2 className="h-3.5 w-3.5" />
              已完成 {doneCount}/{tasks.length}
            </div>
          </Card>
        </div>

        <div>
          <Card>
            <h3 className="mb-4 font-semibold">最近动态</h3>
            <div className="space-y-4">
              {ACTIVITIES.map((activity, i) => (
                <div key={activity.id} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-100 text-xs font-semibold text-accent-600 dark:bg-accent-900/40">
                      {activity.user[0]}
                    </div>
                    {i < ACTIVITIES.length - 1 && (
                      <div className="mt-1 h-full w-px flex-1 bg-neutral-200 dark:bg-neutral-800" />
                    )}
                  </div>
                  <div className="flex-1 pb-2">
                    <p className="text-sm">
                      <span className="font-medium">{activity.user}</span>{' '}
                      <span className="text-neutral-500 dark:text-neutral-400">{activity.action}</span>
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-neutral-400">
                      <Clock className="h-3 w-3" />
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

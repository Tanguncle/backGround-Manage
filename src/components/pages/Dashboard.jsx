import { useState } from 'react'
import { useAuthStore } from '../../store/useStore'
import {
  FolderKanban,
  CheckSquare,
  Calendar,
  FileText,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Clock,
  CheckCircle2,
  Circle,
} from 'lucide-react'

const STATS = [
  { label: '进行中项目', value: '8', trend: 'up', change: '2 较上周', icon: FolderKanban, color: 'accent' },
  { label: '待办任务', value: '23', trend: 'up', change: '5 较昨日', icon: CheckSquare, color: 'amber' },
  { label: '今日会议', value: '2', trend: 'neutral', change: '下一场 14:00', icon: Calendar, color: 'emerald' },
  { label: '未读文档', value: '6', trend: 'neutral', change: '3 份需评审', icon: FileText, color: 'sky' },
]

const TODAY_TASKS = [
  { id: 1, title: '完成 Q3 路线图评审文档', priority: 'high', done: false },
  { id: 2, title: '回复客户反馈邮件', priority: 'medium', done: true },
  { id: 3, title: '前端组件库重构 - 第二阶段', priority: 'medium', done: false, tag: '设计' },
  { id: 4, title: '与产品同步本周进度', priority: 'low', done: false },
  { id: 5, title: '更新 API 文档', priority: 'low', done: false, tag: '文档' },
]

const ACTIVITIES = [
  { id: 1, user: 'Alice', action: '完成了任务「设计登录页原型」', time: '10 分钟前' },
  { id: 2, user: 'Bob', action: '在项目「CollabDeck v2」中新建了 3 个任务', time: '1 小时前' },
  { id: 3, user: 'Carol', action: '上传了文档「Q3 产品规划」', time: '3 小时前' },
  { id: 4, user: 'David', action: '评论了任务「API 接口设计」', time: '5 小时前' },
  { id: 5, user: 'Eve', action: '加入了团队', time: '昨天' },
]

const COLOR_MAP = {
  accent: 'bg-accent-50 dark:bg-accent-900/30 text-accent-600',
  amber: 'bg-amber-50 dark:bg-amber-900/30 text-amber-600',
  emerald: 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600',
  sky: 'bg-sky-50 dark:bg-sky-900/30 text-sky-600',
}

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 6) return '凌晨好'
  if (hour < 9) return '早上好'
  if (hour < 12) return '上午好'
  if (hour < 14) return '中午好'
  if (hour < 18) return '下午好'
  return '晚上好'
}

export default function Dashboard() {
  const user = useAuthStore((s) => s.user)
  const [tasks, setTasks] = useState(TODAY_TASKS)

  const toggleTask = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  const userName = user?.name?.split(' ')[0] || '朋友'
  const doneCount = tasks.filter((t) => t.done).length

  return (
    <div className="space-y-6">
      {/* 欢迎条 */}
      <div>
        <h1 className="text-2xl font-bold">
          {getGreeting()}，{userName} 👋
        </h1>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          今天有 {tasks.length - doneCount} 个待办任务和 2 场会议
        </p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-neutral-200 bg-white p-4 shadow-soft dark:border-neutral-800 dark:bg-neutral-900"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs text-neutral-500">{stat.label}</span>
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${COLOR_MAP[stat.color]}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div
                className={`mt-1 flex items-center gap-1 text-xs ${
                  stat.trend === 'up'
                    ? stat.label === '待办任务'
                      ? 'text-rose-600'
                      : 'text-emerald-600'
                    : 'text-neutral-400'
                }`}
              >
                {stat.trend === 'up' &&
                  (stat.label === '待办任务' ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingUp className="h-3 w-3" />
                  ))}
                {stat.change}
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* 今日任务 */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-soft dark:border-neutral-800 dark:bg-neutral-900">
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
                  <span
                    className={`flex-1 text-sm ${task.done ? 'text-neutral-400 line-through' : ''}`}
                  >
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
          </div>
        </div>

        {/* 活动时间线 */}
        <div>
          <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-soft dark:border-neutral-800 dark:bg-neutral-900">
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
          </div>
        </div>
      </div>
    </div>
  )
}

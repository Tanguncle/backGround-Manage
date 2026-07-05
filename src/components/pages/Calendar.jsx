import { useState } from 'react'
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react'

const MONTHS = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月']
const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']

const EVENTS = {
  '2026-07-03': [{ title: '项目评审', time: '10:00', color: 'accent' }],
  '2026-07-05': [
    { title: '团队周会', time: '09:30', color: 'accent' },
    { title: '产品同步', time: '14:00', color: 'emerald' },
  ],
  '2026-07-08': [{ title: '设计评审', time: '15:00', color: 'amber' }],
  '2026-07-12': [{ title: '客户演示', time: '11:00', color: 'rose' }],
  '2026-07-15': [{ title: 'Sprint 回顾', time: '16:00', color: 'accent' }],
  '2026-07-20': [{ title: '版本发布', time: '10:00', color: 'emerald' }],
  '2026-07-25': [{ title: '月度总结', time: '14:00', color: 'amber' }],
}

const EVENT_COLORS = {
  accent: 'bg-accent-500',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  rose: 'bg-rose-500',
}

function formatDate(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

export default function Calendar() {
  const today = new Date()
  const [currentDate, setCurrentDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const [selectedDay, setSelectedDay] = useState(today.getDate())

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstDayOfWeek = new Date(year, month, 1).getDay()

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1))
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1))

  const selectedDateStr = formatDate(year, month, selectedDay)
  const selectedEvents = EVENTS[selectedDateStr] || []
  const isToday = (day) =>
    today.getFullYear() === year &&
    today.getMonth() === month &&
    today.getDate() === day

  return (
    <div className="space-y-6">
      {/* 页头 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">日历</h1>
          <p className="mt-1 text-sm text-neutral-500">{year} 年 {MONTHS[month]}</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={prevMonth} className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => {
              setCurrentDate(new Date(today.getFullYear(), today.getMonth(), 1))
              setSelectedDay(today.getDate())
            }}
            className="rounded-lg border border-neutral-200 px-3 py-1.5 text-sm hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-800"
          >
            今天
          </button>
          <button onClick={nextMonth} className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800">
            <ChevronRight className="h-5 w-5" />
          </button>
          <button className="flex items-center gap-1.5 rounded-lg bg-accent-600 px-3 py-2 text-sm font-medium text-white hover:bg-accent-700 ml-2">
            <Plus className="h-4 w-4" /> 新建事件
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* 日历主体 */}
        <div className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
          {/* 星期表头 */}
          <div className="mb-2 grid grid-cols-7 gap-1">
            {WEEKDAYS.map((day) => (
              <div key={day} className="py-2 text-center text-xs font-medium text-neutral-400">
                {day}
              </div>
            ))}
          </div>
          {/* 日期格 */}
          <div className="grid grid-cols-7 gap-1">
            {/* 月初空白 */}
            {Array.from({ length: firstDayOfWeek }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}
            {/* 日期 */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1
              const dateStr = formatDate(year, month, day)
              const events = EVENTS[dateStr] || []
              const selected = selectedDay === day
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`aspect-square rounded-lg border p-1 text-left transition-colors ${
                    selected
                      ? 'border-accent-500 bg-accent-50 dark:bg-accent-900/30'
                      : 'border-transparent hover:bg-neutral-50 dark:hover:bg-neutral-800'
                  }`}
                >
                  <div
                    className={`text-sm ${
                      isToday(day)
                        ? 'flex h-6 w-6 items-center justify-center rounded-full bg-accent-600 text-white font-medium'
                        : 'text-neutral-700 dark:text-neutral-300'
                    }`}
                  >
                    {day}
                  </div>
                  {events.length > 0 && (
                    <div className="mt-0.5 flex flex-wrap gap-0.5">
                      {events.slice(0, 3).map((e, idx) => (
                        <span key={idx} className={`h-1.5 w-1.5 rounded-full ${EVENT_COLORS[e.color]}`} />
                      ))}
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* 右侧事件列表 */}
        <div className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
          <h3 className="mb-3 font-semibold">
            {month + 1} 月 {selectedDay} 日
          </h3>
          {selectedEvents.length > 0 ? (
            <div className="space-y-2">
              {selectedEvents.map((event, idx) => (
                <div key={idx} className="flex items-center gap-3 rounded-lg border border-neutral-200 p-3 dark:border-neutral-800">
                  <div className={`h-2 w-2 rounded-full ${EVENT_COLORS[event.color]}`} />
                  <div className="flex-1">
                    <div className="text-sm font-medium">{event.title}</div>
                    <div className="text-xs text-neutral-400">{event.time}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center text-sm text-neutral-400">
              <p>今日暂无事件</p>
              <button className="mt-2 flex items-center gap-1 mx-auto text-xs text-accent-600 hover:underline">
                <Plus className="h-3 w-3" /> 添加事件
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

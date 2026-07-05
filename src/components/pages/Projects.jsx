import { useState } from 'react'
import { LayoutGrid, List, Plus, Search, FolderKanban } from 'lucide-react'

const PROJECTS = [
  { id: 1, name: 'CollabDeck v2.0', desc: '下一代协作平台重构', progress: 67, members: 5, tasks: 24, color: 'accent' },
  { id: 2, name: '移动端 App', desc: 'iOS / Android 客户端开发', progress: 35, members: 4, tasks: 18, color: 'emerald' },
  { id: 3, name: '数据看板', desc: '实时数据可视化与报表', progress: 90, members: 3, tasks: 12, color: 'amber' },
  { id: 4, name: 'API 网关', desc: '微服务 API 统一接入层', progress: 50, members: 6, tasks: 31, color: 'rose' },
  { id: 5, name: '设计系统', desc: '组件库与设计规范', progress: 80, members: 2, tasks: 15, color: 'sky' },
  { id: 6, name: '用户反馈系统', desc: '工单与客户反馈管理', progress: 15, members: 3, tasks: 8, color: 'accent' },
]

const COLOR_BAR = {
  accent: 'bg-accent-500',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  rose: 'bg-rose-500',
  sky: 'bg-sky-500',
}

const COLOR_BG = {
  accent: 'bg-accent-50 dark:bg-accent-900/30 text-accent-600',
  emerald: 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600',
  amber: 'bg-amber-50 dark:bg-amber-900/30 text-amber-600',
  rose: 'bg-rose-50 dark:bg-rose-900/30 text-rose-600',
  sky: 'bg-sky-50 dark:bg-sky-900/30 text-sky-600',
}

export default function Projects() {
  const [view, setView] = useState('grid') // 'grid' | 'list'
  const [search, setSearch] = useState('')

  const filtered = PROJECTS.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* 页头 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">项目</h1>
          <p className="mt-1 text-sm text-neutral-500">共 {PROJECTS.length} 个项目</p>
        </div>
        <button className="flex items-center gap-1.5 rounded-lg bg-accent-600 px-3 py-2 text-sm font-medium text-white hover:bg-accent-700">
          <Plus className="h-4 w-4" /> 新建项目
        </button>
      </div>

      {/* 工具栏 */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="搜索项目..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 w-full rounded-lg border border-neutral-200 bg-white pl-8 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/30 dark:border-neutral-800 dark:bg-neutral-900"
          />
        </div>
        <div className="flex gap-1 rounded-lg bg-neutral-100 p-1 dark:bg-neutral-800">
          <button
            onClick={() => setView('grid')}
            className={`flex h-7 w-7 items-center justify-center rounded-md ${view === 'grid' ? 'bg-white dark:bg-neutral-700 shadow-sm' : ''}`}
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button
            onClick={() => setView('list')}
            className={`flex h-7 w-7 items-center justify-center rounded-md ${view === 'list' ? 'bg-white dark:bg-neutral-700 shadow-sm' : ''}`}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 项目网格 */}
      {view === 'grid' ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="cursor-pointer rounded-xl border border-neutral-200 bg-white p-5 shadow-soft transition-all hover:shadow-card dark:border-neutral-800 dark:bg-neutral-900"
            >
              <div className="mb-3 flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${COLOR_BG[project.color]}`}>
                  <FolderKanban className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold">{project.name}</h3>
                  <p className="truncate text-xs text-neutral-400">{project.desc}</p>
                </div>
              </div>
              <div className="mb-2 h-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800">
                <div
                  className={`h-full rounded-full ${COLOR_BAR[project.color]}`}
                  style={{ width: `${project.progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span>进度 {project.progress}%</span>
                <span>{project.tasks} 个任务</span>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-neutral-100 pt-3 dark:border-neutral-800">
                <div className="flex -space-x-2">
                  {[...Array(Math.min(project.members, 3))].map((_, i) => (
                    <div
                      key={i}
                      className="h-6 w-6 rounded-full border-2 border-white bg-gradient-to-br from-accent-400 to-accent-600 dark:border-neutral-900"
                    />
                  ))}
                  {project.members > 3 && (
                    <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-neutral-200 text-[10px] dark:border-neutral-900 dark:bg-neutral-700">
                      +{project.members - 3}
                    </div>
                  )}
                </div>
                <span className="text-xs text-neutral-400">{project.members} 成员</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        // 列表视图
        <div className="overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
          <table className="w-full text-sm">
            <thead className="bg-neutral-50 dark:bg-neutral-900">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-neutral-500">项目</th>
                <th className="px-4 py-3 text-left font-medium text-neutral-500">进度</th>
                <th className="px-4 py-3 text-left font-medium text-neutral-500">任务</th>
                <th className="px-4 py-3 text-left font-medium text-neutral-500">成员</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-neutral-900">
              {filtered.map((project) => (
                <tr key={project.id} className="border-t border-neutral-100 hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-800/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${COLOR_BG[project.color]}`}>
                        <FolderKanban className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="font-medium">{project.name}</div>
                        <div className="text-xs text-neutral-400">{project.desc}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-20 rounded-full bg-neutral-100 dark:bg-neutral-800">
                        <div className={`h-full rounded-full ${COLOR_BAR[project.color]}`} style={{ width: `${project.progress}%` }} />
                      </div>
                      <span className="text-xs">{project.progress}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-neutral-500">{project.tasks}</td>
                  <td className="px-4 py-3 text-neutral-500">{project.members}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 空状态 */}
      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <FolderKanban className="mb-3 h-12 w-12 text-neutral-300" />
          <p className="text-sm text-neutral-400">没有找到匹配的项目</p>
        </div>
      )}
    </div>
  )
}

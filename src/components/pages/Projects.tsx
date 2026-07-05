import { useState } from 'react'
import { LayoutGrid, List, FolderKanban } from 'lucide-react'
import { COLOR_STYLES } from '../../utils/colors'
import { PROJECTS } from '../../data/projectsData'
import Card from '../ui/Card'
import SearchInput from '../ui/SearchInput'
import EmptyState from '../ui/EmptyState'
import PageHeader from '../ui/PageHeader'

type ViewMode = 'grid' | 'list'

export default function Projects() {
  const [view, setView] = useState<ViewMode>('grid')
  const [search, setSearch] = useState('')

  const filtered = PROJECTS.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <PageHeader title="项目" subtitle={`共 ${PROJECTS.length} 个项目`} actionLabel="新建项目" />

      <div className="flex items-center gap-3">
        <SearchInput value={search} onChange={(e) => setSearch(e.target.value)} placeholder="搜索项目..." />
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

      {view === 'grid' ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <Card key={project.id} padding="p-5" hover className="cursor-pointer">
              <div className="mb-3 flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${COLOR_STYLES[project.color].bg}`}>
                  <FolderKanban className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold">{project.name}</h3>
                  <p className="truncate text-xs text-neutral-400">{project.desc}</p>
                </div>
              </div>
              <div className="mb-2 h-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800">
                <div
                  className={`h-full rounded-full ${COLOR_STYLES[project.color].bar}`}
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
            </Card>
          ))}
        </div>
      ) : (
        <div className="glass-card overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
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
                      <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${COLOR_STYLES[project.color].bg}`}>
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
                        <div className={`h-full rounded-full ${COLOR_STYLES[project.color].bar}`} style={{ width: `${project.progress}%` }} />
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

      {filtered.length === 0 && <EmptyState icon={FolderKanban} message="没有找到匹配的项目" />}
    </div>
  )
}

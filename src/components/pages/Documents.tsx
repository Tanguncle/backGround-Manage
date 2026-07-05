import { useState } from 'react'
import { FileText, MoreHorizontal, SortDesc } from 'lucide-react'
import { STATUS_CONFIG } from '../../utils/colors'
import { DOCUMENTS } from '../../data/documentsData'
import SearchInput from '../ui/SearchInput'
import EmptyState from '../ui/EmptyState'
import PageHeader from '../ui/PageHeader'

type SortMode = 'updated' | 'title'

export default function Documents() {
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState<SortMode>('updated')

  const filtered = DOCUMENTS.filter((d) =>
    d.title.toLowerCase().includes(search.toLowerCase())
  ).sort((a, b) => {
    if (sortBy === 'title') return a.title.localeCompare(b.title)
    return 0
  })

  return (
    <div className="space-y-6">
      <PageHeader title="文档" subtitle={`共 ${DOCUMENTS.length} 篇文档`} actionLabel="新建文档" />

      <div className="flex items-center gap-3">
        <SearchInput value={search} onChange={(e) => setSearch(e.target.value)} placeholder="搜索文档..." />
        <button
          onClick={() => setSortBy(sortBy === 'updated' ? 'title' : 'updated')}
          className="flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-2 text-sm hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-800"
        >
          <SortDesc className="h-4 w-4" />
          {sortBy === 'updated' ? '最近更新' : '标题排序'}
        </button>
      </div>

      <div className="glass-card overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
        <table className="w-full">
          <thead className="bg-neutral-50 dark:bg-neutral-900">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">标题</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider hidden sm:table-cell">编辑者</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">状态</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider hidden sm:table-cell">字数</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">更新时间</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100 bg-white dark:divide-neutral-800 dark:bg-neutral-900">
            {filtered.map((doc) => {
              const status = STATUS_CONFIG[doc.status]
              return (
                <tr key={doc.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/50 cursor-pointer">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-50 dark:bg-accent-900/30">
                        <FileText className="h-4 w-4 text-accent-600" />
                      </div>
                      <span className="font-medium text-sm">{doc.title}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-neutral-500 hidden sm:table-cell">{doc.editor}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded px-2 py-0.5 text-xs ${status.class}`}>{status.label}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-neutral-500 hidden sm:table-cell">{doc.words.toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm text-neutral-500">{doc.updated}</td>
                  <td className="px-4 py-3">
                    <button className="rounded p-1 hover:bg-neutral-200 dark:hover:bg-neutral-700">
                      <MoreHorizontal className="h-4 w-4 text-neutral-400" />
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && <EmptyState icon={FileText} message="没有找到匹配的文档" />}
    </div>
  )
}

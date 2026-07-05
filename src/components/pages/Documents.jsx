import { useState } from 'react'
import { Plus, Search, FileText, MoreHorizontal, SortDesc } from 'lucide-react'

const DOCUMENTS = [
  { id: 1, title: 'Q3 产品路线图', editor: '张三', updated: '2 小时前', status: 'reviewing', words: 3200 },
  { id: 2, title: 'API 接口设计文档 v2', editor: '李四', updated: '5 小时前', status: 'published', words: 5800 },
  { id: 3, title: '用户调研报告', editor: '王五', updated: '昨天', status: 'published', words: 2400 },
  { id: 4, title: '技术架构方案', editor: '赵六', updated: '2 天前', status: 'draft', words: 4100 },
  { id: 5, title: '设计规范与组件库', editor: '孙七', updated: '3 天前', status: 'published', words: 8900 },
  { id: 6, title: '部署运维手册', editor: '周八', updated: '1 周前', status: 'published', words: 6200 },
  { id: 7, title: '新员工入职指南', editor: '吴九', updated: '2 周前', status: 'published', words: 1500 },
]

const STATUS_CONFIG = {
  published: { label: '已发布', class: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300' },
  reviewing: { label: '评审中', class: 'bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300' },
  draft: { label: '草稿', class: 'bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400' },
}

export default function Documents() {
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('updated') // updated | title

  const filtered = DOCUMENTS.filter((d) =>
    d.title.toLowerCase().includes(search.toLowerCase())
  ).sort((a, b) => {
    if (sortBy === 'title') return a.title.localeCompare(b.title)
    return 0 // 保持原序作为"最近更新"
  })

  return (
    <div className="space-y-6">
      {/* 页头 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">文档</h1>
          <p className="mt-1 text-sm text-neutral-500">共 {DOCUMENTS.length} 篇文档</p>
        </div>
        <button className="flex items-center gap-1.5 rounded-lg bg-accent-600 px-3 py-2 text-sm font-medium text-white hover:bg-accent-700">
          <Plus className="h-4 w-4" /> 新建文档
        </button>
      </div>

      {/* 工具栏 */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="搜索文档..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 w-full rounded-lg border border-neutral-200 bg-white pl-8 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/30 dark:border-neutral-800 dark:bg-neutral-900"
          />
        </div>
        <button
          onClick={() => setSortBy(sortBy === 'updated' ? 'title' : 'updated')}
          className="flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-2 text-sm hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-800"
        >
          <SortDesc className="h-4 w-4" />
          {sortBy === 'updated' ? '最近更新' : '标题排序'}
        </button>
      </div>

      {/* 文档列表 */}
      <div className="overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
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

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <FileText className="mb-3 h-12 w-12 text-neutral-300" />
          <p className="text-sm text-neutral-400">没有找到匹配的文档</p>
        </div>
      )}
    </div>
  )
}

import { UserPlus, Mail, MoreHorizontal } from 'lucide-react'

const MEMBERS = [
  { id: 1, name: '张三', role: '产品经理', email: 'zhangsan@team.io', online: true, color: 'accent', tasks: 8 },
  { id: 2, name: '李四', role: '前端工程师', email: 'lisi@team.io', online: true, color: 'emerald', tasks: 12 },
  { id: 3, name: '王五', role: '后端工程师', email: 'wangwu@team.io', online: false, color: 'amber', tasks: 6 },
  { id: 4, name: '赵六', role: 'UI 设计师', email: 'zhaoliu@team.io', online: true, color: 'rose', tasks: 5 },
  { id: 5, name: '孙七', role: '测试工程师', email: 'sunqi@team.io', online: false, color: 'sky', tasks: 9 },
  { id: 6, name: '周八', role: '运维工程师', email: 'zhouba@team.io', online: true, color: 'accent', tasks: 3 },
  { id: 7, name: '吴九', role: '数据分析师', email: 'wujiu@team.io', online: false, color: 'emerald', tasks: 4 },
  { id: 8, name: '郑十', role: '产品经理', email: 'zhengshi@team.io', online: true, color: 'amber', tasks: 7 },
]

const COLOR_GRADIENTS = {
  accent: 'from-accent-400 to-accent-600',
  emerald: 'from-emerald-400 to-emerald-600',
  amber: 'from-amber-400 to-amber-600',
  rose: 'from-rose-400 to-rose-600',
  sky: 'from-sky-400 to-sky-600',
}

export default function Team() {
  const onlineCount = MEMBERS.filter((m) => m.online).length

  return (
    <div className="space-y-6">
      {/* 页头 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">团队</h1>
          <p className="mt-1 text-sm text-neutral-500">
            共 {MEMBERS.length} 名成员 · {onlineCount} 人在线
          </p>
        </div>
        <button className="flex items-center gap-1.5 rounded-lg bg-accent-600 px-3 py-2 text-sm font-medium text-white hover:bg-accent-700">
          <UserPlus className="h-4 w-4" /> 邀请成员
        </button>
      </div>

      {/* 成员卡片网格 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {MEMBERS.map((member) => (
          <div
            key={member.id}
            className="rounded-xl border border-neutral-200 bg-white p-4 shadow-soft transition-all hover:shadow-card dark:border-neutral-800 dark:bg-neutral-900"
          >
            {/* 头像 + 在线状态 */}
            <div className="mb-3 flex items-start justify-between">
              <div className="relative">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${COLOR_GRADIENTS[member.color]} text-white font-semibold`}
                >
                  {member.name[0]}
                </div>
                <span
                  className={`absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-neutral-900 ${
                    member.online ? 'bg-emerald-500' : 'bg-neutral-300 dark:bg-neutral-600'
                  }`}
                />
              </div>
              <button className="rounded p-1 hover:bg-neutral-100 dark:hover:bg-neutral-800">
                <MoreHorizontal className="h-4 w-4 text-neutral-400" />
              </button>
            </div>

            {/* 信息 */}
            <h3 className="font-semibold">{member.name}</h3>
            <p className="text-xs text-neutral-400">{member.role}</p>

            {/* 邮箱 */}
            <div className="mt-3 flex items-center gap-1.5 text-xs text-neutral-400">
              <Mail className="h-3 w-3" />
              <span className="truncate">{member.email}</span>
            </div>

            {/* 任务统计 */}
            <div className="mt-3 flex items-center justify-between border-t border-neutral-100 pt-3 dark:border-neutral-800">
              <div className="text-xs text-neutral-400">进行中任务</div>
              <span className="rounded-md bg-accent-50 px-1.5 py-0.5 text-xs font-medium text-accent-600 dark:bg-accent-900/40">
                {member.tasks}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

import { UserPlus, Mail, MoreHorizontal } from 'lucide-react'
import { COLOR_STYLES } from '../../utils/colors'
import { MEMBERS } from '../../data/teamData'
import Avatar from '../ui/Avatar'
import Card from '../ui/Card'
import PageHeader from '../ui/PageHeader'

export default function Team() {
  const onlineCount = MEMBERS.filter((m) => m.online).length

  return (
    <div className="space-y-6">
      <PageHeader title="团队" subtitle={`共 ${MEMBERS.length} 名成员 · ${onlineCount} 人在线`} actionLabel="邀请成员" actionIcon={UserPlus} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {MEMBERS.map((member) => (
          <Card key={member.id} padding="p-4" hover>
            <div className="mb-3 flex items-start justify-between">
              <Avatar
                name={member.name}
                size="lg"
                online={member.online}
                gradient={COLOR_STYLES[member.color].gradient}
              />
              <button className="rounded p-1 hover:bg-neutral-100 dark:hover:bg-neutral-800">
                <MoreHorizontal className="h-4 w-4 text-neutral-400" />
              </button>
            </div>

            <h3 className="font-semibold">{member.name}</h3>
            <p className="text-xs text-neutral-400">{member.role}</p>

            <div className="mt-3 flex items-center gap-1.5 text-xs text-neutral-400">
              <Mail className="h-3 w-3" />
              <span className="truncate">{member.email}</span>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-neutral-100 pt-3 dark:border-neutral-800">
              <div className="text-xs text-neutral-400">进行中任务</div>
              <span className="rounded-md bg-accent-50 px-1.5 py-0.5 text-xs font-medium text-accent-600 dark:bg-accent-900/40">
                {member.tasks}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

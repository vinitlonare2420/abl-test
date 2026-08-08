import { Inbox } from 'lucide-react'
import type { ReactNode } from 'react'

export default function EmptyState({ title, description, icon }: { title: string; description: string; icon?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center text-center gap-2 py-14 px-6">
      <div className="w-10 h-10 rounded-full bg-panel flex items-center justify-center text-ink-400">
        {icon ?? <Inbox size={18} />}
      </div>
      <p className="text-sm font-semibold text-ink-900">{title}</p>
      <p className="text-sm text-ink-500 max-w-sm">{description}</p>
    </div>
  )
}

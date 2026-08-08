import { AlertTriangle } from 'lucide-react'

export default function ErrorState({ title = 'Something went wrong', description = 'This data could not be loaded. Try again in a moment.' }: { title?: string; description?: string }) {
  return (
    <div className="flex flex-col items-center justify-center text-center gap-2 py-14 px-6">
      <div className="w-10 h-10 rounded-full bg-[#FBEAE7] flex items-center justify-center text-negative">
        <AlertTriangle size={18} />
      </div>
      <p className="text-sm font-semibold text-ink-900">{title}</p>
      <p className="text-sm text-ink-500 max-w-sm">{description}</p>
    </div>
  )
}

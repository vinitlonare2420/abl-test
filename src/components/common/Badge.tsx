import type { ReactNode } from 'react'

type Tone = 'positive' | 'negative' | 'warning' | 'neutral' | 'brand'

const toneClasses: Record<Tone, string> = {
  positive: 'bg-[#E9F5EE] text-positive',
  negative: 'bg-[#FBEAE7] text-negative',
  warning: 'bg-[#FBF1DE] text-warning',
  neutral: 'bg-panel text-ink-500',
  brand: 'bg-forest-50 text-forest-700',
}

export default function Badge({ children, tone = 'neutral', className = '' }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${toneClasses[tone]} ${className}`}>
      {children}
    </span>
  )
}

export default function LoadingState({ label = 'Loading data…', className = 'h-40' }: { label?: string; className?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-2 text-ink-400 ${className}`}>
      <div className="w-5 h-5 rounded-full border-2 border-line border-t-forest-500 animate-spin" />
      <p className="text-xs">{label}</p>
    </div>
  )
}

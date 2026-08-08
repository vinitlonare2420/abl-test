import type { SelectHTMLAttributes } from 'react'
import { ChevronDown } from 'lucide-react'

interface Option {
  value: string
  label: string
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
  options: Option[]
  onChange: (value: string) => void
  label?: string
}

export default function Select({ options, onChange, label, value, className = '', ...rest }: SelectProps) {
  return (
    <label className="flex flex-col gap-1">
      {label && <span className="text-xs font-medium text-ink-500">{label}</span>}
      <span className="relative inline-block">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`appearance-none bg-white border border-line rounded-md pl-3 pr-8 py-2 text-sm font-medium text-ink-900 hover:border-forest-500 focus:border-forest-500 cursor-pointer ${className}`}
          {...rest}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown size={15} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-400" />
      </span>
    </label>
  )
}

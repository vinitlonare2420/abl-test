import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  padded?: boolean
}

export default function Card({ children, className = '', padded = true }: CardProps) {
  return (
    <div className={`bg-white border border-line rounded-card shadow-card ${padded ? 'p-5' : ''} ${className}`}>
      {children}
    </div>
  )
}

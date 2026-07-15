import { ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface BadgeProps {
  children: ReactNode
  color?: 'blue' | 'green' | 'amber' | 'red' | 'slate' | 'violet' | 'cyan'
  dot?: boolean
  className?: string
}

const colorMap = {
  blue: 'bg-brand-50 text-brand-700 ring-brand-200',
  green: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  amber: 'bg-amber-50 text-amber-700 ring-amber-200',
  red: 'bg-rose-50 text-rose-600 ring-rose-200',
  slate: 'bg-slate-100 text-slate-600 ring-slate-200',
  violet: 'bg-violet-50 text-violet-700 ring-violet-200',
  cyan: 'bg-cyan-50 text-cyan-700 ring-cyan-200',
}

const dotColorMap = {
  blue: 'bg-brand-500',
  green: 'bg-emerald-500',
  amber: 'bg-amber-500',
  red: 'bg-rose-500',
  slate: 'bg-slate-400',
  violet: 'bg-violet-500',
  cyan: 'bg-cyan-500',
}

export function Badge({ children, color = 'slate', dot, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ring-1 ring-inset',
        colorMap[color],
        className
      )}
    >
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full', dotColorMap[color])} />}
      {children}
    </span>
  )
}

// Helper maps for domain-specific statuses
export const orderStatusColor: Record<string, BadgeProps['color']> = {
  Pending: 'amber',
  Processing: 'blue',
  Completed: 'green',
  Cancelled: 'red',
}

export const productStatusColor: Record<string, BadgeProps['color']> = {
  'In Stock': 'green',
  'Low Stock': 'amber',
  'Out of Stock': 'red',
}

export const customerStatusColor: Record<string, BadgeProps['color']> = {
  Active: 'green',
  Inactive: 'slate',
  Lead: 'violet',
}

export const serviceStatusColor: Record<string, BadgeProps['color']> = {
  Ongoing: 'blue',
  Completed: 'green',
  'On Hold': 'amber',
  'Not Started': 'slate',
}

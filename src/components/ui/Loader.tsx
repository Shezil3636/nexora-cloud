import { cn } from '@/utils/cn'

export function Loader({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <div
      className={cn('inline-block rounded-full border-2 border-slate-200 border-t-brand-600 animate-spin', className)}
      style={{ width: size, height: size }}
    />
  )
}

export function PageLoader() {
  return (
    <div className="flex items-center justify-center h-full min-h-[50vh]">
      <Loader size={32} />
    </div>
  )
}

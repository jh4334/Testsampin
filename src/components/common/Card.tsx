import { clsx } from 'clsx'

interface CardProps {
  title?: string
  children: React.ReactNode
  className?: string
  headerRight?: React.ReactNode
}

export function Card({ title, children, className, headerRight }: CardProps) {
  return (
    <div className={clsx('bg-white rounded-card shadow-card p-4 flex flex-col gap-2', className)}>
      {title && (
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-sm font-semibold text-gray-700">{title}</h3>
          {headerRight}
        </div>
      )}
      {children}
    </div>
  )
}

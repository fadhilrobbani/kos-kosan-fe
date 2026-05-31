import { cn } from '#/lib/utils'
import type { Property } from '#/lib/properties-api'

const TYPE_LABELS: Record<Property['type'], string> = {
  kost_putra: 'Kost Putra',
  kost_putri: 'Kost Putri',
  kost_mixed: 'Kost Campur',
  apartemen: 'Apartemen',
}

const TYPE_COLORS: Record<Property['type'], string> = {
  kost_putra: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  kost_putri: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300',
  kost_mixed: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300',
  apartemen: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
}

interface PropertyTypeBadgeProps {
  type: Property['type']
  className?: string
}

export function PropertyTypeBadge({ type, className }: PropertyTypeBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        TYPE_COLORS[type],
        className,
      )}
    >
      {TYPE_LABELS[type]}
    </span>
  )
}

export { TYPE_LABELS }

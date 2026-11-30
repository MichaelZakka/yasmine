import { cn } from '@/lib/cn'
import type { AvailabilityStatus } from '@/lib/types'

import styles from './AvailabilityBadge.module.css'

type AvailabilityBadgeProps = {
  status: AvailabilityStatus
  label: string
  className?: string
}

/** A small status dot and label: solid while commissions are open. */
export function AvailabilityBadge({ status, label, className }: AvailabilityBadgeProps) {
  return (
    <span className={cn(styles.badge, className)} data-status={status}>
      <span className={styles.ember} aria-hidden="true" />
      <span>{label}</span>
    </span>
  )
}

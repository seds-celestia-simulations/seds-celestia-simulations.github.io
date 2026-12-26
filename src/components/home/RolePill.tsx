import { Star, Pen } from '@/components/icons'

export function RolePill({ role }: { role: string }) {
  const kind = role === 'Lead' ? 'lead' : role === 'Secretary' ? 'secretary' : 'other'
  return (
    <span className={`role-pill role-pill-${kind}`} aria-hidden="true">
      {kind === 'lead' && <Star size={12} />}
      {kind === 'secretary' && <Pen size={12} />}
      <span>{role}</span>
    </span>
  )
}

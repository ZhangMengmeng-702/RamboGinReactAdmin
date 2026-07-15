import React, { useEffect, useState } from 'react'
import { StatusBadge } from '../atoms'
import type { StatusType } from '../atoms/StatusBadge'

export interface ActivityItemProps {
  user: string
  action: string
  target: string
  time: string
  status: StatusType
  delay?: number
}

export const ActivityItem: React.FC<ActivityItemProps> = ({
  user, action, target, time, status, delay = 0,
}) => {
  const [visible, setVisible] = useState(false)
  useEffect(() => { const t = setTimeout(() => setVisible(true), delay); return () => clearTimeout(t) }, [delay])

  const dotColor = { success: '#6EE7B7', pending: '#FCD34D', error: '#FCA5A5', info: '#A78BFA' }[status]

  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', gap: 12, padding: '10px 0',
      borderBottom: '1px solid rgba(167, 139, 250, 0.06)',
      opacity: visible ? 1 : 0, transform: visible ? 'translateX(0)' : 'translateX(-10px)',
      transition: `all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${delay}ms`,
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 4, gap: 2 }}>
        <div style={{
          width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
          background: dotColor, boxShadow: `0 0 8px ${dotColor}66`,
        }} />
        <div style={{ width: 1, flex: 1, minHeight: 20, background: `linear-gradient(180deg, ${dotColor}44, transparent)` }} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div>
          <span style={{ fontWeight: 600, color: 'var(--color-text)', marginRight: 4 }}>{user}</span>
          <span style={{ color: 'var(--color-text-secondary)', marginRight: 4 }}>{action}</span>
          <span style={{ color: 'var(--color-primary-light)', fontSize: 12 }}>{target}</span>
        </div>
        <span style={{ display: 'block', fontSize: 12, color: 'var(--color-text-light)', marginTop: 3 }}>{time}</span>
      </div>
      <StatusBadge status={status} />
    </div>
  )
}
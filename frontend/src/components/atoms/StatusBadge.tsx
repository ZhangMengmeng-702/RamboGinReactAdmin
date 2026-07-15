import React from 'react'

export type StatusType = 'success' | 'pending' | 'error' | 'info'

export interface StatusBadgeProps {
  status: StatusType
  label?: string
  style?: React.CSSProperties
}

const statusMap: Record<StatusType, { label: string; color: string }> = {
  success: { label: '已完成', color: '#6EE7B7' },
  pending: { label: '待处理', color: '#FCD34D' },
  error: { label: '异常', color: '#FCA5A5' },
  info: { label: '信息', color: '#A78BFA' },
}

/** 状态标签 */
export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label, style }) => {
  const cfg = statusMap[status]
  return (
    <span style={{
      fontSize: 11, padding: '2px 10px', borderRadius: 6,
      whiteSpace: 'nowrap', flexShrink: 0,
      color: cfg.color, background: `${cfg.color}15`,
      border: `1px solid ${cfg.color}22`,
      ...style,
    }}>
      {label || cfg.label}
    </span>
  )
}

import React from 'react'

export interface GlassCardProps {
  children: React.ReactNode
  style?: React.CSSProperties
  className?: string
  hoverable?: boolean
  glowColor?: string
}

/** 玻璃拟态卡片 - 基础原子组件 */
export const GlassCard: React.FC<GlassCardProps> = ({
  children, style, className, hoverable = false, glowColor = 'rgba(167, 139, 250, 0.08)',
}) => (
  <div
    className={className}
    style={{
      background: 'rgba(255, 255, 255, 0.04)',
      borderRadius: 'var(--radius-lg)',
      border: `1px solid ${glowColor}`,
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      position: 'relative',
      overflow: 'hidden',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      ...(hoverable ? {
        cursor: 'default',
      } : {}),
      ...style,
    }}
  >
    {children}
  </div>
)

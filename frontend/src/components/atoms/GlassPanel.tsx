import React from 'react'
import { GlassCard } from './GlassCard'
import type { GlassCardProps } from './GlassCard'

export interface GlassPanelProps extends GlassCardProps {
  title?: string
  subtitle?: string
  extra?: React.ReactNode
  padding?: string | number
}

/** 带标题的玻璃面板 */
export const GlassPanel: React.FC<GlassPanelProps> = ({
  title, subtitle, extra, children, padding = '22px 24px', ...rest
}) => (
  <GlassCard {...rest}>
    {(title || extra) && (
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
        marginBottom: title ? 20 : 0, padding,
        paddingBottom: title ? 0 : undefined,
      }}>
        <div>
          {title && <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--color-text)', display: 'block' }}>{title}</span>}
          {subtitle && <span style={{ fontSize: 12, color: 'var(--color-text-light)', marginTop: 2, display: 'block' }}>{subtitle}</span>}
        </div>
        {extra}
      </div>
    )}
    <div style={{ padding: title ? `16px ${padding.toString().split(' ')[1] || '24px'} ${padding.toString().split(' ')[0] || '22px'}` : padding }}>
      {children}
    </div>
  </GlassCard>
)

import React from 'react'
import { TiltWrapper, StatValue } from '../atoms'

export interface StatCardProps {
  title: string
  value: number
  icon: string
  color?: string
  delay?: number
  trend?: number
  trendUp?: boolean
}

/** 统计卡片 - 玻璃拟态 + 3D倾斜 + 数字跳动 */
export const StatCard: React.FC<StatCardProps> = ({
  title, value, icon, color = '#7C3AED', delay = 0, trend, trendUp = true,
}) => (
  <TiltWrapper glareColor={`${color}15`} style={{
    animation: `fadeInUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${delay}ms both`,
  }}>
    <div style={{
      padding: '22px 24px',
      background: 'rgba(255,255,255,0.04)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid rgba(167, 139, 250, 0.08)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: -60, left: '50%',
        transform: 'translateX(-50%)', width: '120%', height: 120,
        background: `radial-gradient(ellipse at center, ${color}20, transparent 70%)`,
        pointerEvents: 'none',
      }} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <span style={{ fontSize: 13, color: 'var(--color-text-secondary)', letterSpacing: 0.5 }}>{title}</span>
          <span style={{ fontSize: 24, filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.1))' }}>{icon}</span>
        </div>
        <StatValue value={value} delay={delay + 200} style={{ fontSize: 30, fontWeight: 700, color: 'var(--color-text)', marginBottom: 10 }} />
        {trend !== undefined && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{
              fontSize: 12, fontWeight: 600, padding: '2px 8px', borderRadius: 6,
              color: trendUp ? '#6EE7B7' : '#FCA5A5',
              background: trendUp ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
            }}>
              {trendUp ? '↑' : '↓'} {Math.abs(trend)}%
            </span>
            <span style={{ color: 'var(--color-text-light)', fontSize: 12 }}>较上月</span>
          </div>
        )}
      </div>
    </div>
  </TiltWrapper>
)
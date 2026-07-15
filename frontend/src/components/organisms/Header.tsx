import React, { useState, useEffect } from 'react'
import { UserInfo } from '../molecules'

/** 顶部导航栏 */
export const Header: React.FC = () => {
  const [time, setTime] = useState(new Date())
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t) }, [])

  const fmtTime = (d: Date) => d.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const fmtDate = (d: Date) => d.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })

  return (
    <header style={headerStyle}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', animation: 'float 3s ease-in-out infinite' }}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <defs><linearGradient id="lg" x1="0" y1="0" x2="28" y2="28"><stop offset="0%" stopColor="#A78BFA" /><stop offset="100%" stopColor="#7C3AED" /></linearGradient></defs>
            <rect x="2" y="2" width="24" height="24" rx="6" stroke="url(#lg)" strokeWidth="2" fill="rgba(124,58,237,0.1)" />
            <path d="M9 14l3 3 7-7" stroke="url(#lg)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, background: 'linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: 0.5 }}>RamboGin</div>
          <div style={{ fontSize: 10, color: 'var(--color-text-light)', letterSpacing: 3, textTransform: 'uppercase' }}>React Admin</div>
        </div>
      </div>

      {/* 中间时钟 */}
      <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(124, 58, 237, 0.06)', border: '1px solid rgba(167, 139, 250, 0.1)', borderRadius: 'var(--radius-lg)', padding: '6px 16px' }}>
          <span>🕐</span>
          <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--color-primary-light)', fontVariantNumeric: 'tabular-nums', letterSpacing: 2 }}>{fmtTime(time)}</span>
          <span style={{ fontSize: 12, color: 'var(--color-text-secondary)', borderLeft: '1px solid rgba(167, 139, 250, 0.2)', paddingLeft: 10 }}>{fmtDate(time)}</span>
        </div>
      </div>

      {/* 右侧 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ position: 'relative', cursor: 'pointer', padding: 8, display: 'flex' }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 2a6 6 0 00-6 6v3l-1.5 2.5a.5.5 0 00.43.75h14.14a.5.5 0 00.43-.75L16 11V8a6 6 0 00-6-6z" stroke="#A78BFA" strokeWidth="1.5" fill="none" />
            <path d="M8 16a2 2 0 004 0" stroke="#A78BFA" strokeWidth="1.5" fill="none" />
          </svg>
          <span style={{ position: 'absolute', top: 6, right: 6, width: 6, height: 6, borderRadius: '50%', background: '#EC4899' }} />
        </div>
        <div style={{ width: 1, height: 28, background: 'rgba(167, 139, 250, 0.15)' }} />
        <UserInfo name="MM" role="超级管理员" />
      </div>
    </header>
  )
}

const headerStyle: React.CSSProperties = {
  height: 'var(--header-height)',
  background: 'rgba(15, 11, 26, 0.8)',
  backdropFilter: 'blur(20px) saturate(1.2)',
  WebkitBackdropFilter: 'blur(20px) saturate(1.2)',
  borderBottom: '1px solid rgba(167, 139, 250, 0.12)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0 24px',
  position: 'relative',
  zIndex: 100,
}
import React from 'react'

export interface UserInfoProps {
  name: string
  role?: string
  avatar?: string
}

export const UserInfo: React.FC<UserInfoProps> = ({ name, role = '超级管理员', avatar }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
    <div style={{
      width: 36, height: 36, borderRadius: '50%',
      background: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#fff', fontSize: 12, fontWeight: 700,
      boxShadow: '0 0 20px rgba(124, 58, 237, 0.3)',
    }}>
      {avatar || name.slice(0, 2)}
    </div>
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text)', lineHeight: 1.3 }}>{name}</span>
      <span style={{ fontSize: 11, color: 'var(--color-text-light)' }}>{role}</span>
    </div>
  </div>
)
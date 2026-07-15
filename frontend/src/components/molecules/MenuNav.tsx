import React, { useState } from 'react'
import type { MenuItem } from '../../types'

export interface MenuNavProps {
  items: MenuItem[]
  defaultActive?: string
  defaultExpanded?: string[]
}

export const MenuNav: React.FC<MenuNavProps> = ({
  items, defaultActive = 'dashboard', defaultExpanded = [],
}) => {
  const [activeKey, setActiveKey] = useState(defaultActive)
  const [expandedKeys, setExpandedKeys] = useState<Set<string>>(new Set(defaultExpanded))

  const toggle = (key: string) => {
    setExpandedKeys(prev => { const n = new Set(prev); n.has(key) ? n.delete(key) : n.add(key); return n })
  }

  const renderItem = (item: MenuItem, depth = 0): React.ReactNode => {
    const hasChildren = item.children && item.children.length > 0
    const isExpanded = expandedKeys.has(item.key)
    const isActive = activeKey === item.key
    const isSub = depth > 0

    return (
      <div key={item.key}>
        <div
          style={{
            display: 'flex', alignItems: 'center', padding: isSub ? '8px 20px 8px 50px' : '10px 20px',
            gap: 10, color: isActive ? 'var(--color-primary-light)' : 'var(--color-text-secondary)',
            fontSize: isSub ? 13 : 14, cursor: 'pointer', userSelect: 'none', position: 'relative',
            margin: '1px 8px', borderRadius: 'var(--radius-sm)',
            background: isActive ? 'rgba(124, 58, 237, 0.12)' : 'transparent',
            fontWeight: isActive ? 600 : 400,
            transition: 'all 0.2s ease',
          }}
          onClick={() => { hasChildren ? toggle(item.key) : setActiveKey(item.key) }}
        >
          {isActive && depth === 0 && (
            <div style={{
              position: 'absolute', left: -8, top: '50%', transform: 'translateY(-50%)',
              width: 3, height: 20, borderRadius: '0 3px 3px 0',
              background: 'var(--color-primary-gradient)',
              boxShadow: '0 0 8px rgba(124, 58, 237, 0.5)',
            }} />
          )}
          <span style={{ fontSize: 16, width: 20, textAlign: 'center', flexShrink: 0 }}>{item.icon}</span>
          <span style={{ flex: 1 }}>{item.label}</span>
          {hasChildren && (
            <span style={{
              display: 'flex', color: 'var(--color-text-light)', fontSize: 10,
              transition: 'transform 0.2s ease', transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
            }}>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M3 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </span>
          )}
        </div>
        {hasChildren && isExpanded && (
          <div>{item.children!.map(c => renderItem(c, 1))}</div>
        )}
      </div>
    )
  }

  return <nav style={{ padding: '4px 0' }}>{items.map(item => renderItem(item))}</nav>
}
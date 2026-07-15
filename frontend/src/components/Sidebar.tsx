import React, { useState } from 'react'

interface MenuItem {
  key: string
  icon: string
  label: string
  children?: MenuItem[]
}

const menuItems: MenuItem[] = [
  { key: 'dashboard', icon: '📊', label: '仪表盘' },
  { key: 'users', icon: '👥', label: '用户管理' },
  { key: 'orders', icon: '📦', label: '订单管理' },
  { key: 'products', icon: '🏷️', label: '商品管理' },
  { key: 'content', icon: '📝', label: '内容管理', children: [
    { key: 'articles', icon: '📄', label: '文章列表' },
    { key: 'categories', icon: '📂', label: '分类管理' },
  ]},
  { key: 'system', icon: '⚙️', label: '系统设置', children: [
    { key: 'users-mgmt', icon: '🔐', label: '权限管理' },
    { key: 'logs', icon: '📋', label: '操作日志' },
  ]},
]

const Sidebar: React.FC = () => {
  const [activeKey, setActiveKey] = useState('dashboard')
  const [expandedKeys, setExpandedKeys] = useState<Set<string>>(new Set(['content', 'system']))

  const toggleExpand = (key: string) => {
    setExpandedKeys(prev => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  const renderMenuItem = (item: MenuItem) => {
    const hasChildren = item.children && item.children.length > 0
    const isExpanded = expandedKeys.has(item.key)
    const isActive = activeKey === item.key

    return (
      <div key={item.key}>
        <div
          style={{
            ...styles.menuItem,
            ...(isActive ? styles.menuItemActive : {}),
            ...(hasChildren ? { cursor: 'pointer' } : {}),
          }}
          onClick={() => {
            if (hasChildren) {
              toggleExpand(item.key)
            } else {
              setActiveKey(item.key)
            }
          }}
        >
          <span style={styles.menuIcon}>{item.icon}</span>
          <span style={styles.menuLabel}>{item.label}</span>
          {hasChildren && (
            <span style={{
              ...styles.arrow,
              transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
            }}>▸</span>
          )}
        </div>
        {hasChildren && isExpanded && (
          <div style={styles.subMenu}>
            {item.children!.map(child => (
              <div
                key={child.key}
                style={{
                  ...styles.menuItem,
                  ...styles.subMenuItem,
                  ...(activeKey === child.key ? styles.menuItemActive : {}),
                }}
                onClick={() => setActiveKey(child.key)}
              >
                <span style={styles.menuIcon}>{child.icon}</span>
                <span style={styles.menuLabel}>{child.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <aside style={styles.sidebar}>
      {/* 侧边栏头部 */}
      <div style={styles.sidebarHeader}>
        <span style={styles.sidebarTitle}>导航菜单</span>
      </div>

      {/* 菜单列表 */}
      <nav style={styles.menuList}>
        {menuItems.map(renderMenuItem)}
      </nav>

      {/* 底部 */}
      <div style={styles.sidebarFooter}>
        <span style={styles.footerText}>RamboGinReactAdmin v0.1</span>
      </div>
    </aside>
  )
}

const styles: Record<string, React.CSSProperties> = {
  sidebar: {
    width: 'var(--sidebar-width)',
    height: '100%',
    background: '#FFFFFF',
    borderRight: '1px solid var(--color-border)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  sidebarHeader: {
    padding: '16px 20px',
    borderBottom: '1px solid var(--color-border)',
    background: 'var(--color-primary-bg)',
  },
  sidebarTitle: {
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--color-primary)',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  menuList: {
    flex: 1,
    overflowY: 'auto',
    padding: '8px 0',
  },
  menuItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '10px 20px',
    gap: 10,
    color: 'var(--color-text)',
    fontSize: 14,
    transition: 'all 0.2s ease',
    cursor: 'default',
    userSelect: 'none',
    borderLeft: '3px solid transparent',
  },
  menuItemActive: {
    color: 'var(--color-primary)',
    background: 'var(--color-primary-bg)',
    borderLeft: '3px solid var(--color-primary)',
    fontWeight: 600,
  },
  menuIcon: {
    fontSize: 16,
    width: 20,
    textAlign: 'center' as const,
    flexShrink: 0,
  },
  menuLabel: {
    flex: 1,
  },
  arrow: {
    fontSize: 12,
    color: 'var(--color-text-light)',
    transition: 'transform 0.2s ease',
  },
  subMenu: {
    background: '#FAF9FC',
  },
  subMenuItem: {
    paddingLeft: 50,
    fontSize: 13,
  },
  sidebarFooter: {
    padding: '12px 20px',
    borderTop: '1px solid var(--color-border)',
    textAlign: 'center' as const,
  },
  footerText: {
    fontSize: 11,
    color: 'var(--color-text-light)',
  },
}

export default Sidebar
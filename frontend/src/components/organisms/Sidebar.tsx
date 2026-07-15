import React from 'react'
import { MenuNav } from '../molecules'
import type { MenuItem } from '../../types'

const defaultMenus: MenuItem[] = [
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

export interface SidebarProps {
  menus?: MenuItem[]
}

/** 侧边栏 */
export const Sidebar: React.FC<SidebarProps> = ({ menus = defaultMenus }) => (
  <aside style={{
    width: 'var(--sidebar-width)', height: '100%',
    background: 'rgba(15,11,26,0.6)', backdropFilter: 'blur(16px) saturate(1.2)',
    WebkitBackdropFilter: 'blur(16px) saturate(1.2)',
    borderRight: '1px solid rgba(167,139,250,0.1)',
    display: 'flex', flexDirection: 'column', overflow: 'hidden',
  }}>
    {/* 搜索框 */}
    <div style={{
      margin: '12px 14px', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 8,
      background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(167,139,250,0.1)',
      borderRadius: 'var(--radius-md)',
    }}>
      <span style={{ fontSize: 12, opacity: 0.5 }}>🔍</span>
      <input
        style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: 'var(--color-text)', fontSize: 13, fontFamily: 'inherit' }}
        placeholder="搜索菜单..." readOnly
      />
      <span style={{ fontSize: 10, color: 'var(--color-text-light)', background: 'rgba(255,255,255,0.04)', padding: '1px 6px', borderRadius: 4 }}>⌘K</span>
    </div>

    {/* 菜单 */}
    <div style={{ flex: 1, overflowY: 'auto' }}>
      <MenuNav items={menus} defaultExpanded={['content', 'system']} />
    </div>

    {/* 底部 */}
    <div style={{ padding: '12px 20px', borderTop: '1px solid rgba(167,139,250,0.08)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981', boxShadow: '0 0 6px rgba(16,185,129,0.5)' }} />
        <span style={{ fontSize: 11, color: 'var(--color-text-light)' }}>系统运行正常</span>
      </div>
    </div>
  </aside>
)
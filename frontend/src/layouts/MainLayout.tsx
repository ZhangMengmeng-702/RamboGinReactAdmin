import React from 'react'
import { StarBgCanvas, Header, Sidebar } from '../components/organisms'

interface MainLayoutProps {
  children: React.ReactNode
}

/** 主布局模板 - 全屏固定布局 */
export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => (
  <div style={{
    width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column',
    overflow: 'hidden', background: 'var(--color-bg)', position: 'relative',
  }}>
    <StarBgCanvas />
    <Header />
    <div style={{
      flex: 1, display: 'flex', overflow: 'hidden',
      height: 'calc(100vh - var(--header-height))', position: 'relative', zIndex: 1,
    }}>
      <Sidebar />
      <main style={{ flex: 1, overflowY: 'auto', padding: 24, position: 'relative', zIndex: 1, animation: 'fadeInUp 0.6s ease' }}>
        {children}
      </main>
    </div>
  </div>
)
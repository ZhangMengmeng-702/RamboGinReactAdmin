import React from 'react'
import Header from './Header'
import Sidebar from './Sidebar'

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div style={styles.container}>
      {/* 顶部 - 固定高度 */}
      <Header />

      {/* 主体区域 */}
      <div style={styles.body}>
        {/* 左侧 - 固定宽度 */}
        <Sidebar />

        {/* 右侧 - 自适应内容区 */}
        <main style={styles.content}>
          {children}
        </main>
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    width: '100vw',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    background: 'var(--color-bg)',
  },
  body: {
    flex: 1,
    display: 'flex',
    overflow: 'hidden',
    height: 'calc(100vh - var(--header-height))',
  },
  content: {
    flex: 1,
    overflowY: 'auto',
    padding: 24,
    background: 'var(--color-bg)',
  },
}

export default Layout
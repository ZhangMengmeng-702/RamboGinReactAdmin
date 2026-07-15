import React from 'react'

const Header: React.FC = () => {
  return (
    <header style={styles.header}>
      <div style={styles.logo}>
        <span style={styles.logoIcon}>⚔</span>
        <span style={styles.logoText}>RamboGinReactAdmin</span>
      </div>
      <div style={styles.headerRight}>
        <span style={styles.notification}>🔔</span>
        <span style={styles.userInfo}>管理员</span>
        <span style={styles.avatar}>MM</span>
      </div>
    </header>
  )
}

const styles: Record<string, React.CSSProperties> = {
  header: {
    height: 'var(--header-height)',
    background: 'linear-gradient(135deg, #2D2B3D 0%, #1E1B2E 100%)',
    borderBottom: '1px solid rgba(108, 63, 165, 0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
    position: 'relative',
    zIndex: 100,
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  logoIcon: {
    fontSize: 24,
    lineHeight: 1,
  },
  logoText: {
    color: '#E8E4F0',
    fontSize: 18,
    fontWeight: 600,
    letterSpacing: 1,
    background: 'linear-gradient(90deg, #8B5CF6, #D4A84B)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: 20,
  },
  notification: {
    fontSize: 20,
    cursor: 'pointer',
    filter: 'grayscale(0.3)',
  },
  userInfo: {
    color: '#B8B4CC',
    fontSize: 14,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: '50%',
    background: 'var(--color-primary-gradient)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
    boxShadow: '0 2px 8px rgba(108,63,165,0.4)',
  },
}

export default Header
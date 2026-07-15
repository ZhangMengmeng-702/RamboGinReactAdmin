import React from 'react'
import { mockStats, mockRecentActivities, mockChartData } from '../mock/dashboard'

/* ====================================
   内联 SVG 图标组件（不依赖 antd icon）
   ==================================== */

const StatCard: React.FC<{
  title: string
  value: string | number
  trend?: string
  trendUp?: boolean
  icon: string
  color: string
}> = ({ title, value, trend, trendUp = true, icon, color }) => (
  <div style={{
    ...styles.statCard,
    borderTop: `3px solid ${color}`,
  }}>
    <div style={styles.statHeader}>
      <span style={styles.statTitle}>{title}</span>
      <span style={{ fontSize: 24 }}>{icon}</span>
    </div>
    <div style={styles.statValue}>{value.toLocaleString()}</div>
    {trend !== undefined && (
      <div style={styles.statTrend}>
        <span style={{ color: trendUp ? '#5B8C6F' : '#C4625A' }}>
          {trendUp ? '↑' : '↓'} {Math.abs(Number(trend))}%
        </span>
        <span style={styles.statTrendLabel}>较上月</span>
      </div>
    )}
  </div>
)

/* ====================================
   简易柱状图（纯 CSS/SVG 实现）
   ==================================== */

const SimpleBarChart: React.FC = () => {
  const maxValue = Math.max(...mockChartData.map(d => d.value)) * 1.15

  return (
    <div style={styles.chartCard}>
      <div style={styles.chartHeader}>
        <span style={styles.chartTitle}>本周访问趋势</span>
        <span style={styles.chartTag}>近7天</span>
      </div>
      <div style={styles.chartBody}>
        <div style={styles.chartContainer}>
          {mockChartData.map((item) => {
            const heightPercent = (item.value / maxValue) * 100
            return (
              <div key={item.date} style={styles.barCol}>
                <div style={styles.barWrapper}>
                  <div
                    style={{
                      ...styles.bar,
                      height: `${Math.max(heightPercent, 4)}%`,
                      '--bar-color': `hsl(${270 - (heightPercent * 1.5)}, 50%, ${55 - (heightPercent * 0.2)}%)`,
                    } as React.CSSProperties}
                  >
                    <span style={styles.barValue}>{item.value}</span>
                  </div>
                </div>
                <span style={styles.barLabel}>{item.date}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* ====================================
   活动列表
   ==================================== */

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  success: { label: '已完成', color: '#5B8C6F', bg: 'rgba(91, 140, 111, 0.1)' },
  pending: { label: '待处理', color: '#D4A84B', bg: 'rgba(212, 168, 75, 0.1)' },
  error: { label: '异常', color: '#C4625A', bg: 'rgba(196, 98, 90, 0.1)' },
}

const ActivityList: React.FC = () => (
  <div style={styles.activityCard}>
    <div style={styles.chartHeader}>
      <span style={styles.chartTitle}>最近动态</span>
      <span style={styles.chartTag}>实时</span>
    </div>
    <div style={styles.activityList}>
      {mockRecentActivities.map((activity) => {
        const cfg = statusConfig[activity.status]
        return (
          <div key={activity.id} style={styles.activityItem}>
            <div style={styles.activityDot}>
              <span style={{ ...styles.dot, background: cfg.color }} />
            </div>
            <div style={styles.activityContent}>
              <div>
                <span style={styles.activityUser}>{activity.user}</span>
                <span style={styles.activityAction}>{activity.action}</span>
                <span style={styles.activityTarget}>{activity.target}</span>
              </div>
              <span style={styles.activityTime}>{activity.time}</span>
            </div>
            <span style={{
              ...styles.activityStatus,
              color: cfg.color,
              background: cfg.bg,
            }}>
              {cfg.label}
            </span>
          </div>
        )
      })}
    </div>
  </div>
)

/* ====================================
   仪表盘页面
   ==================================== */

const Dashboard: React.FC = () => {
  return (
    <div style={styles.page}>
      {/* 页面标题 */}
      <div style={styles.pageHeader}>
        <h1 style={styles.pageTitle}>仪表盘</h1>
        <p style={styles.pageDesc}>欢迎回来，MM！这是今天的系统概况。</p>
      </div>

      {/* 统计卡片 */}
      <div style={styles.statsRow}>
        <StatCard title="用户总数" value={mockStats.totalUsers} trend={String(mockStats.userGrowth)} trendUp icon="👥" color="#6C3FA5" />
        <StatCard title="订单总数" value={mockStats.totalOrders} trend={String(mockStats.orderGrowth)} trendUp icon="📦" color="#8B5CF6" />
        <StatCard title="总收入 (¥)" value={mockStats.totalRevenue.toLocaleString()} trend={String(mockStats.revenueGrowth)} trendUp icon="💰" color="#D4A84B" />
        <StatCard title="今日活跃" value={mockStats.activeToday} trend={String(Math.abs(mockStats.activeGrowth))} trendUp={false} icon="🔥" color="#5B8C6F" />
      </div>

      {/* 图表 + 活动 */}
      <div style={styles.bottomRow}>
        <SimpleBarChart />
        <ActivityList />
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    maxWidth: 1200,
    margin: '0 auto',
  },
  pageHeader: {
    marginBottom: 24,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: 700,
    color: 'var(--color-text)',
    marginBottom: 4,
  },
  pageDesc: {
    fontSize: 14,
    color: 'var(--color-text-secondary)',
  },
  statsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 16,
    marginBottom: 24,
  },
  statCard: {
    background: 'var(--color-bg-card)',
    borderRadius: 'var(--radius-md)',
    padding: '20px 24px',
    boxShadow: 'var(--shadow-sm)',
  },
  statHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statTitle: {
    fontSize: 13,
    color: 'var(--color-text-secondary)',
  },
  statValue: {
    fontSize: 28,
    fontWeight: 700,
    color: 'var(--color-text)',
    marginBottom: 8,
  },
  statTrend: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 13,
  },
  statTrendLabel: {
    color: 'var(--color-text-light)',
    fontSize: 12,
  },
  bottomRow: {
    display: 'grid',
    gridTemplateColumns: '1.5fr 1fr',
    gap: 16,
  },
  chartCard: {
    background: 'var(--color-bg-card)',
    borderRadius: 'var(--radius-md)',
    padding: '20px 24px',
    boxShadow: 'var(--shadow-sm)',
  },
  chartHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: 600,
    color: 'var(--color-text)',
  },
  chartTag: {
    fontSize: 12,
    color: 'var(--color-text-light)',
    background: 'var(--color-bg)',
    padding: '2px 10px',
    borderRadius: 10,
  },
  chartBody: {
    height: 220,
  },
  chartContainer: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: '100%',
    gap: 8,
  },
  barCol: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    height: '100%',
  },
  barWrapper: {
    flex: 1,
    width: '100%',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  bar: {
    width: '60%',
    maxWidth: 48,
    minHeight: 8,
    borderRadius: '4px 4px 0 0',
    background: 'linear-gradient(180deg, #8B5CF6 0%, #6C3FA5 100%)',
    position: 'relative',
    transition: 'height 0.4s ease',
    display: 'flex',
    justifyContent: 'center',
  },
  barValue: {
    position: 'absolute',
    top: -18,
    fontSize: 11,
    color: 'var(--color-text-secondary)',
    whiteSpace: 'nowrap' as const,
  },
  barLabel: {
    fontSize: 11,
    color: 'var(--color-text-light)',
    marginTop: 8,
  },
  activityCard: {
    background: 'var(--color-bg-card)',
    borderRadius: 'var(--radius-md)',
    padding: '20px 24px',
    boxShadow: 'var(--shadow-sm)',
  },
  activityList: {
    display: 'flex',
    flexDirection: 'column',
  },
  activityItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 12,
    padding: '10px 0',
    borderBottom: '1px solid var(--color-border)',
  },
  activityDot: {
    paddingTop: 4,
  },
  dot: {
    display: 'inline-block',
    width: 8,
    height: 8,
    borderRadius: '50%',
  },
  activityContent: {
    flex: 1,
    minWidth: 0,
  },
  activityUser: {
    fontWeight: 600,
    color: 'var(--color-text)',
    marginRight: 4,
  },
  activityAction: {
    color: 'var(--color-text-secondary)',
    marginRight: 4,
  },
  activityTarget: {
    color: 'var(--color-primary)',
    fontSize: 12,
  },
  activityTime: {
    display: 'block',
    fontSize: 12,
    color: 'var(--color-text-light)',
    marginTop: 2,
  },
  activityStatus: {
    flexShrink: 0,
    fontSize: 11,
    padding: '2px 8px',
    borderRadius: 10,
    whiteSpace: 'nowrap' as const,
    marginTop: 2,
  },
}

export default Dashboard
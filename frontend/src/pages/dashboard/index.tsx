import React, { useEffect, useState } from 'react'
import { GlassPanel } from '../../components/atoms'
import { StatCard, BarChart, ActivityItem } from '../../components/molecules'
import { fetchDashboardStats, fetchRecentActivities, fetchChartData } from '../../services'
import type { DashboardStats, ActivityItem as Activity, ChartDataPoint } from '../../types'

/** 仪表盘页面 */
const DashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [activities, setActivities] = useState<Activity[]>([])
  const [chartData, setChartData] = useState<ChartDataPoint[]>([])

  useEffect(() => {
    fetchDashboardStats().then(res => setStats(res.data))
    fetchRecentActivities().then(res => setActivities(res.data))
    fetchChartData().then(res => setChartData(res.data))
  }, [])

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      {/* 页面标题 */}
      <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: 'var(--color-text)', marginBottom: 4, letterSpacing: -0.5 }}>仪表盘</h1>
          <p style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>欢迎回来，MM！系统运行状态良好。</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={btnStyle}>
            <span>📅</span> 导出报表
          </button>
          <button style={{ ...btnStyle, background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.3)', color: 'var(--color-primary-light)' }}>
            <span>🔄</span> 刷新数据
          </button>
        </div>
      </div>

      {/* 统计卡片 */}
      {stats && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
          <StatCard title="用户总数" value={stats.totalUsers} icon="👥" color="#7C3AED" delay={100} trend={stats.userGrowth} />
          <StatCard title="订单总数" value={stats.totalOrders} icon="📦" color="#A78BFA" delay={200} trend={stats.orderGrowth} />
          <StatCard title="总收入 (¥)" value={stats.totalRevenue} icon="💰" color="#F59E0B" delay={300} trend={stats.revenueGrowth} />
          <StatCard title="今日活跃" value={stats.activeToday} icon="🔥" color="#10B981" delay={400} trend={Math.abs(stats.activeGrowth)} trendUp={false} />
        </div>
      )}

      {/* 下半部分 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16 }}>
        <GlassPanel title="本周访问趋势" subtitle="近7天数据" extra={
          <div style={{ display: 'flex', gap: 4 }}>
            <span style={tagStyle}>周</span>
            <span style={{ ...tagStyle, background: 'rgba(124,58,237,0.15)', color: '#A78BFA' }}>月</span>
          </div>
        }>
          {chartData.length > 0 && <BarChart data={chartData} />}
        </GlassPanel>

        <GlassPanel title="最近动态" subtitle="实时更新" extra={
          <span style={{ fontSize: 12, color: 'var(--color-text-light)', background: 'rgba(255,255,255,0.04)', padding: '3px 10px', borderRadius: 6 }}>
            {activities.length} 条
          </span>
        }>
          {activities.map((item, i) => (
            <ActivityItem key={item.id} {...item} delay={500 + i * 80} />
          ))}
        </GlassPanel>
      </div>
    </div>
  )
}

const btnStyle: React.CSSProperties = {
  display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px',
  borderRadius: 'var(--radius-md)', border: '1px solid rgba(167,139,250,0.15)',
  background: 'rgba(255,255,255,0.03)', color: 'var(--color-text-secondary)',
  fontSize: 13, cursor: 'pointer', fontFamily: 'inherit',
}

const tagStyle: React.CSSProperties = {
  fontSize: 12, color: 'var(--color-text-light)',
  background: 'rgba(255,255,255,0.04)', padding: '3px 12px', borderRadius: 6, cursor: 'pointer',
}

export default DashboardPage
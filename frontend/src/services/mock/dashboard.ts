// ============================================
// 仪表盘 Mock 数据
// ============================================

import type { DashboardStats, ActivityItem, ChartDataPoint, ApiResponse } from '../../types'

export const mockStats: DashboardStats = {
  totalUsers: 12846,
  totalOrders: 3852,
  totalRevenue: 628000,
  activeToday: 1562,
  userGrowth: 12.5,
  orderGrowth: 8.3,
  revenueGrowth: 23.1,
  activeGrowth: -2.1,
}

export const mockActivities: ActivityItem[] = [
  { id: 1, user: '张三', action: '创建了新的订单', target: 'ORD-20240715-001', time: '5 分钟前', status: 'success' },
  { id: 2, user: '李四', action: '更新了用户信息', target: '用户 ID: 10234', time: '12 分钟前', status: 'success' },
  { id: 3, user: '王五', action: '提交审批', target: '退款申请 #892', time: '30 分钟前', status: 'pending' },
  { id: 4, user: '赵六', action: '导出数据报表', target: '2024年Q2销售报表', time: '1 小时前', status: 'success' },
  { id: 5, user: '系统', action: '检测到异常登录', target: 'IP: 192.168.1.100', time: '2 小时前', status: 'error' },
  { id: 6, user: '钱七', action: '完成支付', target: 'ORD-20240715-035', time: '2 小时前', status: 'success' },
]

export const mockChartData: ChartDataPoint[] = [
  { date: '07-09', value: 3200 },
  { date: '07-10', value: 4800 },
  { date: '07-11', value: 3600 },
  { date: '07-12', value: 5200 },
  { date: '07-13', value: 4100 },
  { date: '07-14', value: 5900 },
  { date: '07-15', value: 4600 },
]

// 模拟 API 延迟
const delay = (ms = 300) => new Promise(r => setTimeout(r, ms))

// ============================================
// Mock API 接口（替换为真实 API 时只需替换此文件）
// ============================================

export async function fetchDashboardStats(): Promise<ApiResponse<DashboardStats>> {
  await delay()
  return { code: 0, data: mockStats, message: 'success' }
}

export async function fetchRecentActivities(): Promise<ApiResponse<ActivityItem[]>> {
  await delay()
  return { code: 0, data: mockActivities, message: 'success' }
}

export async function fetchChartData(): Promise<ApiResponse<ChartDataPoint[]>> {
  await delay()
  return { code: 0, data: mockChartData, message: 'success' }
}
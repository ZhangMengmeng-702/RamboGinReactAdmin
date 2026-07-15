// 仪表盘 Mock 数据
export interface DashboardStats {
  totalUsers: number
  totalOrders: number
  totalRevenue: number
  activeToday: number
  userGrowth: number
  orderGrowth: number
  revenueGrowth: number
  activeGrowth: number
}

export interface RecentActivity {
  id: number
  user: string
  action: string
  target: string
  time: string
  status: 'success' | 'pending' | 'error'
}

export interface ChartData {
  date: string
  value: number
}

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

export const mockRecentActivities: RecentActivity[] = [
  { id: 1, user: '张三', action: '创建了新的订单', target: 'ORD-20240715-001', time: '5 分钟前', status: 'success' },
  { id: 2, user: '李四', action: '更新了用户信息', target: '用户 ID: 10234', time: '12 分钟前', status: 'success' },
  { id: 3, user: '王五', action: '提交流审批', target: '退款申请 #892', time: '30 分钟前', status: 'pending' },
  { id: 4, user: '赵六', action: '导出数据报表', target: '2024年Q2销售报表', time: '1 小时前', status: 'success' },
  { id: 5, user: '系统', action: '检测到异常登录', target: 'IP: 192.168.1.100', time: '2 小时前', status: 'error' },
  { id: 6, user: '钱七', action: '完成支付', target: 'ORD-20240715-035', time: '2 小时前', status: 'success' },
]

export const mockChartData: ChartData[] = [
  { date: '07-09', value: 3200 },
  { date: '07-10', value: 4800 },
  { date: '07-11', value: 3600 },
  { date: '07-12', value: 5200 },
  { date: '07-13', value: 4100 },
  { date: '07-14', value: 5900 },
  { date: '07-15', value: 4600 },
]
// ============================================
// 通用类型定义
// ============================================

/** 菜单项 */
export interface MenuItem {
  key: string
  icon: string
  label: string
  path?: string
  children?: MenuItem[]
  hidden?: boolean
}

/** 路由配置 */
export interface RouteConfig {
  path: string
  element: React.ReactNode
  meta?: {
    title: string
    icon?: string
    hidden?: boolean
    keepAlive?: boolean
  }
  children?: RouteConfig[]
}

/** 统计数据 */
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

/** 活动记录 */
export interface ActivityItem {
  id: number
  user: string
  action: string
  target: string
  time: string
  status: 'success' | 'pending' | 'error'
}

/** 图表数据 */
export interface ChartDataPoint {
  date: string
  value: number
}

/** API 响应格式 */
export interface ApiResponse<T> {
  code: number
  data: T
  message: string
}

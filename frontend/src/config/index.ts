// ============================================
// 应用全局配置
// ============================================

export const appConfig = {
  name: 'RamboGinReactAdmin',
  shortName: 'RamboAdmin',
  version: '0.1.0',
  
  /** API 基础路径（开发环境用 mock，生产环境替换为真实后端地址） */
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  
  /** 是否启用 Mock */
  enableMock: true,
  
  /** 默认主题 */
  defaultTheme: 'cyber-purple',
  
  /** 布局配置 */
  layout: {
    headerHeight: 64,
    sidebarWidth: 260,
    collapsedSidebarWidth: 64,
  },
} as const

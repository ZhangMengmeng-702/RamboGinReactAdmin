// ============================================
// 主题系统 - 主题注册与切换
// ============================================

export type ThemeName = 'cyber-purple'

export interface ThemeConfig {
  name: ThemeName
  label: string
  cssVars: Record<string, string>
  /** Ant Design 5 token 覆盖 */
  antdToken?: Record<string, any>
}

import { cyberPurpleTheme } from './presets/cyber-purple'

/** 已注册的主题 */
export const themeRegistry: Record<ThemeName, ThemeConfig> = {
  'cyber-purple': cyberPurpleTheme,
}

/** 获取主题 */
export function getTheme(name: ThemeName): ThemeConfig {
  return themeRegistry[name] || themeRegistry['cyber-purple']
}

/** 应用主题到 document */
export function applyTheme(name: ThemeName) {
  const theme = getTheme(name)
  const root = document.documentElement
  Object.entries(theme.cssVars).forEach(([key, val]) => {
    root.style.setProperty(key, val)
  })
}

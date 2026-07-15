// ============================================
// 如意国风科技紫 - 主题预设
// ============================================

import type { ThemeConfig } from '../index'

export const cyberPurpleTheme: ThemeConfig = {
  name: 'cyber-purple',
  label: '如意国风科技紫',
  cssVars: {
    /* 主色 */
    '--color-primary': '#7C3AED',
    '--color-primary-light': '#A78BFA',
    '--color-primary-lighter': '#C4B5FD',
    '--color-primary-dark': '#5B21B6',
    '--color-primary-bg': 'rgba(124, 58, 237, 0.1)',
    '--color-primary-gradient': 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)',

    /* 辅助色 */
    '--color-gold': '#F59E0B',
    '--color-gold-light': '#FCD34D',
    '--color-jade': '#10B981',
    '--color-jade-light': '#6EE7B7',
    '--color-rose': '#EC4899',
    '--color-ink': '#1E1B2E',

    /* 中性色 */
    '--color-bg': '#0F0B1A',
    '--color-bg-glass': 'rgba(255, 255, 255, 0.06)',
    '--color-border': 'rgba(167, 139, 250, 0.15)',
    '--color-text': '#E8E4F0',
    '--color-text-secondary': 'rgba(200, 195, 220, 0.7)',
    '--color-text-light': 'rgba(200, 195, 220, 0.4)',

    /* 布局 */
    '--header-height': '64px',
    '--sidebar-width': '260px',
    '--sidebar-collapsed-width': '64px',

    /* 阴影 */
    '--shadow-sm': '0 1px 3px rgba(0, 0, 0, 0.3)',
    '--shadow-md': '0 4px 16px rgba(0, 0, 0, 0.4)',
    '--shadow-lg': '0 8px 32px rgba(0, 0, 0, 0.5)',
    '--shadow-glow': '0 0 30px rgba(124, 58, 237, 0.15)',

    /* 圆角 */
    '--radius-sm': '6px',
    '--radius-md': '12px',
    '--radius-lg': '16px',
    '--radius-xl': '24px',
  },
}

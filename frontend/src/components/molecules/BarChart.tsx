import React, { useEffect, useState } from 'react'

interface BarData { date: string; value: number }

export interface BarChartProps {
  data: BarData[]
  height?: number
  barColor?: string
  delay?: number
}

/** 发光柱状图组件 */
export const BarChart: React.FC<BarChartProps> = ({
  data, height = 220,
  barColor = 'linear-gradient(180deg, #A78BFA 0%, #7C3AED 60%, #5B21B6 100%)',
  delay = 400,
}) => {
  const [progress, setProgress] = useState(0)
  const maxValue = Math.max(...data.map(d => d.value)) * 1.15

  useEffect(() => { const t = setTimeout(() => setProgress(1), delay); return () => clearTimeout(t) }, [delay])

  return (
    <div style={{ height, paddingTop: 20 }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '100%', gap: 8 }}>
        {data.map((item, i) => {
          const target = (item.value / maxValue) * 100
          const h = target * progress
          return (
            <div key={item.date} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%' }}>
              <div style={{ flex: 1, width: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
                <div style={{
                  width: '55%', maxWidth: 40, minHeight: 4,
                  borderRadius: '6px 6px 2px 2px', background: barColor,
                  height: `${Math.max(h, 2)}%`,
                  transition: `height 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${delay + i * 80}ms`,
                  position: 'relative',
                  boxShadow: '0 0 16px rgba(124, 58, 237, 0.3), inset 0 1px 0 rgba(255,255,255,0.15)',
                }}>
                  <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, height: '60%',
                    background: 'linear-gradient(180deg, rgba(255,255,255,0.15), transparent)',
                    borderRadius: '6px 6px 0 0',
                  }} />
                  <span style={{
                    position: 'absolute', top: -18, fontSize: 11, color: 'var(--color-text-secondary)',
                    whiteSpace: 'nowrap', fontWeight: 500, left: '50%', transform: 'translateX(-50%)',
                  }}>{item.value}</span>
                </div>
              </div>
              <span style={{ fontSize: 11, color: 'var(--color-text-light)', marginTop: 8 }}>{item.date}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
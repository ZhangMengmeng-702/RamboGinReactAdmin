import React, { useEffect, useState, useRef } from 'react'

export interface StatValueProps {
  value: number
  duration?: number
  delay?: number
  style?: React.CSSProperties
  formatter?: (v: number) => string
}

/** 数字跳动动画组件 */
export const StatValue: React.FC<StatValueProps> = ({
  value, duration = 1200, delay = 0, style, formatter,
}) => {
  const [display, setDisplay] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    if (started.current) return
    started.current = true
    const timer = setTimeout(() => {
      const start = performance.now()
      const anim = (now: number) => {
        const p = Math.min((now - start) / duration, 1)
        const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p)
        setDisplay(Math.round(eased * value))
        if (p < 1) requestAnimationFrame(anim)
      }
      requestAnimationFrame(anim)
    }, delay)
    return () => clearTimeout(timer)
  }, [value, duration, delay])

  return <span style={{ fontVariantNumeric: 'tabular-nums', letterSpacing: -1, ...style }}>
    {formatter ? formatter(display) : display.toLocaleString()}
  </span>
}

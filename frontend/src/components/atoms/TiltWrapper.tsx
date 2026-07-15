import React, { useRef, useCallback } from 'react'

export interface TiltWrapperProps {
  children: React.ReactNode
  style?: React.CSSProperties
  glareColor?: string
  scale?: number
  maxTilt?: number
  disabled?: boolean
}

/** 3D鼠标倾斜包装器 */
export const TiltWrapper: React.FC<TiltWrapperProps> = ({
  children, style, glareColor = 'rgba(124, 58, 237, 0.08)',
  scale = 1.02, maxTilt = 8, disabled = false,
}) => {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left, y = e.clientY - rect.top
    const cx = rect.width / 2, cy = rect.height / 2
    const rx = ((y - cy) / cy) * -maxTilt
    const ry = ((x - cx) / cx) * maxTilt
    el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(${scale}, ${scale}, ${scale})`
    el.style.boxShadow = `${(x - cx) / 10}px ${(y - cy) / 10}px 30px rgba(0,0,0,0.4), 0 0 40px rgba(124, 58, 237, 0.15)`
    el.style.setProperty('--glare-x', `${(x / rect.width) * 100}%`)
    el.style.setProperty('--glare-y', `${(y / rect.height) * 100}%`)
  }, [disabled, scale, maxTilt])

  const handleLeave = useCallback(() => {
    if (disabled) return
    const el = ref.current
    if (!el) return
    el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)'
    el.style.boxShadow = ''
  }, [disabled])

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transition: 'transform 0.15s ease-out, box-shadow 0.15s ease-out',
        transformStyle: 'preserve-3d', willChange: 'transform',
        position: 'relative', overflow: 'hidden', ...style,
      }}
    >
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(circle at var(--glare-x, 50%) var(--glare-y, 0%), ${glareColor}, transparent 60%)`,
        pointerEvents: 'none', zIndex: 2, mixBlendMode: 'overlay' as any, opacity: 0.6,
      }} />
      {children}
    </div>
  )
}

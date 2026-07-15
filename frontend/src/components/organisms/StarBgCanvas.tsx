import React, { useEffect, useRef } from 'react'

interface Star { x: number; y: number; r: number; vx: number; vy: number; alpha: number; speed: number; phase: number }
interface Glow { x: number; y: number; r: number; vx: number; vy: number; alpha: number; hue: number }

/** 星空粒子背景 */
export const StarBgCanvas: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let animId: number
    let stars: Star[] = []
    let glows: Glow[] = []
    let tick = 0

    const resize = () => {
      canvas!.width = window.innerWidth
      canvas!.height = window.innerHeight
      const w = canvas!.width, h = canvas!.height
      stars = Array.from({ length: 150 }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: 0.3 + Math.random() * 1.5,
        vx: (Math.random() - 0.5) * 0.08, vy: (Math.random() - 0.5) * 0.08,
        alpha: 0.3 + Math.random() * 0.7, speed: 0.005 + Math.random() * 0.015, phase: Math.random() * Math.PI * 2,
      }))
      glows = Array.from({ length: 20 }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: 60 + Math.random() * 180,
        vx: (Math.random() - 0.5) * 0.12, vy: (Math.random() - 0.5) * 0.12,
        alpha: 0.015 + Math.random() * 0.035, hue: 260 + Math.random() * 30,
      }))
    }

    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      tick++
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // 光晕
      for (const g of glows) {
        g.x += g.vx; g.y += g.vy
        if (g.x < -g.r) g.x = canvas.width + g.r
        if (g.x > canvas.width + g.r) g.x = -g.r
        if (g.y < -g.r) g.y = canvas.height + g.r
        if (g.y > canvas.height + g.r) g.y = -g.r
        const grd = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r)
        grd.addColorStop(0, `hsla(${g.hue}, 80%, 65%, ${g.alpha})`)
        grd.addColorStop(0.4, `hsla(${g.hue + 10}, 70%, 50%, ${g.alpha * 0.5})`)
        grd.addColorStop(1, `hsla(${g.hue + 20}, 60%, 30%, 0)`)
        ctx.fillStyle = grd
        ctx.fillRect(g.x - g.r, g.y - g.r, g.r * 2, g.r * 2)
      }

      // 星星
      for (const s of stars) {
        s.x += s.vx; s.y += s.vy
        if (s.x < 0) s.x = canvas.width
        if (s.x > canvas.width) s.x = 0
        if (s.y < 0) s.y = canvas.height
        if (s.y > canvas.height) s.y = 0
        const twinkle = Math.sin(tick * s.speed + s.phase) * 0.3 + 0.7
        const a = s.alpha * twinkle
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(200, 195, 230, ${a})`
        ctx.fill()
        if (s.r > 1.0) {
          ctx.beginPath()
          ctx.arc(s.x, s.y, s.r * 3, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(167, 139, 250, ${a * 0.1})`
          ctx.fill()
        }
      }

      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas ref={ref} style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      pointerEvents: 'none', zIndex: 0,
    }} />
  )
}
'use client'

import { useEffect, useRef } from 'react'

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Star class - simple 2D stars
    class Star {
      x: number
      y: number
      size: number
      opacity: number
      twinkleSpeed: number
      baseOpacity: number

      constructor(width: number, height: number) {
        this.x = Math.random() * width
        this.y = Math.random() * height
        this.size = Math.random() * 2 + 0.5
        this.baseOpacity = Math.random() * 0.6 + 0.4
        this.opacity = this.baseOpacity
        this.twinkleSpeed = Math.random() * 0.02 + 0.01
      }

      update() {
        // Simple twinkle effect
        this.opacity = this.baseOpacity + Math.sin(Date.now() * this.twinkleSpeed) * 0.3
        if (this.opacity < 0) this.opacity = 0
        if (this.opacity > 1) this.opacity = 1
      }

      draw(context: CanvasRenderingContext2D) {
        context.beginPath()
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        context.fillStyle = `rgba(255, 255, 255, ${this.opacity})`
        context.fill()
      }
    }

    // Set canvas size and create stars
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()

    // Create stars
    const stars: Star[] = []
    const starCount = 500

    for (let i = 0; i < starCount; i++) {
      stars.push(new Star(canvas.width, canvas.height))
    }

    const handleResize = () => {
      resizeCanvas()
      // Regenerate stars on resize
      stars.length = 0
      for (let i = 0; i < starCount; i++) {
        stars.push(new Star(canvas.width, canvas.height))
      }
    }

    window.addEventListener('resize', handleResize)

    // Draw initial stars
    stars.forEach((star) => {
      star.draw(ctx)
    })

    // Animation loop for twinkling
    let animationId: number
    const animate = () => {
      // Clear canvas (transparent)
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      stars.forEach((star) => {
        star.update()
        star.draw(ctx)
      })

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: -1 }}
    />
  )
}

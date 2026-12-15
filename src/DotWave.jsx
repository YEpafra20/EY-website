import { useEffect, useRef } from 'react'

function DotWave({ paused }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')

    if (!context) {
      throw new Error('Unable to create the hero wave canvas.')
    }

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reducedMotion = motionPreference.matches
    let animationFrame = 0
    let width = 0
    let height = 0

    const draw = (time) => {
      context.clearRect(0, 0, width, height)

      const columns = Math.min(60, Math.max(32, Math.round(width / 18)))
      const rows = 30
      const points = []
      const movement = reducedMotion ? 0 : time * 0.00055

      for (let row = 0; row < rows; row += 1) {
        const depth = row / (rows - 1)
        const depthCurve = Math.pow(depth, 1.55)
        const rowPoints = []

        for (let column = 0; column < columns; column += 1) {
          const across = (column / (columns - 1) - 0.5) * 2
          const spread = 0.62 + depth * 1.08
          const ripple =
            Math.sin(across * 3.2 + movement - depth * 2.8) *
              (12 + depth * 100) +
            Math.cos(across * 2.25 - movement * 0.7 + depth * 4.6) *
              (8 + depth * 28)
          const lateralRipple =
            Math.sin(across * 2.6 + movement * 0.5 + depth * 3.4) *
            depth *
            width *
            0.035
          const x = width / 2 + across * width * 0.7 * spread + lateralRipple
          const y = height * 0.04 + depthCurve * height * 0.96 + ripple
          const edgeFade = Math.max(0, 1 - Math.max(0, Math.abs(across) - 0.9) * 1.5)
          const pulse = 0.5 + 0.5 * Math.sin(column * 0.57 + row * 0.83 - movement * 1.8)
          const opacity = (0.2 + pulse * 0.45) * (0.3 + depth * 0.7) * edgeFade

          rowPoints.push({
            x,
            y,
            opacity,
            radius: 0.85 + depth * 1.5,
          })
        }

        points.push(rowPoints)
      }

      context.lineCap = 'round'
      context.lineJoin = 'round'
      context.shadowColor = 'rgba(125, 160, 255, 0.38)'
      const waveBands = 8
      const waveSegments = columns * 2
      for (let band = 0; band < waveBands; band += 1) {
        const depth = band / (waveBands - 1)
        const amplitude = height * (0.035 + depth * 0.1)
        const rowPoints = []

        for (let segment = 0; segment <= waveSegments; segment += 1) {
          const across = (segment / waveSegments - 0.5) * 2
          const spread = 0.54 + depth * 0.32
          const x =
            width / 2 +
            across * width * spread +
            Math.sin(across * 1.6 + movement * 0.4 + depth * 2.5) *
              depth *
              width *
              0.035
          const y =
            height * (0.08 + depth * 0.98) +
            Math.sin(across * 3.5 + movement * 0.55 - depth * 2.2) * amplitude +
            Math.cos(across * 1.4 - movement * 0.35 + depth * 3.4) *
              amplitude *
              0.35

          rowPoints.push({ x, y })
        }

        context.beginPath()
        context.moveTo(rowPoints[0].x, rowPoints[0].y)
        for (let segment = 1; segment < rowPoints.length; segment += 1) {
          context.lineTo(rowPoints[segment].x, rowPoints[segment].y)
        }
        context.shadowBlur = 8
        context.lineWidth = 2.2 + depth * 0.8
        context.strokeStyle = `rgba(118, 157, 255, ${0.04 + depth * 0.08})`
        context.stroke()
        context.shadowBlur = 3
        context.lineWidth = 0.65
        context.strokeStyle = `rgba(218, 228, 255, ${0.04 + depth * 0.08})`
        context.stroke()
      }

      context.shadowBlur = 8
      for (let row = 0; row < rows; row += 1) {
        context.beginPath()
        context.moveTo(points[row][0].x, points[row][0].y)
        for (let column = 1; column < columns; column += 1) {
          context.lineTo(points[row][column].x, points[row][column].y)
        }
        const depth = row / (rows - 1)
        context.lineWidth = 3.2
        context.strokeStyle = `rgba(106, 145, 255, ${0.02 + depth * 0.05})`
        context.stroke()
        context.shadowBlur = 4
        context.lineWidth = 0.8
        context.strokeStyle = `rgba(205, 218, 255, ${0.04 + depth * 0.1})`
        context.stroke()
        context.shadowBlur = 8
      }

      for (let column = 0; column < columns; column += 1) {
        context.beginPath()
        context.moveTo(points[0][column].x, points[0][column].y)
        for (let row = 1; row < rows; row += 1) {
          context.lineTo(points[row][column].x, points[row][column].y)
        }
        const across = Math.abs(column / (columns - 1) - 0.5) * 2
        context.lineWidth = 2.4
        context.strokeStyle = `rgba(106, 145, 255, ${0.02 + (1 - across) * 0.04})`
        context.stroke()
        context.shadowBlur = 3
        context.lineWidth = 0.65
        context.strokeStyle = `rgba(205, 218, 255, ${0.04 + (1 - across) * 0.08})`
        context.stroke()
        context.shadowBlur = 8
      }

      context.shadowBlur = 0
      for (const row of points) {
        for (const point of row) {
          if (point.opacity <= 0.01) {
            continue
          }

          context.beginPath()
          context.arc(point.x, point.y, point.radius, 0, Math.PI * 2)
          context.shadowColor = 'rgba(133, 168, 255, 0.5)'
          context.shadowBlur = point.opacity > 0.35 ? 6 : 2
          context.fillStyle = `rgba(255, 255, 255, ${point.opacity})`
          context.fill()
        }
      }
      context.shadowBlur = 0
    }

    const render = (time) => {
      draw(time)
      if (!reducedMotion && !paused) {
        animationFrame = window.requestAnimationFrame(render)
      }
    }

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)

      width = bounds.width
      height = bounds.height
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame)
      }
      animationFrame = window.requestAnimationFrame(render)
    }

    const updateMotionPreference = () => {
      reducedMotion = motionPreference.matches
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame)
      }
      animationFrame = window.requestAnimationFrame(render)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    motionPreference.addEventListener('change', updateMotionPreference)
    resize()

    return () => {
      resizeObserver.disconnect()
      motionPreference.removeEventListener('change', updateMotionPreference)
      window.cancelAnimationFrame(animationFrame)
    }
  }, [paused])

  return <canvas className="dot-wave" ref={canvasRef} aria-hidden="true" />
}

export default DotWave

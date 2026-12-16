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
    let animationFrame = null
    let lastDrawTime = 0
    let width = 0
    let height = 0

    const draw = (time) => {
      if (width <= 0 || height <= 0) {
        return
      }

      context.clearRect(0, 0, width, height)

      const columns = Math.min(40, Math.max(20, Math.round(width / 28)))
      const rows = 20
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
          const opacity = (0.08 + pulse * 0.22) * (0.3 + depth * 0.7) * edgeFade

          rowPoints.push({
            x,
            y,
            opacity,
            radius: 0.7 + depth * 1.1,
          })
        }

        points.push(rowPoints)
      }

      context.lineCap = 'round'
      context.lineJoin = 'round'
      context.shadowBlur = 0
      const waveBands = 5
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
        context.lineWidth = 2.2 + depth * 0.8
        context.strokeStyle = `rgba(118, 157, 255, ${0.02 + depth * 0.045})`
        context.stroke()
        context.lineWidth = 0.65
        context.strokeStyle = `rgba(218, 228, 255, ${0.02 + depth * 0.04})`
        context.stroke()
      }

      for (let row = 0; row < rows; row += 1) {
        context.beginPath()
        context.moveTo(points[row][0].x, points[row][0].y)
        for (let column = 1; column < columns; column += 1) {
          context.lineTo(points[row][column].x, points[row][column].y)
        }
        const depth = row / (rows - 1)
        context.lineWidth = 3.2
        context.strokeStyle = `rgba(106, 145, 255, ${0.01 + depth * 0.025})`
        context.stroke()
        context.lineWidth = 0.8
        context.strokeStyle = `rgba(205, 218, 255, ${0.015 + depth * 0.05})`
        context.stroke()
      }

      for (let column = 0; column < columns; column += 1) {
        context.beginPath()
        context.moveTo(points[0][column].x, points[0][column].y)
        for (let row = 1; row < rows; row += 1) {
          context.lineTo(points[row][column].x, points[row][column].y)
        }
        const across = Math.abs(column / (columns - 1) - 0.5) * 2
        context.lineWidth = 2.4
        context.strokeStyle = `rgba(106, 145, 255, ${0.01 + (1 - across) * 0.02})`
        context.stroke()
        context.lineWidth = 0.65
        context.strokeStyle = `rgba(205, 218, 255, ${0.015 + (1 - across) * 0.04})`
        context.stroke()
      }

      const opacityGroups = Array.from({ length: 12 }, () => [])
      for (const row of points) {
        for (const point of row) {
          if (point.opacity <= 0.01) {
            continue
          }

          const opacityGroup = Math.min(11, Math.floor((point.opacity / 0.3) * 12))
          opacityGroups[opacityGroup].push(point)
        }
      }

      for (let groupIndex = 0; groupIndex < opacityGroups.length; groupIndex += 1) {
        const group = opacityGroups[groupIndex]
        if (group.length === 0) {
          continue
        }

        context.beginPath()
        for (const point of group) {
          context.moveTo(point.x + point.radius, point.y)
          context.arc(point.x, point.y, point.radius, 0, Math.PI * 2)
        }
        context.fillStyle = `rgba(255, 255, 255, ${((groupIndex + 0.5) / opacityGroups.length) * 0.3})`
        context.fill()
      }
    }

    const stopAnimation = () => {
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame)
        animationFrame = null
      }
    }

    const render = (time) => {
      animationFrame = null
      if (time - lastDrawTime >= 1000 / 30 || lastDrawTime === 0) {
        draw(time)
        lastDrawTime = time
      }
      if (!reducedMotion && !paused && !document.hidden) {
        animationFrame = window.requestAnimationFrame(render)
      }
    }

    const scheduleRender = () => {
      stopAnimation()
      animationFrame = window.requestAnimationFrame(render)
    }

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.25)

      width = bounds.width
      height = bounds.height
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

      scheduleRender()
    }

    const updateMotionPreference = () => {
      reducedMotion = motionPreference.matches
      scheduleRender()
    }

    const updateVisibility = () => {
      if (document.hidden) {
        stopAnimation()
      } else {
        scheduleRender()
      }
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    motionPreference.addEventListener('change', updateMotionPreference)
    document.addEventListener('visibilitychange', updateVisibility)
    resize()

    return () => {
      resizeObserver.disconnect()
      motionPreference.removeEventListener('change', updateMotionPreference)
      document.removeEventListener('visibilitychange', updateVisibility)
      stopAnimation()
    }
  }, [paused])

  return <canvas className="dot-wave" ref={canvasRef} aria-hidden="true" />
}

export default DotWave

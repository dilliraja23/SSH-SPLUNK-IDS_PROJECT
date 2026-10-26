import { useEffect, useRef } from 'react'

/**
 * DualCursor
 * White primary cursor (fast, exact) + blue glowing ball follower (smooth)
 *
 * Usage: <DualCursor /> once near root of app
 */
export default function DualCursor({
  primaryColor = '#ffffff',
  primarySize = 10,
  followerColor = '#0ea5e9',
  followerSize = 16,
  followerHoverScale = 1.6,
  followerEase = 0.15,
}) {
  const primaryRef = useRef(null)
  const followerRef = useRef(null)
  const mouseRef = useRef({ x: -100, y: -100 })
  const followerPosRef = useRef({ x: -100, y: -100 })
  const isHoveringRef = useRef(false)

  useEffect(() => {
    // Hide default cursor
    document.body.style.cursor = 'none'

    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
      // Primary cursor moves instantly
      if (primaryRef.current) {
        primaryRef.current.style.transform = `translate(${mouseRef.current.x}px, ${mouseRef.current.y}px) translate(-50%, -50%)`
      }
    }
    document.addEventListener('mousemove', handleMouseMove)

    const handleMouseEnter = () => { isHoveringRef.current = true }
    const handleMouseLeave = () => { isHoveringRef.current = false }
    const interactiveEls = document.querySelectorAll('a, button, [role="button"], input, select, textarea')
    interactiveEls.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter)
      el.addEventListener('mouseleave', handleMouseLeave)
    })

    let frameId

    // Animate follower with smooth easing
    const animate = () => {
      followerPosRef.current.x += (mouseRef.current.x - followerPosRef.current.x) * followerEase
      followerPosRef.current.y += (mouseRef.current.y - followerPosRef.current.y) * followerEase

      if (followerRef.current) {
        const scale = isHoveringRef.current ? followerHoverScale : 1
        followerRef.current.style.transform =
          `translate(${followerPosRef.current.x}px, ${followerPosRef.current.y}px) translate(-50%, -50%) scale(${scale})`
      }

      frameId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      document.body.style.cursor = 'auto' // Restore default on unmount
      cancelAnimationFrame(frameId)
      document.removeEventListener('mousemove', handleMouseMove)
      interactiveEls.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter)
        el.removeEventListener('mouseleave', handleMouseLeave)
      })
    }
  }, [followerEase, followerHoverScale])

  return (
    <>
      {/* Primary White Cursor - Fast and Accurate */}
      <div
        ref={primaryRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: `${primarySize}px`,
          height: `${primarySize}px`,
          borderRadius: '50%',
          background: primaryColor,
          boxShadow: `0 0 8px 2px ${primaryColor}cc`,
          pointerEvents: 'none',
          zIndex: 10000,
          willChange: 'transform',
        }}
      />
      {/* Blue Glowing Follower */}
      <div
        ref={followerRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: `${followerSize}px`,
          height: `${followerSize}px`,
          borderRadius: '50%',
          background: followerColor,
          boxShadow: `0 0 18px 4px ${followerColor}88, 0 0 30px 8px ${followerColor}44`,
          pointerEvents: 'none',
          zIndex: 9999,
          transition: 'transform 0.12s ease-out',
          willChange: 'transform',
        }}
      />
    </>
  )
}
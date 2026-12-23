import { useEffect, useRef } from 'react'
import './CustomCursor.css'

const INTERACTIVE = 'a, button, [role="tab"], input, textarea, select, label'

// A dot that follows the mouse instantly and a ring that trails behind it.
// State (hover / pressed) is written to body[data-cursor] so React never re-renders on mouse move.
function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!isDesktop) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const follow = reduceMotion ? 1 : 0.16 // how quickly the ring catches up
    const mouse = { x: -100, y: -100 }
    const ring = { x: -100, y: -100 }
    let frame = 0

    document.body.classList.add('has-custom-cursor')

    const render = () => {
      ring.x += (mouse.x - ring.x) * follow
      ring.y += (mouse.y - ring.y) * follow
      dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`
      ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`
      frame = requestAnimationFrame(render)
    }

    const setState = (state) => {
      document.body.dataset.cursor = state
    }

    const onMove = (event) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
      setState(event.target.closest(INTERACTIVE) ? 'hover' : '')
    }
    const onDown = () => (document.body.dataset.pressed = 'true')
    const onUp = () => delete document.body.dataset.pressed
    const onLeave = () => setState('hidden')

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.addEventListener('mouseleave', onLeave)
    frame = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseleave', onLeave)
      document.body.classList.remove('has-custom-cursor')
      delete document.body.dataset.cursor
      delete document.body.dataset.pressed
    }
  }, [])

  return (
    <>
      <div ref={ringRef} className="cursor cursor--ring" aria-hidden="true">
        <span />
      </div>
      <div ref={dotRef} className="cursor cursor--dot" aria-hidden="true">
        <span />
      </div>
    </>
  )
}

export default CustomCursor

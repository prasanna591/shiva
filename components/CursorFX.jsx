import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function CursorFX() {
  const ringRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ring = ringRef.current
    if (!ring) return
    document.documentElement.classList.add('has-cursor-fx')

    const xTo = gsap.quickTo(ring, 'x', { duration: 0.18, ease: 'power3.out' })
    const yTo = gsap.quickTo(ring, 'y', { duration: 0.18, ease: 'power3.out' })

    const onMove = (e) => {
      ring.classList.add('is-ready')
      xTo(e.clientX)
      yTo(e.clientY)
    }
    const onOver = (e) => {
      const target = e.target
      const isPlay = Boolean(target.closest?.('[data-cursor="play"]'))
      const isField = Boolean(target.closest?.('input, textarea, select'))
      const isLink = Boolean(target.closest?.('a, button, [role="button"]'))
      ring.classList.toggle('is-play', isPlay)
      ring.classList.toggle('is-link', isLink && !isPlay && !isField)
      ring.classList.toggle('is-hidden', isField)
    }
    const onDown = () => ring.classList.add('is-down')
    const onUp = () => ring.classList.remove('is-down')
    const onLeave = () => ring.classList.add('is-hidden')
    const onEnter = () => ring.classList.remove('is-hidden')

    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerover', onOver)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      document.documentElement.classList.remove('has-cursor-fx')
    }
  }, [])

  return (
    <div className="cursor-ring" ref={ringRef} aria-hidden="true">
      <span>Play</span>
    </div>
  )
}

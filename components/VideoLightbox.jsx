import { useEffect, useRef } from 'react'

export default function VideoLightbox({ isOpen, onClose, videoSrc, posterSrc }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    if (!isOpen) return
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.classList.add('lenis-stopped')
    closeRef.current?.focus()

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onCloseRef.current()
        return
      }
      if (e.key !== 'Tab' || !dialogRef.current) return
      const focusable = Array.from(dialogRef.current.querySelectorAll('button, video[controls], a[href]'))
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = previousOverflow
      document.documentElement.classList.remove('lenis-stopped')
      previousFocus?.focus?.()
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      className="lightbox"
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Video player"
      data-lenis-prevent
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <button ref={closeRef} className="lightbox-close" onClick={onClose} aria-label="Close video" type="button">&times;</button>
      <div className="lightbox-content">
        <div className="lightbox-bars" aria-hidden="true">
          <span /><span /><span /><span />
        </div>
        <video
          controls
          autoPlay
          muted
          playsInline
          poster={posterSrc}
          src={videoSrc}
          preload="none"
          title="Portfolio video"
        />
      </div>
    </div>
  )
}

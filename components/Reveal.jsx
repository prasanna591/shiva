import { useEffect, useRef, useState } from 'react'

export default function Reveal({ children, delay = 0, className = '', x = 0, as: Tag = 'div' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'reveal-active' : ''} ${className}`}
      style={{ '--delay': `${delay}ms`, '--x': `${x}px` }}
    >
      {children}
    </Tag>
  )
}

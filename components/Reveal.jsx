import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function Reveal({ children, delay = 0, className = '', x = 0, style, as: Tag = 'div' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    gsap.registerPlugin(ScrollTrigger)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.from(el, {
        opacity: 0,
        x,
        y: 30,
        duration: 0.85,
        delay: delay / 1000,
        ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      })
    }, el)

    return () => ctx.revert()
  }, [delay, x])

  return (
    <Tag ref={ref} className={className} style={style}>
      {children}
    </Tag>
  )
}

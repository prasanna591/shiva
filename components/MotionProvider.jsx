import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

export default function MotionProvider() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(pointer: fine)').matches

    let lenis = null
    let raf = null
    if (!reduce) {
      lenis = new Lenis({
        duration: 1.05,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.4,
        anchors: true,
        autoResize: true,
      })
      lenis.on('scroll', ScrollTrigger.update)
      raf = (time) => lenis.raf(time * 1000)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)
    }

    ScrollTrigger.config({ ignoreMobileResize: true })
    let cancelled = false
    const refresh = () => { if (!cancelled) ScrollTrigger.refresh() }
    window.addEventListener('load', refresh)
    if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => {})
    const refreshTimer = setTimeout(refresh, 600)

    const cleanups = []

    const ctx = gsap.context(() => {
      gsap.to('.scroll-progress__bar', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: () => ScrollTrigger.maxScroll(window), scrub: 0.25 },
      })

      gsap.utils.toArray('section[id]').forEach((section) => {
        ScrollTrigger.create({
          trigger: section,
          start: 'top 45%',
          end: 'bottom 45%',
          onToggle: (self) => {
            const link = document.querySelector(`.desktop-nav a[href="#${section.id}"]`)
            if (!link) return
            if (self.isActive) link.setAttribute('aria-current', 'true')
            else link.removeAttribute('aria-current')
          },
        })
      })

      if (reduce) return

      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from('.hero-meta', { y: 14, opacity: 0, duration: 0.6 })
        .from('.hero-word', {
          yPercent: 115,
          rotateX: -65,
          opacity: 0,
          duration: 1.05,
          stagger: 0.055,
          transformOrigin: '50% 100%',
        }, '-=0.45')
        .from('.hero-desc', { y: 18, opacity: 0, duration: 0.7 }, '-=0.6')
        .from('.hero-actions .btn', { y: 14, opacity: 0, stagger: 0.09, duration: 0.6 }, '-=0.5')
        .from('.hero-bars', { scaleX: 0, opacity: 0, duration: 0.5, transformOrigin: 'left center' }, '-=0.35')
        .from('.hero-monitor', { y: 26, opacity: 0, duration: 0.8 }, '-=0.55')
        .from('.monitor-tile', { opacity: 0, scale: 0.94, duration: 0.45, stagger: 0.045 }, '-=0.55')
        .from('.hero-scroll', { opacity: 0, duration: 0.5 }, '-=0.3')

      gsap.timeline({
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.7 },
      })
        .to('.hero-copy', { y: -50, opacity: 0.1, ease: 'none' }, 0)
        .to('.hero-monitor', { y: 80, scale: 0.92, opacity: 0.18, ease: 'none' }, 0)

      if (finePointer) {
        const hero = document.querySelector('.hero')
        if (hero) {
          const onMove = (e) => {
            const rect = hero.getBoundingClientRect()
            const nx = (e.clientX - rect.left) / rect.width - 0.5
            const ny = (e.clientY - rect.top) / rect.height - 0.5
            gsap.to('.hero-copy', { x: nx * 14, duration: 0.9, ease: 'power3.out', overwrite: 'auto' })
            gsap.to('.hero-monitor', { x: nx * -10, duration: 1.1, ease: 'power3.out', overwrite: 'auto' })
          }
          hero.addEventListener('pointermove', onMove)
          cleanups.push(() => hero.removeEventListener('pointermove', onMove))
        }

        gsap.utils.toArray('[data-magnetic]').forEach((btn) => {
          const xTo = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3.out' })
          const yTo = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3.out' })
          const onMove = (e) => {
            const rect = btn.getBoundingClientRect()
            xTo((e.clientX - rect.left - rect.width / 2) * 0.22)
            yTo((e.clientY - rect.top - rect.height / 2) * 0.28)
          }
          const onLeave = () => { xTo(0); yTo(0) }
          btn.addEventListener('pointermove', onMove)
          btn.addEventListener('pointerleave', onLeave)
          cleanups.push(() => {
            btn.removeEventListener('pointermove', onMove)
            btn.removeEventListener('pointerleave', onLeave)
          })
        })

        gsap.utils.toArray('.work-item').forEach((item) => {
          const glare = item.querySelector('.work-glare')
          const preview = item.querySelector('.work-preview')
          const rx = gsap.quickTo(item, 'rotationX', { duration: 0.5, ease: 'power3.out' })
          const ry = gsap.quickTo(item, 'rotationY', { duration: 0.5, ease: 'power3.out' })
          const lift = gsap.quickTo(item, 'y', { duration: 0.45, ease: 'power3.out' })

          const onEnter = () => {
            lift(-6)
            item.classList.add('is-previewing')
            if (preview) preview.play().catch(() => {})
          }
          const onMove = (e) => {
            const rect = item.getBoundingClientRect()
            const nx = (e.clientX - rect.left) / rect.width - 0.5
            const ny = (e.clientY - rect.top) / rect.height - 0.5
            ry(nx * 11)
            rx(-ny * 11)
            glare?.style.setProperty('--mx', `${(nx + 0.5) * 100}%`)
            glare?.style.setProperty('--my', `${(ny + 0.5) * 100}%`)
          }
          const onLeave = () => {
            lift(0)
            rx(0)
            ry(0)
            item.classList.remove('is-previewing')
            if (preview) {
              preview.pause()
              try { preview.currentTime = 0 } catch (e) {}
            }
          }

          item.addEventListener('pointerenter', onEnter)
          item.addEventListener('pointermove', onMove)
          item.addEventListener('pointerleave', onLeave)
          cleanups.push(() => {
            item.removeEventListener('pointerenter', onEnter)
            item.removeEventListener('pointermove', onMove)
            item.removeEventListener('pointerleave', onLeave)
            if (preview) preview.pause()
          })
        })
      }

      if (finePointer) {
        gsap.from('.work-cell', {
          z: -320,
          rotationX: 12,
          y: 36,
          opacity: 0,
          duration: 1.05,
          ease: 'expo.out',
          stagger: 0.07,
          transformPerspective: 1200,
          scrollTrigger: { trigger: '.work-grid', start: 'top 88%', once: true },
        })
      } else {
        gsap.from('.work-cell', {
          y: 26,
          opacity: 0,
          duration: 0.7,
          ease: 'expo.out',
          stagger: 0.06,
          scrollTrigger: { trigger: '.work-grid', start: 'top 90%', once: true },
        })
      }

      gsap.utils.toArray('[data-wipe]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0 0 100% 0)', y: 22 },
          {
            clipPath: 'inset(0 0 0% 0)',
            y: 0,
            duration: 0.9,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }
        )
      })

      gsap.utils.toArray('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count)
        const suffix = el.dataset.suffix || ''
        const counter = { value: 0 }
        gsap.to(counter, {
          value: end,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          onStart: () => { el.textContent = `0${suffix}` },
          onUpdate: () => { el.textContent = `${Math.round(counter.value)}${suffix}` },
          onComplete: () => { el.textContent = `${end}${suffix}` },
        })
      })
    })

    return () => {
      cancelled = true
      cleanups.forEach((fn) => fn())
      ctx.revert()
      window.removeEventListener('load', refresh)
      clearTimeout(refreshTimer)
      if (raf) gsap.ticker.remove(raf)
      if (lenis) lenis.destroy()
    }
  }, [])

  return null
}

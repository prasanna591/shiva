import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { SERVICES } from '../data/content'
import Reveal from './Reveal'

const RING_BREAKPOINT = '(min-width: 900px)'
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
const TONES = ['red', 'yellow', 'cyan']

export default function Services() {
  const [index, setIndex] = useState(0)
  const ringRef = useRef(null)

  useEffect(() => {
    const ring = ringRef.current
    if (!ring) return

    const desktop = window.matchMedia(RING_BREAKPOINT)
    const reduce = window.matchMedia(REDUCED_MOTION)

    const applyRotation = () => {
      if (!desktop.matches || reduce.matches) {
        gsap.set(ring, { clearProps: 'transform' })
        return
      }
      gsap.to(ring, {
        rotationY: -index * (360 / SERVICES.length),
        duration: 0.9,
        ease: 'expo.out',
        overwrite: 'auto',
      })
    }

    applyRotation()
    desktop.addEventListener('change', applyRotation)
    reduce.addEventListener('change', applyRotation)

    return () => {
      desktop.removeEventListener('change', applyRotation)
      reduce.removeEventListener('change', applyRotation)
      gsap.killTweensOf(ring)
    }
  }, [index])

  const step = (direction) => setIndex((prev) => (prev + direction + SERVICES.length) % SERVICES.length)

  return (
    <section id="services" className="section services-section" aria-labelledby="services-heading">
      <div className="container">
        <Reveal className="section-head">
          <div className="section-head-copy">
            <h2 id="services-heading" data-wipe>Services</h2>
            <p>Everything you need to grow your brand online.</p>
          </div>
          <span className="section-index">{SERVICES.length} channels</span>
        </Reveal>
        <div
          className="services-stage"
          role="group"
          aria-roledescription="carousel"
          aria-label="Services"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') { e.preventDefault(); step(1) }
            if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1) }
          }}
        >
          <div className="services-ring" ref={ringRef}>
            {SERVICES.map((service, i) => (
              <div
                className={`service-card ${i === index ? 'is-active' : ''}`}
                key={service.title}
                style={{ '--i': i, '--service-color': `var(--signal-${TONES[i % TONES.length]})` }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${SERVICES.length}`}
              >
                <div className="service-meta" aria-hidden="true">
                  <span className="service-channel">CH {String(i + 1).padStart(2, '0')}</span>
                  <span className="service-status">{i === index ? 'On air' : 'Standby'}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="services-controls">
            <button className="carousel-btn" type="button" onClick={() => step(-1)} aria-label="Previous service">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
            </button>
            <div className="carousel-dots">
              {SERVICES.map((service, i) => (
                <button
                  key={service.title}
                  type="button"
                  className={`carousel-dot ${i === index ? 'is-active' : ''}`}
                  onClick={() => setIndex(i)}
                  aria-label={`Show ${service.title}`}
                  aria-current={i === index ? 'true' : undefined}
                />
              ))}
            </div>
            <button className="carousel-btn" type="button" onClick={() => step(1)} aria-label="Next service">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
            </button>
          </div>
          <p className="sr-only" aria-live="polite">Showing {SERVICES[index].title}</p>
        </div>
      </div>
    </section>
  )
}

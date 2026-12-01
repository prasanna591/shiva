import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { SERVICES } from '../data/content'
import Reveal from './Reveal'

export default function Services() {
  const [index, setIndex] = useState(0)
  const ringRef = useRef(null)

  useEffect(() => {
    if (!ringRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(max-width: 768px)').matches) return
    gsap.to(ringRef.current, {
      rotationY: -index * (360 / SERVICES.length),
      duration: 0.9,
      ease: 'expo.out',
      overwrite: 'auto',
    })
  }, [index])

  const step = (direction) => setIndex((prev) => (prev + direction + SERVICES.length) % SERVICES.length)

  return (
    <section id="services" className="section services-section">
      <div className="container">
        <Reveal className="section-head">
          <h2 data-wipe>Services</h2>
          <p>Everything you need to grow your brand online.</p>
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
                style={{ '--i': i }}
              >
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

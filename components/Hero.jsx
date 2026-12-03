import { Fragment, useEffect, useState } from 'react'
import Image from 'next/image'
import { WORK_ITEMS, SHIVA } from '../data/content'

const TONES = ['red', 'yellow', 'cyan', 'blue']

const pad = (value) => String(value).padStart(2, '0')

export default function Hero() {
  const [timecode, setTimecode] = useState('00:00:00:00')
  const [live, setLive] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let elapsed = 0
    const clock = setInterval(() => {
      elapsed += 1
      const hours = Math.floor(elapsed / 3600) % 24
      const minutes = Math.floor(elapsed / 60) % 60
      const seconds = elapsed % 60
      setTimecode(`${pad(hours)}:${pad(minutes)}:${pad(seconds)}:00`)
    }, 1000)

    const cut = setInterval(() => setLive((current) => (current + 1) % 6), 2400)

    return () => {
      clearInterval(clock)
      clearInterval(cut)
    }
  }, [])

  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="hero-meta" aria-hidden="true">
            <span className="live-dot" />
            <span>On air</span>
            <span>Studio / India</span>
            <span className="hero-timecode">{timecode}</span>
          </div>
          <h1 id="hero-heading">
            {SHIVA.heroHeadline.split('').map((char, i) => (
              <Fragment key={i}>
                <span className="word-mask"><span className="hero-word">{char}</span></span>
              </Fragment>
            ))}
          </h1>
          <p className="hero-desc">{SHIVA.heroSubhead}</p>
          <p className="hero-bio">{SHIVA.heroBio}</p>
          <div className="hero-stats">
            {SHIVA.heroStats.map((stat) => (
              <div key={stat.label} className="hero-stat">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
          <div className="hero-actions">
            {SHIVA.heroCTAs.map((cta, i) => (
              <a
                key={cta.label}
                href={cta.href}
                className={`btn ${cta.primary ? 'btn-primary' : 'btn-ghost'}`}
                data-magnetic
              >
                {cta.label}
              </a>
            ))}
          </div>
          <div className="hero-bars" aria-hidden="true">
            <span /><span /><span /><span /><span />
          </div>
        </div>

        <div className="hero-monitor" aria-hidden="true">
          <div className="monitor-head">
            <span>Multiview / 06 sources</span>
            <span>Rec</span>
          </div>
          <div className="monitor-grid">
            {WORK_ITEMS.slice(0, 6).map((item, i) => (
              <div
                className={`monitor-tile ${live === i ? 'is-live' : ''}`}
                key={item.id}
                style={{ '--tile-color': `var(--signal-${TONES[i % TONES.length]})` }}
              >
                <Image
                  src={item.poster}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 30vw, 15vw"
                  priority={i < 2}
                />
                <span>CH {String(i + 1).padStart(2, '0')}</span>
              </div>
            ))}
          </div>
          <div className="monitor-foot">
            <span>Live feed / studio 01</span>
            <span>{timecode}</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <span>Scroll</span>
        <span className="hero-scroll-line" />
      </div>
    </section>
  )
}

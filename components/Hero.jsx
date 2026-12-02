import { Fragment, useEffect, useState } from 'react'
import Image from 'next/image'
import { WORK_ITEMS } from '../data/content'

const LINES = ["We unfold your", "brand's story."]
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
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="hero-meta" aria-hidden="true">
            <span className="live-dot" />
            <span>On air</span>
            <span>Studio / India</span>
            <span className="hero-timecode">{timecode}</span>
          </div>
          <h1 id="hero-heading">
            {LINES.map((line) => {
              const words = line.split(' ')
              return (
                <span className="hero-line" key={line}>
                  {words.map((word, i) => (
                    <Fragment key={`${word}-${i}`}>
                      <span className="word-mask"><span className="hero-word">{word}</span></span>
                      {i < words.length - 1 ? ' ' : null}
                    </Fragment>
                  ))}
                </span>
              )
            })}
          </h1>
          <p className="hero-desc">Content shoot • Video editing • Social media management</p>
          <div className="hero-actions">
            <a href="#work" className="btn btn-primary" data-magnetic>View Work</a>
            <a href="#contact" className="btn btn-ghost" data-magnetic>Start a Project</a>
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

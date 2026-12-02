import Image from 'next/image'
import { WORK_ITEMS } from '../data/content'

const TONES = ['red', 'yellow', 'cyan', 'blue']

export default function Work({ openVideo }) {
  return (
    <section id="work" className="section work-section" aria-labelledby="work-heading">
      <div className="container">
        <div className="section-head">
          <div className="section-head-copy">
            <h2 id="work-heading" data-wipe>Recent Work</h2>
            <p>A selection of content we&apos;ve created and managed.</p>
          </div>
          <span className="section-index">{WORK_ITEMS.length} programs</span>
        </div>
        <div className="work-grid">
          {WORK_ITEMS.map((item, i) => (
            <div className="work-cell" key={item.id}>
              <button
                type="button"
                className="work-item"
                data-cursor="play"
                aria-label={`Play ${item.title} — ${item.category}`}
                style={{ '--card-color': `var(--signal-${TONES[i % TONES.length]})` }}
                onClick={() => openVideo(item.video, item.poster)}
              >
                <span className="work-signal" aria-hidden="true" />
                <Image
                  src={item.poster}
                  alt=""
                  fill
                  sizes={i === 0 ? '(max-width: 767px) 92vw, (max-width: 899px) 60vw, 40vw' : '(max-width: 767px) 46vw, 22vw'}
                  loading="lazy"
                  decoding="async"
                  className="work-thumb"
                />
                <video
                  className="work-preview"
                  src={item.video}
                  poster={item.poster}
                  muted
                  loop
                  playsInline
                  preload="none"
                  tabIndex={-1}
                  aria-hidden="true"
                />
                <span className="work-glare" aria-hidden="true" />
                <span className="work-top" aria-hidden="true">
                  <span className="work-channel">CH {String(i + 1).padStart(2, '0')}</span>
                  <span className="work-live">Play</span>
                </span>
                <span className="work-overlay">
                  <span className="work-category">{item.category}</span>
                  <span className="work-title">{item.title}</span>
                </span>
                <span className="play-btn" aria-hidden="true">
                  <span className="play-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
                  </span>
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

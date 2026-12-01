import Image from 'next/image'
import { WORK_ITEMS } from '../data/content'

export default function Work({ openVideo }) {
  return (
    <section id="work" className="section work-section">
      <div className="container">
        <div className="section-head">
          <h2 data-wipe>Recent Work</h2>
          <p>A selection of content we&apos;ve created and managed.</p>
        </div>
        <div className="work-grid">
          {WORK_ITEMS.map((item, i) => (
            <div className="work-cell" key={item.id}>
              <article
                className="work-item"
                role="button"
                tabIndex={0}
                data-cursor="play"
                aria-label={`Play ${item.title}`}
                onClick={() => openVideo(item.video, item.poster)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    openVideo(item.video, item.poster)
                  }
                }}
              >
                <Image
                  src={item.poster}
                  alt=""
                  fill
                  sizes="(max-width: 480px) 50vw, (max-width: 768px) 50vw, 33vw"
                  priority={i < 3}
                  className="work-thumb"
                />
                <video className="work-preview" src={item.video} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" />
                <div className="work-glare" aria-hidden="true" />
                <div className="work-overlay">
                  <span className="work-category">{item.category}</span>
                  <h3 className="work-title">{item.title}</h3>
                </div>
                <div className="play-btn">
                  <div className="play-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { WORK_ITEMS } from '../data/content'
import Reveal from './Reveal'

export default function Work({ openVideo }) {
  return (
    <section id="work" className="section work-section">
      <div className="container">
        <Reveal className="section-head">
          <h2>Recent Work</h2>
          <p>A selection of content we've created and managed.</p>
        </Reveal>
        <div className="work-grid">
          {WORK_ITEMS.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 100}>
              <article className="work-item" onClick={() => openVideo(item.video, item.poster)}>
                <img
                  src={item.poster}
                  alt={item.title}
                  className="work-thumb"
                  loading={i < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  width="640"
                  height="800"
                />
                <div className="work-overlay">
                  <span className="work-category">{item.category}</span>
                  <h3 className="work-title">{item.title}</h3>
                </div>
                <div className="play-btn"><div className="play-icon">▶</div></div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

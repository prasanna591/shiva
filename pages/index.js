import Head from 'next/head'
import { useState } from 'react'
import Image from 'next/image'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Ticker from '../components/Ticker'
import Work from '../components/Work'
import Services from '../components/Services'
import About from '../components/About'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import WhatsAppFloat from '../components/WhatsAppFloat'
import VideoLightbox from '../components/VideoLightbox'
import MotionProvider from '../components/MotionProvider'
import CursorFX from '../components/CursorFX'
import { SHIVA, SHIVA_ABOUT, SHIVA_JOURNEY, SHIVA_CONTENT_PILLARS, SHIVA_FEATURED, SHIVA_PERFORMANCE, SHIVA_COLLABS, SHIVA_CONNECT, SHIVA_IMAGES } from '../data/content'

const TITLE = 'SHIVA — Digital Creator Portfolio'
const DESCRIPTION =
  'SHIVA is a digital creator who turns everyday moments, relatable experiences and creative ideas into content that entertains millions. 18.6K+ followers, 20Cr+ Reel views.'

export default function Home() {
  const [video, setVideo] = useState(null)

  const openVideo = (videoSrc, posterSrc) => {
    setVideo({ videoSrc, posterSrc })
  }

  return (
    <div className="app">
      <Head>
        <title>{TITLE}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="description" content={DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
      </Head>
      <MotionProvider />
      <Navbar />
      <Hero />
      <Ticker />

      {/* Preserved: Agency work grid */}
      <Work openVideo={openVideo} />

      {/* Preserved: Agency services */}
      <Services />

      {/* --- Shiva: About Me --- */}
      <section id="about-me" className="section about-section" aria-labelledby="about-heading">
        <div className="container about-grid">
          <div className="about-copy">
            <h2 id="about-heading" data-wipe>{SHIVA_ABOUT.heading}</h2>
            <p>{SHIVA_ABOUT.intro}</p>
            <p>{SHIVA_ABOUT.body1}</p>
            <p>{SHIVA_ABOUT.body2}</p>
            <p>{SHIVA_ABOUT.body3}</p>
          </div>
          <div className="about-profile" aria-hidden="true">
            <Image src={SHIVA_IMAGES.profile} alt="Shiva, digital creator" fill sizes="(max-width: 767px) 92vw, 40vw" loading="lazy" className="about-profile-img" />
          </div>
          <div className="about-board">
            <div className="about-board-head">
              <span>Creator ID</span>
              <span>{SHIVA.name}</span>
            </div>
            <div className="about-stats">
              {SHIVA_JOURNEY.stats.map((stat, i) => (
                <div key={stat.label} className="stat" style={{ '--stat-color': `var(--signal-${['red','yellow','cyan','blue'][i % 4]})` }}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                  <div className="stat-ticks" aria-hidden="true">
                    <i /><i /><i /><i /><i /><i />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- Shiva: Digital Journey --- */}
      <section id="digital-journey" className="section journey-section" aria-labelledby="journey-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <h2 id="journey-heading" data-wipe>{SHIVA_JOURNEY.heading}</h2>
              <p>{SHIVA_JOURNEY.intro}</p>
            </div>
          </div>
          <p className="journey-body">{SHIVA_JOURNEY.body}</p>
        </div>
      </section>

      {/* --- Shiva: Content Creation --- */}
      <section id="content-creation" className="section content-section" aria-labelledby="content-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <h2 id="content-heading" data-wipe>Content Creation</h2>
              <p>Content that connects.</p>
            </div>
          </div>
          <div className="pillar-grid">
            {SHIVA_CONTENT_PILLARS.map((pillar, i) => (
              <div key={pillar.title} className="pillar-card" style={{ '--pillar-color': `var(--signal-${['red','yellow','cyan','blue'][i % 4]})` }}>
                <span className="pillar-signal" aria-hidden="true" />
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Shiva: Featured Content --- */}
      <section id="featured-content" className="section featured-section" aria-labelledby="featured-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <h2 id="featured-heading" data-wipe>{SHIVA_FEATURED.heading}</h2>
              <p>{SHIVA_FEATURED.intro}</p>
            </div>
          </div>
          <div className="reel-grid">
            <div className="reel-card reel-card-featured" style={{ gridColumn: '1 / -1' }}>
              <Image src={SHIVA_IMAGES.featured} alt="Featured content moment" fill sizes="(max-width: 767px) 92vw, 60vw" loading="lazy" className="reel-featured-img" />
              <span className="reel-views">Featured moment</span>
            </div>
            {SHIVA_FEATURED.reels.map((reel, i) => (
              <div key={reel.views} className="reel-card">
                <span className="reel-views">{reel.views}</span>
              </div>
            ))}
          </div>
          <a href={SHIVA_FEATURED.ctaUrl} className="btn btn-primary" data-magnetic>{SHIVA_FEATURED.cta}</a>
        </div>
      </section>

      {/* --- Shiva: Performance & Reach --- */}
      <section id="performance" className="section performance-section" aria-labelledby="performance-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <h2 id="performance-heading" data-wipe>{SHIVA_PERFORMANCE.heading}</h2>
              <p>{SHIVA_PERFORMANCE.intro}</p>
            </div>
          </div>
          <div className="perf-metrics">
            {SHIVA_PERFORMANCE.metrics.map((m, i) => (
              <div key={m.label} className="perf-stat" style={{ '--stat-color': `var(--signal-${['red','yellow','cyan','blue'][i % 4]})` }}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
          <p className="perf-note">{SHIVA_PERFORMANCE.note}</p>
          <div className="perf-distribution">
            <h3>Content Distribution</h3>
            <div className="dist-list">
              {SHIVA_PERFORMANCE.distribution.map((d, i) => (
                <div key={d.label} className="dist-item">
                  <span className="dist-label">{d.label}</span>
                  <span className="dist-value">{d.value}</span>
                  <span className="dist-bar" style={{ '--dist-color': `var(--signal-${['red','yellow','cyan','blue'][i % 4]})` }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- Shiva: Brand Collaborations --- */}
      <section id="brand-collaborations" className="section collab-section" aria-labelledby="collab-heading">
        <div className="container collab-inner">
          <div className="collab-copy">
            <h2 id="collab-heading" data-wipe>{SHIVA_COLLABS.heading}</h2>
            <p>{SHIVA_COLLABS.intro}</p>
            <p>{SHIVA_COLLABS.body}</p>
          </div>
          <div className="collab-list">
            {SHIVA_COLLABS.opportunities.map((opp, i) => (
              <div key={opp} className="collab-item">
                <span className="collab-dot" style={{ background: `var(--signal-${['red','yellow','cyan','blue'][i % 4]})` }} />
                {opp}
              </div>
            ))}
          </div>
          <a href={SHIVA_COLLABS.ctaUrl} className="btn btn-primary" data-magnetic>{SHIVA_COLLABS.cta}</a>
        </div>
      </section>

      {/* --- Shiva: Connect With Me --- */}
      <section id="connect-with-me" className="section connect-section" aria-labelledby="connect-heading">
        <div className="container connect-inner">
          <div className="connect-copy">
            <h2 id="connect-heading" data-wipe>{SHIVA_CONNECT.heading}</h2>
            <p>{SHIVA_CONNECT.intro}</p>
          </div>
          <div className="connect-contact">
            <div className="connect-item">
              <span className="connect-label">Instagram</span>
              <a href={SHIVA_CONNECT.ctaUrl} className="connect-value">{SHIVA.instagram}</a>
            </div>
            <div className="connect-item">
              <span className="connect-label">{SHIVA_CONNECT.emailLabel}</span>
              <a href={SHIVA_CONNECT.emailUrl} className="connect-value">{SHIVA_CONNECT.email}</a>
            </div>
          </div>
          <a href={SHIVA_CONNECT.ctaUrl} className="btn btn-primary" data-magnetic>{SHIVA_CONNECT.cta}</a>
        </div>
      </section>

      {/* Preserved: Contact form + WhatsApp flow */}
      <Contact />

      <Footer />
      <WhatsAppFloat />
      <CursorFX />
      {video && (
        <VideoLightbox
          isOpen
          videoSrc={video.videoSrc}
          posterSrc={video.posterSrc}
          onClose={() => setVideo(null)}
        />
      )}
    </div>
  )
}

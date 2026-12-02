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
import { SHIVA, SHIVA_ABOUT, SHIVA_JOURNEY, SHIVA_FEATURED, SHIVA_PERFORMANCE, SHIVA_COLLABS, SHIVA_CONNECT, SHIVA_IMAGES, SHIVA_PLANS } from '../data/content'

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

      {/* --- Shiva: Pricing Plans --- */}
      <section id="pricing-plans" className="section plans-section" aria-labelledby="plans-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <h2 id="plans-heading" data-wipe>Pricing Plans</h2>
              <p>Choose a plan that fits your brand.</p>
            </div>
          </div>
          <div className="plan-grid">
            {SHIVA_PLANS.map((plan) => (
              <div key={plan.name} className={`plan-card ${plan.featured ? 'plan-featured' : ''}`}>
                <div className="plan-head">
                  <span className="plan-name">{plan.name}</span>
                  {plan.featured && <span className="plan-badge">Recommended</span>}
                </div>
                <div className="plan-price">{plan.price}<span className="plan-period">{plan.period}</span></div>
                <ul className="plan-list">
                  {plan.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <button className="btn btn-primary plan-cta" data-magnetic>Choose {plan.name}</button>
              </div>
            ))}
          </div>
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

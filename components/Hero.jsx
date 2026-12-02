import { Fragment } from 'react'
import Image from 'next/image'
import { WORK_ITEMS } from '../data/content'

const LINES = ["We unfold your", "brand's story."]

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <div className="hero-stage" aria-hidden="true">
        <div className="hero-reel">
          {WORK_ITEMS.slice(0, 6).map((item, i) => (
            <div className="reel-frame" key={item.id} style={{ '--i': i }}>
              <Image src={item.poster} alt="" fill sizes="(max-width: 479px) 86px, (max-width: 899px) 140px, 168px" priority={i < 2} />
            </div>
          ))}
        </div>
        <div className="hero-vignette" />
      </div>
      <div className="hero-inner">
        <div className="hero-copy">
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
          <p className="hero-desc">Content shoot &bull; Video editing &bull; Social media management</p>
          <div className="hero-actions">
            <a href="#work" className="btn btn-primary" data-magnetic>View Work</a>
            <a href="#contact" className="btn btn-ghost" data-magnetic>Start a Project</a>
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

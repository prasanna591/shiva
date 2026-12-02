import Reveal from './Reveal'

const TONES = ['red', 'yellow', 'cyan']

const STATS = [
  { value: '50+', label: 'Brands Served' },
  { value: '500+', label: 'Videos Edited' },
  { value: '100%', label: 'Client Satisfaction' },
]

export default function About() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-heading">
      <div className="container about-grid">
        <Reveal className="about-copy" x={-30}>
          <h2 id="about-heading" data-wipe>About UNFOLD</h2>
          <p>UNFOLD is a creative social media agency dedicated to helping brands show up, stand out, and grow online. From concept to publication, we handle every detail so you can focus on your business.</p>
          <p>Whether you need a one-time content shoot, ongoing video editing, or full social media management, we bring strategy, creativity, and consistency to every project.</p>
        </Reveal>

        <Reveal className="about-board" x={30} delay={100}>
          <div className="about-board-head">
            <span>Station ID</span>
            <span>UNFOLD / India</span>
          </div>
          <div className="about-stats">
            {STATS.map((stat, i) => {
              const count = parseInt(stat.value, 10)
              const suffix = stat.value.replace(String(count), '')
              return (
                <Reveal
                  key={stat.label}
                  delay={0}
                  className="stat"
                  style={{ '--stat-color': `var(--signal-${TONES[i % TONES.length]})` }}
                >
                  <strong data-count={count} data-suffix={suffix}>{stat.value}</strong>
                  <span>{stat.label}</span>
                  <div className="stat-ticks" aria-hidden="true">
                    <i /><i /><i /><i /><i /><i />
                  </div>
                </Reveal>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-heading">
      <div className="container about-inner">
        <Reveal x={-30}>
          <h2 id="about-heading" data-wipe>About UNFOLD</h2>
          <p>UNFOLD is a creative social media agency dedicated to helping brands show up, stand out, and grow online. From concept to publication, we handle every detail so you can focus on your business.</p>
          <p>Whether you need a one-time content shoot, ongoing video editing, or full social media management, we bring strategy, creativity, and consistency to every project.</p>
          <div className="about-stats">
            {[
              { value: '50+', label: 'Brands Served' },
              { value: '500+', label: 'Videos Edited' },
              { value: '100%', label: 'Client Satisfaction' },
            ].map((stat) => {
              const count = parseInt(stat.value, 10)
              const suffix = stat.value.replace(String(count), '')
              return (
                <Reveal key={stat.label} delay={0} className="stat">
                  <strong data-count={count} data-suffix={suffix}>{stat.value}</strong>
                  <span>{stat.label}</span>
                </Reveal>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import { SERVICES } from '../data/content'
import Reveal from './Reveal'

export default function Services() {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <Reveal className="section-head">
          <h2>Services</h2>
          <p>Everything you need to grow your brand online.</p>
        </Reveal>
        <div className="services-grid">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={i * 120}>
              <div className="service-card">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

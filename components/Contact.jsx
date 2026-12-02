import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'

const WHATSAPP = 'https://wa.me/917667769909'
const EMAIL = 'hello@unfoldagency.com'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', service: 'Content Shoot', message: '' })
  const [sent, setSent] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = `New project enquiry\n\nName: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\n\n${form.message}`
    const url = `${WHATSAPP}?text=${encodeURIComponent(text)}`
    const link = document.createElement('a')
    link.href = url
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    document.body.appendChild(link)
    link.click()
    link.remove()
    setSent(true)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setSent(false), 5000)
  }

  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-heading">
      <div className="container contact-inner">
        <Reveal x={-30}>
          <h2 id="contact-heading" data-wipe>Let&apos;s Work Together</h2>
          <p>Ready to unfold your brand&apos;s potential? Send us a message.</p>
          <div className="contact-details">
            <div className="contact-item"><span className="label">Email</span><a className="text-link" href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
            <div className="contact-item"><span className="label">Location</span><span>India</span></div>
          </div>
          <div className="socials">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="social-link">WhatsApp</a>
            <a href={`mailto:${EMAIL}`} className="social-link">Email</a>
          </div>
        </Reveal>
        <Reveal x={30} delay={100}>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="contact-name">Name</label>
              <input id="contact-name" name="name" type="text" placeholder="Your name…" autoComplete="name" value={form.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="contact-email">Email</label>
              <input id="contact-email" name="email" type="email" inputMode="email" placeholder="you@example.com…" autoComplete="email" autoCapitalize="none" spellCheck={false} value={form.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="contact-service">Service</label>
              <select id="contact-service" name="service" value={form.service} onChange={handleChange}>
                <option>Content Shoot</option>
                <option>Video Editing</option>
                <option>Social Media Management</option>
                <option>Full Package</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" rows="5" placeholder="Tell us about your project…" value={form.message} onChange={handleChange} required />
            </div>
            <button type="submit" className={`btn submit-btn ${sent ? 'sent' : ''}`} data-magnetic>{sent ? 'Opening WhatsApp…' : 'Send Message'}</button>
            <p className="form-status" role="status" aria-live="polite">
              {sent ? 'WhatsApp is opening with your message. If it doesn’t, email us at ' : ''}
              {sent ? <a className="text-link" href={`mailto:${EMAIL}`}>{EMAIL}</a> : ''}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

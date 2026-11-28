import { useState } from 'react'
import Reveal from './Reveal'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-inner">
        <Reveal x={-30}>
          <h2>Let's Work Together</h2>
          <p>Ready to unfold your brand's potential? Send us a message.</p>
          <div className="contact-details">
            <div className="contact-item"><span className="label">Email</span><span>hello@unfoldagency.com</span></div>
            <div className="contact-item"><span className="label">Location</span><span>India</span></div>
          </div>
          <div className="socials">
            <a href="#" className="social-link">Instagram</a>
            <a href="#" className="social-link">LinkedIn</a>
          </div>
        </Reveal>
        <Reveal x={30} delay={100}>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group"><label>Name</label><input type="text" placeholder="Your name" required /></div>
            <div className="form-group"><label>Email</label><input type="email" placeholder="you@email.com" required /></div>
            <div className="form-group"><label>Service</label><select><option>Content Shoot</option><option>Video Editing</option><option>Social Media Management</option><option>Full Package</option></select></div>
            <div className="form-group"><label>Message</label><textarea rows="5" placeholder="Tell us about your project..." required /></div>
            <button type="submit" className={`btn submit-btn ${sent ? 'sent' : ''}`}>{sent ? 'Message Sent!' : 'Send Message'}</button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

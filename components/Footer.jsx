import Link from 'next/link'
import Image from 'next/image'
import { withBasePath } from '../lib/assets'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-bars" aria-hidden="true">
        <span /><span /><span /><span />
      </div>
      <div className="container">
        <div className="footer-top">
          <Link href="/" className="logo footer-logo" aria-label="UNFOLD home">
            <Image src={withBasePath('/logo.png')} alt="" width={596} height={144} />
          </Link>
          <div className="footer-links">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <a href="#home">Back to top</a>
          </div>
          <p suppressHydrationWarning>&copy; {new Date().getFullYear()} UNFOLD Agency. All rights reserved.</p>
        </div>
        <div className="footer-meta">
          <span>End of transmission / UNFOLD</span>
          <span>Made for the feed</span>
        </div>
      </div>
    </footer>
  )
}

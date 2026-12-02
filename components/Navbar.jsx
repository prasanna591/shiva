import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { withBasePath } from '../lib/assets'

const NAV_LINKS = [
  { name: 'Work', href: '#work' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    const handleResize = () => {
      if (window.matchMedia('(min-width: 768px)').matches) setIsOpen(false)
    }
    document.addEventListener('keydown', handleKey)
    window.addEventListener('resize', handleResize)
    return () => {
      document.removeEventListener('keydown', handleKey)
      window.removeEventListener('resize', handleResize)
    }
  }, [isOpen])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Primary">
      <div className="nav-container">
        <Link href="/" className="logo logo--ink" aria-label="UNFOLD home">
          <Image src={withBasePath('/logo.png')} alt="" width={596} height={144} priority />
        </Link>
        <div className="desktop-nav">
          {NAV_LINKS.map((link) => (
            <a key={link.name} href={link.href}>{link.name}</a>
          ))}
          <a href="#contact" className="nav-cta">Start a project</a>
        </div>
        <button
          onClick={() => setIsOpen((open) => !open)}
          className="mobile-toggle"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          type="button"
        >
          {isOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 12h18M3 6h18M3 18h18" /></svg>
          )}
        </button>
      </div>
      <div id="mobile-menu" className={`mobile-menu ${isOpen ? 'open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <a key={link.name} href={link.href} onClick={() => setIsOpen(false)}>{link.name}</a>
        ))}
        <a href="#contact" className="mobile-cta" onClick={() => setIsOpen(false)}>Start a project</a>
      </div>
      <div className="scroll-progress" aria-hidden="true"><span className="scroll-progress__bar" /></div>
    </nav>
  )
}

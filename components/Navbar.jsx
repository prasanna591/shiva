import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { withBasePath } from '../lib/assets'
import { SHIVA } from '../data/content'

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about-me' },
  { name: 'Journey', href: '#digital-journey' },
  { name: 'Content', href: '#work' },
  { name: 'Featured', href: '#featured-content' },
  { name: 'Collaborate', href: '#brand-collaborations' },
  { name: 'Connect', href: '#connect-with-me' },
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
        <Link href="/" className="logo" aria-label="SHIVA home">
          <span className="logo-text">{SHIVA.name}</span>
        </Link>
        <div className="desktop-nav">
          {NAV_LINKS.map((link) => (
            <Link key={link.name} href={link.href} passHref legacyBehavior>
              <a>{link.name}</a>
            </Link>
          ))}
          <Link href="#connect" passHref legacyBehavior>
            <a className="nav-cta">Connect</a>
          </Link>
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
          <Link
            key={link.name}
            href={link.href}
            passHref
            legacyBehavior
            onClick={() => setIsOpen(false)}
          >
            <a>{link.name}</a>
          </Link>
        ))}
        <Link href="#connect" passHref legacyBehavior onClick={() => setIsOpen(false)}>
          <a className="mobile-cta">Connect</a>
        </Link>
      </div>
      <div className="scroll-progress" aria-hidden="true"><span className="scroll-progress__bar" /></div>
    </nav>
  )
}

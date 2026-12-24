import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { donateLink, navLinks } from '../data/navLinks'
import { socialLinks } from '../data/socialLinks'
import { containerClass, primaryButtonClass } from '../lib/styles'
import SocialIcon from './SocialIcon'

const navLinkClass = ({ isActive }) =>
  [
    'relative px-1 py-2 font-sans text-sm font-semibold tracking-wide no-underline transition-colors duration-200',
    isActive
      ? 'text-hufc-blue-dark after:absolute after:-bottom-0.5 after:left-0 after:h-[3px] after:w-full after:bg-hufc-yellow after:content-[\'\']'
      : 'text-hufc-navy hover:text-hufc-blue-dark',
  ].join(' ')

const socialIconClass =
  'inline-flex h-6 w-6 items-center justify-center text-hufc-navy transition-all duration-200 hover:scale-110 hover:text-hufc-yellow'

const navSocialLinks = socialLinks.filter((link) => link.inNav).map((link) => ({
  name: link.name,
  href: link.href,
  ariaLabel: link.ariaLabel ?? link.name,
  title: link.title,
}))

function SocialLinks({ className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-label="Social media">
      {navSocialLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.ariaLabel}
          title={link.title}
          className={socialIconClass}
        >
          <SocialIcon name={link.name} />
        </a>
      ))}
    </div>
  )
}

function PrimaryLinks({ onNavigate }) {
  return navLinks.map((link) => (
    <NavLink
      key={link.to}
      to={link.to}
      end={link.to === '/'}
      className={navLinkClass}
      onClick={onNavigate}
    >
      {link.label}
    </NavLink>
  ))
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const scrollToTop = () => {
    setMenuOpen(false)
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }

  return (
    <header className="sticky top-0 z-50 border-b border-hufc-blue/15 bg-white/95 backdrop-blur-sm">
      <div className="h-1.5 bg-hufc-blue">
        <div className="h-full w-1/3 bg-hufc-yellow" />
      </div>
      <div
        className={`${containerClass} flex h-[4.5rem] items-center justify-between gap-4`}
      >
        <Link
          to="/"
          onClick={scrollToTop}
          className="flex min-w-0 items-center gap-3 no-underline"
        >
          <img
            src="/images/hufclogo.png"
            alt="Heroes United FC Logo"
            className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14"
          />
          <span className="truncate border-l-[3px] border-hufc-yellow pl-3 font-display text-xl font-extrabold tracking-tight text-hufc-blue sm:text-2xl">
            Heroes United FC
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          <PrimaryLinks onNavigate={scrollToTop} />
        </nav>

        <div className="flex items-center gap-8 lg:gap-10">
          <SocialLinks className="max-lg:hidden" />

          <Link
            to={donateLink.to}
            onClick={scrollToTop}
            className={`${primaryButtonClass} max-lg:hidden`}
          >
            {donateLink.label}
          </Link>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border-2 border-hufc-blue text-hufc-blue lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className="border-t-2 border-hufc-yellow bg-white lg:hidden"
          aria-label="Mobile"
        >
          <div className={`${containerClass} flex flex-col gap-2 py-4`}>
            <PrimaryLinks onNavigate={scrollToTop} />
            <SocialLinks className="mt-3 px-1" />
            <Link
              to={donateLink.to}
              onClick={scrollToTop}
              className={`${primaryButtonClass} mt-2 w-full`}
            >
              {donateLink.label}
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}

export default Navbar

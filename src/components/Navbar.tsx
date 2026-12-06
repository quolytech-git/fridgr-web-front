import React, { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ASSETS } from '../data/assets'
import { PeridotMark, ChevronDownIcon } from './Icons'
import { PillButton } from './PillButton'
import './Navbar.css'

const HOME_VARIANTS = [
  {
    id: '01',
    title: 'Home 01',
    subtitle: 'Phone stage',
    to: '/',
    thumb: ASSETS.dropdownHome01,
  },
  {
    id: '02',
    title: 'Home 02',
    subtitle: 'Bento',
    to: '/home-02',
    thumb: ASSETS.dropdownHome02,
  },
  {
    id: '03',
    title: 'Home 03',
    subtitle: 'Centered stage',
    to: '/home-03',
    thumb: ASSETS.dropdownHome03,
  },
]

const NAV_LINKS = [
  { label: 'Features', to: '/features' },
  { label: 'About', to: '/about' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Support', to: '/support' },
  { label: 'FAQ', to: '/faq' },
]

export const Navbar: React.FC = () => {
  const { pathname } = useLocation()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeTimeoutRef = useRef<number | null>(null)

  const isHomeActive = pathname === '/' || pathname === '/home-02' || pathname === '/home-03'

  useEffect(() => {
    setMobileOpen(false)
    setDropdownOpen(false)
  }, [pathname])

  const openDropdown = () => {
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current)
    setDropdownOpen(true)
  }

  const scheduleCloseDropdown = () => {
    closeTimeoutRef.current = window.setTimeout(() => setDropdownOpen(false), 140)
  }

  return (
    <header className="nav-outer">
      <div className={`nav-shell ${mobileOpen ? 'is-mobile-open' : ''}`}>
        <div className="nav-bar-row">
          <Link to="/" className="nav-brand">
            <PeridotMark size={30} />
            <span className="nav-wordmark">FRIDGR</span>
          </Link>

          <nav className="nav-desktop-links" aria-label="Primary navigation">
            <div
              className="nav-home-trigger-wrap"
              onMouseEnter={openDropdown}
              onMouseLeave={scheduleCloseDropdown}
            >
              <Link
                to="/"
                className={`nav-link nav-link--home ${isHomeActive ? 'is-active' : ''}`}
                onFocus={openDropdown}
              >
                <span>Home</span>
                <ChevronDownIcon size={14} rotated={dropdownOpen} />
              </Link>
            </div>

            {NAV_LINKS.map((item) => {
              const active =
                item.to === '/blog'
                  ? pathname === '/blog' || pathname.startsWith('/blog/')
                  : pathname === item.to
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`nav-link ${active ? 'is-active' : ''}`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="nav-desktop-cta">
            <PillButton label="Download app" href="https://www.apple.com/app-store/" variant="dark" />
          </div>

          <button
            type="button"
            className={`nav-mobile-toggle ${mobileOpen ? 'is-open' : ''}`}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            <span className="nav-hamburger-lines">
              <span />
              <span />
            </span>
          </button>
        </div>

        {/* Mobile expanded in-place menu */}
        {mobileOpen && (
          <div className="nav-mobile-drawer">
            <div className="nav-mobile-home-row">
              <Link to="/" className={`nav-mobile-link ${isHomeActive ? 'is-active' : ''}`}>
                Home
              </Link>
              <div className="nav-mobile-home-chips">
                {HOME_VARIANTS.map((variant) => {
                  const active = pathname === variant.to
                  return (
                    <Link
                      key={variant.id}
                      to={variant.to}
                      className={`nav-mobile-variant-chip ${active ? 'is-active' : ''}`}
                    >
                      {variant.id}
                    </Link>
                  )
                })}
              </div>
            </div>

            {NAV_LINKS.map((item) => {
              const active =
                item.to === '/blog'
                  ? pathname === '/blog' || pathname.startsWith('/blog/')
                  : pathname === item.to
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`nav-mobile-link ${active ? 'is-active' : ''}`}
                >
                  {item.label}
                </Link>
              )
            })}

            <div className="nav-mobile-cta">
              <PillButton label="Download app" href="https://www.apple.com/app-store/" variant="dark" fullWidth />
            </div>
          </div>
        )}
      </div>

      {/* Desktop Home Mega-Dropdown */}
      {dropdownOpen && (
        <div
          className="nav-dropdown-panel"
          onMouseEnter={openDropdown}
          onMouseLeave={scheduleCloseDropdown}
        >
          {HOME_VARIANTS.map((variant) => {
            const active = pathname === variant.to
            return (
              <Link
                key={variant.id}
                to={variant.to}
                className={`nav-dropdown-card ${active ? 'is-active' : ''}`}
                onClick={() => setDropdownOpen(false)}
              >
                <div className="nav-dropdown-card__preview">
                  <img src={variant.thumb} alt={`${variant.title} preview`} />
                </div>
                <div className="nav-dropdown-card__meta">
                  <span className="nav-dropdown-card__title">{variant.title}</span>
                  <span className="nav-dropdown-card__sub">{variant.subtitle}</span>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </header>
  )
}

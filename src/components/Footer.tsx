import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { SITE_CONFIG } from '../data/siteConfig'
import { PeridotMark } from './Icons'
import './Footer.css'

interface FooterProps {
  minimal?: boolean
}

export const Footer: React.FC<FooterProps> = ({ minimal = false }) => {
  const { pathname } = useLocation()

  const isActive = (to: string) => {
    if (to === '/blog') return pathname === '/blog' || pathname.startsWith('/blog/')
    return pathname === to
  }

  if (minimal) {
    return (
      <footer className="site-footer site-footer--minimal">
        <div className="container">
          <div className="footer-bottom-bar footer-bottom-bar--minimal">
            <span>
              © 2026 {SITE_CONFIG.brandName} · Made by {SITE_CONFIG.operator.legalName}
            </span>
            <div className="footer-minimal-links">
              <Link to="/privacy" className="footer-link">Privacy</Link>
              <Link to="/terms" className="footer-link">Terms</Link>
              <Link to="/support" className="footer-link">Support</Link>
              <Link to="/legal" className="footer-link">Legal notice</Link>
            </div>
          </div>
        </div>
      </footer>
    )
  }

  return (
    <footer className="site-footer">
      <div className="footer-glow" aria-hidden="true" />
      <div className="container footer-inner">
        <div className="footer-top-grid">
          <div className="footer-brand-col">
            <Link to="/" className="footer-brand-link">
              <PeridotMark size={30} />
              <span className="footer-wordmark-sm">{SITE_CONFIG.brandName}</span>
            </Link>
            <p className="footer-tagline">{SITE_CONFIG.tagline}</p>
          </div>

          <div className="footer-columns">
            <div className="footer-col">
              <p className="footer-col-title">Product</p>
              <Link to="/features" className={`footer-link ${isActive('/features') ? 'is-active' : ''}`}>
                Features
              </Link>
              <Link to="/pricing" className={`footer-link ${isActive('/pricing') ? 'is-active' : ''}`}>
                Pricing
              </Link>
              <Link to="/ai-and-allergies" className={`footer-link ${isActive('/ai-and-allergies') ? 'is-active' : ''}`}>
                AI &amp; Allergies
              </Link>
              <Link to="/faq" className={`footer-link ${isActive('/faq') ? 'is-active' : ''}`}>
                FAQ
              </Link>
            </div>

            <div className="footer-col">
              <p className="footer-col-title">Support</p>
              <Link to="/support" className={`footer-link ${isActive('/support') ? 'is-active' : ''}`}>
                Support
              </Link>
              <Link to="/community" className={`footer-link ${isActive('/community') ? 'is-active' : ''}`}>
                Community
              </Link>
              <Link to="/delete-account" className={`footer-link ${isActive('/delete-account') ? 'is-active' : ''}`}>
                Delete account
              </Link>
              <Link to="/about" className={`footer-link ${isActive('/about') ? 'is-active' : ''}`}>
                About
              </Link>
            </div>

            <div className="footer-col">
              <p className="footer-col-title">Legal</p>
              <Link to="/privacy" className={`footer-link ${isActive('/privacy') ? 'is-active' : ''}`}>
                Privacy
              </Link>
              <Link to="/terms" className={`footer-link ${isActive('/terms') ? 'is-active' : ''}`}>
                Terms
              </Link>
              <Link to="/legal" className={`footer-link ${isActive('/legal') ? 'is-active' : ''}`}>
                Legal notice
              </Link>
              <Link to="/cookies" className={`footer-link ${isActive('/cookies') ? 'is-active' : ''}`}>
                Cookies
              </Link>
            </div>

            <div className="footer-col">
              <p className="footer-col-title">Get FRIDGR</p>
              <a
                href={SITE_CONFIG.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                App Store
              </a>
              <a
                href={`mailto:${SITE_CONFIG.operator.email}`}
                className="footer-link"
              >
                Email Support
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <span>
            © 2026 {SITE_CONFIG.brandName} · Made by {SITE_CONFIG.operator.legalName}
          </span>
          <span>Last updated: {SITE_CONFIG.lastUpdated}</span>
        </div>
      </div>

      <div className="footer-giant-wordmark" aria-hidden="true">
        {SITE_CONFIG.brandName}
      </div>
    </footer>
  )
}

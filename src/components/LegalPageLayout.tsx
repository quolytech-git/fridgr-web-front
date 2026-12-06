import React from 'react'
import { Link } from 'react-router-dom'
import { SITE_CONFIG } from '../data/siteConfig'
import { CharReveal, Reveal } from './Reveal'
import './LegalPageLayout.css'

export interface LegalSectionLink {
  id: string
  label: string
}

interface LegalPageLayoutProps {
  badge: string
  title: string
  subtitle: string
  lastUpdated?: string
  sections: LegalSectionLink[]
  children: React.ReactNode
}

export const LegalPageLayout: React.FC<LegalPageLayoutProps> = ({
  badge,
  title,
  subtitle,
  lastUpdated = SITE_CONFIG.lastUpdated,
  sections,
  children,
}) => {
  return (
    <div className="legal-page">
      <section className="legal-page-hero">
        <div className="legal-page-glow" aria-hidden="true" />
        <div className="container">
          <Reveal immediate>
            <div className="legal-page-head">
              <div className="legal-page-title-col">
                <div className="legal-page-badge-row">
                  <span className="legal-page-pill legal-page-pill--lime">
                    {SITE_CONFIG.brandName}
                  </span>
                  <span className="legal-page-pill">{badge}</span>
                </div>
                <CharReveal
                  text={title}
                  as="h1"
                  className="type-display-120 legal-page-title"
                  immediate
                  startDelay={200}
                />
              </div>

              <div className="legal-page-head-right">
                <p className="type-body-18 legal-page-sub">{subtitle}</p>
                <p className="legal-page-meta">
                  Last updated: {lastUpdated} · Operated by {SITE_CONFIG.operator.legalName}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="legal-body-grid">
            <Reveal delay={60} immediate>
              <aside className="legal-sidebar" aria-label="On this page">
                <span className="legal-sidebar-label">On this page</span>
                {sections.map((s) => (
                  <a key={s.id} href={`#${s.id}`} className="legal-nav-pill">
                    {s.label}
                  </a>
                ))}
              </aside>
            </Reveal>

            <Reveal delay={100} immediate>
              <div className="legal-content-col">
                {children}

                <div className="legal-card legal-card--white">
                  <h2 className="type-h4-title legal-card-title">Related FRIDGR pages</h2>
                  <p className="legal-p">
                    All FRIDGR legal, support, and safety pages are public and require no login.
                  </p>
                  <div className="legal-cross-links">
                    <Link to="/privacy" className="legal-cross-pill">
                      Privacy Policy
                    </Link>
                    <Link to="/terms" className="legal-cross-pill">
                      Terms of Use
                    </Link>
                    <Link to="/support" className="legal-cross-pill">
                      Support &amp; Contact
                    </Link>
                    <Link to="/community" className="legal-cross-pill">
                      Community Guidelines
                    </Link>
                    <Link to="/delete-account" className="legal-cross-pill">
                      Delete Account
                    </Link>
                    <Link to="/ai-and-allergies" className="legal-cross-pill">
                      AI &amp; Allergy Notice
                    </Link>
                    <Link to="/legal" className="legal-cross-pill">
                      Legal Notice (Imprint)
                    </Link>
                    <Link to="/cookies" className="legal-cross-pill">
                      Cookie Policy
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}

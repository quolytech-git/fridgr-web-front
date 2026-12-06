import React from 'react'
import { ASSETS } from '../data/assets'
import { SITE_CONFIG } from '../data/siteConfig'
import { PillButton } from './PillButton'
import { CoachPhoneMockup } from './PhoneMockups'
import { Reveal } from './Reveal'
import './WaitlistSection.css'

export const WaitlistSection: React.FC = () => {
  return (
    <section className="waitlist-section">
      <div className="container">
        <Reveal>
          <div className="waitlist-card">
            <div className="waitlist-left">
              <h2 className="type-display-96 waitlist-title">Available now on App Store.</h2>
              <p className="type-body-18 waitlist-sub">
                FRIDGR by {SITE_CONFIG.operator.legalName} is ready to download for iPhone — scan
                your fridge, track expiry dates, and cook AI recipes today.
              </p>

              <div className="hero-cta-pair" style={{ justifyContent: 'flex-start' }}>
                <PillButton
                  label="Download on App Store"
                  href={SITE_CONFIG.appStoreUrl}
                  variant="dark"
                />
                <PillButton label="See Free vs Premium" to="/pricing" variant="light" />
              </div>

              <div className="waitlist-social-proof">
                <img
                  src={ASSETS.waitlistAvatars}
                  alt="FRIDGR community cooks"
                  className="waitlist-avatars"
                  loading="lazy"
                />
                <div className="waitlist-proof-copy">
                  <strong>Available now for iPhone</strong>
                  <span>Free to download · Made by {SITE_CONFIG.operator.legalName}</span>
                </div>
              </div>
            </div>

            <div className="waitlist-right">
              <div className="waitlist-hand-stage">
                <img
                  src={ASSETS.handPhone}
                  alt="Hand holding iPhone showing FRIDGR app"
                  className="waitlist-hand-bg"
                  loading="lazy"
                />
                <div className="waitlist-coach-overlay">
                  <CoachPhoneMockup />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

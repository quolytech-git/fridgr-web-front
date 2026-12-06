import React from 'react'
import { ASSETS } from '../data/assets'
import { StarIcon } from './Icons'
import { PillButton } from './PillButton'
import { Reveal } from './Reveal'
import './FinalCTA.css'

export const FinalCTA: React.FC = () => {
  return (
    <section className="final-cta-section">
      <div className="container">
        <Reveal>
          <div className="final-cta-card">
            <img
              src={ASSETS.finalCtaBg}
              alt="Cooking with FRIDGR on iPhone"
              className="final-cta-bg"
              loading="lazy"
            />
            <div className="final-cta-scrim" aria-hidden="true" />
            <div className="final-cta-content">
              <h2 className="type-display-120 final-cta-title">
                Cook with what’s <br />
                in your fridge.
              </h2>
              <p className="type-body-18 final-cta-sub">
                Free to download on iPhone. Scan your fridge and start cooking in under a minute.
              </p>
              <div className="final-cta-buttons">
                <PillButton
                  label="Download on App Store"
                  href="https://www.apple.com/app-store/"
                  variant="lime"
                />
                <PillButton
                  label="See Free vs Premium"
                  to="/pricing"
                  variant="glass"
                />
              </div>
            </div>

            <div className="final-cta-rating-pill">
              <span className="final-cta-stars" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} size={13} />
                ))}
              </span>
              <strong>FRIDGR</strong>
              <span>· Waste less</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { PRICING_TIERS } from '../data/pricing'
import { CheckIcon } from './Icons'
import { PillButton } from './PillButton'
import { Reveal } from './Reveal'
import './PricingSection.css'

interface PricingSectionProps {
  mode?: 'home' | 'page'
}

export const PricingSection: React.FC<PricingSectionProps> = ({ mode = 'home' }) => {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly')

  return (
    <section className={`pricing-section ${mode === 'page' ? 'pricing-section--page' : ''}`}>
      {mode === 'page' && <div className="pricing-page-glow" aria-hidden="true" />}
      <div className="container">
        <Reveal immediate={mode === 'page'}>
          <div className="pricing-header">
            {mode === 'page' ? (
              <h1 className="type-display-140 pricing-title">Simple pricing.</h1>
            ) : (
              <h2 className="type-display-150 pricing-title">Pricing</h2>
            )}

            <div className="pricing-header-right">
              <p className="type-body-18 pricing-header-sub">
                Start free with 3 AI actions per day. Upgrade to FRIDGR Premium for unlimited fair-use
                scanning and recipes — cancel anytime in Apple ID settings.
              </p>

              <div className="pricing-toggle" role="tablist" aria-label="Billing frequency">
                <button
                  type="button"
                  role="tab"
                  aria-selected={billing === 'monthly'}
                  className={`pricing-toggle-btn ${billing === 'monthly' ? 'is-active' : ''}`}
                  onClick={() => setBilling('monthly')}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={billing === 'yearly'}
                  className={`pricing-toggle-btn ${billing === 'yearly' ? 'is-active' : ''}`}
                  onClick={() => setBilling('yearly')}
                >
                  Yearly · save 20%
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="pricing-cards-grid">
          {PRICING_TIERS.map((tier, idx) => {
            const price = billing === 'monthly' ? tier.monthlyPrice : tier.yearlyPrice
            return (
              <Reveal key={tier.id} delay={idx * 80} immediate={mode === 'page'}>
                <div className={`pricing-card pricing-card--${tier.id}`}>
                  {tier.id === 'plus' && <div className="pricing-plus-glow" aria-hidden="true" />}

                  <div className="pricing-card-top">
                    <div className="pricing-card-head">
                      <h3 className="type-h4-title pricing-tier-name">{tier.name}</h3>
                      {tier.badge && <span className="pricing-popular-badge">{tier.badge}</span>}
                    </div>

                    <div className="pricing-price-row">
                      <span className="pricing-price-num">{price}</span>
                      <span className="pricing-price-period">{tier.period}</span>
                    </div>

                    <p className="type-body-15 pricing-tier-sub">{tier.subtitle}</p>
                  </div>

                  <div className="pricing-card-divider" />

                  <ul className="pricing-bullets">
                    {tier.bullets.map((bullet) => (
                      <li key={bullet}>
                        <span className="pricing-check-circle" aria-hidden="true">
                          <CheckIcon size={13} />
                        </span>
                        <span className="type-body-15">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pricing-card-cta">
                    <PillButton
                      label={tier.ctaLabel}
                      href={tier.ctaHref}
                      variant={tier.ctaVariant}
                      fullWidth
                    />
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={120}>
          <p className="pricing-caption">
            {billing === 'monthly' ? 'Monthly ($4.99/mo)' : 'Yearly ($39.99/yr · $3.33/mo)'} ·
            7-day free trial for new subscribers. Auto-renews unless cancelled 24h before period
            end in Apple ID settings.{' '}
            <Link to="/terms" style={{ textDecoration: 'underline' }}>
              Terms of Use
            </Link>{' '}
            &amp;{' '}
            <Link to="/privacy" style={{ textDecoration: 'underline' }}>
              Privacy Policy
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </section>
  )
}

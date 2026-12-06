import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaqAccordionList } from '../components/FaqAccordion'
import { LegalPageLayout } from '../components/LegalPageLayout'
import { PillButton } from '../components/PillButton'
import { FAQ_ITEMS } from '../data/faq'
import { SITE_CONFIG } from '../data/siteConfig'

const SUPPORT_SECTIONS = [
  { id: 'contact', label: 'Contact support' },
  { id: 'report', label: 'Report recipe or user' },
  { id: 'premium', label: 'Premium & refunds' },
  { id: 'faq', label: 'App FAQ' },
]

export const SupportPage: React.FC = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState('General question')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim() || !message.trim()) return
    const subject = encodeURIComponent(`[FRIDGR Support] ${topic}`)
    const body = encodeURIComponent(
      `Name: ${name || 'Not provided'}\nReply email: ${email}\nTopic: ${topic}\n\n${message}`
    )
    window.location.href = `mailto:${SITE_CONFIG.operator.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <LegalPageLayout
      badge="Support / Contact"
      title="Support"
      subtitle="Need help with scanning, allergies, Premium, or reporting content? Reach a real person."
      sections={SUPPORT_SECTIONS}
    >
      <div id="contact" className="legal-card">
        <h2 className="type-h3-card legal-card-title">1. Contact FRIDGR Support</h2>
        <p className="legal-p">
          Email us anytime at{' '}
          <a href={`mailto:${SITE_CONFIG.operator.email}`} className="legal-inline-link">
            {SITE_CONFIG.operator.email}
          </a>{' '}
          or use the form below. We reply <strong>{SITE_CONFIG.operator.replyTime}</strong>.
        </p>

        <div className="legal-kv-grid">
          <div className="legal-kv-item">
            <span className="legal-kv-label">Support Email</span>
            <span className="legal-kv-value">
              <a href={`mailto:${SITE_CONFIG.operator.email}`} className="legal-inline-link">
                {SITE_CONFIG.operator.email}
              </a>
            </span>
          </div>
          <div className="legal-kv-item">
            <span className="legal-kv-label">Expected Reply Time</span>
            <span className="legal-kv-value">{SITE_CONFIG.operator.replyTime}</span>
          </div>
        </div>

        <form className="support-form" onSubmit={handleSubmit}>
          <div className="support-form-row">
            <div className="support-field">
              <label htmlFor="support-name">Your name</label>
              <input
                id="support-name"
                type="text"
                placeholder="Alex"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="support-field">
              <label htmlFor="support-email">Your email</label>
              <input
                id="support-email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="support-field">
            <label htmlFor="support-topic">Topic</label>
            <select
              id="support-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              <option value="General question">General question</option>
              <option value="Fridge or receipt scanning">Fridge or receipt scanning</option>
              <option value="Allergies & AI recipes">Allergies &amp; AI recipes</option>
              <option value="Premium & billing">Premium &amp; billing</option>
              <option value="Report a recipe or user">Report a recipe or user</option>
              <option value="Account deletion or data export">
                Account deletion or data export
              </option>
            </select>
          </div>

          <div className="support-field">
            <label htmlFor="support-message">Message</label>
            <textarea
              id="support-message"
              required
              placeholder="Tell us how we can help..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <div>
            <PillButton label="Send to Support" type="submit" variant="dark" />
          </div>

          {submitted && (
            <div className="support-form-status" role="status">
              Your email app has been opened to send this message to {SITE_CONFIG.operator.email}.
              If it didn’t open, please email us directly.
            </div>
          )}
        </form>
      </div>

      <div id="report" className="legal-card legal-card--white">
        <h2 className="type-h3-card legal-card-title">2. How to report a recipe or user</h2>
        <ul className="legal-list">
          <li>
            <strong>Inside the FRIDGR app:</strong> Open any recipe or user profile, tap the{' '}
            <strong>⋯</strong> menu, and choose <strong>Report</strong> or{' '}
            <strong>Block user</strong>. Blocking hides that user’s recipes immediately.
          </li>
          <li>
            <strong>Outside the app:</strong> Email{' '}
            <a href={`mailto:${SITE_CONFIG.operator.email}`} className="legal-inline-link">
              {SITE_CONFIG.operator.email}
            </a>{' '}
            (or choose “Report a recipe or user” in the form above) with the recipe title, username,
            and reason. We review reports quickly and remove violating content or suspend accounts
            under our{' '}
            <Link to="/community" className="legal-inline-link">
              Community Guidelines
            </Link>
            .
          </li>
        </ul>
      </div>

      <div id="premium" className="legal-card">
        <h2 className="type-h3-card legal-card-title">
          3. {SITE_CONFIG.subscription.name}: cancel, restore &amp; refunds
        </h2>
        <ul className="legal-list">
          <li>
            <strong>Cancel subscription:</strong> Open iPhone <strong>Settings → [Your Name] →
            Subscriptions → FRIDGR</strong> and tap Cancel Subscription. Deleting your FRIDGR account
            does not cancel billing.
          </li>
          <li>
            <strong>Restore purchases:</strong> In FRIDGR, go to{' '}
            <strong>Profile → Premium → Restore Purchases</strong> while signed in with the same
            Apple ID.
          </li>
          <li>
            <strong>Refunds:</strong> All App Store payments and refunds are handled by Apple at{' '}
            <a
              href="https://reportaproblem.apple.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="legal-inline-link"
            >
              reportaproblem.apple.com
            </a>
            .
          </li>
        </ul>
      </div>

      <div id="faq" className="legal-card legal-card--white">
        <h2 className="type-h3-card legal-card-title">
          4. Frequently asked questions (scanning, expiry, allergies, AI limits)
        </h2>
        <p className="legal-p">
          These answers match the in-app FAQ so you always get consistent information.
        </p>
        <FaqAccordionList items={FAQ_ITEMS} defaultOpenId={FAQ_ITEMS[0]?.id} />
      </div>
    </LegalPageLayout>
  )
}

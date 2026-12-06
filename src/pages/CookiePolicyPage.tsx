import React from 'react'
import { Link } from 'react-router-dom'
import { LegalPageLayout } from '../components/LegalPageLayout'
import { SITE_CONFIG } from '../data/siteConfig'

const COOKIE_SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'table', label: 'Cookies & storage used' },
  { id: 'consent', label: 'Consent & choices' },
]

export const CookiePolicyPage: React.FC = () => {
  return (
    <LegalPageLayout
      badge="Cookie Policy"
      title="Cookie Policy"
      subtitle="How the FRIDGR website handles cookies and browser storage."
      sections={COOKIE_SECTIONS}
    >
      <div id="overview" className="legal-card">
        <h2 className="type-h3-card legal-card-title">1. No advertising or tracking cookies</h2>
        <p className="legal-p">
          The <strong>{SITE_CONFIG.brandName}</strong> website does <strong>not</strong> use
          advertising, retargeting, or third-party behavioral tracking cookies. You can browse
          every page on this website without being tracked across sites and without logging in.
        </p>
      </div>

      <div id="table" className="legal-card legal-card--white">
        <h2 className="type-h3-card legal-card-title">2. Cookies &amp; technical storage</h2>
        <div className="legal-table-wrap">
          <table className="legal-table">
            <thead>
              <tr>
                <th scope="col">Name / Type</th>
                <th scope="col">Provider</th>
                <th scope="col">Purpose</th>
                <th scope="col">Category</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Browser session / routing</th>
                <td>FRIDGR (first-party)</td>
                <td>Keeps page navigation and UI state working smoothly</td>
                <td>Strictly necessary</td>
              </tr>
              <tr>
                <th scope="row">Analytics / Ad cookies</th>
                <td>None</td>
                <td>Not used on this website</td>
                <td>None</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div id="consent" className="legal-card">
        <h2 className="type-h3-card legal-card-title">3. Consent &amp; managing cookies</h2>
        <p className="legal-p">
          Because we do not load non-essential analytics or marketing cookies, no cookie banner is
          needed. If we ever introduce optional analytics or non-essential cookies in the future, we
          will ask for your explicit consent before loading them — and make saying “no” just as
          easy as saying “yes”.
        </p>
        <p className="legal-p">
          For more on how FRIDGR handles personal data in the app, read our{' '}
          <Link to="/privacy" className="legal-inline-link">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </LegalPageLayout>
  )
}

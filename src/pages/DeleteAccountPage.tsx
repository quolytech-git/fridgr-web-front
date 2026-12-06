import React from 'react'
import { Link } from 'react-router-dom'
import { LegalPageLayout } from '../components/LegalPageLayout'
import { SITE_CONFIG } from '../data/siteConfig'

const DELETE_SECTIONS = [
  { id: 'in-app', label: 'Delete in the app' },
  { id: 'what-deleted', label: 'What gets deleted' },
  { id: 'apple-signin', label: 'Sign in with Apple & Premium' },
  { id: 'lost-access', label: 'Lost access?' },
]

export const DeleteAccountPage: React.FC = () => {
  return (
    <LegalPageLayout
      badge="Account Deletion"
      title="Delete your account"
      subtitle="FRIDGR lets you delete your account directly inside the app. Here is how it works and what happens to your data."
      sections={DELETE_SECTIONS}
    >
      <div id="in-app" className="legal-card">
        <h2 className="type-h3-card legal-card-title">1. How to delete your account in FRIDGR</h2>
        <ol className="legal-list legal-list--numbered">
          <li>Open the <strong>FRIDGR</strong> app on your iPhone.</li>
          <li>
            Go to <strong>Profile → Delete account</strong>.
          </li>
          <li>Confirm deletion when prompted. Your account is deleted immediately.</li>
        </ol>
      </div>

      <div id="what-deleted" className="legal-card legal-card--white">
        <h2 className="type-h3-card legal-card-title">
          2. What gets deleted &amp; what may be kept by law
        </h2>
        <ul className="legal-list">
          <li>
            <strong>Deleted permanently:</strong> Your account profile, name, email, food profile,
            allergy settings, fridge items, scanned photos, posted and saved recipes, collections,
            shopping lists, meal plans, and push tokens.
          </li>
          <li>
            <strong>Backups:</strong> {SITE_CONFIG.retention.backups}
          </li>
          <li>
            <strong>Kept only where required by law:</strong> {SITE_CONFIG.retention.legalRecords}{' '}
            {SITE_CONFIG.retention.supportEmails}
          </li>
        </ul>
      </div>

      <div id="apple-signin" className="legal-card legal-card--highlight">
        <h2 className="type-h3-card legal-card-title">
          3. Important: Premium &amp; Sign in with Apple
        </h2>
        <ul className="legal-list">
          <li>
            <strong>Premium is not cancelled by deleting your account:</strong> If you have an active{' '}
            {SITE_CONFIG.subscription.name} subscription, you must cancel it in{' '}
            <strong>Apple ID Settings → Subscriptions</strong> to stop future payments.
          </li>
          <li>
            <strong>Signed in with Apple?</strong> Deleting your FRIDGR account also revokes and
            removes your Sign in with Apple authorization link with FRIDGR.
          </li>
        </ul>
      </div>

      <div id="lost-access" className="legal-card">
        <h2 className="type-h3-card legal-card-title">4. Lost access to the app?</h2>
        <p className="legal-p">
          If you deleted the app or cannot sign in, email us at{' '}
          <a href={`mailto:${SITE_CONFIG.operator.email}`} className="legal-inline-link">
            {SITE_CONFIG.operator.email}
          </a>{' '}
          from the email address linked to your account (or include your Apple private relay email)
          and we will delete your account for you. Also see our{' '}
          <Link to="/privacy" className="legal-inline-link">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </LegalPageLayout>
  )
}

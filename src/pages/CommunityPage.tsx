import React from 'react'
import { Link } from 'react-router-dom'
import { LegalPageLayout } from '../components/LegalPageLayout'
import { SITE_CONFIG } from '../data/siteConfig'

const COMMUNITY_SECTIONS = [
  { id: 'allowed', label: 'What’s allowed' },
  { id: 'not-allowed', label: 'What’s not allowed' },
  { id: 'report-block', label: 'Report & block' },
  { id: 'enforcement', label: 'How we enforce' },
]

export const CommunityPage: React.FC = () => {
  return (
    <LegalPageLayout
      badge="Community Guidelines"
      title="Community Guidelines"
      subtitle="FRIDGR includes community recipes, ratings, and profiles. These rules keep our kitchen friendly, safe, and respectful."
      sections={COMMUNITY_SECTIONS}
    >
      <div id="allowed" className="legal-card">
        <h2 className="type-h3-card legal-card-title">1. What’s allowed</h2>
        <ul className="legal-list">
          <li>
            <strong>Real recipes:</strong> Share dishes you actually cook, test, or adapt with clear
            ingredients and steps.
          </li>
          <li>
            <strong>Your own photos:</strong> Upload photos you took yourself or have permission to
            share.
          </li>
          <li>
            <strong>Constructive feedback:</strong> Helpful ratings, cooking tips, and respectful
            comments.
          </li>
        </ul>
      </div>

      <div id="not-allowed" className="legal-card legal-card--white">
        <h2 className="type-h3-card legal-card-title">2. What’s not allowed (zero tolerance)</h2>
        <ul className="legal-list">
          <li>
            <strong>Offensive or abusive content:</strong> Harassment, hate speech, slurs, sexual
            content, or personal attacks against other users.
          </li>
          <li>
            <strong>Dangerous food or allergen misinformation:</strong> Deliberately misleading
            ingredient lists, unsafe preparation instructions, or fake allergy claims.
          </li>
          <li>
            <strong>Spam &amp; self-promotion:</strong> Unsolicited ads, scam links, or repetitive
            junk posts.
          </li>
          <li>
            <strong>Copied recipes or stolen photos:</strong> Posting someone else’s copyrighted
            recipes or photos without permission.
          </li>
        </ul>
      </div>

      <div id="report-block" className="legal-card">
        <h2 className="type-h3-card legal-card-title">3. How to report content &amp; block users</h2>
        <ul className="legal-list">
          <li>
            <strong>In the app:</strong> Tap <strong>⋯</strong> on any recipe or user profile to{' '}
            <strong>Report</strong> objectionable content or <strong>Block</strong> a user. Blocking
            immediately removes that user’s content from your feed.
          </li>
          <li>
            <strong>Outside the app:</strong> Contact{' '}
            <a href={`mailto:${SITE_CONFIG.operator.email}`} className="legal-inline-link">
              {SITE_CONFIG.operator.email}
            </a>{' '}
            or use our{' '}
            <Link to="/support" className="legal-inline-link">
              Support page
            </Link>{' '}
            with the recipe or profile details.
          </li>
        </ul>
      </div>

      <div id="enforcement" className="legal-card legal-card--white">
        <h2 className="type-h3-card legal-card-title">4. How FRIDGR responds</h2>
        <p className="legal-p">
          We review user reports promptly (typically within 24 hours). When content or behaviour
          breaks these guidelines, we remove the offending recipe, photo, or comment and may suspend
          or permanently ban the account.
        </p>
      </div>
    </LegalPageLayout>
  )
}

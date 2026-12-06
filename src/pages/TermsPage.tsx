import React from 'react'
import { Link } from 'react-router-dom'
import { LegalPageLayout } from '../components/LegalPageLayout'
import { SITE_CONFIG } from '../data/siteConfig'

const TERMS_SECTIONS = [
  { id: 'eligibility', label: '1. Who can use FRIDGR' },
  { id: 'subscriptions', label: '2. Premium & billing' },
  { id: 'ai-limits', label: '3. Daily AI limits' },
  { id: 'user-recipes', label: '4. Your recipes & rules' },
  { id: 'ai-disclaimer', label: '5. AI & allergy disclaimer' },
  { id: 'termination', label: '6. Suspension & leaving' },
  { id: 'governing-law', label: '7. Governing law & contact' },
]

export const TermsPage: React.FC = () => {
  return (
    <LegalPageLayout
      badge="Terms of Use (EULA)"
      title="Terms of Use"
      subtitle="The rules for using FRIDGR, our auto-renewing Premium subscription, community recipes, and AI disclaimers."
      sections={TERMS_SECTIONS}
    >
      <div id="eligibility" className="legal-card">
        <h2 className="type-h3-card legal-card-title">1. Who can use FRIDGR</h2>
        <p className="legal-p">
          These Terms of Use (End User License Agreement) govern your use of the{' '}
          <strong>{SITE_CONFIG.brandName}</strong> iOS app and website operated by{' '}
          <strong>{SITE_CONFIG.operator.legalName}</strong>.
        </p>
        <ul className="legal-list">
          <li>
            You must be at least <strong>{SITE_CONFIG.minimumAge} years old</strong> (or the minimum
            digital consent age in your country) to create an account and use FRIDGR.
          </li>
          <li>
            You are responsible for keeping your sign-in credentials secure and for activity under
            your account.
          </li>
          <li>
            Apple is not responsible for FRIDGR or its content, and has no obligation to provide
            maintenance or support for the app.
          </li>
        </ul>
      </div>

      <div id="subscriptions" className="legal-card legal-card--white">
        <h2 className="type-h3-card legal-card-title">
          2. {SITE_CONFIG.subscription.name} (Auto-Renewing Subscription)
        </h2>
        <ul className="legal-list">
          <li>
            <strong>Plan name &amp; options:</strong> {SITE_CONFIG.subscription.name} is offered as
            a Monthly plan ({SITE_CONFIG.subscription.monthlyPrice} / month) or Yearly plan (
            {SITE_CONFIG.subscription.yearlyPrice} / year).
          </li>
          <li>
            <strong>Free trial:</strong> New subscribers may be eligible for a{' '}
            {SITE_CONFIG.subscription.freeTrial}. Unless cancelled before the trial ends, it
            automatically converts to a paid subscription.
          </li>
          <li>
            <strong>Auto-renewal &amp; billing:</strong> Payment is charged to your Apple ID account
            at confirmation of purchase. Your subscription{' '}
            <strong>automatically renews</strong> unless auto-renew is turned off at least 24 hours
            before the end of the current billing period.
          </li>
          <li>
            <strong>How to cancel:</strong> You can manage or cancel your subscription at any time
            in your <strong>Apple ID Account Settings → Subscriptions</strong> on your iPhone or
            iPad. Deleting your FRIDGR account does not cancel your Apple subscription.
          </li>
          <li>
            <strong>Refunds:</strong> All payments and refund requests are processed directly by{' '}
            <strong>Apple</strong> through the App Store (reportaproblem.apple.com) in accordance
            with Apple’s refund policies.
          </li>
        </ul>
      </div>

      <div id="ai-limits" className="legal-card">
        <h2 className="type-h3-card legal-card-title">3. Daily AI limits (Free vs Premium)</h2>
        <p className="legal-p">
          To keep AI features fast and sustainable for everyone, daily usage limits apply:
        </p>
        <ul className="legal-list">
          <li>
            <strong>Free plan:</strong> Includes {SITE_CONFIG.subscription.freeDailyAiLimit}.
          </li>
          <li>
            <strong>{SITE_CONFIG.subscription.name}:</strong> Includes{' '}
            {SITE_CONFIG.subscription.premiumDailyAiLimit}.
          </li>
        </ul>
      </div>

      <div id="user-recipes" className="legal-card legal-card--white">
        <h2 className="type-h3-card legal-card-title">
          4. Your recipes &amp; zero-tolerance content rules
        </h2>
        <ul className="legal-list">
          <li>
            <strong>You own your recipes:</strong> You keep ownership of the recipes, text, and
            photos you post on FRIDGR.
          </li>
          <li>
            <strong>License to display:</strong> By posting a recipe publicly, you grant FRIDGR a
            non-exclusive, royalty-free, worldwide license to host, display, format, and share your
            recipe inside the FRIDGR app, including in the public recipe catalogue. You can delete
            your posted recipes at any time.
          </li>
          <li>
            <strong>Zero tolerance for bad content:</strong> FRIDGR has zero tolerance for
            objectionable, offensive, hateful, abusive, or dangerous content, spam, or copied recipes
            and photos you do not have permission to share. We may remove violating content
            immediately and suspend or permanently terminate offending accounts. Read our{' '}
            <Link to="/community" className="legal-inline-link">
              Community Guidelines
            </Link>
            .
          </li>
        </ul>
      </div>

      <div id="ai-disclaimer" className="legal-card legal-card--highlight">
        <h2 className="type-h3-card legal-card-title">
          5. AI is not perfect — not medical or diet advice
        </h2>
        <ul className="legal-list">
          <li>
            <strong>Estimates only:</strong> AI-generated recipes, ingredient scans, nutrition
            values, and allergy warnings are automated estimates and <strong>can be wrong</strong>.
          </li>
          <li>
            <strong>Always check food labels:</strong> You are responsible for verifying actual
            product labels, ingredients, and food safety before cooking or eating, especially if you
            have food allergies or intolerances.
          </li>
          <li>
            <strong>Not medical or diet advice:</strong> FRIDGR is a cooking and kitchen-planning
            app. It does not provide medical, nutritional therapy, or clinical diet advice. See our{' '}
            <Link to="/ai-and-allergies" className="legal-inline-link">
              AI &amp; Allergy Notice
            </Link>
            .
          </li>
        </ul>
      </div>

      <div id="termination" className="legal-card">
        <h2 className="type-h3-card legal-card-title">
          6. Suspending accounts &amp; leaving FRIDGR
        </h2>
        <ul className="legal-list">
          <li>
            <strong>How you can leave:</strong> You may stop using FRIDGR at any time by deleting
            your account in <strong>Profile → Delete account</strong> (see our{' '}
            <Link to="/delete-account" className="legal-inline-link">
              Delete Account guide
            </Link>
            ) and cancelling any active subscription in Apple ID settings.
          </li>
          <li>
            <strong>Account suspension:</strong> We may suspend or terminate your access if you
            violate these Terms, post abusive or infringing content, or misuse AI features or
            community tools.
          </li>
        </ul>
      </div>

      <div id="governing-law" className="legal-card legal-card--white">
        <h2 className="type-h3-card legal-card-title">7. Governing law &amp; contact</h2>
        <p className="legal-p">
          These Terms are governed by the laws of{' '}
          <strong>{SITE_CONFIG.operator.governingLaw}</strong>, without prejudice to mandatory
          consumer protection rules in your country of residence.
        </p>
        <p className="legal-p">
          Questions about these Terms? Contact <strong>{SITE_CONFIG.operator.legalName}</strong> at{' '}
          <a href={`mailto:${SITE_CONFIG.operator.email}`} className="legal-inline-link">
            {SITE_CONFIG.operator.email}
          </a>{' '}
          or write to {SITE_CONFIG.operator.address}.
        </p>
      </div>
    </LegalPageLayout>
  )
}

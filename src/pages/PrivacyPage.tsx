import React from 'react'
import { Link } from 'react-router-dom'
import { LegalPageLayout } from '../components/LegalPageLayout'
import { SITE_CONFIG } from '../data/siteConfig'

const PRIVACY_SECTIONS = [
  { id: 'who-we-are', label: '1. Who we are' },
  { id: 'what-we-collect', label: '2. Data we collect' },
  { id: 'how-we-collect', label: '3. How we collect it' },
  { id: 'third-party-ai', label: '4. Sharing & AI permission' },
  { id: 'gdpr-eu', label: '5. EU / GDPR rights' },
  { id: 'retention', label: '6. Retention & deletion' },
  { id: 'children-cookies', label: '7. Children & cookies' },
]

const DATA_ROWS = [
  {
    data: 'Account',
    what: 'Name and email from Apple or Google sign-in',
    why: 'To create and run your account',
    basis: 'Performance of contract (GDPR Art. 6(1)(b))',
    shared: `Apple, Google, ${SITE_CONFIG.processors.hostingProvider}`,
  },
  {
    data: 'Food Profile',
    what: 'Goals, diet, cuisines, skill, cooking time',
    why: 'To make recipes that fit you',
    basis: 'Performance of contract / consent',
    shared: `${SITE_CONFIG.processors.aiProvider}, ${SITE_CONFIG.processors.hostingProvider}`,
  },
  {
    data: 'Allergies (Health data)',
    what: 'Your food allergies and intolerances',
    why: 'To warn about or hide unsafe recipes',
    basis: 'Explicit consent (GDPR Art. 9(2)(a))',
    shared: `${SITE_CONFIG.processors.aiProvider}, ${SITE_CONFIG.processors.hostingProvider}`,
  },
  {
    data: 'Fridge',
    what: 'Photos of fridge or receipts, food items, amounts, expiry dates',
    why: 'To list your food and suggest recipes',
    basis: 'Performance of contract (and explicit AI consent before scanning)',
    shared: `${SITE_CONFIG.processors.aiProvider}, ${SITE_CONFIG.processors.hostingProvider}`,
  },
  {
    data: 'Recipes you post',
    what: 'Text, photos, ratings, likes, follows',
    why: 'To show your recipes to others in the community',
    basis: 'Performance of contract',
    shared: `Other FRIDGR users, ${SITE_CONFIG.processors.hostingProvider}`,
  },
  {
    data: 'Avatar',
    what: 'Chosen drawing or your own profile photo',
    why: 'To show on your profile',
    basis: 'Performance of contract',
    shared: SITE_CONFIG.processors.hostingProvider,
  },
  {
    data: 'Shopping & plans',
    what: 'Shopping list, saved recipes, collections, meal plan',
    why: 'To run these features across your account',
    basis: 'Performance of contract',
    shared: SITE_CONFIG.processors.hostingProvider,
  },
  {
    data: 'Notifications',
    what: 'Push token and alert settings',
    why: 'To send expiry reminders and app updates',
    basis: 'Consent (iOS notification permission)',
    shared: SITE_CONFIG.processors.pushProvider,
  },
  {
    data: 'Premium',
    what: 'Subscription status (no payment card details)',
    why: `To unlock ${SITE_CONFIG.subscription.name}`,
    basis: 'Performance of contract',
    shared: 'Apple (App Store)',
  },
  {
    data: 'Support',
    what: 'Messages you send to the team',
    why: 'To answer your questions and resolve reports',
    basis: 'Legitimate interest / contract',
    shared: `${SITE_CONFIG.processors.hostingProvider}, ${SITE_CONFIG.processors.emailProvider}`,
  },
  {
    data: 'Usage',
    what: 'AI uses per day, cooking streak, crash logs',
    why: 'To keep daily AI limits fair and fix bugs',
    basis: 'Legitimate interest',
    shared: `${SITE_CONFIG.processors.hostingProvider}, ${SITE_CONFIG.processors.crashProvider}`,
  },
]

export const PrivacyPage: React.FC = () => {
  return (
    <LegalPageLayout
      badge="Privacy Policy"
      title="Privacy Policy"
      subtitle="What data FRIDGR collects, why we use it, who we share it with, and how you stay in control."
      sections={PRIVACY_SECTIONS}
    >
      <div id="who-we-are" className="legal-card">
        <h2 className="type-h3-card legal-card-title">1. Who runs FRIDGR</h2>
        <p className="legal-p">
          <strong>{SITE_CONFIG.brandName}</strong> is operated by{' '}
          <strong>{SITE_CONFIG.operator.legalName}</strong>. We respect your privacy and are
          committed to explaining our data practices in plain language.{' '}
          <strong>We do not sell your personal data.</strong>
        </p>
        <div className="legal-kv-grid">
          <div className="legal-kv-item">
            <span className="legal-kv-label">Controller / Operator</span>
            <span className="legal-kv-value">{SITE_CONFIG.operator.legalName}</span>
          </div>
          <div className="legal-kv-item">
            <span className="legal-kv-label">Privacy &amp; Support Email</span>
            <span className="legal-kv-value">
              <a href={`mailto:${SITE_CONFIG.operator.email}`} className="legal-inline-link">
                {SITE_CONFIG.operator.email}
              </a>
            </span>
          </div>
          <div className="legal-kv-item">
            <span className="legal-kv-label">Postal Address</span>
            <span className="legal-kv-value">{SITE_CONFIG.operator.address}</span>
          </div>
          <div className="legal-kv-item">
            <span className="legal-kv-label">Last Updated</span>
            <span className="legal-kv-value">{SITE_CONFIG.lastUpdated}</span>
          </div>
        </div>
      </div>

      <div id="what-we-collect" className="legal-card legal-card--white">
        <h2 className="type-h3-card legal-card-title">2. What data FRIDGR collects &amp; why</h2>
        <p className="legal-p">
          The table below lists every category of data FRIDGR handles, why we use it, the legal
          basis under GDPR, and which services receive it.
        </p>
        <div className="legal-table-wrap">
          <table className="legal-table">
            <thead>
              <tr>
                <th scope="col">Data</th>
                <th scope="col">What exactly</th>
                <th scope="col">Why we use it</th>
                <th scope="col">Legal basis (EU)</th>
                <th scope="col">Shared with</th>
              </tr>
            </thead>
            <tbody>
              {DATA_ROWS.map((row) => (
                <tr key={row.data}>
                  <th scope="row">{row.data}</th>
                  <td>{row.what}</td>
                  <td>{row.why}</td>
                  <td>{row.basis}</td>
                  <td>{row.shared}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div id="how-we-collect" className="legal-card">
        <h2 className="type-h3-card legal-card-title">3. How we collect data</h2>
        <ul className="legal-list">
          <li>
            <strong>Sign-in:</strong> When you sign in with Apple or Google, we receive your name
            and email address (or Apple private relay email).
          </li>
          <li>
            <strong>Onboarding quiz:</strong> When you set up your food profile (goals, diet,
            cuisines, skill level, cooking time, and optional food allergies).
          </li>
          <li>
            <strong>Camera &amp; photo library:</strong> When you scan your fridge or grocery
            receipts, upload a recipe photo, or choose a profile photo.
          </li>
          <li>
            <strong>Typing &amp; using the app:</strong> When you add items, save or post recipes,
            build shopping lists or meal plans, rate recipes, or contact support.
          </li>
        </ul>
      </div>

      <div id="third-party-ai" className="legal-card legal-card--highlight">
        <h2 className="type-h3-card legal-card-title">
          4. Third-party sharing &amp; AI permission
        </h2>
        <p className="legal-p">
          To run FRIDGR, we share only the minimum data needed with trusted infrastructure partners:
        </p>
        <ul className="legal-list">
          <li>
            <strong>AI provider ({SITE_CONFIG.processors.aiProvider}):</strong> Used for fridge and
            receipt scanning, AI recipe generation, recipe adaptation, nutrition estimates, and
            recipe imports. <strong>The FRIDGR app asks for your explicit permission first</strong>{' '}
            before sending your food profile, allergies, fridge items, or photos to this third-party
            AI provider.
          </li>
          <li>
            <strong>Hosting &amp; database ({SITE_CONFIG.processors.hostingProvider}):</strong>{' '}
            Stores your account, fridge inventory, recipes, and plans securely.
          </li>
          <li>
            <strong>Apple &amp; Google:</strong> Sign in with Apple / Google Sign-In for
            authentication, Apple Push Notification service (APNs) for reminders, and Apple App
            Store for subscription status (we never see your card details).
          </li>
          <li>
            <strong>Analytics &amp; crashes:</strong> {SITE_CONFIG.processors.analyticsProvider}.{' '}
            {SITE_CONFIG.processors.crashProvider}.
          </li>
        </ul>
        <p className="legal-p">
          <strong>Equal protection guarantee:</strong> All third-party service providers and AI
          partners we use are contractually required to protect your personal data with safeguards
          that provide the same or stronger level of protection as this Privacy Policy.
        </p>
      </div>

      <div id="gdpr-eu" className="legal-card legal-card--white">
        <h2 className="type-h3-card legal-card-title">5. Extra rights for EU / EEA users (GDPR)</h2>
        <ul className="legal-list">
          <li>
            <strong>Allergies are health data:</strong> Food allergies and intolerances count as
            special-category health data under GDPR Art. 9. We process them{' '}
            <strong>only with your explicit consent</strong>, and you can withdraw consent or edit
            your allergies at any time in your profile.
          </li>
          <li>
            <strong>Your GDPR rights:</strong> You have the right to <strong>access</strong> (see)
            your data, <strong>correct</strong> inaccurate data, <strong>delete</strong> your data,{' '}
            <strong>export</strong> a copy of your data, <strong>object</strong> to or restrict
            processing, and withdraw consent at any time.
          </li>
          <li>
            <strong>Data transfers outside the EU:</strong> Some of our cloud and AI providers
            process data in the United States or other countries outside the EEA. Where this happens,
            transfers are protected using European Commission Standard Contractual Clauses (SCCs)
            and/or the EU-U.S. Data Privacy Framework.
          </li>
          <li>
            <strong>Right to complain:</strong> You can file a complaint with your local EU Data
            Protection Authority (for example, the Berlin Commissioner for Data Protection and
            Freedom of Information, or the supervisory authority in your EU country of residence).
          </li>
        </ul>
      </div>

      <div id="retention" className="legal-card">
        <h2 className="type-h3-card legal-card-title">
          6. Data retention, export &amp; how to delete
        </h2>
        <ul className="legal-list">
          <li>
            <strong>How long we keep data:</strong> {SITE_CONFIG.retention.account}{' '}
            {SITE_CONFIG.retention.backups} {SITE_CONFIG.retention.supportEmails}
          </li>
          <li>
            <strong>Export your data:</strong> Open FRIDGR and go to{' '}
            <strong>Profile → Download your data</strong> to export your information.
          </li>
          <li>
            <strong>Delete your data &amp; withdraw consent:</strong> Open FRIDGR and go to{' '}
            <strong>Profile → Delete account</strong>, or email{' '}
            <a href={`mailto:${SITE_CONFIG.operator.email}`} className="legal-inline-link">
              {SITE_CONFIG.operator.email}
            </a>
            . When your account is deleted, your personal data is permanently removed (see our{' '}
            <Link to="/delete-account" className="legal-inline-link">
              Delete Account help page
            </Link>
            ).
          </li>
        </ul>
      </div>

      <div id="children-cookies" className="legal-card legal-card--white">
        <h2 className="type-h3-card legal-card-title">7. Children &amp; website cookies</h2>
        <p className="legal-p">
          <strong>Children:</strong> FRIDGR is not intended for children under{' '}
          <strong>{SITE_CONFIG.minimumAge} years old</strong> (or the minimum age required in your
          country to consent to data processing). We do not knowingly collect personal data from
          children below this age.
        </p>
        <p className="legal-p">
          <strong>Website cookies:</strong> The FRIDGR website does not use advertising or
          third-party tracking cookies. Only strictly necessary technical storage is used to keep the
          site working. Read more in our{' '}
          <Link to="/cookies" className="legal-inline-link">
            Cookie Policy
          </Link>
          .
        </p>
      </div>
    </LegalPageLayout>
  )
}

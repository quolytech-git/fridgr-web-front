import React from 'react'
import { LegalPageLayout } from '../components/LegalPageLayout'
import { SITE_CONFIG } from '../data/siteConfig'

const LEGAL_SECTIONS = [
  { id: 'operator', label: 'Operator details' },
  { id: 'registration', label: 'Registration & VAT' },
  { id: 'eu-trader', label: 'EU Digital Services Act' },
]

export const LegalNoticePage: React.FC = () => {
  return (
    <LegalPageLayout
      badge="Legal Notice (Imprint)"
      title="Legal Notice"
      subtitle="Information about the operator of FRIDGR, provided in accordance with European Union online service laws."
      sections={LEGAL_SECTIONS}
    >
      <div id="operator" className="legal-card">
        <h2 className="type-h3-card legal-card-title">1. Service Operator</h2>
        <p className="legal-p">
          The {SITE_CONFIG.brandName} mobile application and website are operated by:
        </p>
        <div className="legal-kv-grid">
          <div className="legal-kv-item">
            <span className="legal-kv-label">Legal Name / Company</span>
            <span className="legal-kv-value">{SITE_CONFIG.operator.legalName}</span>
          </div>
          <div className="legal-kv-item">
            <span className="legal-kv-label">Representative</span>
            <span className="legal-kv-value">{SITE_CONFIG.operator.representative}</span>
          </div>
          <div className="legal-kv-item">
            <span className="legal-kv-label">Postal Address</span>
            <span className="legal-kv-value">{SITE_CONFIG.operator.address}</span>
          </div>
          <div className="legal-kv-item">
            <span className="legal-kv-label">Email</span>
            <span className="legal-kv-value">
              <a href={`mailto:${SITE_CONFIG.operator.email}`} className="legal-inline-link">
                {SITE_CONFIG.operator.email}
              </a>
            </span>
          </div>
          <div className="legal-kv-item">
            <span className="legal-kv-label">Phone</span>
            <span className="legal-kv-value">{SITE_CONFIG.operator.phone}</span>
          </div>
        </div>
      </div>

      <div id="registration" className="legal-card legal-card--white">
        <h2 className="type-h3-card legal-card-title">2. Company Registration &amp; VAT</h2>
        <div className="legal-kv-grid">
          <div className="legal-kv-item">
            <span className="legal-kv-label">Registration Number</span>
            <span className="legal-kv-value">{SITE_CONFIG.operator.registrationNumber}</span>
          </div>
          <div className="legal-kv-item">
            <span className="legal-kv-label">VAT ID</span>
            <span className="legal-kv-value">{SITE_CONFIG.operator.vatNumber}</span>
          </div>
        </div>
      </div>

      <div id="eu-trader" className="legal-card">
        <h2 className="type-h3-card legal-card-title">3. EU Trader &amp; Dispute Resolution</h2>
        <p className="legal-p">
          The contact details above match the EU trader information provided to Apple for the App
          Store in the European Union. We are neither obliged nor willing to participate in dispute
          resolution proceedings before a consumer arbitration board unless required by mandatory
          law.
        </p>
      </div>
    </LegalPageLayout>
  )
}

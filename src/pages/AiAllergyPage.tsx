import React from 'react'
import { Link } from 'react-router-dom'
import { LegalPageLayout } from '../components/LegalPageLayout'
import { SITE_CONFIG } from '../data/siteConfig'

const AI_SECTIONS = [
  { id: 'ai-features', label: 'Which features use AI' },
  { id: 'what-sent', label: 'What is sent & permission' },
  { id: 'allergy-safety', label: 'Allergies & label checks' },
  { id: 'not-medical', label: 'Not medical advice' },
]

export const AiAllergyPage: React.FC = () => {
  return (
    <LegalPageLayout
      badge="AI & Allergy Notice"
      title="AI & Allergies"
      subtitle="How FRIDGR uses AI, what data is sent, and why you should always double-check ingredient labels yourself."
      sections={AI_SECTIONS}
    >
      <div id="ai-features" className="legal-card">
        <h2 className="type-h3-card legal-card-title">1. Which features use AI</h2>
        <p className="legal-p">FRIDGR uses AI to power five core kitchen features:</p>
        <ul className="legal-list">
          <li>
            <strong>Fridge &amp; receipt scanning:</strong> Recognizing food items, amounts, and
            suggested expiry dates from your photos.
          </li>
          <li>
            <strong>AI recipe generation:</strong> Creating recipes from what is currently in your
            fridge.
          </li>
          <li>
            <strong>Recipe adaptation:</strong> Swapping ingredients, adjusting servings, or fitting
            a dish to your cooking time and preferences.
          </li>
          <li>
            <strong>Nutrition estimates:</strong> Estimating calories and macros for recipes.
          </li>
          <li>
            <strong>Recipe import:</strong> Structuring ingredients and steps from imported recipes.
          </li>
        </ul>
      </div>

      <div id="what-sent" className="legal-card legal-card--white">
        <h2 className="type-h3-card legal-card-title">
          2. What is sent to the AI company &amp; explicit permission
        </h2>
        <p className="legal-p">
          When you use AI features, relevant inputs — such as your fridge/receipt photos, food item
          list, food profile (diet, cuisines, skill, cooking time), and allergy settings — are sent
          to our AI provider (<strong>{SITE_CONFIG.processors.aiProvider}</strong>) to generate your
          result.
        </p>
        <p className="legal-p">
          <strong>The FRIDGR app asks for your explicit permission first</strong> before sending any
          personal data to the third-party AI provider. You can review full details in our{' '}
          <Link to="/privacy" className="legal-inline-link">
            Privacy Policy
          </Link>
          .
        </p>
      </div>

      <div id="allergy-safety" className="legal-card legal-card--highlight">
        <h2 className="type-h3-card legal-card-title">
          3. Always check the labels yourself
        </h2>
        <ul className="legal-list">
          <li>
            <strong>Allergy warnings are estimates:</strong> FRIDGR warns about or hides recipes
            that appear to conflict with your listed allergies, but AI models and user-submitted
            recipes <strong>can be wrong or miss hidden allergens</strong> (including
            cross-contamination).
          </li>
          <li>
            <strong>Nutrition numbers are estimates:</strong> Calorie and macro figures are
            approximations and should not be relied upon for strict medical or clinical tracking.
          </li>
          <li>
            <strong>Verify every package:</strong> Always read physical food labels and ingredient
            lists yourself before cooking or eating.
          </li>
        </ul>
      </div>

      <div id="not-medical" className="legal-card legal-card--white">
        <h2 className="type-h3-card legal-card-title">
          4. Not medical advice &amp; no diet coaching
        </h2>
        <p className="legal-p">
          FRIDGR is a cooking and fridge-organization app. It does <strong>not</strong> provide
          medical advice, allergy diagnosis, or clinical diet coaching. If you have severe food
          allergies, celiac disease, or medical dietary needs, always consult a qualified doctor or
          registered dietitian.
        </p>
      </div>
    </LegalPageLayout>
  )
}

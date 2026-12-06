import { SITE_CONFIG } from './siteConfig'

export interface PricingTier {
  id: 'free' | 'plus' | 'family'
  name: string
  badge?: string
  monthlyPrice: string
  yearlyPrice: string
  period: string
  subtitle: string
  bullets: string[]
  ctaLabel: string
  ctaVariant: 'dark' | 'lime'
  ctaHref: string
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'free',
    name: 'Free',
    monthlyPrice: '$0',
    yearlyPrice: '$0',
    period: 'forever',
    subtitle: 'Everything you need to track your fridge and start cooking.',
    bullets: [
      'Fridge inventory & expiry tracking',
      'Expiry reminders',
      '3 AI recipe / scan actions per day',
      'Cooking mode & shopping list',
      'Community recipes & ratings',
    ],
    ctaLabel: 'Download on App Store',
    ctaVariant: 'dark',
    ctaHref: SITE_CONFIG.appStoreUrl,
  },
  {
    id: 'plus',
    name: 'FRIDGR Premium',
    badge: '7-day free trial',
    monthlyPrice: SITE_CONFIG.subscription.monthlyPrice,
    yearlyPrice: SITE_CONFIG.subscription.yearlyMonthlyEquivalent,
    period: '/ month',
    subtitle: 'Full AI fridge scanning, recipe adaptation, and nutrition estimates.',
    bullets: [
      'Everything in Free',
      'Unlimited fair-use AI recipes & scans',
      'Recipe adaptation & import',
      'Nutrition estimates',
      'Cancel anytime in Apple ID settings',
    ],
    ctaLabel: 'Start 7-day free trial',
    ctaVariant: 'lime',
    ctaHref: SITE_CONFIG.appStoreUrl,
  },
  {
    id: 'family',
    name: 'Premium Annual',
    badge: 'Save 33%',
    monthlyPrice: SITE_CONFIG.subscription.yearlyPrice,
    yearlyPrice: SITE_CONFIG.subscription.yearlyPrice,
    period: '/ year',
    subtitle: 'All FRIDGR Premium features billed once a year via Apple.',
    bullets: [
      'Everything in FRIDGR Premium',
      '7-day free trial for new subscribers',
      'Allergy warnings & food profile filters',
      'Meal plan & recipe collections',
      'Auto-renews · manage in Apple ID',
    ],
    ctaLabel: 'Get Annual Plan',
    ctaVariant: 'dark',
    ctaHref: SITE_CONFIG.appStoreUrl,
  },
]

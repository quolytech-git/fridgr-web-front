export type FaqCategory =
  | 'All questions'
  | 'Scanning & Fridge'
  | 'Allergies & AI'
  | 'Plans & Billing'
  | 'Privacy & Account'
  | 'Community'

export interface FaqItem {
  id: number
  question: string
  answer: string
  category: Exclude<FaqCategory, 'All questions'>
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  'All questions',
  'Scanning & Fridge',
  'Allergies & AI',
  'Plans & Billing',
  'Privacy & Account',
  'Community',
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    question: 'How does fridge and receipt scanning work?',
    answer:
      'Take a photo of your open fridge or a grocery receipt. After you grant AI permission, FRIDGR detects food items, quantities, and suggested expiry dates so you can review and save them to your fridge list.',
    category: 'Scanning & Fridge',
  },
  {
    id: 2,
    question: 'How do expiry reminders work?',
    answer:
      'FRIDGR tracks the expiry dates on items in your fridge and sends push notifications before food goes bad, so you can cook with it in time and waste less.',
    category: 'Scanning & Fridge',
  },
  {
    id: 3,
    question: 'Are AI allergy warnings and nutrition estimates 100% accurate?',
    answer:
      'No. AI recipes, nutrition numbers, and allergy warnings are estimates and can be wrong. Always check physical food labels and ingredient lists yourself before cooking or eating. FRIDGR is not medical or diet advice.',
    category: 'Allergies & AI',
  },
  {
    id: 4,
    question: 'What are the daily AI limits for Free and Premium?',
    answer:
      'The Free plan includes 3 AI recipe or scan actions per day. FRIDGR Premium ($4.99/month or $39.99/year with a 7-day free trial) unlocks unlimited fair-use AI scans, recipe generation, adaptation, imports, and nutrition estimates.',
    category: 'Allergies & AI',
  },
  {
    id: 5,
    question: 'Does FRIDGR ask before sending my data to AI?',
    answer:
      'Yes. FRIDGR asks for your explicit permission before sending your food profile, allergies, fridge items, or photos to our third-party AI provider.',
    category: 'Allergies & AI',
  },
  {
    id: 6,
    question: 'How do I cancel, restore, or request a refund for FRIDGR Premium?',
    answer:
      'Subscriptions auto-renew through your Apple ID. Cancel anytime in iPhone Settings → [Your Name] → Subscriptions → FRIDGR. To restore, tap Restore Purchases in Profile → Premium. Refunds are handled by Apple at reportaproblem.apple.com.',
    category: 'Plans & Billing',
  },
  {
    id: 7,
    question: 'How do I delete my account or export my data?',
    answer:
      'Go to Profile → Download your data to export, or Profile → Delete account to permanently delete your account, fridge, recipes, photos, and plans. Deleting your account also removes your Sign in with Apple link, but you must cancel Premium separately in Apple ID settings.',
    category: 'Privacy & Account',
  },
  {
    id: 8,
    question: 'How do I report a recipe or block a user?',
    answer:
      'Tap the ⋯ menu on any recipe or user profile in the app to Report content or Block a user. Outside the app, email support@fridgr.app or use the Support page.',
    category: 'Community',
  },
]

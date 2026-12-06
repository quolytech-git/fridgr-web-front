export const SITE_CONFIG = {
  brandName: 'FRIDGR',
  tagline: 'Cook with what’s in your fridge, waste less.',
  description:
    'Scan your fridge, track expiry dates, and turn what you already have into recipes you’ll actually cook.',
  lastUpdated: 'December 2026',

  // Operator / EU Trader details (keep identical to App Store Connect)
  operator: {
    legalName: 'QuolyTech',
    representative: 'QuolyTech Team',
    address: '123 Market Street, Suite 400, 10115 Berlin, Germany',
    email: 'support@fridgr.app',
    phone: '+49 30 0000 0000',
    registrationNumber: 'HRB 000000 B (update with your registration number)',
    vatNumber: 'DE000000000 (update with your VAT ID, if applicable)',
    governingLaw: 'the Federal Republic of Germany (and mandatory EU consumer law)',
    replyTime: 'within 2 working days',
  },

  // Third-party processors (must match Privacy Policy & App Store Connect privacy label)
  processors: {
    aiProvider: 'OpenAI (OpenAI, L.L.C. / OpenAI Ireland Ltd.)',
    hostingProvider: 'Supabase (PostgreSQL database, authentication & file storage)',
    pushProvider: 'Apple Push Notification service (APNs)',
    analyticsProvider: 'None (no third-party advertising or behavioral tracking SDKs)',
    crashProvider: 'Apple Crash Reports (opt-in via iOS system settings)',
    emailProvider: 'Transactional & support email provider',
  },

  // Retention & Age
  retention: {
    account: 'Kept while your account is active and deleted when you delete your account.',
    backups: 'Encrypted database backups are automatically purged within 30 days.',
    supportEmails: 'Support emails are kept for up to 24 months to resolve follow-ups, unless deletion is requested earlier.',
    legalRecords: 'Subscription invoice records required by tax/accounting law are retained by Apple and as legally required.',
  },
  minimumAge: '16',

  // App Store & Subscription details
  appStoreUrl: 'https://www.apple.com/app-store/',
  subscription: {
    name: 'FRIDGR Premium',
    monthlyPrice: '$4.99',
    yearlyPrice: '$39.99',
    yearlyMonthlyEquivalent: '$3.33',
    freeTrial: '7-day free trial',
    freeDailyAiLimit: '3 AI recipe / scan actions per day',
    premiumDailyAiLimit: 'Unlimited fair-use AI recipes, scans, adaptations & imports',
  },
} as const

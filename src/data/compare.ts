export type CompareCell = boolean | string

export interface CompareRow {
  feature: string
  free: CompareCell
  plus: CompareCell
  family: CompareCell
}

export const COMPARE_ROWS: CompareRow[] = [
  { feature: 'Fridge inventory & expiry dates', free: true, plus: true, family: true },
  { feature: 'Expiry reminders', free: true, plus: true, family: true },
  { feature: 'Cooking mode', free: true, plus: true, family: true },
  { feature: 'Shopping list & meal plan', free: true, plus: true, family: true },
  { feature: 'Community recipes & ratings', free: true, plus: true, family: true },
  { feature: 'Daily AI scans & recipes', free: '3 / day', plus: 'Unlimited (fair use)', family: 'Unlimited (fair use)' },
  { feature: 'AI recipe adaptation & import', free: false, plus: true, family: true },
  { feature: 'AI nutrition estimates', free: false, plus: true, family: true },
  { feature: '7-day free trial', free: false, plus: true, family: true },
  { feature: 'Billing cycle', free: 'Free forever', plus: '$4.99 / month', family: '$39.99 / year' },
]

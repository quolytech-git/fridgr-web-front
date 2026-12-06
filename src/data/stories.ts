import { ASSETS } from './assets'

export interface Story {
  quote: string
  name: string
  role: string
  duration: string
  image?: string
}

export const FEATURED_STORY: Story = {
  quote: '“I stopped throwing away half my vegetables every Sunday — FRIDGR turns leftovers into dinner in minutes.”',
  name: 'Leo Hart',
  role: 'Product designer',
  duration: 'FRIDGR cook',
  image: ASSETS.leoHart,
}

export const SIDE_STORIES: Story[] = [
  {
    quote: '“One quick scan of my fridge and I already have three recipes that match what I actually have.”',
    name: 'Mira Costa',
    role: 'Architect',
    duration: 'FRIDGR cook',
    image: ASSETS.miraCosta,
  },
  {
    quote: '“Cooking mode and expiry reminders saved us so much food and grocery money this month.”',
    name: 'Ella Brooks',
    role: 'Teacher',
    duration: 'FRIDGR cook',
    image: ASSETS.ellaBrooks,
  },
]

export const STORY_STATS = [
  { num: 3, suffix: '×', decimals: 0, label: 'less food wasted at home' },
  { num: 60, suffix: 's', decimals: 0, label: 'to scan your fridge' },
  { num: 3, suffix: '/day', decimals: 0, label: 'free AI actions included' },
  { num: 7, suffix: 'd', decimals: 0, label: 'free Premium trial' },
]

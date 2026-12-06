import { ASSETS } from './assets'

export interface TeamMember {
  name: string
  role: string
  image: string
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Nora Lind',
    role: 'Founder & CEO',
    image: ASSETS.noraLind,
  },
  {
    name: 'Leo Hart',
    role: 'Head of Design',
    image: ASSETS.leoHart,
  },
  {
    name: 'Mira Costa',
    role: 'AI Lead',
    image: ASSETS.miraCosta,
  },
  {
    name: 'Ella Brooks',
    role: 'Health Coach',
    image: ASSETS.ellaBrooks,
  },
]

export const ABOUT_STATS = [
  { value: '2023', label: 'founded in Lisbon', countTo: 2023 },
  { value: '180k+', label: 'people every day', countTo: 180, suffix: 'k+' },
  { value: '24', label: 'people on the team', countTo: 24 },
  { value: '4.9', label: 'store rating', countTo: 4.9, decimals: 1 },
]

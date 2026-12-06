import { ASSETS } from './assets'

export type BlogCategory =
  | 'All'
  | 'Sleep'
  | 'Habits'
  | 'Nutrition'
  | 'Mind'
  | 'Movement'
  | 'Product'

export const BLOG_CATEGORIES: BlogCategory[] = [
  'All',
  'Sleep',
  'Habits',
  'Nutrition',
  'Mind',
  'Movement',
  'Product',
]

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'image'; src: string; alt: string }
  | { type: 'list'; items: string[] }

export interface BlogPost {
  slug: string
  category: Exclude<BlogCategory, 'All'>
  title: string
  excerpt: string
  date: string
  readTime: string
  cover: string
  author: {
    name: string
    role: string
    avatar: string
  }
  featured?: boolean
  listedOnMainBlog?: boolean
  blocks: BlogBlock[]
}

const AUTHOR_NORA = {
  name: 'Nora Lind',
  role: 'Founder',
  avatar: ASSETS.noraLind,
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'the-10-minute-evening-routine-that-fixed-my-sleep',
    category: 'Sleep',
    title: 'The 10-minute evening routine that fixed my sleep',
    excerpt:
      'Three tiny steps — dim, write, breathe — that our users say made the biggest difference to how they wake up.',
    date: 'Oct 14, 2026',
    readTime: '6 min read',
    cover: ASSETS.blogSleep,
    author: AUTHOR_NORA,
    featured: true,
    listedOnMainBlog: true,
    blocks: [
      {
        type: 'p',
        text: 'For years my evenings ended the same way: one more episode, one more scroll, lights out far too late. I didn’t need a new mattress — I needed a softer landing.',
      },
      {
        type: 'p',
        text: 'So I tried something tiny. Ten minutes, three steps, every night. Six weeks later my sleep score went from the low sixties to the mid eighties.',
      },
      { type: 'h2', text: '1. Dim the room at 22:30' },
      {
        type: 'p',
        text: 'Light is the loudest signal your body gets. Switch to lamps, lower the screen brightness and let the house feel like evening.',
      },
      {
        type: 'quote',
        text: '“You don’t have to fall asleep faster. You just have to stop running into bed.”',
      },
      { type: 'h2', text: '2. Write tomorrow down' },
      {
        type: 'p',
        text: 'Two minutes, one list: the three things tomorrow needs. Your brain stops rehearsing them the moment they live on paper.',
      },
      {
        type: 'image',
        src: ASSETS.blogHabits,
        alt: 'Evening journal on a bedside table',
      },
      { type: 'h2', text: '3. Breathe slower than you think' },
      {
        type: 'p',
        text: 'Four seconds in, six seconds out, for five minutes. The longer exhale is the part that tells your nervous system the day is over.',
      },
      {
        type: 'list',
        items: [
          'Lamps on, big lights off',
          'Three things for tomorrow',
          'Five minutes of 4–6 breathing',
        ],
      },
      {
        type: 'p',
        text: 'Peridot reminds me at 22:30 and keeps the routine for me. Most nights now, I’m asleep before I notice.',
      },
    ],
  },
  {
    slug: 'why-tiny-habits-beat-big-resolutions',
    category: 'Habits',
    title: 'Why tiny habits beat big resolutions',
    excerpt:
      'Small routines survive busy weeks far better than ambitious overhauls — here is how to shrink any goal to stick.',
    date: 'Oct 9, 2026',
    readTime: '4 min read',
    cover: ASSETS.blogHabits,
    author: AUTHOR_NORA,
    listedOnMainBlog: true,
    blocks: [
      {
        type: 'p',
        text: 'Every January we promise ourselves a new life, and by February most of those promises are quietly gone. The problem is rarely willpower — it’s size.',
      },
      { type: 'h2', text: 'Small is repeatable' },
      {
        type: 'p',
        text: 'A two-minute walk after lunch is easy to start on a bad day. Repeat it for a few weeks and it stops being a decision at all.',
      },
      { type: 'h2', text: 'Attach it to something you already do' },
      {
        type: 'p',
        text: 'Pour your morning coffee, then drink a glass of water. Brush your teeth, then stretch for one minute. The first action becomes the reminder for the second.',
      },
      {
        type: 'p',
        text: 'Peridot suggests one tiny habit at a time and only adds the next when the first one feels automatic.',
      },
    ],
  },
  {
    slug: 'how-to-read-your-weekly-progress-like-a-coach',
    category: 'Product',
    title: 'How to read your weekly progress like a coach',
    excerpt:
      'Zoom out past single off-days to spot the pattern behind your highest-energy weeks.',
    date: 'Oct 2, 2026',
    readTime: '5 min read',
    cover: ASSETS.blogProgress,
    author: AUTHOR_NORA,
    listedOnMainBlog: true,
    blocks: [
      {
        type: 'p',
        text: 'One bad night doesn’t undo a good week. The weekly summary is built to show you the shape of your progress, not the noise of a single day.',
      },
      { type: 'h2', text: 'Look at the trend line first' },
      {
        type: 'p',
        text: 'Is the week moving up, flat or down compared to the last four? That direction tells you more than any single number on the chart.',
      },
      { type: 'h2', text: 'Then find your best day' },
      {
        type: 'p',
        text: 'Your best day is a recipe. Check what you slept, when you moved and what you ate — and try to repeat one of those things next week.',
      },
      {
        type: 'p',
        text: 'Coaches read progress the same way: zoom out, find what worked, do a little more of it.',
      },
    ],
  },
  {
    slug: 'meal-prep-for-people-who-hate-meal-prep',
    category: 'Nutrition',
    title: 'Meal prep for people who hate meal prep',
    excerpt:
      'Skip identical Sunday containers — cook simple building blocks that remix into fresh five-minute lunches.',
    date: 'Sep 26, 2026',
    readTime: '7 min read',
    cover: ASSETS.blogNutrition,
    author: AUTHOR_NORA,
    listedOnMainBlog: true,
    blocks: [
      {
        type: 'p',
        text: 'Meal prep has a reputation problem: a whole Sunday afternoon, a fridge full of identical boxes and a week of eating the same lunch. There is a lighter way.',
      },
      { type: 'h2', text: 'Cook building blocks, not meals' },
      {
        type: 'p',
        text: 'Make one grain, one protein and one tray of roasted vegetables. That’s it. Everything else happens in five minutes on the day.',
      },
      { type: 'h2', text: 'Change the sauce, change the meal' },
      {
        type: 'p',
        text: 'A spoon of pesto, a squeeze of lemon or a little chili oil turns the same ingredients into three different lunches.',
      },
      {
        type: 'p',
        text: 'Peridot’s plan tells you which block to cook based on how busy your week looks.',
      },
    ],
  },
  {
    slug: 'a-two-minute-reset-for-busy-afternoons',
    category: 'Mind',
    title: 'A two-minute reset for busy afternoons',
    excerpt:
      'Before reaching for another coffee at 3 pm, try ten slow breaths away from your screen.',
    date: 'Sep 18, 2026',
    readTime: '3 min read',
    cover: ASSETS.blogMind,
    author: AUTHOR_NORA,
    listedOnMainBlog: true,
    blocks: [
      {
        type: 'p',
        text: 'Most of us hit a wall somewhere around three in the afternoon. Before the next coffee, try two quiet minutes instead.',
      },
      { type: 'h2', text: 'Step away from the screen' },
      {
        type: 'p',
        text: 'Stand up, look at something far away and let your eyes relax. Your focus muscles have been working all day.',
      },
      { type: 'h2', text: 'Breathe in four, out six' },
      {
        type: 'p',
        text: 'Ten slow breaths with a longer exhale lower your heart rate and clear the fog for the next hour.',
      },
      {
        type: 'p',
        text: 'Peridot can nudge you at the moment your energy usually dips.',
      },
    ],
  },
  {
    slug: 'breakfasts-that-keep-your-energy-steady',
    category: 'Nutrition',
    title: 'Breakfasts that keep your energy steady',
    excerpt:
      'Pair protein with fibre and colour so your morning energy lasts straight through lunch.',
    date: 'Sep 10, 2026',
    readTime: '5 min read',
    cover: ASSETS.kiwiBowl,
    author: AUTHOR_NORA,
    blocks: [
      {
        type: 'p',
        text: 'A sugary breakfast feels great for an hour and then leaves you hungry and foggy before lunch. Steady energy comes from balance.',
      },
      { type: 'h2', text: 'Start with protein' },
      {
        type: 'p',
        text: 'Eggs, yoghurt or a handful of nuts slow down how quickly your breakfast turns into sugar.',
      },
      { type: 'h2', text: 'Add fibre and colour' },
      {
        type: 'p',
        text: 'Oats, berries or a slice of wholegrain toast keep you full and give your gut something to work with.',
      },
      {
        type: 'p',
        text: 'Log your breakfast in Peridot for a week and see how your afternoon energy changes.',
      },
    ],
  },
  {
    slug: 'stretching-that-actually-fits-a-workday',
    category: 'Movement',
    title: 'Stretching that actually fits a workday',
    excerpt:
      'Two quick desk resets to open your chest and loosen tight hips without changing clothes.',
    date: 'Sep 3, 2026',
    readTime: '4 min read',
    cover: ASSETS.stretchingWoman,
    author: AUTHOR_NORA,
    blocks: [
      {
        type: 'p',
        text: 'You don’t need a yoga class to undo eight hours at a desk. A few minutes spread across the day does most of the work.',
      },
      { type: 'h2', text: 'Open the chest' },
      {
        type: 'p',
        text: 'Clasp your hands behind your back and gently lift them away from your spine. Hold for five breaths.',
      },
      { type: 'h2', text: 'Loosen the hips' },
      {
        type: 'p',
        text: 'Stand up, step one foot back and sink into a light lunge. Switch sides after thirty seconds.',
      },
      {
        type: 'p',
        text: 'Peridot reminds you to stand up and stretch when you’ve been still for too long.',
      },
    ],
  },
]

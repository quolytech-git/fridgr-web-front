import React from 'react'
import { ASSETS } from '../data/assets'
import { BlogSection } from '../components/BlogSection'
import { FaqHomeSection } from '../components/FaqAccordion'
import { FeaturesBento } from '../components/FeaturesBento'
import { FinalCTA } from '../components/FinalCTA'
import { HowItWorks } from '../components/HowItWorks'
import { StarIcon, UsersIcon } from '../components/Icons'
import {
  AppRatingPill,
  DailyGoalBadge,
  HomePhoneMockup,
  NotificationToastCard,
  WeeklyProgressWidget,
} from '../components/PhoneMockups'
import { PillButton } from '../components/PillButton'
import { PricingSection } from '../components/PricingSection'
import { CountUp } from '../components/Reveal'
import { StatementBanner } from '../components/StatementBanner'
import { StoriesSection } from '../components/StoriesSection'
import { WaitlistSection } from '../components/WaitlistSection'
import './HomePage.css'

interface HomePageProps {
  variant?: '01' | '02' | '03'
}

export const HomePage: React.FC<HomePageProps> = ({ variant = '01' }) => {
  return (
    <div className={`home-page home-page--${variant}`}>
      {variant === '01' && <HeroPhoneStage />}
      {variant === '02' && <HeroBentoVariant />}
      {variant === '03' && <HeroCenteredStage />}

      <StatementBanner />
      <FeaturesBento title="Features" />
      <div id="how-it-works">
        <HowItWorks />
      </div>
      <StoriesSection />
      <PricingSection mode="home" />
      <WaitlistSection />
      <BlogSection />
      <FaqHomeSection />
      <FinalCTA />
    </div>
  )
}

/* Home 01 Hero with Framer-matched entrance choreography */
const HeroPhoneStage: React.FC = () => (
  <section className="hero01-section">
    <div className="hero-aura" aria-hidden="true" />
    <div className="container">
      <div className="hero01-stage hero-anim-stage">
        <div className="hero01-side hero01-side--left">
          <div className="hero-anim-left-card hero01-side-inner">
            <img
              src={ASSETS.heroLeftSea}
              alt="Woman smiling in sunlit breeze"
              className="hero-portrait-img"
            />
          </div>
        </div>

        <div className="hero01-phone-col">
          <div className="hero-anim-phone hero01-phone-inner">
            <HomePhoneMockup cropped />
          </div>
          <div className="hero01-phone-fade" aria-hidden="true" />
        </div>

        <div className="hero01-side hero01-side--right">
          <div className="hero-anim-right-card hero01-side-inner">
            <img
              src={ASSETS.heroRightRunner}
              alt="Man running outdoors in sunlight"
              className="hero-portrait-img"
            />
          </div>
        </div>

        {/* Badges live at stage root (z-index: 7) so neither portraits nor phone frame clip them */}
        <div className="hero01-rating-float">
          <div className="hero-anim-badge hero-anim-badge--1">
            <AppRatingPill />
          </div>
        </div>
        <div className="hero01-goal-float">
          <div className="hero-anim-badge hero-anim-badge--2">
            <DailyGoalBadge percent={86} />
          </div>
        </div>
        <div className="hero01-toast-float">
          <div className="hero-anim-badge hero-anim-badge--3">
            <NotificationToastCard />
          </div>
        </div>
        <div className="hero01-weekly-float">
          <div className="hero-anim-badge hero-anim-badge--4">
            <WeeklyProgressWidget dark />
          </div>
        </div>
      </div>

      <div className="hero01-copy-block">
        <h1 className="hero01-h1">
          <span className="hero-h1-line hero-anim-line1">Cook with</span>
          <span className="hero-h1-line hero-anim-line2">
            what’s{' '}
            <span className="hero-inline-pill hero-anim-pill">
              <img src={ASSETS.limeWaterPill} alt="" />
            </span>{' '}
            inside.
          </span>
        </h1>
        <p className="type-body-18 hero-center-sub hero-anim-sub">
          Cook with what’s in your fridge, waste less. Scan your fridge, get AI recipes, and cook
          step by step.
        </p>
        <div className="hero-cta-pair">
          <span className="hero-anim-cta1">
            <PillButton label="Download on App Store" href="https://www.apple.com/app-store/" variant="dark" />
          </span>
          <span className="hero-anim-cta2">
            <PillButton label="How it works" href="#how-it-works" variant="light" />
          </span>
        </div>
      </div>
    </div>
  </section>
)

/* Home 02 Bento Hero */
const HeroBentoVariant: React.FC = () => (
  <section className="hero02-section">
    <div className="hero-aura" aria-hidden="true" />
    <div className="container">
      <div className="hero02-header">
        <h1 className="hero02-h1">
          <span className="hero-h1-line hero-anim-line1">
            Cook{' '}
            <span className="hero-inline-pill hero-anim-pill">
              <img src={ASSETS.limeWaterPill} alt="" />
            </span>{' '}
            smarter,
          </span>
          <span className="hero-h1-line hero-anim-line2">waste less.</span>
        </h1>

        <div className="hero02-right hero-anim-sub">
          <p className="type-body-18 hero02-sub">
            Cook with what’s in your fridge, waste less. Scan groceries, track expiry dates, and
            get AI recipes tailored to your kitchen.
          </p>
          <div className="hero02-ctas">
            <PillButton label="Download on App Store" href="https://www.apple.com/app-store/" variant="dark" />
            <PillButton label="How it works" href="#how-it-works" variant="light" />
          </div>
          <div className="hero02-store-rating">
            <span className="hero02-stars" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} size={13} />
              ))}
            </span>
            <strong>FRIDGR</strong>
            <span>for iPhone on the App Store</span>
          </div>
        </div>
      </div>

      <div className="hero02-bento hero-anim-stage">
        {/* Col 1: Hand holding iPhone */}
        <div className="hero02-card hero02-card--hand">
          <img src={ASSETS.handPhone} alt="Hand holding iPhone with FRIDGR app" className="hero02-hand-bg" />
          <div className="hero02-phone-overlay">
            <HomePhoneMockup />
          </div>
        </div>

        {/* Col 2: Portrait + Daily Goal + Weekly Summary Notification */}
        <div className="hero02-card hero02-card--portrait">
          <img src={ASSETS.heroLeftSea} alt="Woman enjoying morning sunlight" className="hero02-portrait-bg" />
          <DailyGoalBadge percent={86} className="hero02-goal-top" />
          <NotificationToastCard
            text="Your weekly summary is ready — 3 new insights inside."
            className="hero02-toast-bottom"
          />
        </div>

        {/* Col 3: 2 Stacked Tiles */}
        <div className="hero02-col3">
          <div className="hero02-weekly-tile">
            <div className="hero02-weekly-head">
              <span className="hero02-chart-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6 18V12M12 18V6M18 18V10"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span>Weekly progress</span>
            </div>
            <div className="hero02-weekly-val">+18%</div>
            <div className="hero02-weekly-bars">
              {[
                { d: 'M', h: 48 },
                { d: 'T', h: 64 },
                { d: 'W', h: 42 },
                { d: 'T', h: 74 },
                { d: 'F', h: 60 },
                { d: 'S', h: 96, peak: true },
                { d: 'S', h: 68 },
              ].map((bar, i) => (
                <div key={i} className="hero02-bar-col">
                  <div className="hero02-bar-track">
                    <div
                      className={`hero02-bar-fill ${bar.peak ? 'is-peak' : ''}`}
                      style={{ height: `${bar.h}%` }}
                    />
                  </div>
                  <span>{bar.d}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero02-users-tile">
            <div className="hero02-users-head">
              <span className="hero02-users-icon">
                <UsersIcon size={16} />
              </span>
              <span>Active users</span>
            </div>
            <div className="hero02-users-count">
              <CountUp target={2.4} suffix="M" decimals={1} duration={1400} />
            </div>
            <div className="hero02-users-avatars">
              <img src={ASSETS.waitlistAvatars} alt="Active community members" />
              <span className="hero02-plus-circle">+</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
)

/* Home 03 Centered Stage Hero */
const HeroCenteredStage: React.FC = () => (
  <section className="hero03-section">
    <div className="hero-aura" aria-hidden="true" />
    <div className="container">
      <div className="hero03-copy-block">
        <h1 className="hero03-h1">
          <span className="hero-h1-line hero-anim-line1">Cook with</span>
          <span className="hero-h1-line hero-anim-line2">
            what’s{' '}
            <span className="hero-inline-pill hero-anim-pill">
              <img src={ASSETS.limeWaterPill} alt="" />
            </span>{' '}
            inside.
          </span>
        </h1>
        <p className="type-body-18 hero-center-sub hero-anim-sub">
          Cook with what’s in your fridge, waste less. Scan your fridge, get AI recipes, and cook
          step by step.
        </p>
        <div className="hero-cta-pair">
          <span className="hero-anim-cta1">
            <PillButton label="Download on App Store" href="https://www.apple.com/app-store/" variant="dark" />
          </span>
          <span className="hero-anim-cta2">
            <PillButton label="How it works" href="#how-it-works" variant="light" />
          </span>
        </div>
      </div>

      <div className="hero03-stage-card hero-anim-stage">
        <div className="hero03-portrait hero03-portrait--left hero-anim-left-card">
          <img src={ASSETS.heroLeftSea} alt="Woman smiling by the sea" className="hero-portrait-img" />
          <AppRatingPill className="hero03-rating-float hero-anim-badge hero-anim-badge--1" />
          <NotificationToastCard className="hero03-toast-float hero-anim-badge hero-anim-badge--3" />
        </div>

        <div className="hero03-phone-center hero-anim-phone">
          <HomePhoneMockup cropped />
          <DailyGoalBadge percent={86} className="hero03-goal-float hero-anim-badge hero-anim-badge--2" />
        </div>

        <div className="hero03-portrait hero03-portrait--right hero-anim-right-card">
          <img src={ASSETS.heroRightRunner} alt="Runner in morning light" className="hero-portrait-img" />
          <WeeklyProgressWidget dark className="hero03-weekly-float hero-anim-badge hero-anim-badge--4" />
        </div>
      </div>
    </div>
  </section>
)

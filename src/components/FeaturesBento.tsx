import React, { useState } from 'react'
import { ASSETS } from '../data/assets'
import { ActivityIcon, DropIcon, MoonIcon, SparkleIcon } from './Icons'
import { CharReveal, CountUp, Reveal } from './Reveal'
import { DailyGoalBadge, HomePhoneMockup, WeeklyProgressWidget } from './PhoneMockups'
import './FeaturesBento.css'

interface FeaturesBentoProps {
  title?: string
}

export const FeaturesBento: React.FC<FeaturesBentoProps> = ({ title = 'Features' }) => {
  const [reminders, setReminders] = useState([
    { id: 1, title: 'Spinach expires', meta: '2 days left · fridge', icon: 'activity', on: true },
    { id: 2, title: 'Greek yogurt', meta: '3 days left · dairy', icon: 'drop', on: true },
    { id: 3, title: 'Cook mode timer', meta: '15 min · pasta', icon: 'moon', on: false },
  ])

  const toggleReminder = (id: number) => {
    setReminders((prev) => prev.map((r) => (r.id === id ? { ...r, on: !r.on } : r)))
  }

  return (
    <section className="bento-section">
      <div className="container">
        <Reveal>
          <div className="bento-header">
            <div className="bento-title-wrap">
              <CharReveal text={title} className="type-display-150 bento-title" />
              <span className="bento-count-badge">06</span>
            </div>
            <p className="type-body-18 bento-subtitle">
              Scan your fridge, get AI recipes for what you already have, cook step by step, and
              share with the community.
            </p>
          </div>
        </Reveal>

        <div className="bento-grid">
          {/* Card 1: Wide Lime-Yellow Gradient */}
          <Reveal variant="bento" delay={60} className="bento-cell bento-cell--span2">
            <div className="bento-card bento-card--adapts">
              <div className="bento-adapts-copy">
                <h3 className="type-h3-card">Scan your fridge &amp; receipts</h3>
                <p className="type-body-17 bento-desc">
                  Snap a photo of your fridge or grocery receipt to log ingredients, amounts, and
                  expiry dates in seconds.
                </p>
              </div>
              <div className="bento-adapts-phone">
                <HomePhoneMockup cropped />
              </div>
            </div>
          </Reveal>

          {/* Card 2: Coach in your pocket */}
          <Reveal variant="bento" delay={140} className="bento-cell">
            <div className="bento-card bento-card--photo">
              <img
                src={ASSETS.stretchingWoman}
                alt="Coach in your pocket"
                className="bento-photo-bg"
                loading="lazy"
              />
              <div className="bento-photo-scrim" />
              <div className="bento-photo-content">
                <h3 className="type-h3-card">AI recipes &amp; adaptation</h3>
                <p className="type-body-15">
                  Generate recipes from your fridge, swap ingredients, and fit your cooking time.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Card 3: 3x Dark Radial */}
          <Reveal variant="bento" delay={220} className="bento-cell">
            <div className="bento-card bento-card--dark-stat">
              <div className="bento-dark-glow" aria-hidden="true" />
              <span className="bento-sparkle-chip">
                <SparkleIcon size={20} />
              </span>
              <div className="bento-3x-bottom">
                <div className="bento-3x-num">
                  <CountUp start={1} target={3} suffix="×" duration={1400} delay={300} />
                </div>
                <p className="type-body-18 bento-3x-copy">
                  free AI scans &amp; recipe actions every day — or unlimited with Premium
                </p>
              </div>
            </div>
          </Reveal>

          {/* Card 4: Smart reminders */}
          <Reveal variant="bento" delay={100} className="bento-cell">
            <div className="bento-card bento-card--sage">
              <div className="bento-card-head">
                <h3 className="type-h3-card">Expiry reminders</h3>
                <p className="type-body-15 bento-rem-sub">
                  Timely alerts before food spoils, so nothing goes to waste.
                </p>
              </div>

              <div className="bento-reminders-list">
                {reminders.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    className="bento-reminder-row"
                    onClick={() => toggleReminder(r.id)}
                  >
                    <span className={`bento-rem-icon bento-rem-icon--${r.icon}`}>
                      {r.icon === 'activity' && <ActivityIcon size={16} />}
                      {r.icon === 'drop' && <DropIcon size={16} />}
                      {r.icon === 'moon' && <MoonIcon size={16} />}
                    </span>
                    <span className="bento-rem-copy">
                      <strong>{r.title}</strong>
                      <span>{r.meta}</span>
                    </span>
                    <span className={`bento-switch ${r.on ? 'is-on' : ''}`} aria-hidden="true">
                      <i />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Card 5: Insights, not noise */}
          <Reveal variant="bento" delay={180} className="bento-cell">
            <div className="bento-card bento-card--photo">
              <img
                src={ASSETS.kiwiBowl}
                alt="Insights, not noise"
                className="bento-photo-bg"
                loading="lazy"
              />
              <div className="bento-photo-scrim" />
              <div className="bento-photo-content">
                <h3 className="type-h3-card">Allergy warnings</h3>
                <p className="type-body-15">
                  Flags or hides recipes matching your listed allergies — always check labels.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Card 6: Wide Progress you can see */}
          <Reveal variant="bento" delay={260} className="bento-cell bento-cell--span2">
            <div className="bento-card bento-card--progress">
              <div className="bento-progress-copy">
                <h3 className="type-h3-card">Cooking mode &amp; community</h3>
                <p className="type-body-17 bento-desc">
                  Hands-free step-by-step cooking mode, shopping lists, meal plans, and recipes
                  from the FRIDGR community.
                </p>
              </div>
              <div className="bento-progress-visuals">
                <DailyGoalBadge percent={86} dark className="bento-goal-float" />
                <WeeklyProgressWidget dark={false} className="bento-weekly-float" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

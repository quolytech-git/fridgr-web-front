import React, { useState } from 'react'
import { ASSETS } from '../data/assets'
import { FeaturesBento } from '../components/FeaturesBento'
import { FinalCTA } from '../components/FinalCTA'
import { HowItWorks } from '../components/HowItWorks'
import { ActivityIcon, CheckIcon, DropIcon } from '../components/Icons'
import {
  CoachPhoneMockup,
  DailyGoalBadge,
  HomePhoneMockup,
  NotificationToastCard,
  ProgressPhoneMockup,
  WeeklyProgressWidget,
} from '../components/PhoneMockups'
import { PillButton } from '../components/PillButton'
import { CharReveal, Reveal } from '../components/Reveal'
import './FeaturesPage.css'

export const FeaturesPage: React.FC = () => {
  const [walkOn, setWalkOn] = useState(true)
  const [waterOn, setWaterOn] = useState(true)

  return (
    <div className="features-page">
      {/* Hero */}
      <section className="features-hero">
        <div className="features-hero-glow" aria-hidden="true" />
        <div className="container">
          <Reveal immediate>
            <div className="features-hero-header">
              <CharReveal
                text="Built for calmer days."
                as="h1"
                className="type-display-150 features-hero-title"
                immediate
                startDelay={300}
              />
              <div className="features-hero-right">
                <p className="type-body-18 features-hero-sub">
                  Planning, coaching, reminders and progress — six tools that quietly work together
                  so your day doesn’t have to.
                </p>
                <div className="features-hero-ctas">
                  <PillButton label="Get the app" to="/pricing" variant="dark" />
                  <PillButton label="How it works" href="#how-it-works" variant="light" />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={90} immediate>
            <div className="features-hero-stage">
              <div className="stage-phone stage-phone--left">
                <CoachPhoneMockup />
              </div>
              <div className="stage-phone stage-phone--center">
                <HomePhoneMockup />
              </div>
              <div className="stage-phone stage-phone--right">
                <ProgressPhoneMockup />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Inside 06 Bento */}
      <FeaturesBento title="Inside" />

      {/* Up close */}
      <section className="upclose-section">
        <div className="container">
          <Reveal>
            <div className="upclose-header">
              <CharReveal text="Up close" className="type-display-150" />
              <p className="type-body-18 upclose-sub">
                A closer look at the three things people use every single day.
              </p>
            </div>
          </Reveal>

          <div className="upclose-rows">
            {/* Row 1: AI coach */}
            <Reveal>
              <div className="upclose-row">
                <div className="upclose-media upclose-media--photo">
                  <img src={ASSETS.stretchingWoman} alt="AI coach stretch recommendation" loading="lazy" />
                  <NotificationToastCard
                    text="Try a 5-minute stretch before your 3 pm meeting."
                    className="upclose-toast"
                  />
                </div>

                <div className="upclose-copy">
                  <span className="upclose-pill">AI coach</span>
                  <h3 className="type-h3-upclose">A coach that knows your day</h3>
                  <p className="type-body-18 upclose-desc">
                    Ask anything — it answers from your own sleep, energy and calendar, and turns
                    advice into one small next step.
                  </p>
                  <ul className="upclose-bullets">
                    {[
                      'Answers from your own data',
                      'Suggests the next small step',
                      'Adjusts when plans change',
                    ].map((b) => (
                      <li key={b}>
                        <span className="upclose-check">
                          <CheckIcon size={14} />
                        </span>
                        <span className="type-body-17">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* Row 2: Reminders */}
            <Reveal>
              <div className="upclose-row upclose-row--reverse">
                <div className="upclose-copy">
                  <span className="upclose-pill">Reminders</span>
                  <h3 className="type-h3-upclose">Nudges that land at the right moment</h3>
                  <p className="type-body-18 upclose-desc">
                    Reminders move with your day. Busy afternoon? Your walk shifts to the evening —
                    no guilt, no spam.
                  </p>
                  <ul className="upclose-bullets">
                    {[
                      'Timed to your real schedule',
                      'Gentle, never noisy',
                      'Snooze, skip or reschedule',
                    ].map((b) => (
                      <li key={b}>
                        <span className="upclose-check">
                          <CheckIcon size={14} />
                        </span>
                        <span className="type-body-17">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="upclose-media upclose-media--reminders">
                  <div className="upclose-phone-crop">
                    <HomePhoneMockup cropped />
                  </div>
                  <div className="upclose-floating-toggles">
                    <button
                      type="button"
                      className="upclose-toggle-card"
                      onClick={() => setWalkOn((v) => !v)}
                    >
                      <span className="upclose-rem-icon upclose-rem-icon--lime">
                        <ActivityIcon size={16} />
                      </span>
                      <span className="upclose-rem-text">
                        <strong>Walk break</strong>
                        <span>12:30 · today</span>
                      </span>
                      <span className={`bento-switch ${walkOn ? 'is-on' : ''}`}>
                        <i />
                      </span>
                    </button>

                    <button
                      type="button"
                      className="upclose-toggle-card"
                      onClick={() => setWaterOn((v) => !v)}
                    >
                      <span className="upclose-rem-icon upclose-rem-icon--butter">
                        <DropIcon size={16} />
                      </span>
                      <span className="upclose-rem-text">
                        <strong>Drink water</strong>
                        <span>11:00 · weekdays</span>
                      </span>
                      <span className={`bento-switch ${waterOn ? 'is-on' : ''}`}>
                        <i />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Row 3: Progress */}
            <Reveal>
              <div className="upclose-row">
                <div className="upclose-media upclose-media--dark-progress">
                  <div className="upclose-dark-glow" aria-hidden="true" />
                  <div className="upclose-progress-phone">
                    <ProgressPhoneMockup />
                  </div>
                  <DailyGoalBadge percent={86} className="upclose-goal-badge" />
                  <WeeklyProgressWidget dark className="upclose-weekly-badge" />
                </div>

                <div className="upclose-copy">
                  <span className="upclose-pill">Progress</span>
                  <h3 className="type-h3-upclose">Progress you can actually feel</h3>
                  <p className="type-body-18 upclose-desc">
                    Streaks, trends and weekly summaries show what’s working — in plain words, not
                    charts you need to decode.
                  </p>
                  <ul className="upclose-bullets">
                    {[
                      'Weekly summary every Sunday',
                      'Streaks that forgive a bad day',
                      'Trends across sleep, energy, habits',
                    ].map((b) => (
                      <li key={b}>
                        <span className="upclose-check">
                          <CheckIcon size={14} />
                        </span>
                        <span className="type-body-17">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div id="how-it-works">
        <HowItWorks />
      </div>

      <FinalCTA />
    </div>
  )
}

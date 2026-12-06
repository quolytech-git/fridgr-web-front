import React, { useState } from 'react'
import { ASSETS } from '../data/assets'
import { PillButton } from './PillButton'
import { CoachPhoneMockup, ProgressPhoneMockup } from './PhoneMockups'
import { CharReveal, Reveal } from './Reveal'
import './HowItWorks.css'

const GOALS = ['Quick meals', 'Use leftovers', 'Zero waste']

export const HowItWorks: React.FC = () => {
  const [selectedGoals, setSelectedGoals] = useState<string[]>(['Quick meals', 'Zero waste'])

  const toggleGoal = (goal: string) => {
    setSelectedGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    )
  }

  return (
    <section className="how-section">
      <div className="container">
        <div className="how-layout">
          <div className="how-sticky-rail">
            <Reveal>
              <CharReveal text="How it works" className="type-display-150 how-title" />
              <p className="type-body-18 how-sub">
                Three steps from scanning your fridge to dinner on the table.
              </p>
              <div className="how-cta">
                <PillButton label="Download on App Store" href="https://www.apple.com/app-store/" variant="dark" />
              </div>
            </Reveal>
          </div>

          <div className="how-steps-col">
            {/* Step 01: Sage Card */}
            <div className="how-step-sticky how-step-sticky--1">
              <div className="how-step-card how-step-card--sage">
                <div className="how-step-copy">
                  <span className="how-step-badge how-step-badge--dark">01</span>
                  <div className="how-step-text-bottom">
                    <h3 className="type-h3-upclose">Scan your fridge</h3>
                    <p className="type-body-17">
                      Snap a photo of your fridge or receipt, set your food profile and allergies,
                      and build your kitchen inventory in under a minute.
                    </p>
                  </div>
                </div>
                <div className="how-step-media how-step-media--photo">
                  <img src={ASSETS.miraCosta} alt="Tell it what matters" loading="lazy" />
                  <div className="how-goal-chips">
                    {GOALS.map((goal) => {
                      const active = selectedGoals.includes(goal)
                      return (
                        <button
                          key={goal}
                          type="button"
                          className={`how-goal-chip ${active ? 'is-active' : ''}`}
                          onClick={() => toggleGoal(goal)}
                        >
                          {goal}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 02: Lime-Yellow Gradient Card */}
            <div className="how-step-sticky how-step-sticky--2">
              <div className="how-step-card how-step-card--lime">
                <div className="how-step-copy">
                  <span className="how-step-badge how-step-badge--dark">02</span>
                  <div className="how-step-text-bottom">
                    <h3 className="type-h3-upclose">Get AI recipes</h3>
                    <p className="type-body-17">
                      With your permission, AI turns what’s in your fridge into tailored recipes —
                      or adapts dishes to your time and ingredients.
                    </p>
                  </div>
                </div>
                <div className="how-step-media how-step-media--phone">
                  <CoachPhoneMockup cropped />
                </div>
              </div>
            </div>

            {/* Step 03: Dark Card with radial olive glow */}
            <div className="how-step-sticky how-step-sticky--3">
              <div className="how-step-card how-step-card--dark">
                <div className="how-step-glow" aria-hidden="true" />
                <div className="how-step-copy">
                  <span className="how-step-badge how-step-badge--lime">03</span>
                  <div className="how-step-text-bottom">
                    <h3 className="type-h3-upclose how-title-light">Cook, share &amp; save</h3>
                    <p className="type-body-17 how-desc-light">
                      Follow step-by-step cooking mode, track your cooking streak, and share your
                      best recipes with the FRIDGR community.
                    </p>
                  </div>
                </div>
                <div className="how-step-media how-step-media--phone">
                  <ProgressPhoneMockup cropped />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

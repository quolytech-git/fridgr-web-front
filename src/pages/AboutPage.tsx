import React from 'react'
import { ASSETS } from '../data/assets'
import { ABOUT_STATS, TEAM_MEMBERS } from '../data/team'
import { FlameIcon, ShieldIcon, SparkleIcon } from '../components/Icons'
import { FinalCTA } from '../components/FinalCTA'
import { CharReveal, CountUp, Reveal } from '../components/Reveal'
import './AboutPage.css'

export const AboutPage: React.FC = () => {
  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="container">
          <Reveal immediate>
            <div className="about-hero-header">
              <CharReveal
                text="We build calmer days."
                as="h1"
                className="type-display-150 about-hero-title"
                immediate
                startDelay={300}
              />
              <p className="type-body-18 about-hero-sub">
                Peridot is a small team of designers, engineers and coaches who believe feeling
                better should be simple, private and a little bit joyful.
              </p>
            </div>
          </Reveal>

          <Reveal delay={90} immediate>
            <div className="about-hero-photos">
              <div className="about-photo-card about-photo-card--wide">
                <img src={ASSETS.teamGroup} alt="Peridot team outdoors" />
                <span className="about-photo-pill">24 people · 9 countries</span>
              </div>
              <div className="about-photo-card about-photo-card--founder">
                <img src={ASSETS.noraLind} alt="Nora Lind, Founder & CEO" />
                <div className="about-founder-overlay">
                  <strong>Nora Lind</strong>
                  <span>Founder &amp; CEO</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Manifesto & Stats */}
      <section className="about-manifesto-section">
        <div className="container">
          <Reveal>
            <h3 className="type-h3-upclose about-manifesto-text">
              <span className="manifesto-dark">We think health should feel light.</span>{' '}
              <span className="manifesto-muted">
                So we built an app that does the planning — and leaves the living to you.
              </span>
            </h3>
          </Reveal>

          <Reveal delay={80}>
            <div className="about-stats-bar">
              {ABOUT_STATS.map((stat) => (
                <div key={stat.label} className="about-stat-cell">
                  <div className="type-stat-digit about-stat-num">
                    <CountUp
                      target={stat.countTo}
                      suffix={stat.suffix || ''}
                      decimals={stat.decimals || 0}
                    />
                  </div>
                  <p className="type-body-15 about-stat-label">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="about-values-section">
        <div className="container">
          <Reveal>
            <div className="about-section-head">
              <div className="about-title-wrap">
                <CharReveal text="Values" className="type-display-150" />
                <span className="about-count-badge">03</span>
              </div>
            </div>
          </Reveal>

          <div className="about-values-grid">
            <Reveal>
              <div className="value-card value-card--sage">
                <div className="value-card-top">
                  <span className="value-icon-chip value-icon-chip--mint">
                    <SparkleIcon size={20} />
                  </span>
                  <span className="value-num">01</span>
                </div>
                <div className="value-card-bottom">
                  <h3 className="type-h3-card">Calm over clutter</h3>
                  <p className="type-body-17 value-desc">
                    Fewer screens, fewer numbers. Every feature has to earn its place.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="value-card value-card--lime">
                <div className="value-card-top">
                  <span className="value-icon-chip value-icon-chip--dark">
                    <ShieldIcon size={20} />
                  </span>
                  <span className="value-num value-num--dark">02</span>
                </div>
                <div className="value-card-bottom">
                  <h3 className="type-h3-card">Privacy first</h3>
                  <p className="type-body-17 value-desc">
                    Your data is yours — encrypted, never sold, deletable in one tap.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="value-card value-card--dark">
                <div className="value-dark-glow" aria-hidden="true" />
                <div className="value-card-top">
                  <span className="value-icon-chip value-icon-chip--lime">
                    <FlameIcon size={20} />
                  </span>
                  <span className="value-num">03</span>
                </div>
                <div className="value-card-bottom">
                  <h3 className="type-h3-card">Small steps win</h3>
                  <p className="type-body-17 value-desc value-desc--light">
                    We design for the next ten minutes, not the next ten kilos.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="about-team-section">
        <div className="container">
          <Reveal>
            <div className="about-team-header">
              <div className="about-title-wrap">
                <CharReveal text="Team" className="type-display-150" />
                <span className="about-count-badge">24</span>
              </div>
              <p className="type-body-18 about-team-sub">
                Designers, engineers and certified coaches — working remotely across nine countries.
              </p>
            </div>
          </Reveal>

          <div className="about-team-grid">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 70}>
                <div className="team-card">
                  <img src={member.image} alt={member.name} className="team-card-img" loading="lazy" />
                  <div className="team-card-bar">
                    <strong>{member.name}</strong>
                    <span>{member.role}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  )
}

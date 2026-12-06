import React from 'react'
import { FEATURED_STORY, SIDE_STORIES, STORY_STATS } from '../data/stories'
import { StarIcon } from './Icons'
import { CharReveal, CountUp, Reveal } from './Reveal'
import './StoriesSection.css'

export const StoriesSection: React.FC = () => {
  return (
    <section className="stories-section">
      <div className="container">
        <Reveal>
          <div className="stories-header">
            <div className="stories-title-wrap">
              <CharReveal text="Stories" className="type-display-150 stories-title" />
              <span className="stories-rating-badge">4.9</span>
            </div>
            <p className="type-body-18 stories-sub">
              Loved by 180,000 people who wanted calmer, healthier days — and got them.
            </p>
          </div>
        </Reveal>

        <div className="stories-grid">
          <Reveal className="story-featured-wrap">
            <div className="story-featured-card">
              <img
                src={FEATURED_STORY.image}
                alt={FEATURED_STORY.name}
                className="story-featured-img"
                loading="lazy"
              />
              <div className="story-featured-scrim" />
              <div className="story-featured-content">
                <div className="story-stars-lime" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} size={16} />
                  ))}
                </div>
                <blockquote className="type-h3-card story-featured-quote">
                  {FEATURED_STORY.quote}
                </blockquote>
                <p className="story-author-meta">
                  {FEATURED_STORY.name} · {FEATURED_STORY.role} · {FEATURED_STORY.duration}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="stories-side-stack">
            {SIDE_STORIES.map((story, index) => (
              <Reveal key={story.name} delay={index * 90}>
                <div className="story-glass-card">
                  <div className="story-stars-lime" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} size={16} />
                    ))}
                  </div>
                  <blockquote className="type-h4-title story-glass-quote">{story.quote}</blockquote>
                  <div className="story-glass-author">
                    {story.image && (
                      <img
                        src={story.image}
                        alt={story.name}
                        className="story-glass-avatar"
                        loading="lazy"
                      />
                    )}
                    <div>
                      <div className="story-glass-name">{story.name}</div>
                      <div className="story-author-meta">
                        {story.role} · {story.duration}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={100}>
          <div className="stories-stats-bar">
            {STORY_STATS.map((stat) => (
              <div key={stat.label} className="story-stat-cell">
                <div className="type-stat-digit story-stat-num">
                  <CountUp
                    target={stat.num}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                </div>
                <p className="type-body-15 story-stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

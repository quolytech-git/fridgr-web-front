import React, { useMemo, useState } from 'react'
import { ASSETS } from '../data/assets'
import { FAQ_CATEGORIES, FAQ_ITEMS, FaqCategory } from '../data/faq'
import { FaqAccordionList } from '../components/FaqAccordion'
import { SearchIcon } from '../components/Icons'
import { PillButton } from '../components/PillButton'
import { CharReveal, Reveal } from '../components/Reveal'
import './FaqPage.css'

export const FaqPage: React.FC = () => {
  const [query, setQuery] = useState('')
  const [activeCat, setActiveCat] = useState<FaqCategory>('All questions')

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase()
    return FAQ_ITEMS.filter((item) => {
      const catMatch = activeCat === 'All questions' || item.category === activeCat
      const textMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      return catMatch && textMatch
    })
  }, [query, activeCat])

  return (
    <div className="faq-page">
      <section className="faq-page-hero">
        <div className="faq-page-glow" aria-hidden="true" />
        <div className="container">
          <Reveal immediate>
            <div className="faq-page-head">
              <CharReveal
                text="Questions, answered."
                as="h1"
                className="type-display-150 faq-page-title"
                immediate
                startDelay={300}
              />

              <div className="faq-page-head-right">
                <p className="type-body-18 faq-page-sub">
                  Everything about fridge scanning, expiry reminders, allergies, AI limits, and
                  billing — in plain words.
                </p>

                <div className="faq-search-box">
                  <input
                    id="faq-search"
                    name="search"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search questions"
                    aria-label="Search frequently asked questions"
                  />
                  {query ? (
                    <button
                      type="button"
                      className="faq-clear-btn"
                      onClick={() => setQuery('')}
                    >
                      Clear
                    </button>
                  ) : (
                    <span className="faq-search-circle" aria-hidden="true">
                      <SearchIcon size={17} />
                    </span>
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          <div className="faq-body-grid">
            <Reveal delay={60} immediate>
              <aside className="faq-category-sidebar" role="tablist" aria-label="FAQ categories">
                {FAQ_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={activeCat === cat}
                    className={`faq-cat-pill ${activeCat === cat ? 'is-active' : ''}`}
                    onClick={() => setActiveCat(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </aside>
            </Reveal>

            <Reveal delay={100} immediate>
              <div className="faq-page-list-wrap">
                {filteredItems.length > 0 ? (
                  <FaqAccordionList
                    key={`${activeCat}-${query}`}
                    items={filteredItems}
                    defaultOpenId={filteredItems[0].id}
                  />
                ) : (
                  <div className="faq-empty">
                    <p className="type-body-18">
                      No questions match — try another word or write to us below.
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="faq-support-section">
        <div className="container">
          <Reveal>
            <div className="faq-support-card">
              <div className="faq-support-glow" aria-hidden="true" />
              <div className="faq-support-copy">
                <h2 className="type-h3-upclose faq-support-title">Still have a question?</h2>
                <p className="type-body-18 faq-support-sub">
                  Real people from our team reply within a day — usually much faster.
                </p>
                <div className="faq-support-ctas">
                  <PillButton label="Write to us" href="mailto:hello@peridot.app" variant="lime" />
                  <PillButton
                    label="Join the community"
                    href="https://instagram.com/"
                    variant="glass"
                  />
                </div>
              </div>

              <div className="faq-support-status">
                <img
                  src={ASSETS.waitlistAvatars}
                  alt="Peridot support team"
                  className="support-avatars-img"
                />
                <div className="support-meta-col">
                  <div className="support-team-label">Support team</div>
                  <div className="support-status-pill">
                    <span className="support-dot" />
                    <span>Online now · avg. reply 2 h</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

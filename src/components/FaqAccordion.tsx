import React, { useState } from 'react'
import { FAQ_ITEMS, FaqItem } from '../data/faq'
import { MinusIcon, PlusIcon } from './Icons'
import { PillButton } from './PillButton'
import { CharReveal, Reveal } from './Reveal'
import './FaqAccordion.css'

export const FaqAccordionList: React.FC<{ items: FaqItem[]; defaultOpenId?: number | null }> = ({
  items,
  defaultOpenId = null,
}) => {
  const initialId = defaultOpenId !== null ? defaultOpenId : items[0]?.id ?? null
  const [openIds, setOpenIds] = useState<number[]>(initialId !== null ? [initialId] : [])

  const toggleItem = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <div className="faq-list">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id)
        return (
          <div key={item.id} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
            <button
              type="button"
              className="faq-item-trigger"
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
            >
              <span className="type-h4-title faq-question">{item.question}</span>
              <span className="faq-toggle-chip" aria-hidden="true">
                {isOpen ? <MinusIcon size={18} /> : <PlusIcon size={18} />}
              </span>
            </button>
            <div className="faq-answer-collapse" aria-hidden={!isOpen}>
              <div className="faq-answer-inner">
                <p className="type-body-17 faq-answer-text">{item.answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export const FaqHomeSection: React.FC = () => {
  const homeQuestions = FAQ_ITEMS.slice(0, 6)

  return (
    <section className="faq-home-section">
      <div className="container">
        <div className="faq-home-layout">
          <div className="faq-home-rail">
            <Reveal>
              <CharReveal text="FAQ" className="type-display-150 faq-home-title" />
              <p className="type-body-18 faq-home-sub">
                Can’t find your answer? Write to us — real people reply within a day.
              </p>
              <PillButton label="Contact us" to="/faq" variant="dark" />
            </Reveal>
          </div>

          <Reveal delay={60}>
            <FaqAccordionList items={homeQuestions} defaultOpenId={1} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

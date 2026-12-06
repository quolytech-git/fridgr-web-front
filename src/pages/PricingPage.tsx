import React from 'react'
import { COMPARE_ROWS } from '../data/compare'
import { FaqHomeSection } from '../components/FaqAccordion'
import { FinalCTA } from '../components/FinalCTA'
import { CheckIcon } from '../components/Icons'
import { PricingSection } from '../components/PricingSection'
import { CharReveal, Reveal } from '../components/Reveal'
import './PricingPage.css'

const renderCompareCell = (val: boolean | string) => {
  if (val === true) {
    return (
      <span className="compare-check-circle" aria-label="Included">
        <CheckIcon size={13} />
      </span>
    )
  }
  if (val === false) {
    return <span className="compare-dash">—</span>
  }
  return <span className="compare-text-val">{val}</span>
}

export const PricingPage: React.FC = () => {
  return (
    <div className="pricing-page">
      <PricingSection mode="page" />

      <section className="compare-section">
        <div className="container">
          <Reveal>
            <div className="compare-header">
              <CharReveal text="Compare" className="type-display-150" />
              <p className="type-body-18 compare-sub">
                Everything in one table — so you can pick in ten seconds.
              </p>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="compare-matrix-wrap">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th scope="col">Feature</th>
                    <th scope="col">Free</th>
                    <th scope="col" className="is-plus-col">
                      FRIDGR Premium
                    </th>
                    <th scope="col">Annual</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <th scope="row">{row.feature}</th>
                      <td>{renderCompareCell(row.free)}</td>
                      <td className="is-plus-col">{renderCompareCell(row.plus)}</td>
                      <td>{renderCompareCell(row.family)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqHomeSection />
      <FinalCTA />
    </div>
  )
}

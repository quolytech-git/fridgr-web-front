import React from 'react'
import { ASSETS } from '../data/assets'
import { PillButton } from '../components/PillButton'
import { Reveal } from '../components/Reveal'
import './NotFoundPage.css'

export const NotFoundPage: React.FC = () => {
  return (
    <section className="notfound-page">
      <div className="container notfound-container">
        <Reveal immediate>
          <div className="notfound-numerals">404</div>
          <h1 className="type-h3-upclose notfound-title">This page took a rest day.</h1>
          <p className="type-body-18 notfound-sub">
            The link may be broken or the page has moved. Everything else is right where you left
            it.
          </p>
          <div className="notfound-ctas">
            <PillButton label="Back to home" to="/" variant="dark" />
            <PillButton label="Read the blog" to="/blog" variant="light" />
          </div>
          <div className="notfound-image-card">
            <img src={ASSETS.blogMind} alt="Calm lifestyle moment" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

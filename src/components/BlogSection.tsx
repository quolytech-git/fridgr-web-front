import React from 'react'
import { Link } from 'react-router-dom'
import { BLOG_POSTS } from '../data/blog'
import { ArrowRightIcon, PillButton } from './PillButton'
import { CharReveal, Reveal } from './Reveal'
import './BlogSection.css'

export const BlogSection: React.FC = () => {
  const featured = BLOG_POSTS[0]
  const sidePosts = BLOG_POSTS.slice(1, 3)

  return (
    <section className="blog-home-section">
      <div className="container">
        <Reveal>
          <div className="blog-home-header">
            <div className="blog-home-title-wrap">
              <CharReveal text="Blog" className="type-display-150" />
              <span className="blog-home-badge">24</span>
            </div>
            <PillButton label="All articles" to="/blog" variant="outline" />
          </div>
        </Reveal>

        <div className="blog-home-grid">
          <Reveal>
            <Link to={`/blog/${featured.slug}`} className="blog-featured-tile">
              <img
                src={featured.cover}
                alt={featured.title}
                className="blog-featured-img"
                loading="lazy"
              />
              <div className="blog-featured-scrim" />
              <div className="blog-featured-top">
                <span className="blog-glass-tag">{featured.category}</span>
              </div>
              <div className="blog-featured-bottom">
                <h3 className="type-h3-upclose blog-featured-title">{featured.title}</h3>
                <div className="blog-tile-footer">
                  <span className="blog-tile-meta-light">
                    {featured.date} · {featured.readTime}
                  </span>
                  <span className="blog-circle-arrow blog-circle-arrow--lime" aria-hidden="true">
                    <span className="blog-arrow-rot">
                      <ArrowRightIcon size={20} />
                    </span>
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>

          <div className="blog-side-stack">
            {sidePosts.map((post, idx) => (
              <Reveal key={post.slug} delay={(idx + 1) * 80}>
                <Link to={`/blog/${post.slug}`} className="blog-side-card">
                  <div className="blog-side-thumb">
                    <img src={post.cover} alt={post.title} loading="lazy" />
                  </div>
                  <div className="blog-side-body">
                    <span className="blog-mint-tag">{post.category}</span>
                    <h3 className="type-h4-title blog-side-title">{post.title}</h3>
                    <div className="blog-tile-footer">
                      <span className="blog-tile-meta-dark">
                        {post.date} · {post.readTime}
                      </span>
                      <span className="blog-circle-arrow blog-circle-arrow--dark" aria-hidden="true">
                        <span className="blog-arrow-rot">
                          <ArrowRightIcon size={18} />
                        </span>
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

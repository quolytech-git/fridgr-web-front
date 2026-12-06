import React from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { BLOG_CATEGORIES, BLOG_POSTS, BlogCategory } from '../data/blog'
import { ArrowRightIcon, PillButton } from '../components/PillButton'
import { CharReveal, Reveal } from '../components/Reveal'
import { WaitlistSection } from '../components/WaitlistSection'
import './BlogPage.css'

export const BlogPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const rawCategory = searchParams.get('category') || 'All'
  const activeCategory: BlogCategory = BLOG_CATEGORIES.includes(rawCategory as BlogCategory)
    ? (rawCategory as BlogCategory)
    : 'All'

  const featuredPost = BLOG_POSTS[0]
  const gridPosts =
    activeCategory === 'All'
      ? BLOG_POSTS.filter((p) => !p.featured)
      : BLOG_POSTS.filter((p) => p.category === activeCategory)

  const handleCategoryClick = (cat: BlogCategory) => {
    if (cat === 'All') {
      setSearchParams({})
    } else {
      setSearchParams({ category: cat })
    }
  }

  return (
    <div className="blog-page">
      <section className="blog-page-hero">
        <div className="blog-page-glow" aria-hidden="true" />
        <div className="container">
          <Reveal immediate>
            <div className="blog-page-header">
              <div className="blog-title-wrap">
                <CharReveal text="Blog" as="h1" className="type-display-150" immediate startDelay={300} />
                <span className="blog-count-badge">07</span>
              </div>
              <p className="type-body-18 blog-page-sub">
                Short, practical reads on sleep, habits, food and calm — written with our coaches.
              </p>
            </div>
          </Reveal>

          <Reveal delay={60} immediate>
            <div className="blog-filter-pills" role="tablist" aria-label="Blog categories">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`blog-filter-pill ${activeCategory === cat ? 'is-active' : ''}`}
                  onClick={() => handleCategoryClick(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Featured Split Card (shown on All) */}
          {activeCategory === 'All' && (
            <Reveal delay={90} immediate>
              <div className="blog-featured-split">
                <Link to={`/blog/${featuredPost.slug}`} className="blog-featured-media">
                  <img src={featuredPost.cover} alt={featuredPost.title} />
                  <span className="blog-featured-badge">Featured</span>
                </Link>

                <div className="blog-featured-panel">
                  <div className="blog-featured-panel-top">
                    <span className="blog-mint-tag">{featuredPost.category}</span>
                    <Link to={`/blog/${featuredPost.slug}`}>
                      <h2 className="type-h3-upclose blog-featured-heading">
                        {featuredPost.title}
                      </h2>
                    </Link>
                    <p className="type-body-18 blog-featured-excerpt">{featuredPost.excerpt}</p>
                  </div>

                  <div className="blog-featured-panel-foot">
                    <div className="blog-author-row">
                      <img
                        src={featuredPost.author.avatar}
                        alt={featuredPost.author.name}
                        className="blog-author-avatar"
                      />
                      <div>
                        <strong>{featuredPost.author.name}</strong>
                        <span>
                          {featuredPost.date} · {featuredPost.readTime}
                        </span>
                      </div>
                    </div>
                    <PillButton label="Read" to={`/blog/${featuredPost.slug}`} variant="dark" />
                  </div>
                </div>
              </div>
            </Reveal>
          )}

          {/* Grid */}
          {gridPosts.length > 0 ? (
            <div className="blog-page-grid">
              {gridPosts.map((post, idx) => (
                <Reveal key={post.slug} delay={idx * 60}>
                  <Link to={`/blog/${post.slug}`} className="blog-grid-card">
                    <div className="blog-grid-thumb">
                      <img src={post.cover} alt={post.title} loading="lazy" />
                    </div>
                    <div className="blog-grid-body">
                      <span className="blog-mint-tag">{post.category}</span>
                      <h3 className="type-h4-title blog-grid-title">{post.title}</h3>
                      <div className="blog-grid-foot">
                        <span className="blog-grid-meta">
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
          ) : (
            <div className="blog-empty-state">
              <p className="type-body-18">No posts in this category yet — try another one.</p>
            </div>
          )}
        </div>
      </section>

      <WaitlistSection />
    </div>
  )
}

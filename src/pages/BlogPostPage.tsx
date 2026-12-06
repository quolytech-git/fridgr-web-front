import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { BLOG_POSTS } from '../data/blog'
import { ArrowRightIcon, PillButton } from '../components/PillButton'
import { Reveal } from '../components/Reveal'
import { WaitlistSection } from '../components/WaitlistSection'
import { NotFoundPage } from './NotFoundPage'
import './BlogPostPage.css'

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const post = BLOG_POSTS.find((p) => p.slug === slug)

  if (!post) {
    return <NotFoundPage />
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2)

  return (
    <article className="article-page">
      <div className="article-glow" aria-hidden="true" />
      <div className="container">
        <Reveal immediate>
          <header className="article-header">
            <span className="blog-mint-tag">{post.category}</span>
            <h1 className="article-title">{post.title}</h1>
            <div className="article-author-meta">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="article-author-avatar"
              />
              <span>
                <strong>{post.author.name}</strong> · {post.author.role}
              </span>
              <span className="article-meta-sep">·</span>
              <span>
                {post.date} · {post.readTime}
              </span>
            </div>
          </header>
        </Reveal>

        <Reveal delay={70} immediate>
          <div className="article-cover-wrap">
            <img src={post.cover} alt={post.title} className="article-cover-img" />
          </div>
        </Reveal>

        <div className="article-prose">
          {post.blocks.map((block, index) => {
            if (block.type === 'h2') {
              return (
                <h2 key={index} className="article-h2">
                  {block.text}
                </h2>
              )
            }
            if (block.type === 'quote') {
              return (
                <blockquote key={index} className="article-blockquote">
                  {block.text}
                </blockquote>
              )
            }
            if (block.type === 'image') {
              return (
                <figure key={index} className="article-inline-figure">
                  <img src={block.src} alt={block.alt} loading="lazy" />
                </figure>
              )
            }
            if (block.type === 'list') {
              return (
                <ul key={index} className="article-list">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )
            }
            return (
              <p key={index} className="article-p">
                {block.text}
              </p>
            )
          })}
        </div>

        {/* Keep reading */}
        <section className="keep-reading-section">
          <div className="keep-reading-header">
            <h2 className="type-h3-upclose">Keep reading</h2>
            <PillButton label="All articles" to="/blog" variant="outline" />
          </div>

          <div className="keep-reading-grid">
            {related.map((item) => (
              <Link key={item.slug} to={`/blog/${item.slug}`} className="blog-grid-card">
                <div className="blog-grid-thumb">
                  <img src={item.cover} alt={item.title} loading="lazy" />
                </div>
                <div className="blog-grid-body">
                  <span className="blog-mint-tag">{item.category}</span>
                  <h3 className="type-h4-title blog-grid-title">{item.title}</h3>
                  <div className="blog-grid-foot">
                    <span className="blog-grid-meta">
                      {item.date} · {item.readTime}
                    </span>
                    <span className="blog-circle-arrow blog-circle-arrow--dark" aria-hidden="true">
                      <span className="blog-arrow-rot">
                        <ArrowRightIcon size={18} />
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <WaitlistSection />
    </article>
  )
}

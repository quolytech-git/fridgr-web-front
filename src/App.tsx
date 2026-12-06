import React, { useLayoutEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { BLOG_POSTS } from './data/blog'
import { AboutPage } from './pages/AboutPage'
import { AiAllergyPage } from './pages/AiAllergyPage'
import { BlogPage } from './pages/BlogPage'
import { BlogPostPage } from './pages/BlogPostPage'
import { CommunityPage } from './pages/CommunityPage'
import { CookiePolicyPage } from './pages/CookiePolicyPage'
import { DeleteAccountPage } from './pages/DeleteAccountPage'
import { FaqPage } from './pages/FaqPage'
import { FeaturesPage } from './pages/FeaturesPage'
import { HomePage } from './pages/HomePage'
import { LegalNoticePage } from './pages/LegalNoticePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PricingPage } from './pages/PricingPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { SupportPage } from './pages/SupportPage'
import { TermsPage } from './pages/TermsPage'

const RouteMetaController: React.FC = () => {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
    }

    if (pathname.startsWith('/blog/')) {
      const slug = pathname.replace('/blog/', '')
      const post = BLOG_POSTS.find((p) => p.slug === slug)
      document.title = post
        ? `${post.title} — FRIDGR`
        : 'FRIDGR — Cook with what’s in your fridge, waste less'
      return
    }

    const titles: Record<string, string> = {
      '/': 'FRIDGR — Cook with what’s in your fridge, waste less',
      '/home-02': 'FRIDGR — Cook with what’s in your fridge, waste less',
      '/home-03': 'FRIDGR — Cook with what’s in your fridge, waste less',
      '/features': 'Features — FRIDGR',
      '/about': 'About — FRIDGR',
      '/pricing': 'Pricing — FRIDGR',
      '/blog': 'Blog — FRIDGR',
      '/faq': 'FAQ — FRIDGR',
      '/privacy': 'Privacy Policy — FRIDGR',
      '/terms': 'Terms of Use — FRIDGR',
      '/support': 'Support — FRIDGR',
      '/delete-account': 'Delete Account — FRIDGR',
      '/community': 'Community Guidelines — FRIDGR',
      '/legal': 'Legal Notice — FRIDGR',
      '/cookies': 'Cookie Policy — FRIDGR',
      '/ai-and-allergies': 'AI & Allergy Notice — FRIDGR',
      '/404': '404 — FRIDGR',
    }

    document.title = titles[pathname] || '404 — FRIDGR'
  }, [pathname, hash])

  return null
}

export const App: React.FC = () => {
  const { pathname } = useLocation()

  const knownExactRoutes = [
    '/',
    '/home-02',
    '/home-03',
    '/features',
    '/about',
    '/pricing',
    '/blog',
    '/faq',
    '/privacy',
    '/terms',
    '/support',
    '/delete-account',
    '/community',
    '/legal',
    '/cookies',
    '/ai-and-allergies',
  ]
  const isKnownBlogSlug =
    pathname.startsWith('/blog/') &&
    BLOG_POSTS.some((p) => p.slug === pathname.replace('/blog/', ''))
  const is404 = !knownExactRoutes.includes(pathname) && !isKnownBlogSlug

  return (
    <div className="page-shell">
      <RouteMetaController />
      <Navbar />
      <main className="page-content-layer" key={pathname}>
        <Routes>
          <Route path="/" element={<HomePage variant="01" />} />
          <Route path="/home-02" element={<HomePage variant="02" />} />
          <Route path="/home-03" element={<HomePage variant="03" />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/delete-account" element={<DeleteAccountPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/legal" element={<LegalNoticePage />} />
          <Route path="/cookies" element={<CookiePolicyPage />} />
          <Route path="/ai-and-allergies" element={<AiAllergyPage />} />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer minimal={is404} />
    </div>
  )
}

export default App

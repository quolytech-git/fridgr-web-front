import React, { useEffect, useRef, useState } from 'react'
import { ASSETS } from '../data/assets'
import { SparkleIcon } from './Icons'
import './StatementBanner.css'

type Token =
  | { kind: 'char'; ch: string; muted: boolean }
  | { kind: 'space' }
  | { kind: 'br' }
  | { kind: 'pill'; id: 'food' | 'sparkle' | 'man' }

const TOKENS: Token[] = [
  ...Array.from('Cook with what’s').map((ch): Token =>
    ch === ' ' ? { kind: 'space' } : { kind: 'char', ch, muted: false }
  ),
  { kind: 'space' },
  { kind: 'pill', id: 'food' },
  { kind: 'space' },
  ...Array.from('in your fridge,').map((ch): Token =>
    ch === ' ' ? { kind: 'space' } : { kind: 'char', ch, muted: false }
  ),
  { kind: 'space' },
  ...Array.from('waste less, guided by').map((ch): Token =>
    ch === ' ' ? { kind: 'space' } : { kind: 'char', ch, muted: false }
  ),
  { kind: 'space' },
  { kind: 'pill', id: 'sparkle' },
  { kind: 'space' },
  ...Array.from('AI').map((ch): Token => ({ kind: 'char', ch, muted: true })),
  { kind: 'space' },
  ...Array.from('recipes for your').map((ch): Token =>
    ch === ' ' ? { kind: 'space' } : { kind: 'char', ch, muted: true }
  ),
  { kind: 'space' },
  { kind: 'pill', id: 'man' },
  { kind: 'space' },
  ...Array.from('kitchen.').map((ch): Token => ({ kind: 'char', ch, muted: true })),
]

// Group characters into words so line breaks never split inside a word
type RenderGroup =
  | { type: 'word'; items: { token: Extract<Token, { kind: 'char' }>; animIdx: number }[] }
  | { type: 'space' }
  | { type: 'pill'; id: 'food' | 'sparkle' | 'man'; animIdx: number }

const GROUPS: RenderGroup[] = []
let animCounter = 0
let currentWord: { token: Extract<Token, { kind: 'char' }>; animIdx: number }[] = []

const flushWord = () => {
  if (currentWord.length > 0) {
    GROUPS.push({ type: 'word', items: currentWord })
    currentWord = []
  }
}

TOKENS.forEach((tk) => {
  if (tk.kind === 'space') {
    flushWord()
    GROUPS.push({ type: 'space' })
  } else if (tk.kind === 'pill') {
    flushWord()
    GROUPS.push({ type: 'pill', id: tk.id, animIdx: animCounter++ })
  } else if (tk.kind === 'char') {
    currentWord.push({ token: tk, animIdx: animCounter++ })
  }
})
flushWord()

const TOTAL_TOKENS = animCounter

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3)

export const StatementBanner: React.FC = () => {
  const containerRef = useRef<HTMLParagraphElement>(null)
  const [progress, setProgress] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => {
      setReducedMotion(mq.matches)
      if (mq.matches) {
        setProgress(1)
      }
    }
    syncMotion()

    let rafId = 0
    const updateProgress = () => {
      rafId = 0
      if (mq.matches) {
        setProgress(1)
        return
      }
      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const isMobile = window.innerWidth < 810
      const startY = (isMobile ? 0.9 : 0.85) * window.innerHeight
      const endY = (isMobile ? 0.45 : 0.4) * window.innerHeight
      const scrollSpan = Math.max(1, startY - (endY - rect.height))
      const p = clamp01((startY - rect.top) / scrollSpan)
      setProgress(p)
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    mq.addEventListener('change', syncMotion)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      mq.removeEventListener('change', syncMotion)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  const getCharOpacity = (idx: number) => {
    if (reducedMotion) return 1
    const threshold = (idx / TOTAL_TOKENS) * 0.94
    const tc = clamp01((progress - threshold) / 0.06)
    return 0.12 + 0.88 * tc
  }

  const getPillProgress = (idx: number) => {
    if (reducedMotion) return 1
    const threshold = (idx / TOTAL_TOKENS) * 0.94
    return easeOutCubic(clamp01((progress - threshold) / 0.08))
  }

  return (
    <section className="statement-section">
      <div className="container">
        <p ref={containerRef} className="type-statement statement-text">
          {GROUPS.map((group, gIdx) => {
            if (group.type === 'space') {
              return ' '
            }
            if (group.type === 'word') {
              return (
                <span key={gIdx} className="scrub-word">
                  {group.items.map(({ token, animIdx }) => (
                    <span
                      key={animIdx}
                      className={`scrub-char ${token.muted ? 'is-muted-tone' : ''}`}
                      style={{ opacity: getCharOpacity(animIdx) }}
                    >
                      {token.ch}
                    </span>
                  ))}
                </span>
              )
            }

            const tp = getPillProgress(group.animIdx)
            const fullEm = group.id === 'sparkle' ? 1.38 : 1.78
            const wStyle = `${fullEm}em`

            return (
              <span
                key={gIdx}
                className={`scrub-pill ${group.id === 'sparkle' ? 'scrub-pill--sparkle' : 'scrub-pill--photo'}`}
                style={{
                  width: wStyle,
                  minWidth: wStyle,
                  opacity: 0.12 + 0.88 * tp,
                  transform: `translateY(-0.06em) scale(${(0.65 + 0.35 * tp).toFixed(3)})`,
                }}
                aria-hidden="true"
              >
                {group.id === 'food' && <img src={ASSETS.kiwiBowlPill} alt="" />}
                {group.id === 'man' && <img src={ASSETS.heroRightRunner} alt="" />}
                {group.id === 'sparkle' && (
                  <span
                    className="scrub-pill-sparkle-rot"
                    style={{ transform: `rotate(${(90 * tp).toFixed(1)}deg)` }}
                  >
                    <SparkleIcon size={26} />
                  </span>
                )}
              </span>
            )
          })}
        </p>
      </div>
    </section>
  )
}

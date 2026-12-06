import React, { useEffect, useRef, useState } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const isReachedByScroll = (el: HTMLElement, rootMarginBottom = 40) => {
  const vh = window.innerHeight || document.documentElement.clientHeight
  return el.getBoundingClientRect().top <= vh + rootMarginBottom
}

/**
 * Shared scroll/mount visibility hook so Reveal, CharReveal, and CountUp
 * stay synchronized without missed triggers or reduced-motion glitches.
 */
function useRevealTrigger(
  ref: React.RefObject<HTMLElement | null>,
  immediate: boolean,
  delay = 0
): boolean {
  const [visible, setVisible] = useState(() => prefersReducedMotion())

  useEffect(() => {
    if (visible) return

    if (immediate) {
      let raf1 = 0
      let raf2 = 0
      let timer: number | null = null
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          if (delay > 0) {
            timer = window.setTimeout(() => setVisible(true), delay)
          } else {
            setVisible(true)
          }
        })
      })
      return () => {
        cancelAnimationFrame(raf1)
        cancelAnimationFrame(raf2)
        if (timer !== null) window.clearTimeout(timer)
      }
    }

    const node = ref.current
    if (!node) return

    if (isReachedByScroll(node)) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 40) {
            setVisible(true)
            observer.disconnect()
            break
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 40px 0px' }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [ref, immediate, delay, visible])

  return visible
}

interface RevealProps {
  children: React.ReactNode
  delay?: number
  className?: string
  immediate?: boolean
  variant?: 'blur' | 'bento' | 'rise'
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  className = '',
  immediate = false,
  variant = 'blur',
}) => {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useRevealTrigger(ref, immediate, delay)

  return (
    <div
      ref={ref}
      className={`reveal-${variant} ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

interface CharRevealProps {
  text: string
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'span'
  charDelay?: number
  startDelay?: number
  immediate?: boolean
}

/**
 * Splits text into word wrappers and per-character spans that reveal with
 * Framer's blur + translateY -> crisp ease-[0.22,1,0.36,1] wave.
 */
export const CharReveal: React.FC<CharRevealProps> = ({
  text,
  className = '',
  as: Tag = 'h2',
  charDelay = 28,
  startDelay = 0,
  immediate = false,
}) => {
  const ref = useRef<HTMLElement>(null)
  const visible = useRevealTrigger(ref, immediate)

  let charIndex = 0
  const words = text.split(' ')

  return (
    <Tag
      ref={ref as React.RefObject<HTMLHeadingElement>}
      className={`char-reveal-root ${visible ? 'is-visible' : ''} ${className}`.trim()}
      aria-label={text}
    >
      {words.map((word, wIdx) => (
        <React.Fragment key={wIdx}>
          <span className="char-reveal-word" aria-hidden="true">
            {Array.from(word).map((ch, cIdx) => {
              const delayMs = startDelay + charIndex * charDelay
              charIndex += 1
              return (
                <span
                  key={cIdx}
                  className="char-reveal-glyph"
                  style={{ transitionDelay: `${delayMs}ms` }}
                >
                  {ch}
                </span>
              )
            })}
          </span>
          {wIdx < words.length - 1 ? (
            <span className="char-reveal-space" aria-hidden="true">
              {' '}
            </span>
          ) : null}
        </React.Fragment>
      ))}
    </Tag>
  )
}

interface CountUpProps {
  target: number
  start?: number
  suffix?: string
  prefix?: string
  decimals?: number
  duration?: number
  delay?: number
}

export const CountUp: React.FC<CountUpProps> = ({
  target,
  start = 0,
  suffix = '',
  prefix = '',
  decimals = 0,
  duration = 1400,
  delay = 0,
}) => {
  const ref = useRef<HTMLSpanElement>(null)
  const triggered = useRevealTrigger(ref, false)
  const [value, setValue] = useState(() => (prefersReducedMotion() ? target : start))

  useEffect(() => {
    if (!triggered) return
    if (prefersReducedMotion()) {
      setValue(target)
      return
    }

    let rafId = 0
    const timeoutId = window.setTimeout(() => {
      const t0 = performance.now()
      const step = (now: number) => {
        const elapsed = Math.min((now - t0) / duration, 1)
        const eased = 1 - Math.pow(1 - elapsed, 3)
        setValue(start + (target - start) * eased)
        if (elapsed < 1) {
          rafId = requestAnimationFrame(step)
        } else {
          setValue(target)
        }
      }
      rafId = requestAnimationFrame(step)
    }, delay)

    return () => {
      window.clearTimeout(timeoutId)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [triggered, target, start, duration, delay])

  const formatted = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString()

  return (
    <span ref={ref} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}

import React, { useEffect, useRef, useState } from 'react'
import { ASSETS } from '../data/assets'
import { CountUp } from './Reveal'
import {
  ActivityIcon,
  BackIcon,
  BellIcon,
  CheckIcon,
  ClockIcon,
  DotsIcon,
  DropIcon,
  FlameIcon,
  MicIcon,
  MoonIcon,
  PeridotMark,
  PlayIcon,
  SparkleIcon,
  StarIcon,
  TargetIcon,
} from './Icons'
import './PhoneMockups.css'

/* Bottom floating dark TabBar inside phone screens (5 slots w/ center lime + FAB) */
const PhoneTabBar: React.FC<{ active: 'home' | 'coach' | 'progress' }> = ({ active }) => (
  <div className="phone-tabbar" aria-hidden="true">
    <span className={`phone-tabbar__item ${active === 'home' ? 'is-active' : ''}`}>
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
        <path
          d="M3 10.5L12 3L21 10.5V20C21 20.55 20.55 21 20 21H15V14.5H9V21H4C3.45 21 3 20.55 3 20V10.5Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
      </svg>
    </span>
    <span className={`phone-tabbar__item ${active === 'progress' ? 'is-active' : ''}`}>
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
        <path d="M6 18V12M12 18V6M18 18V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
    <span className="phone-tabbar__fab">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
        <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    </span>
    <span className={`phone-tabbar__item ${active === 'coach' ? 'is-active' : ''}`}>
      <MoonIcon size={16} />
    </span>
    <span className="phone-tabbar__item">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.9" />
        <path
          d="M5 20C5 16.69 8.13 14 12 14C15.87 14 19 16.69 19 20"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    </span>
  </div>
)

export const PhoneFrame: React.FC<{
  children: React.ReactNode
  className?: string
  cropped?: boolean
}> = ({ children, className = '', cropped = false }) => (
  <div className={`phone-device ${cropped ? 'phone-device--cropped' : ''} ${className}`.trim()}>
    <div className="phone-hw-btn phone-hw-btn--left-top" />
    <div className="phone-hw-btn phone-hw-btn--left-mid" />
    <div className="phone-hw-btn phone-hw-btn--left-bot" />
    <div className="phone-hw-btn phone-hw-btn--right" />
    <div className="phone-screen">
      <div className="phone-status-bar">
        <span className="phone-time">9:41</span>
        <div className="phone-island" />
        <div className="phone-signals" aria-hidden="true">
          <span className="sig-bars">
            <i />
            <i />
            <i />
          </span>
          <span className="sig-battery" />
        </div>
      </div>
      {children}
    </div>
  </div>
)

export const HomePhoneMockup: React.FC<{ cropped?: boolean; className?: string }> = ({
  cropped = false,
  className = '',
}) => {
  const [added, setAdded] = useState(false)
  const [showWhy, setShowWhy] = useState(false)
  const [waterCount, setWaterCount] = useState(6)

  return (
    <PhoneFrame cropped={cropped} className={className}>
      <div className="phone-home-wash" />
      <div className="phone-body-pad">
        <div className="phone-home-header">
          <div className="phone-user-row">
            <img src={ASSETS.avaAvatar} alt="Ava Laurent" className="phone-user-avatar" />
            <div>
              <div className="phone-greeting">Good morning</div>
              <div className="phone-username">Ava Laurent</div>
            </div>
          </div>
          <span className="phone-icon-bell">
            <BellIcon size={33} />
          </span>
        </div>

        {/* Vitality card */}
        <div className="phone-card phone-vitality-card">
          <div className="phone-vitality-ring">
            <svg viewBox="0 0 80 80" className="vitality-svg">
              <circle cx="40" cy="40" r="32" stroke="#eef1e6" strokeWidth="7" fill="none" />
              <circle
                cx="40"
                cy="40"
                r="32"
                stroke="url(#vitalGrad)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 32 * 0.86} ${2 * Math.PI * 32}`}
                transform="rotate(-90 40 40)"
                fill="none"
              />
              <defs>
                <linearGradient id="vitalGrad" x1="0" y1="0" x2="80" y2="80">
                  <stop offset="0%" stopColor="#b7e66a" />
                  <stop offset="100%" stopColor="#f3de5c" />
                </linearGradient>
              </defs>
            </svg>
            <div className="phone-vitality-center">
              <strong>86</strong>
              <span>Vitality</span>
            </div>
          </div>

          <div className="phone-vitality-metrics">
            <div className="vital-metric-row">
              <span className="vital-chip vital-chip--cream">
                <MoonIcon size={12} />
              </span>
              <div>
                <strong>7h 42m</strong>
                <span>Sleep</span>
              </div>
            </div>
            <div className="vital-metric-row">
              <span className="vital-chip vital-chip--lime">
                <ActivityIcon size={12} />
              </span>
              <div>
                <strong>6.2k</strong>
                <span>Steps</span>
              </div>
            </div>
            <div className="vital-metric-row">
              <span className="vital-chip vital-chip--mint">
                <FlameIcon size={12} />
              </span>
              <div>
                <strong>58 ms</strong>
                <span>HRV</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dark AI insight card */}
        <div className="phone-ai-insight-card">
          <div className="phone-ai-insight-top">
            <span className="phone-ai-badge">
              <SparkleIcon size={11} />
              Peridot AI · now
            </span>
          </div>
          <p className="phone-ai-insight-text">
            {showWhy
              ? 'Finishing dinner earlier lowers resting heart rate overnight and deepens slow-wave sleep.'
              : 'A lighter dinner before 8 pm could lift tomorrow’s sleep score by 6%.'}
          </p>
          <div className="phone-ai-insight-actions">
            <button
              type="button"
              className={`phone-mini-btn phone-mini-btn--lime ${added ? 'is-done' : ''}`}
              onClick={() => setAdded((v) => !v)}
            >
              {added ? 'Added ✓' : 'Add to plan'}
            </button>
            <button
              type="button"
              className="phone-mini-btn phone-mini-btn--ghost"
              onClick={() => setShowWhy((v) => !v)}
            >
              {showWhy ? 'Back' : 'Why?'}
            </button>
          </div>
        </div>

        {/* Mini 2-col tiles */}
        <div className="phone-mini-grid">
          <button
            type="button"
            className="phone-mini-tile"
            onClick={() => setWaterCount((c) => (c >= 8 ? 5 : c + 1))}
            title="Tap to log water"
          >
            <div className="mini-tile-head">
              <span className="mini-tile-icon mini-tile-icon--butter">
                <DropIcon size={13} />
              </span>
              <span className="mini-tile-label">Water</span>
            </div>
            <div className="mini-tile-val">{waterCount} / 8</div>
            <div className="mini-tile-bar">
              <span style={{ width: `${(waterCount / 8) * 100}%`, background: '#f3de5c' }} />
            </div>
          </button>

          <div className="phone-mini-tile">
            <div className="mini-tile-head">
              <span className="mini-tile-icon mini-tile-icon--lime">
                <ActivityIcon size={13} />
              </span>
              <span className="mini-tile-label">Walk</span>
            </div>
            <div className="mini-tile-val">7,420</div>
            <div className="mini-tile-bar">
              <span style={{ width: '78%', background: '#b7e66a' }} />
            </div>
          </div>
        </div>

        {/* Up next row */}
        <div className="phone-upnext-row">
          <img src={ASSETS.limeWaterPill} alt="" className="phone-upnext-thumb" />
          <div className="phone-upnext-info">
            <span className="phone-upnext-meta">Up next · 12:30</span>
            <strong className="phone-upnext-title">Walk before lunch</strong>
          </div>
          <span className="phone-upnext-play">
            <PlayIcon size={11} />
          </span>
        </div>
      </div>
      <PhoneTabBar active="home" />
    </PhoneFrame>
  )
}

export const CoachPhoneMockup: React.FC<{ className?: string; cropped?: boolean }> = ({
  className = '',
  cropped = false,
}) => {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Walk 20 min (12:30)', done: true },
    { id: 2, text: '2 L of water (all day)', done: false },
    { id: 3, text: 'Lights out (23:00)', done: false },
  ])
  const [replyState, setReplyState] = useState<'none' | 'added' | 'lighter'>('none')

  const toggleTask = (id: number) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  return (
    <PhoneFrame cropped={cropped} className={className}>
      <div className="phone-body-pad phone-coach-pad">
        <div className="phone-coach-header">
          <span className="phone-chip-circle">
            <BackIcon size={14} />
          </span>
          <div className="phone-coach-identity">
            <span className="phone-coach-avatar">
              <SparkleIcon size={14} />
            </span>
            <div>
              <div className="phone-coach-name">Peridot AI</div>
              <div className="phone-coach-status">
                <i /> Always on
              </div>
            </div>
          </div>
          <span className="phone-chip-circle">
            <DotsIcon size={14} />
          </span>
        </div>

        <div className="phone-chat-time">Today · 08:12</div>

        <div className="chat-bubble chat-bubble--ai">
          Morning, Ava! You slept 7h 42m — 40 minutes more than usual.
        </div>

        <div className="chat-bubble chat-bubble--user">Nice. What should I focus on today?</div>

        <div className="chat-checklist-card">
          <div className="chat-checklist-title">Three small wins for today:</div>
          <div className="chat-checklist-items">
            {tasks.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`chat-check-row ${t.done ? 'is-done' : ''}`}
                onClick={() => toggleTask(t.id)}
              >
                <span className="chat-check-box">{t.done && <CheckIcon size={10} />}</span>
                <span>{t.text}</span>
              </button>
            ))}
          </div>

          <div className="chat-nested-dark">
            <p>
              {replyState === 'lighter'
                ? 'Swapped the 20 min walk for a 10 min afternoon stretch at 15:00.'
                : 'Your energy peaks around 10:00 — keep that hour for deep work.'}
            </p>
            <div className="chat-energy-bars" aria-hidden="true">
              {[28, 42, 74, 96, 65, 52, 34].map((h, idx) => (
                <span
                  key={idx}
                  style={{
                    height: `${Math.round(h * 0.28)}px`,
                    background:
                      idx === 3
                        ? 'linear-gradient(180deg, #f6e46e, #b7e66a)'
                        : 'rgba(255,255,255,0.22)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="chat-quick-replies">
          <button
            type="button"
            className="quick-chip quick-chip--lime"
            onClick={() => {
              setReplyState('added')
              setTasks((prev) => prev.map((t) => ({ ...t, done: true })))
            }}
          >
            {replyState === 'added' ? 'Added to today ✓' : 'Add all to plan'}
          </button>
          <button
            type="button"
            className="quick-chip quick-chip--white"
            onClick={() => setReplyState('lighter')}
          >
            Make it lighter
          </button>
        </div>

        <div className="phone-chat-input">
          <span>Ask anything…</span>
          <span className="phone-mic-btn">
            <MicIcon size={13} />
          </span>
        </div>
      </div>
      <PhoneTabBar active="coach" />
    </PhoneFrame>
  )
}

const PROGRESS_DATA = {
  Week: {
    heading: 'This week',
    delta: '+18%',
    pill: 'Best week yet',
    bars: [54, 68, 60, 74, 82, 98, 70],
    labels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    highlight: 5,
    tiles: [
      { label: 'Day streak', val: '24', icon: 'flame', bg: '#fbea86' },
      { label: 'Goals hit', val: '18', icon: 'target', bg: '#d9f27a' },
      { label: 'Focus time', val: '5h 20m', icon: 'clock', bg: '#c9f0c8' },
      { label: 'Active days', val: '6 / 7', icon: 'activity', bg: '#fff8d9' },
    ],
  },
  Month: {
    heading: 'This month',
    delta: '+24%',
    pill: 'Consistent',
    bars: [58, 72, 84, 92, 78, 86, 94],
    labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7'],
    highlight: 6,
    tiles: [
      { label: 'Day streak', val: '24', icon: 'flame', bg: '#fbea86' },
      { label: 'Goals hit', val: '72', icon: 'target', bg: '#d9f27a' },
      { label: 'Focus time', val: '21h 40m', icon: 'clock', bg: '#c9f0c8' },
      { label: 'Active days', val: '27 / 30', icon: 'activity', bg: '#fff8d9' },
    ],
  },
  Year: {
    heading: 'This year',
    delta: '+41%',
    pill: 'Top 5%',
    bars: [44, 52, 65, 70, 76, 85, 95],
    labels: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
    highlight: 6,
    tiles: [
      { label: 'Best streak', val: '42', icon: 'flame', bg: '#fbea86' },
      { label: 'Goals hit', val: '312', icon: 'target', bg: '#d9f27a' },
      { label: 'Focus time', val: '148h', icon: 'clock', bg: '#c9f0c8' },
      { label: 'Active days', val: '92%', icon: 'activity', bg: '#fff8d9' },
    ],
  },
} as const

export const ProgressPhoneMockup: React.FC<{ className?: string; cropped?: boolean }> = ({
  className = '',
  cropped = false,
}) => {
  const [period, setPeriod] = useState<'Week' | 'Month' | 'Year'>('Week')
  const data = PROGRESS_DATA[period]

  return (
    <PhoneFrame cropped={cropped} className={className}>
      <div className="phone-home-wash" />
      <div className="phone-body-pad">
        <div className="phone-progress-top">
          <strong className="phone-progress-title">Progress</strong>
          <span className="phone-chip-circle">
            <DotsIcon size={14} />
          </span>
        </div>
        <div className="progress-seg-control">
          {(['Week', 'Month', 'Year'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              className={`progress-seg-btn ${period === tab ? 'is-active' : ''}`}
              onClick={() => setPeriod(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="phone-card progress-chart-card">
          <div className="progress-chart-head">
            <div>
              <div className="progress-chart-label">{data.heading}</div>
              <div className="progress-chart-delta">{data.delta}</div>
            </div>
            <span className="progress-best-pill">{data.pill}</span>
          </div>

          <div className="progress-bars-grid">
            {data.bars.map((val, idx) => (
              <div key={idx} className="progress-bar-col">
                <div className="progress-bar-track">
                  <div
                    className={`progress-bar-fill ${idx === data.highlight ? 'is-peak' : ''}`}
                    style={{ height: `${val}%` }}
                  />
                </div>
                <span className="progress-bar-day">{data.labels[idx]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="progress-tiles-grid">
          {data.tiles.map((tile) => (
            <div key={tile.label} className="progress-metric-tile">
              <span className="progress-tile-chip" style={{ backgroundColor: tile.bg }}>
                {tile.icon === 'flame' && <FlameIcon size={14} />}
                {tile.icon === 'target' && <TargetIcon size={14} />}
                {tile.icon === 'clock' && <ClockIcon size={14} />}
                {tile.icon === 'activity' && <ActivityIcon size={14} />}
              </span>
              <strong className="progress-tile-val">{tile.val}</strong>
              <span className="progress-tile-lbl">{tile.label}</span>
            </div>
          ))}
        </div>
      </div>
      <PhoneTabBar active="progress" />
    </PhoneFrame>
  )
}

/* Reusable Floating UI Widgets */
export const WeeklyProgressWidget: React.FC<{ dark?: boolean; className?: string }> = ({
  dark = true,
  className = '',
}) => (
  <div className={`floating-weekly-card ${dark ? 'is-dark' : 'is-light'} ${className}`.trim()}>
    <div className="floating-weekly-head">
      <div>
        <div className="floating-weekly-sub">{dark ? 'Weekly progress' : 'This week'}</div>
        <div className="floating-weekly-num">+18%</div>
      </div>
      <span className="floating-weekly-badge">Best week yet</span>
    </div>
    <div className="floating-weekly-bars">
      {[
        { d: 'M', h: 52 },
        { d: 'T', h: 66 },
        { d: 'W', h: 58 },
        { d: 'T', h: 74 },
        { d: 'F', h: 82 },
        { d: 'S', h: 98, peak: true },
        { d: 'S', h: 70 },
      ].map((b, i) => (
        <div key={i} className="fw-col">
          <div className="fw-track">
            <div className={`fw-fill ${b.peak ? 'is-peak' : ''}`} style={{ height: `${b.h}%` }} />
          </div>
          <span>{b.d}</span>
        </div>
      ))}
    </div>
  </div>
)

export const DailyGoalBadge: React.FC<{
  percent?: number
  dark?: boolean
  className?: string
}> = ({ percent = 86, dark = false, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null)
  const [swept, setSwept] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setSwept(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.3 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const circumference = 2 * Math.PI * 19
  const dashOffset = swept ? circumference * (1 - percent / 100) : circumference

  return (
    <div ref={ref} className={`floating-goal-card ${dark ? 'is-dark' : 'is-light'} ${className}`.trim()}>
      <div className="floating-goal-ring">
        <svg viewBox="0 0 48 48">
          <circle
            cx="24"
            cy="24"
            r="19"
            stroke={dark ? 'rgba(255,255,255,0.16)' : '#eef1e6'}
            strokeWidth="5"
            fill="none"
          />
          <circle
            cx="24"
            cy="24"
            r="19"
            stroke="#d9f27a"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{
              transition: 'stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.25s',
            }}
            transform="rotate(-90 24 24)"
            fill="none"
          />
        </svg>
        <span>
          <CountUp target={percent} suffix="%" duration={1200} delay={250} />
        </span>
      </div>
      <div>
        <div className="floating-goal-title">Daily goal</div>
        <div className="floating-goal-sub">{percent}% complete</div>
      </div>
    </div>
  )
}

export const AppRatingPill: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`floating-rating-pill ${className}`.trim()}>
    <span className="rating-stars" aria-hidden="true">
      {[...Array(5)].map((_, i) => (
        <StarIcon key={i} size={13} />
      ))}
    </span>
    <strong>4.9</strong>
    <span className="rating-pill-label">App rating</span>
  </div>
)

export const NotificationToastCard: React.FC<{
  text?: string
  className?: string
}> = ({
  text = 'Nice! You hit today’s goal 2 hours early.',
  className = '',
}) => (
  <div className={`floating-toast-card ${className}`.trim()}>
    <PeridotMark size={40} darkTile />
    <div className="floating-toast-copy">
      <div className="floating-toast-head">
        <strong>Peridot</strong>
        <span>now</span>
      </div>
      <p>{text}</p>
    </div>
  </div>
)

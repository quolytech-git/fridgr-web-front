import React from 'react'
import { Link } from 'react-router-dom'
import './PillButton.css'

export type PillButtonVariant = 'dark' | 'lime' | 'light' | 'glass' | 'outline'

interface PillButtonProps {
  label: string
  to?: string
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  variant?: PillButtonVariant
  fullWidth?: boolean
  className?: string
  ariaLabel?: string
}

export const ArrowRightIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M5 12H19M12 5L19 12L12 19"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export const PillButton: React.FC<PillButtonProps> = ({
  label,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'dark',
  fullWidth = false,
  className = '',
  ariaLabel,
}) => {
  const classes = `peridot-pill-btn peridot-pill-btn--${variant} ${fullWidth ? 'peridot-pill-btn--full' : ''} ${className}`.trim()

  const content = (
    <>
      <span className="peridot-pill-btn__label">{label}</span>
      <span className="peridot-pill-btn__chip" aria-hidden="true">
        <span className="peridot-pill-btn__arrow">
          <ArrowRightIcon size={24} />
        </span>
      </span>
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} aria-label={ariaLabel || label}>
        {content}
      </Link>
    )
  }

  if (href) {
    const isExternal = href.startsWith('http')
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel || label}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={classes} aria-label={ariaLabel || label}>
      {content}
    </button>
  )
}

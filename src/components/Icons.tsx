import React, { useId } from 'react'

export const PeridotMark: React.FC<{ size?: number; darkTile?: boolean }> = ({
  size = 30,
  darkTile = false,
}) => {
  const uid = useId().replace(/:/g, '')
  const hexGradId = `peridot-hex-${uid}`

  const svgMark = (w: number, h: number, coreFill = '#f6ffe4') => (
    <svg width={w} height={h} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={hexGradId} x1="4" y1="3" x2="28" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9be870" />
          <stop offset="55%" stopColor="#c9f0c8" />
          <stop offset="100%" stopColor="#d9f27a" />
        </linearGradient>
      </defs>
      <path
        d="M14.1 2.75C15.27 2.08 16.73 2.08 17.9 2.75L26.5 7.72C27.67 8.39 28.4 9.65 28.4 11V21C28.4 22.35 27.67 23.61 26.5 24.28L17.9 29.25C16.73 29.92 15.27 29.92 14.1 29.25L5.5 24.28C4.33 23.61 3.6 22.35 3.6 21V11C3.6 9.65 4.33 8.39 5.5 7.72L14.1 2.75Z"
        fill={`url(#${hexGradId})`}
      />
      <path
        d="M15.1 9.4C15.66 9.08 16.34 9.08 16.9 9.4L21.3 11.94C21.86 12.26 22.2 12.86 22.2 13.5V18.58C22.2 19.22 21.86 19.82 21.3 20.14L16.9 22.68C16.34 23 15.66 23 15.1 22.68L10.7 20.14C10.14 19.82 9.8 19.22 9.8 18.58V13.5C9.8 12.86 10.14 12.26 10.7 11.94L15.1 9.4Z"
        fill={coreFill}
        transform="rotate(12 16 16)"
      />
    </svg>
  )

  if (!darkTile) return svgMark(size, size)

  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: 12,
        backgroundColor: '#0c110d',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      {svgMark(Math.round(size * 0.62), Math.round(size * 0.62), '#0c110d')}
    </span>
  )
}

export const CheckIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M 16 0 L 5 11 L 0 6"
      fill="transparent"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      transform="translate(4 6)"
    />
  </svg>
)

export const PlusIcon: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M 0 0 L 14 0"
      fill="transparent"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      transform="translate(5 12)"
    />
    <path
      d="M 0 0 L 0 14"
      fill="transparent"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      transform="translate(12 5)"
    />
  </svg>
)

export const MinusIcon: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M 0 0 L 14 0"
      fill="transparent"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      transform="translate(5 12)"
    />
  </svg>
)

export const SearchIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M 4.34 4.34 L 0 0"
      fill="transparent"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      transform="translate(16.66 16.66)"
    />
    <path
      d="M 0 8 C 0 3.582 3.582 0 8 0 C 12.418 0 16 3.582 16 8 C 16 12.418 12.418 16 8 16 C 3.582 16 0 12.418 0 8 Z"
      fill="transparent"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      transform="translate(3 3)"
    />
  </svg>
)

export const ChevronDownIcon: React.FC<{ size?: number; rotated?: boolean }> = ({
  size = 14,
  rotated = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    style={{
      transform: rotated ? 'rotate(180deg)' : 'rotate(0deg)',
      transition: 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
    }}
  >
    <path
      d="M 0 0 L 6 6 L 12 0"
      fill="transparent"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      transform="translate(6 9)"
    />
  </svg>
)

export const StarIcon: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2L14.9 8.6L22 9.2L16.6 13.9L18.2 21L12 17.3L5.8 21L7.4 13.9L2 9.2L9.1 8.6L12 2Z" />
  </svg>
)

export const SparkleIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M 9.019 0.816 C 9.108 0.343 9.521 0 10.002 0 C 10.484 0 10.897 0.343 10.985 0.816 L 12.036 6.374 C 12.189 7.183 12.822 7.816 13.63 7.968 L 19.188 9.019 C 19.662 9.108 20.005 9.521 20.005 10.002 C 20.005 10.484 19.662 10.897 19.188 10.985 L 13.63 12.036 C 12.822 12.189 12.189 12.822 12.036 13.63 L 10.985 19.188 C 10.897 19.662 10.484 20.005 10.002 20.005 C 9.521 20.005 9.108 19.662 9.019 19.188 L 7.968 13.63 C 7.816 12.822 7.183 12.189 6.374 12.036 L 0.816 10.985 C 0.343 10.897 0 10.484 0 10.002 C 0 9.521 0.343 9.108 0.816 9.019 L 6.374 7.968 C 7.183 7.816 7.816 7.183 7.968 6.374 Z"
      fill="transparent"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      transform="translate(1.998 1.998)"
    />
  </svg>
)

export const FlameIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M 7 0 C 7.667 2.667 9 4.833 11 6.5 C 13 8.167 14 10 14 12 C 14 15.866 10.866 19 7 19 C 3.134 19 0 15.866 0 12 C 0 10.918 0.351 9.865 1 9 C 1 10.381 2.119 11.5 3.5 11.5 C 4.881 11.5 6 10.381 6 9 C 6 7 4.5 6 4.5 4 C 4.5 2.667 5.333 1.333 7 0"
      fill="transparent"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      transform="translate(5 3)"
    />
  </svg>
)

export const ShieldIcon: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M 16 10.997 C 16 15.997 12.5 18.497 8.34 19.947 C 8.122 20.021 7.886 20.017 7.67 19.937 C 3.5 18.497 0 15.997 0 10.997 L 0 3.997 C 0 3.445 0.448 2.997 1 2.997 C 3 2.997 5.5 1.797 7.24 0.277 C 7.678 -0.097 8.322 -0.097 8.76 0.277 C 10.51 1.807 13 2.997 15 2.997 C 15.552 2.997 16 3.445 16 3.997 Z"
      fill="transparent"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      transform="translate(4 2.003)"
    />
  </svg>
)

export const BackIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M15 18L9 12L15 6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export const DotsIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="5" cy="12" r="2" />
    <circle cx="12" cy="12" r="2" />
    <circle cx="19" cy="12" r="2" />
  </svg>
)

export const BellIcon: React.FC<{ size?: number }> = ({ size = 33 }) => (
  <svg width={size} height={size} viewBox="0 0 33 33" fill="none" aria-hidden="true">
    <rect width="32.4923" height="32.4923" rx="16.2462" fill="#F3F5EE" />
    <path
      d="M12.1851 13.5385C12.1851 12.4613 12.613 11.4282 13.3747 10.6665C14.1363 9.90484 15.1694 9.47693 16.2466 9.47693C17.3238 9.47693 18.3569 9.90484 19.1185 10.6665C19.8802 11.4282 20.3081 12.4613 20.3081 13.5385C20.3081 18.2769 22.3389 19.6308 22.3389 19.6308H10.1543C10.1543 19.6308 12.1851 18.2769 12.1851 13.5385Z"
      strokeWidth="1.32923"
      strokeLinecap="round"
      strokeLinejoin="round"
      stroke="#0C110D"
    />
    <path
      d="M15.0957 22.3385C15.209 22.5445 15.3756 22.7164 15.578 22.8361C15.7804 22.9558 16.0113 23.019 16.2465 23.019C16.4816 23.019 16.7125 22.9558 16.9149 22.8361C17.1174 22.7164 17.2839 22.5445 17.3972 22.3385"
      strokeWidth="1.32923"
      strokeLinecap="round"
      strokeLinejoin="round"
      stroke="#0C110D"
    />
  </svg>
)

export const DropIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 2.69L17.66 8.35C20.78 11.47 20.78 16.53 17.66 19.65C14.54 22.77 9.46 22.77 6.34 19.65C3.22 16.53 3.22 11.47 6.34 8.35L12 2.69Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
)

export const ActivityIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M22 12H18L15 21L9 3L6 12H2"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export const MoonIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export const TargetIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
  </svg>
)

export const ClockIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
    <path d="M12 7V12L15 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

export const MicIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="9" y="2" width="6" height="12" rx="3" stroke="currentColor" strokeWidth="1.8" />
    <path d="M5 10V11A7 7 0 0 0 19 11V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M12 18V22M9 22H15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

export const PlayIcon: React.FC<{ size?: number }> = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7 4.5L20 12L7 19.5V4.5Z" />
  </svg>
)

export const UsersIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M16 21V19C16 16.79 14.21 15 12 15H6C3.79 15 2 16.79 2 19V21"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.8" />
    <path
      d="M22 21V19C22 17.13 20.72 15.56 19 15.13"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M16 3.13C17.72 3.56 19 5.13 19 7C19 8.87 17.72 10.44 16 10.87"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
)

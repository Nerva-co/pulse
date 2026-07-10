import { cn } from '@/lib/utils'

interface PulseLineProps {
  className?: string
  animated?: boolean
}

export function PulseLine({ className, animated = true }: PulseLineProps) {
  return (
    <svg
      viewBox="0 0 400 60"
      className={cn('w-full h-14', className)}
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="pulseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF4DA6" stopOpacity="0.15" />
          <stop offset="40%" stopColor="#FF4DA6" stopOpacity="0.9" />
          <stop offset="70%" stopColor="#FF4DA6" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FF4DA6" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <path
        d="M0 30 H60 L75 30 L90 10 L105 50 L120 20 L135 40 L150 30 H220 L235 30 L250 8 L265 52 L280 18 L295 42 L310 30 H400"
        fill="none"
        stroke="url(#pulseGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={animated ? { animation: 'pulse-line 2.4s ease-in-out infinite' } : undefined}
      />
      <circle cx="250" cy="8" r="3" fill="#FF4DA6" opacity="0.9">
        {animated && (
          <animate attributeName="opacity" values="0.4;1;0.4" dur="2.4s" repeatCount="indefinite" />
        )}
      </circle>
    </svg>
  )
}

import { cn } from '@/lib/utils'

interface PulseLineProps {
  className?: string
  animated?: boolean
}

export function PulseLine({ className, animated = true }: PulseLineProps) {
  return (
    <div className={cn('relative', className)}>
      <svg
        viewBox="0 0 480 80"
        className="h-16 w-full md:h-20"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="pulseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF4DA6" stopOpacity="0.05" />
            <stop offset="25%" stopColor="#FF4DA6" stopOpacity="0.55" />
            <stop offset="48%" stopColor="#FF4DA6" stopOpacity="1" />
            <stop offset="72%" stopColor="#FF4DA6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FF4DA6" stopOpacity="0.05" />
          </linearGradient>
          <filter id="pulseGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Baseline */}
        <path
          d="M0 40 H480"
          fill="none"
          stroke="#FF4DA6"
          strokeOpacity="0.08"
          strokeWidth="1"
        />

        {/* Soft glow path */}
        <path
          d="M0 40 H70 L95 40 L120 14 L145 66 L170 22 L195 54 L220 40 H300 L325 40 L350 10 L375 70 L400 18 L425 56 L450 40 H480"
          fill="none"
          stroke="#FF4DA6"
          strokeOpacity="0.2"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#pulseGlow)"
        />

        {/* Main pulse */}
        <path
          d="M0 40 H70 L95 40 L120 14 L145 66 L170 22 L195 54 L220 40 H300 L325 40 L350 10 L375 70 L400 18 L425 56 L450 40 H480"
          fill="none"
          stroke="url(#pulseGrad)"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="420"
          style={
            animated
              ? {
                  animation: 'draw-pulse 1.8s cubic-bezier(0.22, 1, 0.36, 1) both, pulse-line 2.8s ease-in-out 1.8s infinite',
                }
              : undefined
          }
        />

        <circle cx="350" cy="10" r="3.5" fill="#FF4DA6">
          {animated && (
            <>
              <animate attributeName="opacity" values="0.5;1;0.5" dur="2.8s" begin="1.8s" repeatCount="indefinite" />
              <animate attributeName="r" values="3;4.5;3" dur="2.8s" begin="1.8s" repeatCount="indefinite" />
            </>
          )}
        </circle>
        <circle cx="350" cy="10" r="8" fill="#FF4DA6" opacity="0.12">
          {animated && (
            <animate attributeName="opacity" values="0.08;0.22;0.08" dur="2.8s" begin="1.8s" repeatCount="indefinite" />
          )}
        </circle>
      </svg>
    </div>
  )
}

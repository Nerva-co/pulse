import { cn } from '@/lib/utils'

interface NeuralMarkProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
  glowing?: boolean
}

export function NeuralMark({ size = 'md', className, glowing }: NeuralMarkProps) {
  const dims = { sm: 'h-7 w-7', md: 'h-9 w-9', lg: 'h-11 w-11' }

  return (
    <div
      className={cn(
        'relative flex items-center justify-center rounded-2xl bg-nerva',
        dims[size],
        glowing && 'shadow-[var(--shadow-nerva)]',
        className,
      )}
      aria-hidden
    >
      <svg viewBox="0 0 32 32" className="h-[62%] w-[62%]" fill="none">
        <circle cx="16" cy="16" r="3.2" fill="white" />
        <circle cx="16" cy="6" r="1.6" fill="white" opacity="0.85" />
        <circle cx="16" cy="26" r="1.6" fill="white" opacity="0.85" />
        <circle cx="6" cy="16" r="1.6" fill="white" opacity="0.85" />
        <circle cx="26" cy="16" r="1.6" fill="white" opacity="0.85" />
        <circle cx="8.5" cy="8.5" r="1.2" fill="white" opacity="0.55" />
        <circle cx="23.5" cy="8.5" r="1.2" fill="white" opacity="0.55" />
        <circle cx="8.5" cy="23.5" r="1.2" fill="white" opacity="0.55" />
        <circle cx="23.5" cy="23.5" r="1.2" fill="white" opacity="0.55" />
        <path
          d="M16 12.8V7.6M16 24.4v-5.2M12.8 16H7.6M24.4 16h-5.2M13.2 13.2 9.4 9.4M18.8 13.2l3.8-3.8M13.2 18.8l-3.8 3.8M18.8 18.8l3.8 3.8"
          stroke="white"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    </div>
  )
}

export function NeuralBackdrop({ className }: { className?: string }) {
  return (
    <svg
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
      viewBox="0 0 800 320"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id="neuralStroke" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF4DA6" stopOpacity="0.08" />
          <stop offset="50%" stopColor="#FF4DA6" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FF4DA6" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <g stroke="url(#neuralStroke)" strokeWidth="1" fill="none">
        <path d="M40 80 C120 40, 200 140, 280 90 S440 20, 520 100 S680 180, 760 120" />
        <path d="M20 200 C140 160, 220 260, 340 200 S520 120, 640 190 S740 260, 790 220" />
        <path d="M80 280 C180 240, 260 300, 380 250 S560 180, 700 240" />
        <line x1="160" y1="70" x2="200" y2="180" />
        <line x1="320" y1="100" x2="360" y2="210" />
        <line x1="480" y1="60" x2="520" y2="170" />
        <line x1="600" y1="140" x2="640" y2="230" />
      </g>
      <g fill="#FF4DA6">
        <circle cx="160" cy="70" r="2.5" opacity="0.35">
          <animate attributeName="opacity" values="0.2;0.55;0.2" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="320" cy="100" r="2.5" opacity="0.3">
          <animate attributeName="opacity" values="0.15;0.5;0.15" dur="3.6s" repeatCount="indefinite" />
        </circle>
        <circle cx="480" cy="60" r="3" opacity="0.4">
          <animate attributeName="opacity" values="0.25;0.7;0.25" dur="2.8s" repeatCount="indefinite" />
        </circle>
        <circle cx="600" cy="140" r="2.5" opacity="0.3">
          <animate attributeName="opacity" values="0.2;0.55;0.2" dur="4s" repeatCount="indefinite" />
        </circle>
        <circle cx="280" cy="90" r="2" opacity="0.25" />
        <circle cx="520" cy="100" r="2" opacity="0.25" />
        <circle cx="640" cy="190" r="2" opacity="0.2" />
      </g>
    </svg>
  )
}

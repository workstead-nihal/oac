interface SnowDriftProps {
  variant?: 'left' | 'center' | 'right' | 'pill';
  className?: string;
}

/**
 * Decorative winter snow pile-up cap for top edges of cards and buttons.
 */
export default function SnowDrift({ variant = 'left', className = '' }: SnowDriftProps) {
  if (variant === 'pill') {
    return (
      <svg
        viewBox="0 0 140 16"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none select-none absolute -top-1.5 left-4 w-24 h-3 drop-shadow-[0_2px_4px_rgba(219,234,254,0.35)] ${className}`}
      >
        <path
          d="M4 12 C12 2, 28 1, 42 7 C56 1, 76 0, 92 6 C106 2, 122 3, 134 11 C118 13, 98 10, 80 12 C56 14, 28 11, 4 12 Z"
          fill="url(#snowGradPill)"
        />
        <defs>
          <linearGradient id="snowGradPill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0.7" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  const positionClass =
    variant === 'center'
      ? 'left-1/2 -translate-x-1/2 w-44 sm:w-56'
      : variant === 'right'
        ? 'right-4 sm:right-6 w-36 sm:w-48'
        : 'left-4 sm:left-6 w-40 sm:w-52';

  const d =
    variant === 'right'
      ? 'M6 16 C22 4, 46 2, 68 9 C90 1, 120 0, 144 8 C164 3, 184 5, 196 15 C172 17, 140 13, 112 16 C82 18, 44 14, 6 16 Z'
      : variant === 'center'
        ? 'M4 16 C24 3, 52 2, 76 8 C102 0, 132 1, 158 9 C176 4, 190 6, 198 15 C172 17, 136 13, 102 16 C68 18, 32 14, 4 16 Z'
        : 'M4 15 C18 2, 44 1, 66 8 C88 2, 114 0, 138 7 C158 3, 182 5, 194 15 C166 17, 130 13, 96 15 C64 17, 30 14, 4 15 Z';

  return (
    <svg
      viewBox="0 0 200 18"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none absolute -top-2 h-3.5 drop-shadow-[0_2px_6px_rgba(219,234,254,0.3)] ${positionClass} ${className}`}
    >
      <path d={d} fill="url(#snowGradCard)" />
      <defs>
        <linearGradient id="snowGradCard" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="65%" stopColor="#E2E8F0" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#A7F3D0" stopOpacity="0.35" />
        </linearGradient>
      </defs>
    </svg>
  );
}

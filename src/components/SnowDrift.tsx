import { useEffect, useId, useMemo, useState } from 'react';

interface SnowDriftProps {
  variant?: 'left' | 'center' | 'right' | 'pill';
  className?: string;
}

const CARD_PATHS = [
  'M4 15 C18 2, 44 1, 66 8 C88 2, 114 0, 138 7 C158 3, 182 5, 194 15 C166 17, 130 13, 96 15 C64 17, 30 14, 4 15 Z',
  'M6 16 C22 4, 46 2, 68 9 C90 1, 120 0, 144 8 C164 3, 184 5, 196 15 C172 17, 140 13, 112 16 C82 18, 44 14, 6 16 Z',
  'M4 16 C24 3, 52 2, 76 8 C102 0, 132 1, 158 9 C176 4, 190 6, 198 15 C172 17, 136 13, 102 16 C68 18, 32 14, 4 16 Z',
];

/**
 * Decorative winter snow pile-up cap that randomizes its position/shape per page load and gradually accumulates over time.
 */
export default function SnowDrift({ variant = 'left', className = '' }: SnowDriftProps) {
  const gradId = useId();
  const [accumulated, setAccumulated] = useState(false);

  const config = useMemo(() => {
    const isPill = variant === 'pill';
    const leftPercent = isPill
      ? 10 + Math.floor(Math.random() * 35)
      : 6 + Math.floor(Math.random() * 52);
    const widthPx = isPill
      ? 72 + Math.floor(Math.random() * 36)
      : 136 + Math.floor(Math.random() * 84);
    const delayMs = 400 + Math.floor(Math.random() * 5500);
    const durationMs = 12000 + Math.floor(Math.random() * 12000);
    const flipX = Math.random() > 0.5;
    const path = CARD_PATHS[Math.floor(Math.random() * CARD_PATHS.length)];

    return { leftPercent, widthPx, delayMs, durationMs, flipX, path };
  }, [variant]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setAccumulated(true);
      return;
    }

    const timer = setTimeout(() => {
      setAccumulated(true);
    }, config.delayMs);

    return () => clearTimeout(timer);
  }, [config.delayMs]);

  if (variant === 'pill') {
    return (
      <svg
        viewBox="0 0 140 16"
        fill="none"
        aria-hidden="true"
        style={{
          left: `${config.leftPercent}%`,
          width: `${config.widthPx}px`,
          transformOrigin: 'bottom center',
          transform: `${config.flipX ? 'scaleX(-1) ' : ''}scaleY(${accumulated ? 1 : 0.2})`,
          opacity: accumulated ? 0.95 : 0.25,
          transition: `transform ${config.durationMs}ms ease-out, opacity 5000ms ease-in`,
        }}
        className={`pointer-events-none select-none absolute -top-1.5 h-3 drop-shadow-[0_2px_4px_rgba(219,234,254,0.35)] ${className}`}
      >
        <path
          d="M4 12 C12 2, 28 1, 42 7 C56 1, 76 0, 92 6 C106 2, 122 3, 134 11 C118 13, 98 10, 80 12 C56 14, 28 11, 4 12 Z"
          fill={`url(#${gradId})`}
        />
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0.7" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 200 18"
      fill="none"
      aria-hidden="true"
      style={{
        left: `${config.leftPercent}%`,
        width: `${config.widthPx}px`,
        transformOrigin: 'bottom center',
        transform: `${config.flipX ? 'scaleX(-1) ' : ''}scaleY(${accumulated ? 1 : 0.18})`,
        opacity: accumulated ? 0.92 : 0.2,
        transition: `transform ${config.durationMs}ms ease-out, opacity 5500ms ease-in`,
      }}
      className={`pointer-events-none select-none absolute -top-2 h-3.5 drop-shadow-[0_2px_6px_rgba(219,234,254,0.3)] ${className}`}
    >
      <path d={config.path} fill={`url(#${gradId})`} />
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="65%" stopColor="#E2E8F0" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#A7F3D0" stopOpacity="0.35" />
        </linearGradient>
      </defs>
    </svg>
  );
}

interface LogoProps {
  variant?: 'full' | 'mark'
  className?: string
}

/**
 * Recreates the TEN mark: two cupped hands supporting an infinity symbol.
 * Strictly monochrome per brand rule — never recolor in accent blue.
 * Uses currentColor so it inverts automatically between light/dark mode.
 */
export function Logo({ variant = 'full', className = '' }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 text-text ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="The Entrepreneurship Network"
      >
        {/* Infinity symbol */}
        <path
          d="M32 38c-6 0-11 5-11 10s5 10 11 10c8 0 12-14 18-14s10 4 10 4-4-4-10-4-10 14-18 14c-6 0-11-5-11-10s5-10 11-10c8 0 12 14 18 14s10-4 10-4-4 4-10 4-10-14-18-14z"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Left hand */}
        <path
          d="M18 52c0 14 8 24 8 24h12s3-10 3-20c0-6-2-10-2-10l-3-14c-.5-2-2.5-3-4-1.5-1 1-1 2.5-.5 4l2 9-4-8c-1-2-3-2.5-4.5-1s-1 3 0 5l4 8-5-7c-1.5-1.5-3.5-1.5-4.5 0-1 1.5-.5 3 .5 4.5l4 5-3-3c-1.5-1.5-3.5-1-4 1-.3 1.2 0 2.3 1 3z"
          fill="currentColor"
        />
        {/* Right hand (mirrored) */}
        <path
          d="M82 52c0 14-8 24-8 24H62s-3-10-3-20c0-6 2-10 2-10l3-14c.5-2 2.5-3 4-1.5 1 1 1 2.5.5 4l-2 9 4-8c1-2 3-2.5 4.5-1s1 3 0 5l-4 8 5-7c1.5-1.5 3.5-1.5 4.5 0 1 1.5.5 3-.5 4.5l-4 5 3-3c1.5-1.5 3.5-1 4 1 .3 1.2 0 2.3-1 3z"
          fill="currentColor"
        />
      </svg>
      {variant === 'full' && (
        <span className="font-display text-xl tracking-tight whitespace-nowrap">
          The Entrepreneurship Network
        </span>
      )}
    </div>
  )
}

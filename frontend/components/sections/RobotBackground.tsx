"use client";

/**
 * Decorative, fixed-position background of small "cute robot" blobs
 * that drift and bob slowly. Pure SVG so there are no image assets
 * to source — and it respects prefers-reduced-motion via the
 * `animate-*` utilities, which are disabled globally in globals.css.
 *
 * aria-hidden because it's purely decorative.
 */
function Bot({
  className,
  color = "fill-lavender-300",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      {/* antenna */}
      <line x1="50" y1="18" x2="50" y2="8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-lavender-300 dark:text-lavender-500" />
      <circle cx="50" cy="6" r="4" className={color} />
      {/* head */}
      <rect x="24" y="18" width="52" height="40" rx="16" className={color} opacity="0.9" />
      {/* eyes */}
      <rect x="36" y="34" width="8" height="10" rx="4" className="fill-ink-700 dark:fill-ink-900 origin-center animate-blink" />
      <rect x="56" y="34" width="8" height="10" rx="4" className="fill-ink-700 dark:fill-ink-900 origin-center animate-blink" />
      {/* cheeks */}
      <circle cx="30" cy="48" r="4" className="fill-blush-300" opacity="0.7" />
      <circle cx="70" cy="48" r="4" className="fill-blush-300" opacity="0.7" />
      {/* body */}
      <rect x="32" y="62" width="36" height="26" rx="10" className={color} opacity="0.75" />
      {/* arms */}
      <circle cx="20" cy="70" r="6" className={color} opacity="0.6" />
      <circle cx="80" cy="70" r="6" className={color} opacity="0.6" />
    </svg>
  );
}

export function RobotBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* soft pastel gradient wash */}
      <div className="absolute inset-0 bg-gradient-to-br from-blush-50 via-white to-lavender-50 dark:from-ink-900 dark:via-ink-900 dark:to-[#1E1B2E]" />

      <Bot className="absolute top-[8%] left-[6%] w-20 h-20 text-blush-400 animate-drift" color="fill-blush-200 dark:fill-blush-600/40" />
      <Bot className="absolute top-[22%] right-[10%] w-14 h-14 animate-floaty" color="fill-mint-200 dark:fill-mint-600/40" />
      <Bot className="absolute bottom-[16%] left-[14%] w-16 h-16 animate-floaty [animation-delay:1.4s]" color="fill-blush-200 dark:fill-blush-400/30" />
      <Bot className="absolute bottom-[8%] right-[18%] w-12 h-12 animate-drift [animation-delay:2.2s]" color="fill-lavender-200 dark:fill-lavender-600/40" />
      <Bot className="absolute top-[55%] left-[46%] w-10 h-10 animate-floaty [animation-delay:.8s] opacity-70" color="fill-mint-200 dark:fill-mint-600/30" />

      {/* subtle orbiting rings, echoing the hero motif */}
      <div className="absolute top-1/2 left-1/2 w-[560px] h-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-lavender-300/40 dark:border-lavender-700/30 animate-spin-slow" />
      <div className="absolute top-1/2 left-1/2 w-[760px] h-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-mint-300/30 dark:border-mint-700/20 animate-spin-slow-rev" />
    </div>
  );
}

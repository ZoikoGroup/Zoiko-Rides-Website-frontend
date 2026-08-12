import type { SVGProps } from "react";

function AppleMarkIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M16.7 12.4c0-2 1.6-3 1.7-3.1-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.7-.7-1.4 0-2.6.8-3.3 2-1.4 2.4-.4 6 1 8 .7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.7-.7s1.6.7 2.7.6c1.1 0 1.8-1 2.5-2 .8-1.1 1.1-2.2 1.1-2.3-.1 0-2.4-.9-2.4-3zM14.4 6.3c.6-.7 1-1.7.9-2.6-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.5.9.1 1.9-.5 2.5-1.2Z" />
    </svg>
  );
}

function PlayMarkIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.8 3.4c-.3.3-.5.8-.5 1.4v14.4c0 .6.2 1.1.5 1.4l.1.1L13 12.2v-.2L4.9 3.3l-.1.1Z" />
      <path d="m15.8 15 2.7-1.5c.8-.4.8-1.5 0-1.9L15.8 10l-2.9 2.1 2.9 2.9Z" />
      <path d="M13.9 12.1 5.6 20.3c.3.3.9.4 1.5 0l9.3-5.3-2.5-2.9Z" />
      <path d="M13.9 11.9 6.4 3.7c-.4-.3-1-.3-1.5 0l8.4 8.2 2.9-2.1" />
    </svg>
  );
}

const BADGE_VARIANTS = {
  solid:
    "flex items-center gap-2 rounded-xl bg-brand-navy px-4 py-2.5 text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-black",
  outline:
    "flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10",
};

type BadgeProps = { variant?: keyof typeof BADGE_VARIANTS };

export function AppStoreBadge({ variant = "solid" }: BadgeProps) {
  return (
    <span className={BADGE_VARIANTS[variant]}>
      <AppleMarkIcon className="h-6 w-6" />
      <span className="text-left leading-tight">
        <span className="block text-[10px] text-white/70">Download on the</span>
        <span className="block text-sm font-semibold">App Store</span>
      </span>
    </span>
  );
}

export function GooglePlayBadge({ variant = "solid" }: BadgeProps) {
  return (
    <span className={BADGE_VARIANTS[variant]}>
      <PlayMarkIcon className="h-6 w-6" />
      <span className="text-left leading-tight">
        <span className="block text-[10px] text-white/70">Get it on</span>
        <span className="block text-sm font-semibold">Google Play</span>
      </span>
    </span>
  );
}

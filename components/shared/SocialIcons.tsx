import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function XIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.9 2H22l-7.6 8.7L23.3 22h-7.1l-5.6-6.8L4.2 22H1l8.1-9.3L.9 2H8l5 6.2L18.9 2Zm-1.2 18h1.9L6.4 4H4.4L17.7 20Z" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.7c0-.9.3-1.6 1.7-1.6h1.6V3.2C16.5 3.1 15.4 3 14.2 3c-2.6 0-4.4 1.6-4.4 4.5v2.3H7v3.2h2.8v8h3.7Z" />
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M6.94 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM3.5 8.5h3.9V21H3.5V8.5Zm6.5 0h3.7v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.5 4.7 5.9V21h-3.9v-6.1c0-1.4 0-3.3-2-3.3s-2.4 1.6-2.4 3.2V21h-3.9V8.5Z" />
    </svg>
  );
}

export function YoutubeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23 12s0-3.5-.5-5.1c-.3-1-1-1.7-2-2C18.9 4.5 12 4.5 12 4.5s-6.9 0-8.5.4c-1 .3-1.7 1-2 2C1 8.5 1 12 1 12s0 3.5.5 5.1c.3 1 1 1.7 2 2 1.6.4 8.5.4 8.5.4s6.9 0 8.5-.4c1-.3 1.7-1 2-2 .5-1.6.5-5.1.5-5.1ZM9.8 15.5v-7l6 3.5-6 3.5Z" />
    </svg>
  );
}

export function TikTokIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M16.6 2h-3v13.5a3.3 3.3 0 1 1-2.3-3.1v-3.1a6.3 6.3 0 1 0 5.3 6.2V8.9a7.9 7.9 0 0 0 4.4 1.3V7.2a4.9 4.9 0 0 1-4.4-5.2Z" />
    </svg>
  );
}

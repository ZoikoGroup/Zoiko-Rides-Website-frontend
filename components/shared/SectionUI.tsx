import Link from "next/link";
import { Check, Info } from "lucide-react";
import type { ReactNode } from "react";

export function Eyebrow({
  children,
  tone = "muted",
}: {
  children: ReactNode;
  tone?: "muted" | "accent" | "dark";
}) {
  const color = {
    muted: "text-[#6b6f78]",
    accent: "text-[#f5a524]",
    dark: "text-[#8e9bb5]",
  }[tone];

  return (
    <p
      className={`font-['Space_Grotesk'] text-xs font-semibold uppercase leading-5 tracking-tight ${color}`}
    >
      {children}
    </p>
  );
}

export function SectionTitle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`font-['Space_Grotesk'] text-3xl font-bold leading-tight text-[#0f1a2e] sm:text-4xl sm:leading-10 ${className}`}
    >
      {children}
    </h2>
  );
}

export function Notice({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-2.5 rounded-[10px] bg-[#f6efe4] px-4 py-3">
      <Info className="mt-0.5 size-3.5 shrink-0 text-[#8a4a12]" strokeWidth={1.8} />
      <p className="font-['Inter'] text-xs leading-5 text-[#8a4a12]">{children}</p>
    </div>
  );
}

const BUTTON_STYLES = {
  primary:
    "bg-[#2457ff] text-white hover:bg-[#1c46d6] hover:shadow-lg",
  outline:
    "border border-[#0f1a2e] text-[#0f1a2e] hover:bg-[#0f1a2e] hover:text-white",
  outlineLight:
    "border border-white/50 text-white hover:bg-white hover:text-[#0f1a2e]",
};

export function PillButton({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof BUTTON_STYLES;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3.5 font-['Inter'] text-base font-semibold transition-all duration-300 hover:-translate-y-0.5 ${BUTTON_STYLES[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

export function Chip({
  children,
  tone = "grey",
}: {
  children: ReactNode;
  tone?: "grey" | "outline";
}) {
  const style =
    tone === "grey"
      ? "bg-[#eef0f5]"
      : "bg-white border border-[#e8e4dc]";

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1.5 font-['Inter'] text-xs font-bold leading-5 text-[#2457ff] ${style}`}
    >
      {children}
    </span>
  );
}

export function RoundedImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-[20px] ${className}`}>
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
      />
    </div>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <Check className="mt-1 size-3.5 shrink-0 text-[#2457ff]" strokeWidth={2.4} />
          <span className="font-['Inter'] text-sm leading-6 text-[#4b505a]">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function DetailRows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="flex w-full flex-col">
      {rows.map(([label, value], index) => (
        <div
          key={label}
          className={`flex items-start justify-between gap-4 py-2.5 ${
            index < rows.length - 1 ? "border-b border-[#e8e4dc]" : ""
          }`}
        >
          <dt className="font-['Inter'] text-xs leading-5 text-[#6b6f78]">{label}</dt>
          <dd className="text-right font-['Inter'] text-xs font-medium leading-5 text-[#0f1a2e]">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

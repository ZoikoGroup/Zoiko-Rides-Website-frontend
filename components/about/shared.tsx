import type { ReactNode } from "react";

type SectionIntroProps = {
  eyebrow: string;
  heading: ReactNode;
  description?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
};

export function SectionIntro({
  eyebrow,
  heading,
  description,
  tone = "light",
  align = "left",
  className,
}: SectionIntroProps) {
  const eyebrowColor = tone === "dark" ? "text-white/50" : "text-brand-navy/50";
  const headingColor = tone === "dark" ? "text-white" : "text-brand-navy";
  const descriptionColor = tone === "dark" ? "text-white/60" : "text-brand-navy/60";

  return (
    <div className={`${align === "center" ? "text-center" : ""} ${className ?? ""}`}>
      <p className={`font-heading text-xs font-semibold uppercase tracking-widest ${eyebrowColor}`}>
        {eyebrow}
      </p>
      <h2 className={`mt-3 text-3xl font-bold sm:text-4xl ${headingColor}`}>{heading}</h2>
      {description && (
        <p
          className={`mt-4 ${align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"} ${descriptionColor}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

type IconBadgeProps = {
  Icon: (props: { className?: string }) => ReactNode;
  tone?: "light" | "dark";
};

export function IconBadge({ Icon, tone = "light" }: IconBadgeProps) {
  const badgeClass =
    tone === "dark" ? "bg-white/10 text-brand-blue" : "bg-brand-blue/10 text-brand-blue";

  return (
    <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${badgeClass}`}>
      <Icon className="h-5 w-5" />
    </span>
  );
}

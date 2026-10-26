"use client";

import Link from "next/link";
import { Calendar, Clock, ChevronRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

type PostHeroProps = {
  category: string;
  title: string;
  description: string;
  dateDisplay: string;
  readTime: string;
};

export function PostHero({ category, title, description, dateDisplay, readTime }: PostHeroProps) {
  return (
    <section className="w-full bg-white py-14 sm:py-16 lg:py-20 border-b border-stone-100">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal className="mx-auto max-w-3xl">
          <nav className="flex items-center gap-1.5 text-xs text-brand-navy/50">
            <Link href="/blog" className="hover:text-brand-blue">
              Blog
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-brand-navy/70">{category}</span>
          </nav>

          <p className="mt-5 font-heading text-xs font-semibold uppercase tracking-widest text-brand-blue">
            {category}
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-[1.2] tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-base leading-7 text-brand-navy/60">{description}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-brand-navy/50">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {dateDisplay}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {readTime}
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

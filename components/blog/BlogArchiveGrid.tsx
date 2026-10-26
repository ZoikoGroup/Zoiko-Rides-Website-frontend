"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { BLOG_POSTS } from "@/lib/blog-posts";

export function BlogArchiveGrid() {
  return (
    <section className="w-full bg-stone-100 py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto w-full max-w-[1200px]">
          <ScrollReveal>
            <h2 className="font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
              All articles
            </h2>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.map((post, idx) => (
              <ScrollReveal key={post.slug} delay={idx * 0.05}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-lg hover:shadow-brand-blue/10"
                >
                  <div className="relative h-48 w-full shrink-0 bg-stone-100">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-4 p-6 sm:p-7">
                    <div className="flex flex-col gap-3">
                      <span className="inline-flex w-fit rounded-md bg-brand-blue/10 px-3 py-0.5 text-xs font-semibold text-brand-blue">
                        {post.category}
                      </span>
                      <h3 className="font-heading text-lg font-semibold leading-6 text-brand-navy">
                        {post.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-brand-navy/60">{post.excerpt}</p>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-stone-100 pt-4">
                      <div className="flex items-center gap-3 text-xs text-brand-navy/50">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          {post.dateDisplay}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" />
                          {post.readTime}
                        </span>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-brand-blue transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PostHero, BlogFinalCta } from "@/components/blog";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { BLOG_POSTS, getBlogPost } from "@/lib/blog-posts";
import { HowRideHailingServicesTransformingUrbanTransportation2027 } from "@/components/blog/posts/HowRideHailingServicesTransformingUrbanTransportation2027";

const SITE_URL = "https://zoikorides.com";

const POST_CONTENT: Record<string, () => React.JSX.Element> = {
  "how-ride-hailing-services-transforming-urban-transportation-2027":
    HowRideHailingServicesTransformingUrbanTransportation2027,
};

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(
  props: PageProps<"/blog/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getBlogPost(slug);

  if (!post) {
    return { title: "Article not found | Zoiko Rides" };
  }

  return {
    title: `${post.title} | Zoiko Rides Blog`,
    description: post.description,
    alternates: { canonical: `${SITE_URL}/blog/${post.slug}` },
  };
}

export default async function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getBlogPost(slug);
  const Content = POST_CONTENT[slug];

  if (!post || !Content) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${SITE_URL}/blog/${post.slug}/#article`,
        headline: post.title,
        description: post.description,
        author: {
          "@type": "Organization",
          name: "Zoiko Rides Editorial Team",
          url: SITE_URL,
        },
        publisher: {
          "@type": "Organization",
          name: "Zoiko Group",
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/assets/logo.png`,
          },
        },
        datePublished: post.dateISO,
        inLanguage: "en-US",
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/blog/${post.slug}/#faq`,
        mainEntity: post.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <main className="w-full overflow-hidden bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PostHero
        category={post.category}
        title={post.title}
        description={post.description}
        dateDisplay={post.dateDisplay}
        readTime={post.readTime}
      />

      <div className="mx-auto max-w-3xl px-6 pt-10 sm:px-0">
        <div className="relative h-56 w-full overflow-hidden rounded-2xl shadow-sm sm:h-80">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>
      </div>

      <div className="px-6 py-14 sm:px-12 sm:py-16 lg:px-20 xl:px-36">
        <Content />
      </div>

      <FaqAccordion title="Frequently asked questions" items={post.faq} />

      <div className="mx-auto max-w-3xl px-6 pb-14 sm:px-0">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all articles
        </Link>
      </div>

      <BlogFinalCta />
    </main>
  );
}

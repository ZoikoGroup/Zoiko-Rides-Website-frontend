export type BlogFaqItem = { question: string; answer: string };

export type BlogPostMeta = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  category: string;
  coverImage: string;
  dateISO: string;
  dateDisplay: string;
  readTime: string;
  faq: BlogFaqItem[];
};

export const BLOG_POSTS: BlogPostMeta[] = [
  {
    slug: "how-ride-hailing-services-transforming-urban-transportation-2027",
    title: "How Ride-Hailing Services Are Transforming Urban Transportation in 2027",
    description:
      "Discover how ride-hailing services, advance ride scheduling, and airport transportation are transforming smart urban mobility in 2027 with Zoiko Rides.",
    excerpt:
      "Ride-hailing services are transforming urban transportation in 2027 by making everyday travel more convenient, flexible, and accessible — from advance scheduling to airport transfers and driver opportunities.",
    category: "Urban Mobility",
    coverImage: "/images/newsroom/Happy passengers in a ride.png",
    dateISO: "2026-10-21",
    dateDisplay: "October 21, 2026",
    readTime: "9 min read",
    faq: [
      {
        question: "How do online ride-hailing services transform urban transportation?",
        answer:
          "Online ride-hailing services transform urban mobility by providing convenient digital booking, live GPS tracking, flexible advance scheduling, and reliable connections that complement public transportation networks.",
      },
      {
        question: "Can I schedule a ride in advance with Zoiko Rides?",
        answer:
          "Yes, passengers can utilize the Zoiko Rides Scheduled Ride Service to plan journeys ahead of time for business meetings, airport transfers, and time-sensitive appointments.",
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPostMeta | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

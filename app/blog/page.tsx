import type { Metadata } from "next";
import { BlogHeroSection, BlogArchiveGrid } from "@/components/blog";

export const metadata: Metadata = {
  title: "Blog | Zoiko Rides",
  description:
    "Guides and insights on ride-hailing, advance scheduling, airport transfers, and driver opportunities from the Zoiko Rides team.",
};

export default function BlogPage() {
  return (
    <main className="w-full overflow-hidden bg-white">
      <BlogHeroSection />
      <BlogArchiveGrid />
    </main>
  );
}

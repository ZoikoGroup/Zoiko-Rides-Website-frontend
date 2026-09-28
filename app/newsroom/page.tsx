import type { Metadata } from "next";
import {
  NewsroomHeroSection,
  NewsroomLatestUpdateSection,
  NewsroomArchiveSection,
  NewsroomFaqSection,
  NewsroomLearnMoreSection,
} from "@/components/newsroom";

export const metadata: Metadata = {
  title: "Latest News and Updates | Zoiko Rides",
  description:
    "Stay up to date with the latest Zoiko Rides news, company announcements, business updates, and developments in modern transportation.",
};

export default function NewsroomPage() {
  return (
    <main className="w-full overflow-hidden bg-white">
      <NewsroomHeroSection />
      <NewsroomLatestUpdateSection />
      <NewsroomArchiveSection />
      <NewsroomFaqSection />
      <NewsroomLearnMoreSection />
    </main>
  );
}

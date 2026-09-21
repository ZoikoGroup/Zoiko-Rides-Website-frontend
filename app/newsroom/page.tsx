import type { Metadata } from "next";
import {
  NewsroomHeroSection,
  NewsroomLatestUpdateSection,
  NewsroomArchiveSection,
  NewsroomFaqSection,
  NewsroomLearnMoreSection,
} from "@/components/newsroom";

export const metadata: Metadata = {
  title: "Newsroom | Zoiko Rides",
  description:
    "Official updates from Zoiko Rides. Read source-approved company and product announcements, corrections, and media statements.",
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

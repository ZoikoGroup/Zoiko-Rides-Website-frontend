import type { Metadata } from "next";
import { GetStartedClient } from "@/components/get-started-resources";

export const metadata: Metadata = {
  title: "Get Started with Business Travel | Zoiko Rides",
  description:
    "Set up your Business account, invite your first travelers and configure defaults. Step-by-step setup guides, checklists and resources.",
};

export default function Page() {
  return (
    <main>
      <GetStartedClient />
    </main>
  );
}

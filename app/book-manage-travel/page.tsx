import type { Metadata } from "next";
import { BookManageTravelClient } from "@/components/book-manage-travel";

export const metadata: Metadata = {
  title: "Book & Manage Business Travel | Zoiko Rides",
  description:
    "Book rides for employees, manage in-progress trips, track live vehicle telemetry, and handle changes or ride issues seamlessly.",
};

export default function BookManageTravelPage() {
  return (
    <main className="w-full">
      <BookManageTravelClient />
    </main>
  );
}

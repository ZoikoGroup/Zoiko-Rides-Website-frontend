import "./globals.css";
import type { Metadata } from "next";

interface RootLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const metadata: Metadata = {
  title: "Fleets Learn More | Zoiko Rides",
};

export default function FleetsLearnMoreLayout({ children }: RootLayoutProps) {
  return <>{children}</>;
}

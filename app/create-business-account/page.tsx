import type { Metadata } from "next";
import {
  CreateBusinessHeroSection,
  HowSetupWorksSection,
  StepIdentitySection,
  StepOrganizationSection,
  StepAuthoritySection,
  StepReviewSection,
  StepOutcomeSection,
  SetupRecoverySection,
  StepWhatsNextSection,
  SetupStandardsBar,
} from "@/components/create-business-account";

export const metadata: Metadata = {
  title: "Create Your Business Account | Zoiko Rides",
  description:
    "Create your Zoiko Rides business account and simplify business travel. Set up your account to manage rides, bookings, and business travel needs.",
};

export default function CreateBusinessAccountPage() {
  return (
    <div className="font-sans">
      <CreateBusinessHeroSection />
      <HowSetupWorksSection />
      <StepIdentitySection />
      <StepOrganizationSection />
      <StepAuthoritySection />
      <StepReviewSection />
      <StepOutcomeSection />
      <SetupRecoverySection />
      <StepWhatsNextSection />
      <SetupStandardsBar />
    </div>
  );
}

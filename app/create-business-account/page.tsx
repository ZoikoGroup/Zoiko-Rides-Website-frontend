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
  title: "Create Business Account | Zoiko Rides for Business",
  description:
    "Set up organization-managed travel for your team. Arrange rides, apply travel controls, and manage business costs.",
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

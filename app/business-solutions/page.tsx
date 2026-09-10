import {
  EmployeeTravel,
  FAQ,
  GovernCosts,
  GuestTravel,
  JourneySupport,
  NeedsCompare,
  Setup,
  SolutionMap,
  Solutions,
  StartingPoint,
} from "@/components/business-solutions";

export default function Page() {
  return (
    <main>
      <Solutions />
      <Setup />
      <SolutionMap />
      <EmployeeTravel />
      <GuestTravel />
      <GovernCosts />
      <JourneySupport />
      <NeedsCompare />
      <FAQ />
      <StartingPoint />
    </main>
  );
}
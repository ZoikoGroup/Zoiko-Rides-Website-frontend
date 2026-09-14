
import DriveApplicationHero from "@/components/zoikoRides-drive-application/DriveApplicationHero";
import BeforeYouApply from "@/components/zoikoRides-drive-application/BeforeYouApply";
import YourApplicationProgress from "@/components/zoikoRides-drive-application/YourApplicationProgress";
import ApplicationStatus from "@/components/zoikoRides-drive-application/ApplicationStatus";
import PrivacyAndSecurity from "@/components/zoikoRides-drive-application/PrivacyAndSecurity";
import DriveApplicationFAQ from "@/components/zoikoRides-drive-application/DriveApplicationFAQ";
import DriveApplicationCTA from "@/components/zoikoRides-drive-application/DriveApplicationCTA";

export const metadata = {
  title: "Apply to Drive | Zoiko Rides",
  description: "Start or continue your driver application process with Zoiko Rides.",
};

export default function ZoikoRidesDriveApplication() {
  return (
    <div className="bg-white min-h-screen flex flex-col font-sans">
      <main className="flex-1">
        <DriveApplicationHero />
        <BeforeYouApply />
        <YourApplicationProgress />
        <ApplicationStatus />
        <PrivacyAndSecurity />
        <DriveApplicationFAQ />
        <DriveApplicationCTA />
      </main>
    </div>
  );
}

import type { Metadata } from "next";
import {
  LocationsHeroSection,
  ExploreCitiesSection,
  BrowseByStateSection,
  ServicesAvailableSection,
  BeforeBookingSection,
  AirportsDestinationsSection,
  OperatesMapSection,
  DiscoverCitySection,
  DriveInCitySection,
  BusinessTravelCitySection,
  ExpandingCitiesSection,
  ContinueAppSection,
  LocationsFaqSection,
  LocationsFinalCtaSection,
} from "@/components/locations";

export const metadata: Metadata = {
  title: "Zoiko Rides Locations | Find Your Service Area",
  description:
    "Find Zoiko Rides locations and service areas. Check where rides are available, explore supported cities and locations, and plan your journey with confidence.",
};

export default function LocationsPage() {
  return (
    <div id="top" className="font-sans">
      <LocationsHeroSection />
      <div id="cities-grid">
        <ExploreCitiesSection />
      </div>
      <BrowseByStateSection />
      <ServicesAvailableSection />
      <BeforeBookingSection />
      <AirportsDestinationsSection />
      <OperatesMapSection />
      <DiscoverCitySection />
      <DriveInCitySection />
      <BusinessTravelCitySection />
      <ExpandingCitiesSection />
      <ContinueAppSection />
      <LocationsFaqSection />
      <LocationsFinalCtaSection />
    </div>
  );
}

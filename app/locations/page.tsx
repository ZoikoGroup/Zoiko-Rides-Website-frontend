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
  title: "Locations & Service Areas | Zoiko Rides",
  description:
    "Find Zoiko Rides in your city. Explore operational cities, airport transfer routes, ride options, and expansion locations across India.",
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

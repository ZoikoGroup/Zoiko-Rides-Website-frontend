import {
  Briefcase,
  Car,
  Clock,
  Compass,
  CreditCard,
  Download,
  FileText,
  Headphones,
  IdCard,
  LayoutGrid,
  Lightbulb,
  MapPin,
  Plane,
  Tag,
  Truck,
  type LucideIcon,
} from "lucide-react";

export type MegaMenuLink = {
  label: string;
  description: string;
  href: string;
  Icon: LucideIcon;
};

export type MegaMenuColumn = {
  heading: string;
  links: MegaMenuLink[];
};

export type MegaMenu = {
  Icon: LucideIcon;
  title: string;
  subtitle: string;
  columns: MegaMenuColumn[];
  footer?: { text: string; linkLabel: string; linkHref: string };
  highlight: {
    label: string;
    heading: string;
    description: string;
    image: string;
    cta: string;
    href: string;
  };
};

export type NavItem = {
  label: string;
  href: string;
  megaMenu?: MegaMenu;
};

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Ride",
    href: "/ride",
    megaMenu: {
      Icon: MapPin,
      title: "Ride",
      subtitle: "Get where you're going in minutes, or plan ahead.",
      columns: [
        {
          heading: "Plan a trip",
          links: [
            {
              label: "Get a ride",
              description: "Request a ride to your destination in minutes.",
              href: "/get-a-ride",
              Icon: MapPin,
            },
            {
              label: "Schedule a ride",
              description: "Set a pickup time in advance for later.",
              href: "/ride/schedule",
              Icon: Clock,
            },
            {
              label: "Ride options",
              description: "Compare vehicle types available for your trip.",
              href: "/ride-options",
              Icon: LayoutGrid,
            },
            {
              label: "Airport rides",
              description: "Get matched with drivers who know the terminal.",
              href: "/airport-rides",
              Icon: Plane,
            },
          ],
        },
        {
          heading: "Learn",
          links: [
            {
              label: "How it works",
              description: "See the full trip flow, from request to arrival.",
              href: "/ride/how-it-works",
              Icon: Compass,
            },
            {
              label: "Download the app",
              description: "Continue your trip on iOS or Android.",
              href: "/download-app",
              Icon: Download,
            },
          ],
        },
      ],
      highlight: {
        label: "Ride highlight",
        heading: "Your ride, right when you need it.",
        description:
          "Enter a destination on the site or in the app and see what's available near you.",
        image: "/images/nav-ride-highlight.png",
        cta: "Get a Ride",
        href: "/get-a-ride",
      },
    },
  },
  {
    label: "Drive",
    href: "/drive",
    megaMenu: {
      Icon: Car,
      title: "Drive",
      subtitle: "Earn on your schedule with the DriverX app.",
      columns: [
        {
          heading: "Get started",
          links: [
            {
              label: "Start driving",
              description: "Sign up and go online whenever it works for you.",
              href: "/start-driving",
              Icon: Car,
            },
            {
              label: "Driver requirements",
              description: "Check what's needed to drive with Zoiko.",
              href: "/driver-requirements",
              Icon: IdCard,
            },
            {
              label: "Vehicles",
              description: "See which vehicles qualify for each ride type.",
              href: "/zoiko_rides-vechicles",
              Icon: FileText,
            },
          ],
        },
        {
          heading: "Earn & partner",
          links: [
            {
              label: "Earnings & payments",
              description: "See how fares, tips and payouts work.",
              href: "/earnings-and-payments",
              Icon: CreditCard,
            },
            {
              label: "Fleets & transport partners",
              description: "Manage multiple vehicles or drivers at once.",
              href: "/fleets-and-transport-partners",
              Icon: Truck,
            },
          ],
        },
      ],
      footer: { text: "Driver sign in", linkLabel: "Partner sign in", linkHref: "/drive/partner-sign-in" },
      highlight: {
        label: "Drive highlight",
        heading: "Drive on your schedule.",
        description: "Go online whenever it works for you, and see trip details before you accept.",
        image: "/images/nav-drive-highlight-2.png",
        cta: "Start Driving",
        href: "/drive",
      },
    },
  },
  {
    label: "Business",
    href: "/business-overview",
    megaMenu: {
      Icon: Briefcase,
      title: "Business",
      subtitle: "Manage travel for your whole team.",
      columns: [
        {
          heading: "Get started",
          links: [
            {
              label: "Business overview",
              description: "See what Zoiko for Business includes.",
              href: "/business-overview",
              Icon: Briefcase,
            },
            {
              label: "Solutions",
              description: "Find the right setup for your team's travel.",
              href: "/business/solutions",
              Icon: Lightbulb,
            },
            {
              label: "How it works",
              description: "From booking to invoicing, step by step.",
              href: "/business/how-it-works",
              Icon: Compass,
            },
          ],
        },
        {
          heading: "Resources",
          links: [
            {
              label: "Pricing",
              description: "Review plans and what's included.",
              href: "/business-pricing",
              Icon: Tag,
            },
            {
              label: "Resources",
              description: "Guides and documentation for admins.",
              href: "/business/resources",
              Icon: FileText,
            },
            {
              label: "Support",
              description: "Get help from our business support team.",
              href: "/business/support",
              Icon: Headphones,
            },
          ],
        },
      ],
      footer: {
        text: "Already using Zoiko for Business?",
        linkLabel: "Business sign in",
        linkHref: "/business/sign-in",
      },
      highlight: {
        label: "Business highlight",
        heading: "Travel for your whole team.",
        description: "Set travel policies and give your team an easy way to book rides.",
        image: "/images/nav-business-highlight-3.png",
        cta: "Create Business Account",
        href: "/create-business-account",
      },
    },
  },
  { label: "Safety", href: "/safety" },
  { label: "Locations", href: "/locations" },
];

// Summaries shown in the "Browse all help topics" pop-up. Keyed by the link
// label in HelpDirectory; a topic without an entry here stays a plain link.
export type HelpTopic = {
  title: string;
  category: string;
  summary: string;
  actions: string[];
  note: string;
  related: string[];
  href: string;
};

export const HELP_TOPICS: Record<string, HelpTopic> = {
  "Requesting a ride": {
    title: "Requesting a ride",
    category: "Rides",
    summary:
      "How to request a ride from the app, from setting your pickup point to confirming a trip. Covers the basic request flow every ride starts with.",
    actions: [
      "Set your pickup and drop-off location",
      "See your options before you confirm",
      "Understand what happens right after you request",
      "Cancel or adjust a request before pickup",
    ],
    note: "Requesting a ride doesn't guarantee a specific driver, vehicle, or arrival time — those depend on live availability.",
    related: ["Ride options", "Ride issues"],
    href: "/get-a-ride",
  },
  "Ride options": {
    title: "Ride options",
    category: "Rides",
    summary:
      "An overview of the different ride options available in the app and how they compare. Useful if you're not sure which option fits your trip.",
    actions: [
      "Compare the ride options shown to you",
      "Understand how options can vary by market",
      "Pick the option that best fits your trip",
      "See how your choice affects estimated pricing",
    ],
    note: "Not every ride option is available in every market or at every time.",
    related: ["Requesting a ride", "Fare & pricing"],
    href: "/ride-options",
  },
  "Payment methods": {
    title: "Payment methods",
    category: "Payments",
    summary:
      "Add, remove, or set a default payment method on your account, so your rides are always charged the way you expect.",
    actions: [
      "Add a new payment method",
      "Set or change your default option",
      "Remove a method you no longer use",
      "See which method was used for a past ride",
    ],
    note: "You'll need at least one valid payment method on file to request a ride.",
    related: ["Failed payments", "Fare & pricing"],
    href: "/payments",
  },
  "Fare & pricing": {
    title: "Fare & pricing",
    category: "Payments",
    summary:
      "How a ride's fare is put together, and why the final amount can differ from what you first saw.",
    actions: [
      "See what typically makes up a fare",
      "Understand how conditions can affect price",
      "Learn why a final charge can differ from an estimate",
      "Find the fare breakdown for a specific ride",
    ],
    note: "Traffic, route changes, and demand can all affect the final fare shown at drop-off.",
    related: ["Payment methods", "Trip receipts"],
    href: "/rides-fare-quote-guide",
  },
};

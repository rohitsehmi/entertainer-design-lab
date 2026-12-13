/** Inputs asked for in the brief. A missing screen is not a product finding. */
export const materialRequests = [
  {
    id: "launch",
    area: "Launch and onboarding",
    priority: "journey",
    state: "Seen in part. The Android guest session showed language, sign-in and permission prompts.",
  },
  {
    id: "registration",
    area: "Registration and location",
    priority: "journey",
    state: "Seen in part. Location was allowed on the emulator. Sign-in was refused for too many devices.",
  },
  {
    id: "home",
    area: "Homepage and navigation",
    priority: "journey",
    state: "Seen. Android while signed out, and the iPhone while signed in.",
  },
  {
    id: "search",
    area: "Search and results",
    priority: "journey",
    state: "Seen on Android, signed out. The iPhone Search tab was not opened.",
  },
  {
    id: "filters",
    area: "Filters and categories",
    priority: "supporting",
    state: "Seen on both. The iPhone row also includes Retail and Delivery.",
  },
  {
    id: "map",
    area: "Map",
    priority: "supporting",
    state: "Seen on Android. A street-level iPhone map was not filed.",
  },
  {
    id: "merchant",
    area: "Merchant detail",
    priority: "journey",
    state: "Seen. One merchant on Android, and a hotel on the iPhone.",
  },
  {
    id: "offer",
    area: "Offer card and offer detail",
    priority: "journey",
    state: "Seen. One offer on Android. A finished redemption was not opened.",
  },
  {
    id: "membership",
    area: "Membership purchase",
    priority: "supporting",
    state: "The iPhone checkout page for UAE 2027 was opened. Nothing was paid.",
  },
  {
    id: "savings",
    area: "Savings and rewards",
    priority: "supporting",
    state: "Missing. No savings screen was opened.",
  },
  {
    id: "account",
    area: "Account and settings",
    priority: "supporting",
    state: "Missing. The Account tab was not opened.",
  },
  {
    id: "dialogs",
    area: "Dialogs, loading, error and empty states",
    priority: "journey",
    state: "Seen in part. The device-limit refusal was on screen. Empty, loading and error states were not walked.",
  },
] as const;

/**
 * ============================================================================
 * SANODA GARDEN HOTEL — CENTRALIZED PACKAGE DATA (SAMPLE PLACEHOLDERS)
 * ============================================================================
 *
 * Edit package names, descriptions, capacities, included facilities, or sample
 * prices in this single file — every page and package card updates automatically.
 */

export type PackageCategory = "rooms" | "pool" | "halls";

export interface HotelPackage {
  id: string;
  category: PackageCategory;
  categoryLabel: string;
  name: string;
  subtitle: string;
  description: string;
  capacity: string;
  facilities: string[];
  samplePrice: string;
  priceUnit: string;
  isSampleRate: true;
  featured?: boolean;
  enquiryMessage: string;
}

export const roomPackages: HotelPackage[] = [
  {
    id: "room-standard-non-ac",
    category: "rooms",
    categoryLabel: "Room Package",
    name: "Standard Room Package – Non-AC",
    subtitle: "Spacious Non-Air-Conditioned Room",
    description:
      "An airy, generously sized non-AC room surrounded by cool garden breezes—ideal for peaceful overnight stays close to nature.",
    capacity: "Up to 2 Guests",
    facilities: [
      "Spacious Non-AC room with natural ventilation",
      "Comfortable double bed & fresh linens",
      "Access to outdoor garden & natural surroundings",
      "Complimentary on-site parking",
    ],
    samplePrice: "LKR 7,500",
    priceUnit: "per night (Sample Rate)",
    isSampleRate: true,
    enquiryMessage:
      "Hello Sanoda Garden Hotel, I would like to enquire about the Standard Room Package – Non-AC.",
  },
  {
    id: "room-comfort-ac",
    category: "rooms",
    categoryLabel: "Room Package",
    name: "Comfort Room Package – AC",
    subtitle: "Spacious Air-Conditioned Room",
    description:
      "Relax in a cool, spacious air-conditioned room designed for couples and families seeking extra comfort after exploring the garden and pool.",
    capacity: "Up to 2–3 Guests",
    facilities: [
      "Spacious air-conditioned room",
      "Swimming pool access during stay",
      "Outdoor garden & mountain-view grounds access",
      "Dedicated dressing area & warm hospitality",
    ],
    samplePrice: "LKR 12,500",
    priceUnit: "per night (Sample Rate)",
    isSampleRate: true,
    featured: true,
    enquiryMessage:
      "Hello Sanoda Garden Hotel, I would like to enquire about the Comfort Room Package – AC.",
  },
  {
    id: "room-premium-ac",
    category: "rooms",
    categoryLabel: "Room Package",
    name: "Premium Stay Package – AC",
    subtitle: "Spacious AC Room + Extended Garden & Pool Experience",
    description:
      "Our complete getaway stay combining a spacious air-conditioned room with full enjoyment of our swimming pool and tranquil green estate.",
    capacity: "Up to 3–4 Guests (Family Friendly)",
    facilities: [
      "Spacious air-conditioned room with priority view",
      "Full-day swimming pool access for registered guests",
      "Leisure access to outdoor garden & shaded seating",
      "Flexible arrival & departure enquiry support",
    ],
    samplePrice: "LKR 18,000",
    priceUnit: "per night (Sample Rate)",
    isSampleRate: true,
    enquiryMessage:
      "Hello Sanoda Garden Hotel, I would like to enquire about the Premium Stay Package – AC.",
  },
];

export const poolPackages: HotelPackage[] = [
  {
    id: "pool-basic-access",
    category: "pool",
    categoryLabel: "Swimming Pool Package",
    name: "Basic Pool Access",
    subtitle: "Individual Refreshing Swim Pass",
    description:
      "Unwind with a refreshing swim in our large outdoor swimming pool surrounded by lush palms and tranquil garden greenery.",
    capacity: "1 Guest",
    facilities: [
      "Access to the large outdoor swimming pool",
      "Poolside garden seating area",
      "Changing & washroom facilities",
      "Peaceful natural surroundings",
    ],
    samplePrice: "LKR 1,500",
    priceUnit: "per person (Sample Rate)",
    isSampleRate: true,
    enquiryMessage:
      "Hello Sanoda Garden Hotel, I would like to enquire about the Basic Pool Access package.",
  },
  {
    id: "pool-family-package",
    category: "pool",
    categoryLabel: "Swimming Pool Package",
    name: "Family Pool Package",
    subtitle: "Half-Day or Full-Day Family Day-Out",
    description:
      "A relaxing poolside day designed for families to swim, unwind in the outdoor garden, and enjoy the calm natural setting together.",
    capacity: "Up to 5 Guests",
    facilities: [
      "Swimming pool access for the whole family",
      "Shaded poolside garden pavilion seating",
      "Access to outdoor garden lawns",
      "Dedicated changing facilities & parking",
    ],
    samplePrice: "LKR 6,500",
    priceUnit: "per family (Sample Rate)",
    isSampleRate: true,
    featured: true,
    enquiryMessage:
      "Hello Sanoda Garden Hotel, I would like to enquire about the Family Pool Package.",
  },
  {
    id: "pool-group-package",
    category: "pool",
    categoryLabel: "Swimming Pool Package",
    name: "Group Pool Package",
    subtitle: "Friends, Clubs & Corporate Outings",
    description:
      "Ideal for friend gatherings, team outings, and celebrations looking for exclusive enjoyment of our large swimming pool and garden grounds.",
    capacity: "10–25 Guests",
    facilities: [
      "Group access to the large outdoor swimming pool",
      "Reserved outdoor garden & poolside gathering zone",
      "Changing rooms & spacious group parking",
      "Optional room or function hall add-on enquiry",
    ],
    samplePrice: "LKR 15,000",
    priceUnit: "per group (Sample Rate)",
    isSampleRate: true,
    enquiryMessage:
      "Hello Sanoda Garden Hotel, I would like to enquire about the Group Pool Package.",
  },
];

export const hallPackages: HotelPackage[] = [
  {
    id: "hall-basic-function",
    category: "halls",
    categoryLabel: "Hall Package",
    name: "Basic Function Package",
    subtitle: "Function Hall for Gatherings & Meetings",
    description:
      "A clean, spacious function hall setting tailored for birthdays, family get-togethers, and corporate meetings in a serene green location.",
    capacity: "Up to 100 Guests",
    facilities: [
      "Dedicated Function Hall reservation",
      "Standard banquet tables & dressed chair seating",
      "Outdoor garden access for guest photos",
      "Spacious on-site guest parking",
    ],
    samplePrice: "LKR 85,000",
    priceUnit: "per event (Sample Rate)",
    isSampleRate: true,
    enquiryMessage:
      "Hello Sanoda Garden Hotel, I would like to enquire about the Basic Function Package.",
  },
  {
    id: "hall-premium-celebration",
    category: "halls",
    categoryLabel: "Hall Package",
    name: "Premium Celebration Package",
    subtitle: "Function Hall + Enhanced Celebration Setup",
    description:
      "Designed for milestone celebrations, engagements, homecoming events, and corporate functions with elevated hall arrangements and garden access.",
    capacity: "Up to 200 Guests",
    facilities: [
      "Full Function Hall with flexible banquet layout",
      "Illuminated stage backdrop & ambient hall lighting",
      "Outdoor garden photo locations with natural views",
      "Dedicated event coordination support",
    ],
    samplePrice: "LKR 165,000",
    priceUnit: "per event (Sample Rate)",
    isSampleRate: true,
    featured: true,
    enquiryMessage:
      "Hello Sanoda Garden Hotel, I would like to enquire about the Premium Celebration Package.",
  },
  {
    id: "hall-luxury-wedding",
    category: "halls",
    categoryLabel: "Hall Package",
    name: "Luxury Wedding Package",
    subtitle: "Grand Wedding Hall Complete Venue Experience",
    description:
      "Celebrate your wedding day in our large wedding hall surrounded by tropical gardens, mountain views, and warm Sri Lankan hospitality.",
    capacity: "Up to 350+ Guests",
    facilities: [
      "Exclusive access to the Large Wedding Hall",
      "Grand reception stage, dressed tables & chair sashes",
      "Complimentary AC changing room for the couple",
      "Full outdoor garden access for wedding photography",
    ],
    samplePrice: "LKR 295,000",
    priceUnit: "per wedding (Sample Rate)",
    isSampleRate: true,
    enquiryMessage:
      "Hello Sanoda Garden Hotel, I would like to enquire about the Luxury Wedding Package.",
  },
];

export const allPackages: HotelPackage[] = [
  ...roomPackages,
  ...poolPackages,
  ...hallPackages,
];

export const packageDisclaimer =
  "Prices shown are sample placeholder rates for illustration and can be customized based on dates, guest count, and preferences.";

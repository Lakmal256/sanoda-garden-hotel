export interface NavItem {
  label: string;
  href: string;
}

export const hotelInfo = {
  name: "Sanoda Garden Hotel",
  shortName: "Sanoda",
  tagline: "Escape to Nature. Experience Comfort.",
  description:
    "A peaceful garden retreat surrounded by lush tea, coconut, and rubber trees with mountain views, a large natural swimming pool, spacious AC and Non-AC rooms, and elegant wedding and function halls in Mathugama.",
  address: {
    line1: "Alimunadeniya, Yatadolawatta",
    line2: "Mathugama, Sri Lanka",
    full: "Alimunadeniya, Yatadolawatta, Mathugama, Sri Lanka",
  },
  phones: [
    {
      display: "077-8536013",
      href: "tel:+94778536013",
      label: "Reservations & General Enquiries",
    },
    {
      display: "071-0448341",
      href: "tel:+94710448341",
      label: "Events, Pool & Hall Bookings",
    },
  ],
  whatsappNumber: "94778536013",
  maps: {
    embedUrl:
      "https://maps.google.com/maps?q=Yatadolawatta,%20Mathugama,%20Sri%20Lanka&t=&z=14&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Alimunadeniya+Yatadolawatta+Mathugama+Sri+Lanka",
  },
  socials: [
    { name: "Facebook", href: "https://facebook.com", icon: "/assets/icons/facebook.svg" },
    { name: "Instagram", href: "https://instagram.com", icon: "/assets/icons/instagram.svg" },
    { name: "TikTok", href: "https://tiktok.com", icon: "/assets/icons/tiktok.svg" },
  ],
};

export const navigationItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Swimming Pool", href: "/pool" },
  { label: "Events & Halls", href: "/wedding" },
  { label: "Contact", href: "/contact" },
];

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${hotelInfo.whatsappNumber}?text=${encoded}`;
}

export const natureHighlights = [
  {
    title: "Mountain Views",
    description:
      "Wake up to misty morning ridges and calm green horizons framing the hotel grounds.",
  },
  {
    title: "Tea, Coconut & Rubber Groves",
    description:
      "Surrounded by flourishing Sri Lankan plantations that keep the breeze cool and refreshing throughout the day.",
  },
  {
    title: "Expansive Outdoor Garden",
    description:
      "Open green lawns and shaded walkways designed for morning strolls, family time, and open-air gatherings.",
  },
  {
    title: "Peaceful Atmosphere",
    description:
      "Away from city noise—a serene environment tailored for couples, families, weddings, and corporate retreats.",
  },
];

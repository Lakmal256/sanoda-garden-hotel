/**
 * ============================================================================
 * SANODA GARDEN HOTEL — CENTRALIZED IMAGE CONFIGURATION
 * ============================================================================
 *
 * HOW TO ADD OR REPLACE A PHOTO:
 * 1. Place your image file inside the matching folder under `src/assets/images/`:
 *      hero/ | rooms/ | pool/ | wedding-hall/ | function-hall/ |
 *      garden/ | surroundings/ | gallery/ | branding/
 * 2. Import the file below.
 * 3. Replace an existing reference in `siteImages` or add a new entry to `galleryImages`.
 * 4. Rebuild (`npm run dev` or `npm run build`) — Astro automatically optimizes every image.
 */

import type { ImageMetadata } from "astro";

// Branding
import SANODAEmblem from "../assets/images/branding/sanoda-emblem.png";
import logoMarkSvg from "../assets/images/branding/logo-mark.svg";

// Hero & Exterior
import heroExterior from "../assets/images/hero/hotel-exterior.webp";
import heroEntrance from "../assets/images/hero/entrance-arch.webp";

// Rooms
import roomAcPrimary from "../assets/images/rooms/ac-room-primary.webp";
import roomAcWide from "../assets/images/rooms/ac-room-wide.webp";
import roomAcAngle from "../assets/images/rooms/ac-room-angle.webp";
import roomNonAc from "../assets/images/rooms/non-ac-room.webp";
import newRoomPhoto from "../assets/images/new_room.jpg";
import bathroomPhoto from "../assets/images/bathroom.jpg";
import acRoomBathroomPhoto from "../assets/images/ac_room_bathroom.jpg";

// Swimming Pool
import newPoolLandscapePhoto from "../assets/images/new_pool_landscape.jpg";
import newPool2Photo from "../assets/images/new_pool_2.jpg";
import poolGangPhoto from "../assets/images/pool_gang.jpg";
import poolPortraitPhoto from "../assets/images/pool_portrait.jpg";
import poolSunnyPhoto from "../assets/images/pool.jpg";

// Wedding Hall
import weddingBanquet from "../assets/images/wedding-hall/wedding-banquet.webp";
import weddingStage from "../assets/images/wedding-hall/wedding-stage.webp";

// Function Hall
import functionBanquet from "../assets/images/function-hall/function-banquet.webp";
import functionEntrance from "../assets/images/function-hall/function-entrance.webp";

// Garden & Surroundings
import gardenExterior from "../assets/images/garden/garden-exterior.webp";
import gardenPoolViewPhoto from "../assets/images/garden_pool_view.jpg";
import longViewPhoto from "../assets/images/long_view.jpg";
import landscapePhoto from "../assets/images/landscape.jpg";
import naturePalms from "../assets/images/surroundings/nature-palms.webp";
import natureCanopy from "../assets/images/surroundings/nature-canopy.webp";
import entrancePhoto from "../assets/images/entrance.jpg";
import viewPhoto from "../assets/images/view.jpg";
import backyardPhoto from "../assets/images/backyard.jpg";
import frontPhoto from "../assets/images/branding/front.jpg";

export interface SiteImage {
  src: ImageMetadata;
  alt: string;
  objectPosition?: string;
}

export type GalleryCategory =
  | "Rooms"
  | "Swimming Pool"
  | "Wedding Hall"
  | "Function Hall"
  | "Garden"
  | "Surroundings";

export interface GalleryItemSource {
  id: string;
  image: ImageMetadata;
  alt: string;
  caption: string;
  category: GalleryCategory;
}

export interface GalleryItem {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  category: GalleryCategory;
}

export const brandingImages = {
  emblem: SANODAEmblem,
  markSvg: logoMarkSvg,
};

export const siteImages = {
  hero: {
    homeMain: {
      src: newPoolLandscapePhoto,
      alt: "Large turquoise outdoor swimming pool at Sanoda Garden Hotel framed by tall palms, green hills, and a poolside pavilion",
      objectPosition: "center 45%",
    },
    roomsBanner: {
      src: roomAcWide,
      alt: "Spacious air-conditioned guest room at Sanoda Garden Hotel",
      objectPosition: "center center",
    },
    poolBanner: {
      src: newPool2Photo,
      alt: "Wide outdoor swimming pool reflecting tall palms beneath a rainbow and lush tropical greenery",
      objectPosition: "center 45%",
    },
    eventsBanner: {
      src: weddingBanquet,
      alt: "Sanoda Garden Hotel wedding and function hall arranged for a celebration",
      objectPosition: "center center",
    },
    contactBanner: {
      src: heroExterior,
      alt: "Sanoda Garden Hotel exterior entrance framed by green trees and stone walls",
      objectPosition: "center center",
    },
  },
  about: {
    primary: {
      src: frontPhoto,
      alt: "Front view of Sanoda Garden Hotel framed by lush green tea bushes, stone garden beds, and mature tropical trees",
    },
    secondary: {
      src: heroEntrance,
      alt: "Traditional crafted wooden double entrance doors with golden ceremonial arch",
    },
  },
  rooms: {
    nonAc: {
      src: roomNonAc,
      alt: "Spacious Non-AC room with tiled flooring, comfortable double bed, and natural ventilation",
    },
    acComfort: {
      src: roomAcPrimary,
      alt: "Spacious air-conditioned comfort room with warm wooden furnishings",
    },
    acPremium: {
      src: roomAcWide,
      alt: "Spacious air-conditioned premium stay room with dressing mirror and garden window",
    },
    acAngle: {
      src: roomAcAngle,
      alt: "Bright interior view of an air-conditioned room at Sanoda Garden Hotel",
    },
    newRoom: {
      src: newRoomPhoto,
      alt: "Warm, spacious air-conditioned guest room with double bed, wooden dressing table, and curtains",
    },
    acBathroom: {
      src: acRoomBathroomPhoto,
      alt: "Modern tiled AC room bathroom with overhead rain shower, handheld shower, stone-pattern walls, and pedestal sink",
    },
    bathroom: {
      src: bathroomPhoto,
      alt: "Clean attached guest bathroom with shower, tiled walls, sink, and vanity mirror",
    },
  },
  pool: {
    featured: {
      src: newPoolLandscapePhoto,
      alt: "Expansive turquoise swimming pool surrounded by tropical palms, green hills, and a shaded pavilion",
    },
    secondary: {
      src: newPool2Photo,
      alt: "Wide emerald swimming pool reflecting palms with a rainbow arching over the tropical garden",
    },
    wide: {
      src: poolGangPhoto,
      alt: "Friends enjoying a refreshing group swim in the large outdoor pool surrounded by palms",
    },
    portrait: {
      src: poolPortraitPhoto,
      alt: "Sunlit poolside lawn and diving deck framed by tall coconut and betel palms against blue skies",
    },
    sunnyView: {
      src: poolSunnyPhoto,
      alt: "Large outdoor swimming pool under sunny blue skies framed by lush green lawn and tall palms",
    },
  },
  weddingHall: {
    primary: {
      src: weddingBanquet,
      alt: "Large wedding hall dressed with white linens, golden chair sashes, and floral centerpieces",
    },
    stage: {
      src: weddingStage,
      alt: "Illuminated wedding hall stage and reception dining tables",
    },
  },
  functionHall: {
    primary: {
      src: functionBanquet,
      alt: "Spacious function hall arranged for family celebrations and corporate gatherings",
    },
    entrance: {
      src: functionEntrance,
      alt: "Grand wooden entrance doors welcoming guests to the celebration halls",
    },
  },
  garden: {
    primary: {
      src: gardenExterior,
      alt: "Outdoor stone terrace and green garden surrounding Sanoda Garden Hotel",
    },
    poolside: {
      src: gardenPoolViewPhoto,
      alt: "Handcrafted Natural Water Pool wooden arch overlooking the sunny garden lawn, swimming pool, and tropical trees",
    },
  },
  surroundings: {
    palms: {
      src: naturePalms,
      alt: "Lush tropical palms, coconut, and garden foliage bordering the hotel",
    },
    canopy: {
      src: natureCanopy,
      alt: "Green tropical canopy and open sky around Sanoda Garden Hotel",
    },
  },
} satisfies Record<string, Record<string, SiteImage>>;

export const galleryCategories: GalleryCategory[] = [
  "Rooms",
  "Swimming Pool",
  "Wedding Hall",
  "Function Hall",
  "Garden",
  "Surroundings",
];

/**
 * Gallery items resolved via Astro's `getImage()` for guaranteed optimization.
 * Every entry is a unique photograph (no duplicates).
 * Add new photos here after importing them above.
 */
export const galleryImages: GalleryItemSource[] = [
  {
    id: "pool-new-landscape-1",
    image: newPoolLandscapePhoto,
    alt: "Large turquoise swimming pool surrounded by palms, green hills, and shaded pavilion",
    caption: "Panoramic view of our large natural water swimming pool",
    category: "Swimming Pool",
  },
  {
    id: "room-new-1",
    image: newRoomPhoto,
    alt: "Warm, spacious air-conditioned guest room with double bed and wooden furnishings",
    caption: "Refreshed Air-Conditioned Guest Room with cozy bedding and garden window",
    category: "Rooms",
  },
  {
    id: "wedding-1",
    image: weddingBanquet,
    alt: "Grand wedding hall dressed for a reception",
    caption: "Grand Wedding Hall with banquet seating and floral runners",
    category: "Wedding Hall",
  },
  {
    id: "garden-pool-view-1",
    image: gardenPoolViewPhoto,
    alt: "Handcrafted Natural Water Pool wooden arch on the green lawn overlooking the swimming pool",
    caption: "Natural Water Pool garden entrance framed by tropical greenery",
    category: "Garden",
  },
  {
    id: "pool-new-2",
    image: newPool2Photo,
    alt: "Wide view of the swimming pool reflecting palms beneath a rainbow over the garden",
    caption: "Tranquil poolside reflections framed by lush palms and open skies",
    category: "Swimming Pool",
  },
  // {
  //   id: "room-ac-bathroom-1",
  //   image: acRoomBathroomPhoto,
  //   alt: "Modern tiled AC room bathroom with overhead rain shower and pedestal sink",
  //   caption: "Modern attached AC room bathroom with rain shower and stone-textured tiles",
  //   category: "Rooms",
  // },
  {
    id: "surroundings-landscape-1",
    image: landscapePhoto,
    alt: "Golden sunset sky glowing over lush coconut palms and green hills surrounding the hotel",
    caption: "Golden-hour sunset over the coconut groves and hills of Yatadolawatta",
    category: "Surroundings",
  },
  {
    id: "pool-gang-1",
    image: poolGangPhoto,
    alt: "Group of guests enjoying a swim together in the large turquoise outdoor pool",
    caption: "Lively group day-out at our expansive outdoor swimming pool",
    category: "Swimming Pool",
  },
  {
    id: "garden-long-view-1",
    image: longViewPhoto,
    alt: "Shaded tropical garden footpath lined with lush plants and tall palms leading to the pool",
    caption: "Peaceful palm-lined garden walkway leading down to the swimming pool",
    category: "Garden",
  },
  {
    id: "room-nonac-1",
    image: roomNonAc,
    alt: "Spacious Non-AC room with bright tiled floors",
    caption: "Spacious Non-AC Room designed for airy, restful stays",
    category: "Rooms",
  },
  {
    id: "wedding-2",
    image: weddingStage,
    alt: "Wedding hall stage and table settings",
    caption: "Illuminated reception stage and dining hall arrangement",
    category: "Wedding Hall",
  },
  {
    id: "pool-portrait-1",
    image: poolPortraitPhoto,
    alt: "Sunny poolside lawn and ladder deck framed by tall tropical palms",
    caption: "Sunlit poolside deck bordered by soaring palms and blue skies",
    category: "Swimming Pool",
  },
  {
    id: "surroundings-tea-1",
    image: viewPhoto,
    alt: "Lush green tea plantation and shade trees surrounding the hotel",
    caption: "Vibrant tea estate and natural greenery bordering Sanoda Garden Hotel",
    category: "Surroundings",
  },
  {
    id: "pool-sunny-1",
    image: poolSunnyPhoto,
    alt: "Sunny view of the large swimming pool bordered by green lawn and tall palm trees",
    caption: "Sunlit swimming pool surrounded by tropical palms and open lawn",
    category: "Swimming Pool",
  },
  // {
  //   id: "room-bathroom-1",
  //   image: bathroomPhoto,
  //   alt: "Attached tiled bathroom with shower and mirror",
  //   caption: "Clean attached bathroom with overhead shower and vanity mirror",
  //   category: "Rooms",
  // },
  {
    id: "function-1",
    image: functionEntrance,
    alt: "Carved wooden double entrance doors with golden arch",
    caption: "Ceremonial timber entrance leading into the celebration hall",
    category: "Function Hall",
  },
  {
    id: "garden-entrance-1",
    image: entrancePhoto,
    alt: "Tree-lined driveway and stone-bordered garden leading to Sanoda Garden Hotel",
    caption: "Tree-lined garden entrance welcoming guests to Sanoda Garden Hotel",
    category: "Garden",
  },
  {
    id: "garden-backyard-1",
    image: backyardPhoto,
    alt: "Lush tropical backyard garden overlooking the swimming pool",
    caption: "Green backyard garden framed by tropical foliage and poolside views",
    category: "Garden",
  },
  {
    id: "room-ac-1",
    image: roomAcWide,
    alt: "Spacious air-conditioned guest room",
    caption: "Spacious Air-Conditioned Room with warm timber accents",
    category: "Rooms",
  },
  {
    id: "garden-1",
    image: gardenExterior,
    alt: "Sanoda Garden Hotel exterior and outdoor stone terrace",
    caption: "Shaded outdoor garden and hotel entrance terrace",
    category: "Garden",
  },
];

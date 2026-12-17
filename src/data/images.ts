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
import heroPool from "../assets/images/hero/pool-hero.webp";
import heroExterior from "../assets/images/hero/hotel-exterior.webp";
import heroEntrance from "../assets/images/hero/entrance-arch.webp";

// Rooms
import roomAcPrimary from "../assets/images/rooms/ac-room-primary.webp";
import roomAcWide from "../assets/images/rooms/ac-room-wide.webp";
import roomAcAngle from "../assets/images/rooms/ac-room-angle.webp";
import roomNonAc from "../assets/images/rooms/non-ac-room.webp";

// Swimming Pool
import poolPanoramic from "../assets/images/pool/pool-panoramic.webp";
import poolReflections from "../assets/images/pool/pool-reflections.webp";
import poolLounge from "../assets/images/pool/pool-lounge.webp";
import poolWide from "../assets/images/pool/pool-wide.webp";
import poolSerene from "../assets/images/pool/pool-serene.webp";

// Wedding Hall
import weddingBanquet from "../assets/images/wedding-hall/wedding-banquet.webp";
import weddingStage from "../assets/images/wedding-hall/wedding-stage.webp";

// Function Hall
import functionBanquet from "../assets/images/function-hall/function-banquet.webp";
import functionEntrance from "../assets/images/function-hall/function-entrance.webp";

// Garden & Surroundings
import gardenExterior from "../assets/images/garden/garden-exterior.webp";
import gardenPoolside from "../assets/images/garden/garden-poolside.webp";
import naturePalms from "../assets/images/surroundings/nature-palms.webp";
import natureCanopy from "../assets/images/surroundings/nature-canopy.webp";

import newRoomPhoto from "../assets/images/new_room.jpg";
import bathroomPhoto from "../assets/images/bathroom.jpg";
import poolSunnyPhoto from "../assets/images/pool.jpg";
import entrancePhoto from "../assets/images/entrance.jpg";
import viewPhoto from "../assets/images/view.jpg";
import backyardPhoto from "../assets/images/backyard.jpg";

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
      src: heroPool,
      alt: "Large outdoor swimming pool at Sanoda Garden Hotel surrounded by lush green tropical trees",
      objectPosition: "center 45%",
    },
    roomsBanner: {
      src: roomAcWide,
      alt: "Spacious air-conditioned guest room at Sanoda Garden Hotel",
      objectPosition: "center center",
    },
    poolBanner: {
      src: poolReflections,
      alt: "Crystal-clear swimming pool reflecting tall palms and tropical greenery",
      objectPosition: "center 40%",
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
      src: gardenExterior,
      alt: "Sanoda Garden Hotel main building nestled among mature garden trees",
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
    bathroom: {
      src: bathroomPhoto,
      alt: "Clean attached guest bathroom with rain shower, handheld shower, tiled walls, and vanity mirror",
    },
  },
  pool: {
    featured: {
      src: poolPanoramic,
      alt: "Expansive turquoise swimming pool surrounded by tropical palms and lawn",
    },
    secondary: {
      src: poolLounge,
      alt: "Serene poolside view bordered by coconut palms and lush garden foliage",
    },
    wide: {
      src: poolWide,
      alt: "Wide view of the large swimming pool with lush green backdrop",
    },
    reflections: {
      src: poolReflections,
      alt: "Palm trees reflected across the tranquil surface of the swimming pool",
    },
    serene: {
      src: poolSerene,
      alt: "Quiet morning view across the natural garden swimming pool",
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
      src: gardenPoolside,
      alt: "Shaded garden pavilion and open green lawn beside the swimming pool",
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
 * Add new photos here after importing them above.
 */
export const galleryImages: GalleryItemSource[] = [
  {
    id: "pool-1",
    image: poolPanoramic,
    alt: "Large swimming pool surrounded by palms and greenery",
    caption: "Panoramic view of our large garden swimming pool",
    category: "Swimming Pool",
  },
  {
    id: "room-ac-1",
    image: roomAcWide,
    alt: "Spacious air-conditioned guest room",
    caption: "Spacious Air-Conditioned Room with warm timber accents",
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
    id: "garden-1",
    image: gardenExterior,
    alt: "Sanoda Garden Hotel exterior and outdoor stone terrace",
    caption: "Shaded outdoor garden and hotel entrance terrace",
    category: "Garden",
  },
  {
    id: "pool-2",
    image: poolLounge,
    alt: "Turquoise swimming pool framed by tropical foliage",
    caption: "Tranquil poolside sanctuary bordered by green lawns",
    category: "Swimming Pool",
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
    id: "function-1",
    image: functionEntrance,
    alt: "Carved wooden double entrance doors with golden arch",
    caption: "Ceremonial timber entrance leading into the celebration hall",
    category: "Function Hall",
  },
  {
    id: "surroundings-1",
    image: natureCanopy,
    alt: "Tropical trees and sky surrounding Sanoda Garden Hotel",
    caption: "Lush greenery, coconut palms, and open tropical skies",
    category: "Surroundings",
  },
  {
    id: "pool-3",
    image: poolWide,
    alt: "Wide angle of the large outdoor swimming pool",
    caption: "Generous swimming pool ideal for families and group day-outs",
    category: "Swimming Pool",
  },
  {
    id: "room-ac-2",
    image: roomAcPrimary,
    alt: "Air-conditioned comfort room interior",
    caption: "Comfort AC Room featuring generous floor space",
    category: "Rooms",
  },
  {
    id: "function-2",
    image: functionBanquet,
    alt: "Function hall configured for banquets and gatherings",
    caption: "Flexible Function Hall setup for parties and corporate events",
    category: "Function Hall",
  },
  {
    id: "garden-2",
    image: gardenPoolside,
    alt: "Poolside garden pavilion and lawn",
    caption: "Poolside garden pavilion surrounded by tropical trees",
    category: "Garden",
  },
  {
    id: "surroundings-2",
    image: naturePalms,
    alt: "Natural tree canopy around the hotel grounds",
    caption: "Peaceful green estate surroundings in St. Peter's State, Yatadolawatta",
    category: "Surroundings",
  },
  {
    id: "room-new-1",
    image: newRoomPhoto,
    alt: "Warm, spacious air-conditioned guest room with double bed and wooden furnishings",
    caption: "Refreshed Air-Conditioned Guest Room with cozy bedding and garden window",
    category: "Rooms",
  },
  {
    id: "room-bathroom-1",
    image: bathroomPhoto,
    alt: "Attached tiled bathroom with shower and mirror",
    caption: "Clean attached bathroom with overhead shower and vanity mirror",
    category: "Rooms",
  },
  {
    id: "pool-sunny-1",
    image: poolSunnyPhoto,
    alt: "Sunny view of the large swimming pool bordered by green lawn and tall palm trees",
    caption: "Sunlit swimming pool surrounded by tropical palms and open lawn",
    category: "Swimming Pool",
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
    id: "surroundings-tea-1",
    image: viewPhoto,
    alt: "Lush green tea plantation and shade trees surrounding the hotel",
    caption: "Vibrant tea estate and natural greenery bordering Sanoda Garden Hotel",
    category: "Surroundings",
  },
];

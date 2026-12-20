import type { ProductImage, ProductKind } from "./products";

/**
 * Product ranges (categories). Every product belongs to exactly one range.
 *
 * Ranges below group the BANFF models named in the supplied product imagery.
 * The grouping itself is an editorial choice — rename or regroup freely.
 * `confirmed: false` marks copy that still needs verification. Wheel ranges
 * can be added later with `kind: "wheel"` — no page changes are required.
 */
export type ProductRange = {
  slug: string;
  kind: ProductKind;
  name: string;
  /** One-line summary used on cards. */
  summary: string;
  /** Longer intro used on the range page. */
  intro: string;
  /** Vehicle types this range is intended for. */
  vehicleTypes: string[];
  image: ProductImage;
  confirmed: boolean;
};

export const ranges: ProductRange[] = [
  {
    slug: "4x4-suv",
    kind: "tyre",
    name: "4x4 & SUV",
    summary: "Urban, highway, all-terrain, mud, off-road and sand tyres for 4x4s and SUVs.",
    intro:
      "The BANFF 4x4 & SUV range covers six tread types: Urban-SUV, Road-H/T (highway terrain), Trail-A/T (all terrain), Mud-MT (mud terrain), X-Terrain (off-road) and Sand-Trek (sand and beach).",
    vehicleTypes: ["4x4", "SUV"],
    image: {
      src: "/images/ranges/4x4-outback.jpg",
      alt: "Dark grey dual-cab 4x4 ute driving on a red dirt outback track at sunset",
      width: 928,
      height: 1152,
    },
    confirmed: true,
  },
  {
    slug: "passenger-touring",
    kind: "tyre",
    name: "Passenger & Touring",
    summary: "Economy, luxury touring and ultra-high-performance tyres for passenger cars.",
    intro:
      "The BANFF Passenger & Touring range includes the fuel-efficient Eco-Drive, the refined Touring L/S (Luxury Sport) and the high-grip Sport-UHP.",
    vehicleTypes: ["Passenger cars"],
    image: {
      src: "/images/ranges/passenger-coastal.jpg",
      alt: "Front wheel of a dark blue passenger car driving on a coastal highway at dusk",
      width: 928,
      height: 1152,
    },
    confirmed: true,
  },
  {
    slug: "commercial",
    kind: "tyre",
    name: "Commercial & Heavy Duty",
    summary: "Tyres for vans, trailers and heavy trucks: Van-Commercial, Super-Single and Drive-HD.",
    intro:
      "The BANFF Commercial & Heavy Duty range includes the Van-Commercial for vans, the wide-base Super-Single for trailers and the Drive-HD for truck drive axles.",
    vehicleTypes: ["Vans", "Commercial", "Heavy duty"],
    image: {
      src: "/images/ranges/commercial-depot.jpg",
      alt: "White van and heavy truck parked at a logistics depot at dusk",
      width: 928,
      height: 1152,
    },
    confirmed: true,
  },
];

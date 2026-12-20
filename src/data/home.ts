/**
 * Editable homepage content. Copy here sticks to what is confirmed about
 * BANFF (an own-brand tyre range, with BANFF Wheels to follow). Anything
 * marked SAMPLE CONTENT is placeholder copy to replace before launch.
 */

export type HeroSlide = {
  id: string;
  /** Each line renders on its own row, followed by an accent full stop. */
  titleLines: string[];
  description: string;
  image: { src: string; alt: string };
  /** CSS object-position, so the subject stays in frame. */
  position: string;
  /** Light studio photos are toned down so they sit on the navy panel. */
  tone?: "light" | "dark";
};

export const heroEyebrow = "BANFF Tyres & Wheels";

/** `{count}` is replaced with the live number of tyre models, spelled out. */
export const heroSlides: HeroSlide[] = [
  {
    id: "range",
    titleLines: ["One name", "{count} tyres"],
    description:
      "The BANFF range covers 4x4 & SUV, passenger and commercial tyres, each with its own intended application.",
    image: { src: "/images/hero/hero-ute.jpg", alt: "Dark grey dual-cab 4x4 ute on all-terrain tyres in a dark studio" },
    position: "50% 50%",
    tone: "dark",
  },
  {
    id: "4x4",
    titleLines: ["Highway to", "mud terrain"],
    description:
      "From Urban-SUV and Road-H/T to Trail-A/T, Mud-MT, X-Terrain and Sand-Trek: a BANFF tread for every 4x4 & SUV.",
    image: { src: "/images/hero/hero-mud.jpg", alt: "Mud-terrain tyre with mud flying off the tread" },
    position: "50% 50%",
    tone: "dark",
  },
  {
    id: "commercial",
    titleLines: ["Touring to", "heavy duty"],
    description:
      "From the Eco-Drive and Sport-UHP for passenger cars to the Van-Commercial, Super-Single and Drive-HD for commercial work.",
    image: { src: "/images/hero/hero-tyres.jpg", alt: "Four tyres in a row, from a passenger touring tyre to a heavy-duty truck tyre" },
    position: "50% 50%",
    tone: "dark",
  },
];

export const intro = {
  eyebrow: "About BANFF",
  heading: "A tyre brand of its own.",
  // AI-generated illustration. Replace with a real photo of BANFF's premises
  // when available — save it under a new file name and update `src`, so
  // cached copies of this image are never served.
  image: {
    src: "/images/about/workshop.jpg",
    alt: "Stack of four BANFF tyres in a clean workshop",
    /** Crop for the wide banner: centres on the tyre stack. */
    position: "50% 62%",
  },
  // SAMPLE CONTENT: replace with BANFF's verified brand story before launch.
  paragraphs: [
    "BANFF Tyres develops passenger, 4x4 & SUV and commercial tyres for the roads, loads and climate Australian drivers deal with every day.",
    "From the daily commute to remote outback tracks and heavy line-haul work, every BANFF tyre is designed around one idea: dependable performance you never have to think about. BANFF Wheels will join the line-up soon.",
  ],
};

// SAMPLE CONTENT: replace with verified selling points before launch.
export const whyBanff = {
  eyebrow: "Why BANFF",
  heading: "Built for Australian conditions.",
  description:
    "Heat, corrugations, long highway runs and wet coastal roads: every BANFF tyre is developed and tested with these conditions in mind.",
  points: [
    {
      title: "Engineered for local roads",
      description: "Tread compounds and patterns chosen for Australian heat, coarse-chip bitumen and unsealed tracks.",
    },
    {
      title: "Tested before release",
      description: "Every model goes through load, high-speed and wear testing before it reaches the market.",
    },
    {
      title: "One brand, every vehicle",
      description: "Passenger, 4x4 & SUV, van and heavy-duty tyres, so a whole fleet can run on BANFF.",
    },
    {
      title: "Support nationwide",
      description: "Stock, fitment advice and technical support for workshops, fleets and retailers across Australia.",
    },
  ],
};

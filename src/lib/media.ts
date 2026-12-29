import type { BucketId } from "@/lib/buckets";

/**
 * Display-layer image map.
 *
 * Rules:
 * - Never use the legacy old-site service photo folder.
 * - Prefer client-uploaded /images/projects/works/* where the subject matches.
 * - Otherwise use the page heroes under /images/pages/*, matched by subject
 *   (hotel is not a restaurant bar; healthcare is not fire-alarm hardware).
 *
 * TODO(image): replace topic stand-ins with dedicated project photography —
 * see /docs/image-todo.md
 */

export type MediaRef = {
  src: string;
  alt: string;
  /** One-line system caption for project galleries */
  caption?: string;
  lowRes?: boolean;
  /** Silent navy fallback — never shows visitor-facing placeholder copy */
  placeholder?: boolean;
  bucket?: BucketId;
  objectPosition?: string;
  mobileObjectPosition?: string;
  /** Device crops for ultra-wide heroes. `src` is the desktop fallback. */
  sources?: {
    mobile: string;
    laptop: string;
    desktop: string;
  };
};

function responsiveHero(
  slug: string,
  alt: string,
  objectPosition = "62% center",
  mobileObjectPosition = "68% center",
): MediaRef {
  return {
    src: `/images/responsive/pc/${slug}.webp`,
    alt,
    objectPosition,
    mobileObjectPosition,
    sources: {
      mobile: `/images/responsive/mobile/${slug}.webp`,
      laptop: `/images/responsive/laptop/${slug}.webp`,
      desktop: `/images/responsive/pc/${slug}.webp`,
    },
  };
}

/** Topic photography — all sourced from /images/pages (new site library). */
export const media = {
  hvacWide: {
    src: "/images/pages/hvac-equipment-detail.jpg",
    alt: "Modern interior with exposed ceiling services, glazing and ventilation",
  },
  hvacSquare: {
    src: "/images/pages/maintenance-workshop.jpg",
    alt: "Technician servicing a rooftop air-conditioning unit",
  },
  electricalWide: {
    src: "/images/pages/electrical-installation-work.jpg",
    alt: "Organised circuit-breaker panel with colour-coded wiring",
  },
  electricalSmall: {
    src: "/images/pages/electrical-power-infrastructure.jpg",
    alt: "Electrical switchgear corridor in an industrial control room",
  },
  plumbingWide: {
    src: "/images/pages/plumbing-finished-bathroom.jpg",
    alt: "Finished bathroom with modern plumbing fixtures",
  },
  plumbingSmall: {
    src: "/images/pages/mechanical-factory-floor.jpg",
    alt: "Industrial pipework, valves and gauges on a plant wall",
  },
  elv: {
    src: "/images/pages/elv-server-racks.jpg",
    alt: "Server racks with organised low-current cabling and status lights",
  },
  fireWide: {
    src: "/images/pages/fire-services-corridor.jpg",
    alt: "Red fire-sprinkler risers and valve manifold",
  },
  fireSmall: {
    src: "/images/pages/fire-control-panels.jpg",
    alt: "Fire sprinkler riser with alarm bell, gauges and control valves",
  },
  fireStopping: {
    src: "/images/pages/fire-stopping-interior.jpg",
    alt: "Open electrical junction box showing cable pathways that need fire-stopping",
  },
  solar: {
    src: "/images/pages/solar-rooftop-array.jpg",
    alt: "Photovoltaic solar array under a clear sky",
  },
  mepPlant: {
    src: "/images/pages/mep-industrial-systems.jpg",
    alt: "Switchgear corridor with coordinated building services",
  },
  corporateOffice: {
    src: "/images/pages/clients-corporate-office.jpg",
    alt: "Contemporary glazed office corridor and workspace",
  },
  cleanInterior: {
    src: "/images/pages/projects-office-interior.jpg",
    alt: "Bright, clean interior with glass partitions and a long corridor",
  },
  residentialTower: {
    src: "/images/pages/about-glass-tower.jpg",
    alt: "Modern apartment building exterior with glass and white cladding",
  },
  reportsDesk: {
    src: "/images/pages/certifications-documents.jpg",
    alt: "Professional reviewing project documents and charts at a desk",
  },
  drawingsDesk: {
    src: "/images/pages/insights-technical-desk.jpg",
    alt: "Architectural drawings and technical plans on a desk",
  },
} as const satisfies Record<string, MediaRef>;

/** Client-uploaded project photography (named works) */
export const works = {
  artGallery: {
    src: "/images/projects/works/retail-art-gallery-interior-01.jpg",
    alt: "Finished retail gallery interior with wall lighting and open floor space.",
  },
  commercialOffice: {
    src: "/images/projects/works/office-commercial-fitout-01.jpg",
    alt: "Open-plan commercial office with ceiling services and workstations.",
  },
  etisalatOffice: {
    src: "/images/projects/works/office-etisalat-open-plan-01.jpg",
    alt: "Open-plan office floor with desks, partitions and ceiling services.",
  },
  restaurantDining: {
    src: "/images/projects/works/restaurant-dining-interior-01.jpg",
    alt: "Restaurant dining room with tables, chairs and ambient lighting.",
  },
  restaurantBar: {
    src: "/images/projects/works/restaurant-bar-lounge-01.jpg",
    alt: "Restaurant bar and lounge with decorative lighting and seating.",
  },
} as const satisfies Record<string, MediaRef>;

/** Topic-matched stock photo when a dedicated project image is unavailable. */
export const bucketStockImages: Record<BucketId, MediaRef> = {
  mep: media.mepPlant,
  "mechanical-plumbing": media.plumbingSmall,
  electrical: media.electricalWide,
  "fire-protection": media.fireWide,
  maintenance: media.hvacSquare,
};

/**
 * Prefer a real stock photo over a blank tile. Kept name for call sites that
 * previously rendered a silent navy fallback.
 */
export function silentPlaceholder(bucket: BucketId, alt: string): MediaRef {
  const stock = bucketStockImages[bucket] ?? media.mepPlant;
  return {
    ...stock,
    alt: alt || stock.alt,
    bucket,
  };
}

/** Pick a stock photo for a bucket that is not in `excludeSrcs` when possible. */
export function stockImageForBucket(
  bucket: BucketId,
  alt: string,
  excludeSrcs: string[] = [],
): MediaRef {
  const primary = silentPlaceholder(bucket, alt);
  if (!primary.src || !excludeSrcs.includes(primary.src)) return primary;

  const alternates: MediaRef[] = [
    media.hvacWide,
    media.electricalSmall,
    media.plumbingWide,
    media.elv,
    media.fireSmall,
    media.solar,
    media.corporateOffice,
    media.cleanInterior,
    works.commercialOffice,
    works.artGallery,
  ];
  const free = alternates.find((img) => img.src && !excludeSrcs.includes(img.src));
  if (free) {
    return { ...free, alt: alt || free.alt, bucket };
  }
  return primary;
}

/** Default hero slides — prefer resolveHeroSlides() dedicated files */
export const defaultHeroSlides: MediaRef[] = [
  {
    src: "/images/heroes/hero-02-electrical-installation.jpg",
    alt: "Electrician installing wiring at an electrical distribution box.",
    objectPosition: "center right",
  },
  {
    src: "/images/heroes/hero-03-plant-room-pipework.jpg",
    alt: "Plant room stainless pipework and pump sets.",
    objectPosition: "center right",
  },
];

/** Unique inner-page heroes — never reuse home hero files */
export const pageHeroes = {
  about: {
    src: "/images/pages/about-glass-tower.jpg",
    alt: "Modern geometric building exterior with glass and white cladding.",
    objectPosition: "center right",
  },
  whoWeAre: responsiveHero(
    "who-we-are-hero",
    "Electech engineers inspecting ceiling services in a Dubai office.",
  ),
  vision: {
    src: "/images/pages/vision-site-plans.jpg",
    alt: "Engineer drafting plans with an architect’s scale on a desk.",
    objectPosition: "left center",
  },
  whyChoose: responsiveHero(
    "why-choose-us-hero",
    "Project team reviewing MEP drawings and a ceiling-services model in a Dubai office.",
    "62% center",
    "42% center",
  ),
  certifications: {
    src: "/images/pages/certifications-documents.jpg",
    alt: "Professional reviewing documents and charts at a work desk.",
    objectPosition: "center center",
  },
  solutions: responsiveHero(
    "ceiling-mep-hero",
    "Coordinated ceiling services with ductwork, chilled-water pipework, cable tray and a cassette unit.",
    "center center",
    "center center",
  ),
  buildingIntelligence: responsiveHero(
    "building-intelligence-hero",
    "Connected building lobby overlooking the Dubai skyline, with lighting, climate and monitoring controls.",
  ),

  projects: responsiveHero(
    "projects-hero",
    "Fitted office with exposed ceiling services beside a villa with pool and landscape lighting.",
  ),
  careers: {
    src: "/images/pages/who-we-are-construction.jpg",
    alt: "Construction and building-services site activity.",
    objectPosition: "center 40%",
  },
  industries: {
    src: "/images/projects/works/office-commercial-fitout-01.jpg",
    alt: "Commercial office fit-out with exposed MEP ceiling services.",
    objectPosition: "center center",
  },
  insights: {
    src: "/images/pages/insights-technical-desk.jpg",
    alt: "Architectural drawings and technical plans on a study desk.",
    objectPosition: "center 35%",
  },
  clients: {
    src: "/images/pages/clients-corporate-office.jpg",
    alt: "Contemporary glazed office workspace representing client environments.",
    objectPosition: "center center",
  },
  contact: {
    src: "/images/pages/contact-dubai-coastline.jpg",
    alt: "Dubai skyline at night with towers under construction.",
    objectPosition: "center 35%",
  },
} as const satisfies Record<string, MediaRef>;

/**
 * Homepage solution cards — one image per bucket, matched by subject.
 * Maintenance is a technician servicing plant (never solar); MEP is an
 * integrated switchgear / plant corridor.
 */
export const homeBucketImages: Record<BucketId, MediaRef> = {
  mep: {
    src: "/images/responsive/cards/integrated-mep-card.webp",
    alt: "Electech technicians installing ductwork, containment, pipework and electrical panels",
    objectPosition: "center 38%",
  },
  "mechanical-plumbing": {
    src: "/images/responsive/cards/mechanical-plumbing-card.webp",
    alt: "Electech technician inspecting an air-handling unit, ductwork and booster pumps",
  },
  electrical: {
    src: "/images/responsive/cards/electrical-card.webp",
    alt: "Electech technician inspecting electrical switchgear panels",
  },
  "fire-protection": {
    src: "/images/responsive/cards/fire-protection-card.webp",
    alt: "Electech technician inspecting red fire-protection pipework and valves",
  },
  maintenance: {
    src: "/images/responsive/cards/maintenance-card.webp",
    alt: "Electech technicians maintaining electrical, HVAC and plumbing systems",
  },
};

/** Homepage Building Intelligence card photo. */
export const homeBuildingIntelligenceImage: MediaRef = {
  src: "/images/responsive/cards/building-intelligence-card.webp",
  alt: "Smart home control panel being used in a villa living room overlooking the Dubai skyline",
  objectPosition: "center right",
};

/** Why-choose panel on home — coordinated mechanical, electrical and fire services */
export const homeWhyImage: MediaRef = {
  src: "/images/responsive/cards/ceiling-mep-card.webp",
  alt: "Coordinated ceiling services with ductwork, chilled-water pipework, fire sprinkler lines, cable tray and lighting above a finished office",
  objectPosition: "40% 40%",
};

/**
 * Homepage sectors — client-revision sector list with subject-matched photos.
 * Healthcare / Government / Facility management / Villa developers from the
 * older brief are not shown (client counters use this list); gaps noted in
 * /docs/image-todo.md.
 */
export const homeSectorImages: { label: string; image: MediaRef }[] = [
  {
    label: "Residential",
    image: {
      ...media.residentialTower,
      alt: "Residential building exterior",
    },
  },
  {
    label: "Commercial",
    image: {
      ...works.commercialOffice,
      alt: "Commercial office MEP fit-out",
    },
  },
  {
    label: "Retail",
    image: { ...works.artGallery, alt: "Retail interior MEP works" },
  },
  {
    label: "Hospitality",
    image: {
      ...works.restaurantDining,
      alt: "Hospitality dining interior",
    },
  },
  {
    label: "F&B",
    image: { ...works.restaurantBar, alt: "F&B lounge interior" },
  },
  {
    label: "Industrial",
    image: {
      ...media.mepPlant,
      alt: "Industrial building-services plant corridor",
    },
  },
  {
    label: "Building Maintenance",
    image: {
      ...media.hvacSquare,
      alt: "Technician servicing plant for building maintenance",
    },
  },
];

/**
 * Story heroes — one unique src per story (12/12) so the Projects index never
 * repeats a photo. Hotel uses the dining interior (not the bar); healthcare
 * uses a clean clinical-style interior (not fire-alarm hardware).
 */
/**
 * Project heroes — Electech works photos first; otherwise subject-matched stock
 * (unique src per published villa so the Projects index does not repeat).
 */
export const storyImages: Record<string, MediaRef> = {
  "dubai-hills-villa-256": {
    src: "/images/projects/villas/villa-256-exterior.jpg",
    alt: "Modern premium villa exterior representing Dubai Hills Villa 256 MEP project.",
    caption: "Premium residential villa",
    objectPosition: "center center",
  },
  "dubai-hills-villa-39": {
    src: "/images/projects/villas/villa-39-exterior.jpg",
    alt: "Modern premium villa with pool representing Dubai Hills Villa 39 MEP project.",
    caption: "Premium residential villa",
    objectPosition: "center center",
  },
  "damac-hills-villa-f307f": {
    src: "/images/projects/villas/villa-f307f-exterior.jpg",
    alt: "Modern villa exterior at dusk representing DAMAC Hills Villa F307F MEP renovation.",
    caption: "Premium residential villa",
    objectPosition: "center 40%",
  },
  "mep-works-amazon-ecommerce-office": {
    ...works.commercialOffice,
    objectPosition: "center center",
    alt: "Commercial office MEP fit-out",
  },
  "mep-works-innovative-food-outlet-imdaad": {
    ...works.restaurantDining,
    objectPosition: "center 40%",
    alt: "Food outlet project photography",
  },
  "mep-works-atelier-difc": {
    ...works.artGallery,
    objectPosition: "center center",
    alt: "Retail MEP works photography",
  },
  "mep-works-etisalat-kifaf": {
    ...works.etisalatOffice,
    objectPosition: "center center",
    alt: "Etisalat office MEP works",
  },
};

/**
 * Project galleries — subject-matched stock until villa-specific Electech photos arrive.
 * No image repeated within a single project page (hero + gallery).
 */
export const storyGalleryImages: Record<string, MediaRef[]> = {
  "dubai-hills-villa-256": [
    {
      src: "/images/pages/electrical-installation-work.jpg",
      alt: "Organised distribution-board installation.",
      caption: "DB / SMDB and distribution upgrades",
    },
    {
      src: "/images/pages/electrical-power-infrastructure.jpg",
      alt: "Electrical switchgear and power distribution panels.",
      caption: "Power distribution infrastructure",
    },
    {
      src: "/images/pages/elv-server-racks.jpg",
      alt: "Organised low-current cabling and containment.",
      caption: "ELV / DALI containment",
    },
    {
      src: "/images/heroes/hero-03-plant-room-pipework.jpg",
      alt: "Plant-room pipework, pumps and stainless vessels.",
      caption: "Pump and water-system pipework",
    },
    {
      src: "/images/pages/mechanical-factory-floor.jpg",
      alt: "Mechanical pipework, valves and gauges on a plant wall.",
      caption: "Mechanical pipework and controls",
    },
    {
      src: "/images/services/electrical-installation.jpg",
      alt: "Electrician working on a distribution panel.",
      caption: "Electrical installation works",
    },
  ],
  "dubai-hills-villa-39": [
    {
      src: "/images/pages/electrical-installation-work.jpg",
      alt: "Circuit-breaker panel with colour-coded wiring.",
      caption: "Distribution modifications",
    },
    {
      src: "/images/pages/plumbing-finished-bathroom.jpg",
      alt: "Finished bathroom with modern sanitary fixtures.",
      caption: "Premium sanitaryware installations",
    },
    {
      src: "/images/pages/elv-server-racks.jpg",
      alt: "ELV rack and cable management.",
      caption: "ELV / DALI / automation containment",
    },
    {
      src: "/images/heroes/hero-03-plant-room-pipework.jpg",
      alt: "Stainless plant-room pumps and pipework.",
      caption: "Pump system enhancements",
    },
    {
      src: "/images/services/plumbing.jpg",
      alt: "Plumber working on chrome pipe fittings.",
      caption: "Plumbing connections",
    },
    {
      src: "/images/heroes/hero-02-electrical-installation.jpg",
      alt: "Technician installing an outdoor electrical enclosure.",
      caption: "On-site electrical installation",
    },
  ],
  "damac-hills-villa-f307f": [
    {
      src: "/images/pages/hvac-equipment-detail.jpg",
      alt: "Exposed HVAC ductwork and air diffusers.",
      caption: "HVAC duct modifications",
    },
    {
      src: "/images/services/hvac-installation.jpg",
      alt: "Technician servicing an outdoor air-conditioning unit.",
      caption: "AC equipment connections",
    },
    {
      src: "/images/pages/electrical-installation-work.jpg",
      alt: "Organised distribution-board wiring.",
      caption: "Electrical and lighting circuits",
    },
    {
      src: "/images/pages/plumbing-finished-bathroom.jpg",
      alt: "Finished bathroom with modern sanitary fixtures.",
      caption: "Sanitaryware and drainage",
    },
    {
      src: "/images/pages/mechanical-factory-floor.jpg",
      alt: "Mechanical pipework installation.",
      caption: "Plumbing and pipework modifications",
    },
    {
      src: "/images/pages/mep-industrial-systems.jpg",
      alt: "Integrated electrical plant corridor.",
      caption: "Coordinated MEP renovation services",
    },
  ],
};

/** Fallback OG JPEG (1200×630) when a project still has no raster hero. */
export const storyOgImages: Record<string, string> = {
  "dubai-hills-villa-256":
    "/images/projects/og/dubai-hills-villa-256-og.jpg",
  "dubai-hills-villa-39": "/images/projects/og/dubai-hills-villa-39-og.jpg",
  "damac-hills-villa-f307f":
    "/images/projects/og/damac-hills-villa-f307f-og.jpg",
};

export const serviceHeroImages: Record<string, MediaRef> = {
  mep: responsiveHero(
    "integrated-mep-hero",
    "Electech technicians installing ductwork, containment, pipework and electrical panels.",
    "center center",
    "center center",
  ),
  "mechanical-plumbing": responsiveHero(
    "mechanical-plumbing-hero",
    "Electech technician inspecting an air-handling unit, ductwork and booster pumps.",
    "center center",
    "center center",
  ),
  "hvac-installation": responsiveHero(
    "hvac-hero",
    "Electech technician reviewing rooftop HVAC plant and supply ductwork.",
    "center center",
    "center center",
  ),
  "plumbing-drainage-installation": {
    src: "/images/pages/plumbing-finished-bathroom.jpg",
    alt: "Finished bathroom with modern plumbing fixtures and ventilation.",
    objectPosition: "center center",
  },
  electrical: responsiveHero(
    "electrical-hero",
    "Electech technician inspecting electrical switchgear panels.",
    "center center",
    "center center",
  ),
  "electrical-installation": {
    src: "/images/pages/electrical-installation-work.jpg",
    alt: "Organised circuit-breaker panel with colour-coded wiring.",
    objectPosition: "center center",
  },
  "extra-low-voltage-installation": {
    src: "/images/pages/elv-server-racks.jpg",
    alt: "Data centre racks with organised low-current cabling and status lights.",
    objectPosition: "center center",
  },
  "solar-power-plant-installation": {
    src: "/images/pages/solar-rooftop-array.jpg",
    alt: "Photovoltaic solar array under a clear sky.",
    objectPosition: "center right",
  },
  "fire-protection": responsiveHero(
    "fire-protection-hero",
    "Electech technician inspecting red fire-protection pipework and valves.",
    "center center",
    "center center",
  ),
  "fire-fighting-fire-alarm-installation": {
    src: "/images/pages/fire-control-panels.jpg",
    alt: "Fire sprinkler riser with alarm bell, gauges and control valves.",
    objectPosition: "center 25%",
  },
  "fire-stopping-sealant-application": {
    src: "/images/pages/fire-stopping-interior.jpg",
    alt: "Open electrical switchboard showing cable pathways that require fire-stopping.",
    objectPosition: "center center",
  },
  maintenance: responsiveHero(
    "maintenance-hero",
    "Electech technician reviewing a maintenance visit with a villa owner beside the water plant.",
  ),
};

export const blogImages: Record<string, MediaRef> = {
  "mep-handover-package": {
    ...media.reportsDesk,
    objectPosition: "center 40%",
  },
  "hvac-installation-checklist-dubai": {
    ...media.hvacWide,
    objectPosition: "center 40%",
    alt: "Interior with exposed ceiling ductwork and diffusers",
  },
  "electrical-distribution-boards-fit-outs": {
    ...media.electricalWide,
    objectPosition: "center center",
  },
};

/**
 * Homepage insight cards — distinct from solutions / why / sector images.
 */
export const homeBlogImages: MediaRef[] = [
  { ...media.reportsDesk, objectPosition: "center 40%" },
  { ...media.hvacWide, objectPosition: "center 40%", alt: "Interior with exposed ceiling ductwork and diffusers" },
  { ...media.fireSmall, objectPosition: "center 25%" },
];

/** Hero / card image for a project — mapped photo, verified hero, or navy tile. */
export function getStoryDisplayImage(
  storyOrSlug: { slug: string; heroImage?: string; heroAlt?: string; hasVerifiedPhoto?: boolean; primaryBucket?: BucketId } | string,
): MediaRef {
  const slug = typeof storyOrSlug === "string" ? storyOrSlug : storyOrSlug.slug;
  const story = typeof storyOrSlug === "string" ? undefined : storyOrSlug;
  const mapped = storyImages[slug];
  if (mapped?.src) return mapped;
  if (story?.hasVerifiedPhoto && story.heroImage) {
    return {
      src: story.heroImage,
      alt: story.heroAlt || "Electech project photography",
      objectPosition: "center center",
    };
  }
  if (story?.heroImage) {
    return {
      src: story.heroImage,
      alt: story.heroAlt || "Electech project photography",
      objectPosition: "center center",
    };
  }
  return {
    src: "",
    alt: story?.heroAlt || "Electech project photography pending",
    placeholder: true,
    bucket: story?.primaryBucket ?? "mep",
  };
}

/** OG image for a project page — own hero JPG/PNG when available; never og-default.svg. */
export function getStoryOgImage(
  story: {
    slug: string;
    heroImage?: string;
    hasVerifiedPhoto?: boolean;
    primaryBucket?: BucketId;
    heroAlt?: string;
  },
): string {
  const display = getStoryDisplayImage(story);
  if (display.src && !display.src.endsWith(".svg")) return display.src;
  if (storyOgImages[story.slug]) return storyOgImages[story.slug]!;
  return "/images/projects/og/dubai-hills-villa-256-og.jpg";
}

export function getStoryGallery(slug: string): MediaRef[] {
  return storyGalleryImages[slug] ?? [];
}

export function getServiceDisplayImage(slug: string): MediaRef {
  return serviceHeroImages[slug] ?? media.mepPlant;
}

export function getBlogDisplayImage(slug: string): MediaRef {
  return blogImages[slug] ?? media.hvacWide;
}

/** @deprecated */
export const heroSlides = defaultHeroSlides;
export const bucketImages = homeBucketImages;
export const placeholder = silentPlaceholder;

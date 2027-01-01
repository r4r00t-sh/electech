import type { BucketId } from "@/lib/buckets";

export type Story = {
  title: string;
  slug: string;
  /** Optional client subtitle under the title */
  subtitle?: string;
  heroImage: string;
  heroAlt: string;
  /** When false/undefined and no mapped works photo, show navy tile (no stock). */
  hasVerifiedPhoto?: boolean;
  primaryBucket: BucketId;
  secondaryBuckets: BucketId[];
  /** Omit when the client has not supplied a publishable client name. */
  client?: string;
  /** Main contractor, when supplied for publication. */
  mainContractor?: string;
  location: string;
  /** Omit when sector is unconfirmed (e.g. government vs commercial). */
  sector?: string;
  scope: string;
  status: string;
  year?: string;
  summary: string;
  /** Unique meta description (150–160 chars) derived from overview — not the full summary. */
  metaDescription?: string;
  /** Short accurate scope text; no filler padding. */
  body: string;
  highlights?: string[];
  gallery: { src: string; alt: string }[];
  /** Extra photo sets shown as tabs beside the main project slider. */
  galleryGroups?: { title: string; photos: { src: string; alt: string }[] }[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
    company: string;
    verified: boolean;
  };
  featured?: boolean;
  /** When false, excluded from lists/sitemap and redirected to /projects. Default true for new entries. */
  published?: boolean;
};

export type TestimonialImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type TestimonialCaption = {
  title: string;
  lines?: string[];
  paragraphs?: string[];
  quote?: string;
  attribution?: string;
};

export type Testimonial = {
  id: string;
  image: TestimonialImage;
  caption?: TestimonialCaption;
};

export type BlogPost = {
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  category: string;
  author: string;
  /** ISO date (YYYY-MM-DD). Omit until a real publish date is set. */
  publishedAt?: string;
  readingTime: number;
  ogImage: string;
  ogAlt: string;
  featured?: boolean;
  /** Unreviewed insights stay unpublished until client review. */
  published?: boolean;
};

export type Certification = {
  id: string;
  name: string;
  description: string;
  badgeImage: string;
  order: number;
};

export type ClientLogo = {
  id: string;
  name: string;
  logo: string;
  url?: string;
  order: number;
};

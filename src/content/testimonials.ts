import testimonialsData from "../../data/testimonials.json";
import type { Testimonial } from "./types";

/** Client Testimonials — editable in data/testimonials.json */
export const testimonials = testimonialsData as Testimonial[];

export function hasApprovedQuote(item: Testimonial) {
  return item.quoteApproved && Boolean(item.quote.trim());
}

export function getApprovedTestimonials() {
  return testimonials.filter(hasApprovedQuote);
}

export function getAllTestimonials() {
  return getApprovedTestimonials();
}

export function getFeaturedTestimonials() {
  return getApprovedTestimonials();
}

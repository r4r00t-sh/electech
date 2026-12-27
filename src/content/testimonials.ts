import testimonialsData from "../../data/testimonials.json";
import type { Testimonial } from "./types";

/** Client testimonials — editable in data/testimonials.json */
export const testimonials = testimonialsData as Testimonial[];

export function getAllTestimonials() {
  return testimonials;
}

export function getFeaturedTestimonials() {
  return testimonials;
}

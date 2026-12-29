import { notFound } from "next/navigation";
import { ServicePageView } from "@/components/templates/ServicePageView";
import { getServiceBySlug } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

const slug = "mechanical-plumbing";

export const metadata = pageMetadata({
  title: "HVAC, Plumbing, Pumps & Filtration Dubai | Electech",
  description:
    "HVAC, ventilation, drainage, water filtration, pumping systems and solar water heating.",
  image: "/images/responsive/pc/mechanical-plumbing-hero.webp",
  path: "/solutions/mechanical-plumbing",
  absoluteTitle: true,
});

export default function Page() {
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  return (
    <ServicePageView
      service={service}
      crumbs={[{ label: "Our Solutions", href: "/solutions" },{ label: "Mechanical and Plumbing" }]}
    />
  );
}

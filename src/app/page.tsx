import Link from "next/link";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import { PhotoMedia } from "@/components/ui/PhotoMedia";
import { StatsStrip } from "@/components/widgets/StatsStrip";
import { ClientLogoStrip } from "@/components/widgets/ClientLogoStrip";
import { TestimonialsBanner } from "@/components/widgets/TestimonialsBanner";
import { BUCKETS } from "@/lib/buckets";
import { getFeaturedTestimonials } from "@/content/testimonials";

import {
  getStoryDisplayImage,
  homeBucketImages,
  homeBuildingIntelligenceImage,
  homeWhyImage,
} from "@/lib/media";
import { HeroVideo } from "@/components/home/HeroVideo";
import { ProjectGallery } from "@/components/home/ProjectGallery";
import { getProjectGallery } from "@/lib/project-gallery";
import { siteConfig } from "@/content/site";
import { aboutContent } from "@/content/about";
import { getFeaturedStories } from "@/content/stories";
import { pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Electech MEP Contractor Dubai | Electrical, HVAC & Plumbing",
  description:
    "MEP installation, upgrades and maintenance in Dubai for villas, offices, retail and hospitality.",
  image: "/images/heroes/home-hero-poster.jpg",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const stories = getFeaturedStories(3);
  const testimonials = getFeaturedTestimonials();
  const capabilityCards = [
    {
      title: "Integrated MEP",
      href: BUCKETS[0].href,
      summary: BUCKETS[0].summary,
      image: homeBucketImages[BUCKETS[0].id],
    },
    {
      title: BUCKETS[1].short,
      href: BUCKETS[1].href,
      summary: BUCKETS[1].summary,
      image: homeBucketImages[BUCKETS[1].id],
    },
    ...BUCKETS.slice(2).map((bucket) => ({
      title: bucket.short,
      href: bucket.href,
      summary: bucket.summary,
      image: homeBucketImages[bucket.id],
    })),
    {
      title: "Building Intelligence",
      href: "/solutions/building-intelligence",
      summary:
        "Connected villas, workplaces and commercial properties through practical engineering and trusted technology partnerships.",
      image: homeBuildingIntelligenceImage,
    },
  ];


  return (
    <>
      <section className="relative overflow-hidden bg-[#0a1428]">
        <div className="relative min-h-[70vh]">
          <div className="absolute inset-0">
            <HeroVideo
              src="/videos/home-hero.mp4"
              poster="/images/heroes/home-hero-poster.jpg"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 z-[1] photo-scrim-left" />
          <div className="container-site relative z-[2] flex min-h-[70vh] flex-col justify-center py-16 md:py-20">
            <h1 className="max-w-3xl text-[2.75rem] font-bold leading-[1.08] !text-white md:text-[3.5rem] lg:text-[4rem]">
              {siteConfig.tagline}
            </h1>
            <p className="mt-4 text-[15px] font-semibold uppercase tracking-wide text-green md:text-base">
              {[
                "Mechanical",
                "Electrical",
                "Plumbing",
                "Maintenance",
                "Building Intelligence",
              ].map(
                (item, index) => (
                  <span key={item}>
                    {index > 0 ? (
                      <span className="hidden md:inline"> • </span>
                    ) : null}
                    <span className="block whitespace-nowrap md:inline">
                      {item}
                    </span>
                  </span>
                ),
              )}
            </p>
            <p className="mt-5 max-w-xl text-[17px] text-white/90 md:text-lg">
              Electech delivers dependable MEP installation, system upgrades and
              maintenance services for commercial offices, residential villas,
              retail and hospitality projects across the UAE.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/solutions">Explore Our Services</Button>
              <Button href="/contact" variant="outline">
                Request a Quotation
              </Button>
            </div>
            <p className="mt-8 text-[14px] font-semibold tracking-wide text-white/80">
              ISO 9001 <span className="mx-2 text-white/40">|</span> ISO 14001{" "}
              <span className="mx-2 text-white/40">|</span> ISO 45001
            </p>
          </div>
        </div>
      </section>

      <StatsStrip />

      <Section>
        <h2 className="mb-8 text-[2.5rem] font-bold text-navy md:text-[2.75rem]">
          Choose a path
        </h2>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-md border border-navy/10 bg-mist p-6 md:p-8">
            <p className="text-[14px] font-semibold text-green">
              For Fit-Out &amp; General Contractors
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-navy">
              Your Trusted MEP Delivery Partner
            </h3>
            <p className="mt-3 max-w-[70ch] text-slate-dark">
              From commercial offices and retail spaces to hospitality and
              residential projects, Electech delivers coordinated mechanical,
              electrical and plumbing works with technical expertise, reliable
              execution and accountability—helping contractors meet project
              commitments with confidence.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/solutions/mep">Integrated MEP</Button>
              <Button href="/projects" variant="ghost">
                Selected projects
              </Button>
            </div>
          </div>
          <div className="rounded-md border border-navy/10 bg-mist p-6 md:p-8">
            <p className="text-[14px] font-semibold text-green">
              For Property Owners &amp; Facility Managers
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-navy">
              MEP Solutions for Every Space
            </h3>
            <p className="mt-3 max-w-[70ch] text-slate-dark">
              From premium villas to commercial offices, we deliver electrical
              and lighting upgrades, HVAC, plumbing, water filtration, pumping
              systems and dependable MEP maintenance.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/solutions/mechanical-plumbing">
                Mechanical &amp; Plumbing
              </Button>
              <Button href="/solutions/maintenance" variant="ghost">
                Maintenance
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-xl text-[2.5rem] font-bold text-navy md:text-[2.75rem]">
            Six Capabilities. One Coordinated Team.
          </h2>
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-navy hover:text-green"
          >
            All services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {capabilityCards.map((card, i) => (
            <FadeIn key={card.href} delay={i * 0.04}>
              <Link
                href={card.href}
                className="group flex h-full flex-col overflow-hidden rounded-md border border-navy/10 bg-white"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <PhotoMedia
                    image={card.image}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-lg font-bold text-navy">
                    {card.title}
                  </h3>
                  <p className="mt-1 flex-1 text-[15px] text-slate-dark">
                    {card.summary}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[15px] font-semibold text-navy group-hover:text-green">
                    Explore <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="text-[2.5rem] font-bold text-navy md:text-[2.75rem]">
            Featured Projects
          </h2>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-navy hover:text-green"
          >
            View all projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {stories.map((story) => (
            <Link
              key={story.slug}
              href={`/projects/${story.slug}`}
              className="group overflow-hidden rounded-md border border-navy/10 bg-white"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                <PhotoMedia
                  image={getStoryDisplayImage(story)}
                  sizes="33vw"
                />
              </div>
              <div className="p-5">
                <p className="text-[14px] font-semibold text-green">
                  {story.location}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-navy group-hover:text-green">
                  {story.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-[15px] text-slate-dark">
                  {story.scope}
                </p>
                <span className="mt-4 inline-flex text-[15px] font-semibold text-navy group-hover:text-green">
                  View Project
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <ProjectGallery {...getProjectGallery()} />

      <ClientLogoStrip />

      {testimonials.length ? (
        <TestimonialsBanner items={testimonials} />
      ) : null}

      <section className="bg-mist">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[320px] lg:min-h-[max(520px,36vw)]">
            <PhotoMedia image={homeWhyImage} sizes="100vw" />
          </div>
          <div className="section-pad px-[clamp(16px,4vw,64px)]">
            <h2 className="text-[2.5rem] font-bold text-navy md:text-[2.75rem]">
              Why Clients Work With Electech
            </h2>
            <p className="mt-4 max-w-[70ch] text-[17px] text-slate-dark">
              {aboutContent.homeWhy.intro}
            </p>
            <ul className="mt-8 space-y-4">
              {aboutContent.homeWhy.points.map((point) => (
                <li key={point.title} className="border-l-2 border-green pl-4">
                  <h3 className="font-display text-[17px] font-bold text-navy">
                    {point.title}
                  </h3>
                  <p className="mt-1 max-w-[70ch] text-[15px] text-slate-dark">
                    {point.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Section>
        <div className="rounded-md bg-navy px-6 py-10 md:px-10 md:py-12">
          <h2 className="font-display text-2xl font-bold !text-white md:text-3xl">
            Planning an MEP Project?
          </h2>
          <p className="mt-3 max-w-[70ch] text-white/75">
            From a villa water-system upgrade to a commercial office MEP
            installation, our team can review your requirements and propose a
            practical scope of work.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/contact">Request a Quotation</Button>
            <a
              href={`tel:${siteConfig.phoneTel}`}
              className="inline-flex items-center gap-2 rounded-md border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              <Phone className="h-4 w-4" /> Call
            </a>
            <a
              href={whatsappLink(siteConfig.whatsappTel)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}

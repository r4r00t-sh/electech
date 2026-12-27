"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Testimonial, TestimonialImage } from "@/content/types";
import { Section } from "@/components/ui/Section";

type Slide = {
  id: string;
  image: TestimonialImage;
  title: string;
  details?: string;
  description?: string;
  quote: string;
  name?: string;
};

function originalSrc(src: string) {
  return encodeURI(src);
}

function toSlide(item: Testimonial): Slide {
  return {
    id: item.id,
    image: item.mainImage,
    title: item.title || item.clientName,
    details: item.subtitle,
    description: item.description,
    quote: item.quote,
    name: item.attribution,
  };
}

function BoardImage({
  image,
  priority,
  onOpen,
}: {
  image: TestimonialImage;
  priority?: boolean;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      className="relative mx-auto block w-full cursor-pointer bg-transparent p-0"
      style={{ aspectRatio: "1184 / 845", maxWidth: image.width }}
      aria-label={`View ${image.alt} full screen`}
      onClick={onOpen}
    >
      <Image
        src={originalSrc(image.src)}
        alt={image.alt}
        fill
        unoptimized
        priority={priority}
        sizes="(max-width: 1023px) 100vw, 900px"
        className="object-contain"
      />
    </button>
  );
}

function FullScreenImage({
  image,
  onClose,
}: {
  image: TestimonialImage;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white p-4"
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="Close full screen image"
        className="absolute top-4 right-4 z-[101] flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 bg-white text-navy"
        onClick={onClose}
      >
        <X className="h-5 w-5" />
      </button>
      <div
        className="max-h-[92vh] max-w-[96vw] overflow-auto"
        onClick={(event) => event.stopPropagation()}
      >
        <Image
          src={originalSrc(image.src)}
          alt={image.alt}
          width={image.width}
          height={image.height}
          unoptimized
          className="h-auto w-auto max-h-[92vh] max-w-[96vw]"
          style={{
            width: "auto",
            height: "auto",
            maxWidth: `min(96vw, ${image.width}px)`,
            maxHeight: "92vh",
          }}
        />
      </div>
    </div>,
    document.body,
  );
}

function ExpandableDescription({
  text,
  expanded,
  onToggle,
}: {
  text: string;
  expanded: boolean;
  onToggle: () => void;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [overflows, setOverflows] = useState(text.length > 140);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node || expanded) return;
    setOverflows(node.scrollHeight > node.clientHeight + 1);
  }, [text, expanded]);

  return (
    <div className="mt-3">
      <p
        ref={ref}
        className={`text-[16px] leading-relaxed text-slate-dark ${
          expanded ? "" : "line-clamp-3"
        }`}
      >
        {text}
      </p>
      {overflows || expanded ? (
        <button
          type="button"
          className="mt-1 text-[15px] font-semibold text-green underline underline-offset-2"
          onClick={onToggle}
        >
          {expanded ? "Read less" : "Read more"}
        </button>
      ) : null}
    </div>
  );
}

export function ClientTestimonials({ items }: { items: Testimonial[] }) {
  const slides = items.map(toSlide);
  const [index, setIndex] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const pointerStart = useRef<number | null>(null);
  const swiped = useRef(false);

  const count = slides.length;
  const current = slides[index] ?? null;
  const openSlide = slides.find((slide) => slide.id === openId) ?? null;

  const goTo = useCallback(
    (next: number) => {
      if (!count) return;
      setIndex((next + count) % count);
      setExpandedId(null);
    },
    [count],
  );

  const goPrev = useCallback(() => goTo(index - 1), [goTo, index]);
  const goNext = useCallback(() => goTo(index + 1), [goTo, index]);

  useEffect(() => {
    if (index >= count) setIndex(0);
  }, [count, index]);

  if (!current) return null;

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStart.current = event.clientX;
    swiped.current = false;
  }

  function onPointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    if (pointerStart.current == null) return;
    const delta = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(delta) < 40) return;
    swiped.current = true;
    if (delta < 0) goNext();
    else goPrev();
  }

  function openImage(id: string) {
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    setOpenId(id);
  }

  return (
    <Section tone="mist">
      <h2 className="text-[2.5rem] font-bold text-navy md:text-[2.75rem]">
        Client Testimonials
      </h2>

      <div
        className="relative mt-8 w-full outline-none"
        role="region"
        aria-roledescription="carousel"
        aria-label="Client testimonials"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            goPrev();
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            goNext();
          }
        }}
      >
        <div className="relative">
          <div
            className="grid"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              pointerStart.current = null;
            }}
          >
            {slides.map((slide, slideIndex) => {
              const active = slideIndex === index;
              return (
                <article
                  key={slide.id}
                  className={`col-start-1 row-start-1 rounded-[6px] border border-navy/10 bg-white p-8 ${
                    active ? "visible" : "invisible"
                  }`}
                  aria-hidden={!active}
                  inert={!active ? true : undefined}
                >
                  <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
                    <div className="flex items-center justify-center">
                      <BoardImage
                        image={slide.image}
                        priority={slideIndex === 0}
                        onOpen={() => openImage(slide.id)}
                      />
                    </div>

                    <div className="flex flex-col justify-center">
                      <h3 className="font-display text-xl font-bold text-navy md:text-2xl">
                        {slide.title}
                      </h3>
                      {slide.details ? (
                        <p className="mt-2 text-[14px] font-semibold text-green">
                          {slide.details}
                        </p>
                      ) : null}
                      {slide.description ? (
                        <ExpandableDescription
                          text={slide.description}
                          expanded={expandedId === slide.id}
                          onToggle={() =>
                            setExpandedId((currentId) =>
                              currentId === slide.id ? null : slide.id,
                            )
                          }
                        />
                      ) : null}
                      <blockquote className="mt-4 text-[20px] leading-[1.55] text-slate-dark">
                        <p>“{slide.quote}”</p>
                      </blockquote>
                      {slide.name ? (
                        <p className="mt-3 text-[13px] font-bold text-navy">
                          {slide.name}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {count > 1 ? (
            <>
              <button
                type="button"
                aria-label="Previous client"
                className="absolute top-1/2 left-1 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-navy/15 bg-white text-navy shadow-sm lg:left-0 lg:-translate-x-1/2"
                onClick={goPrev}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next client"
                className="absolute top-1/2 right-1 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-navy/15 bg-white text-navy shadow-sm lg:right-0 lg:translate-x-1/2"
                onClick={goNext}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          ) : null}
        </div>

        {count > 1 ? (
          <div className="mt-5 flex flex-col items-center gap-2">
            <p className="text-[14px] font-semibold text-navy" aria-live="polite">
              {index + 1} / {count}
            </p>
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Testimonial slides"
            >
              {slides.map((slide, slideIndex) => {
                const active = slideIndex === index;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Show ${slide.title}`}
                    className={`h-2.5 w-2.5 rounded-full ${
                      active ? "bg-navy" : "bg-navy/25"
                    }`}
                    onClick={() => goTo(slideIndex)}
                  />
                );
              })}
            </div>
          </div>
        ) : null}
      </div>

      {openSlide ? (
        <FullScreenImage
          image={openSlide.image}
          onClose={() => setOpenId(null)}
        />
      ) : null}
    </Section>
  );
}

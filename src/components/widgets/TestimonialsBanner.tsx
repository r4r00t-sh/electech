"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from "lucide-react";
import type { Testimonial, TestimonialImage } from "@/content/types";
import { cn } from "@/lib/utils";

function BoardImage({
  image,
  priority,
}: {
  image: TestimonialImage;
  priority?: boolean;
}) {
  return (
    <div
      className="mx-auto block w-full bg-white"
      style={{ maxWidth: image.width }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        unoptimized
        priority={priority}
        className="h-auto w-full"
        sizes="(max-width: 1023px) 100vw, 50vw"
      />
    </div>
  );
}

export function TestimonialsBanner({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (paused || items.length < 2) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, [paused, items.length]);

  if (!items.length) return null;
  const current = items[index] ?? items[0];
  const caption = current.caption;

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
    setPaused(true);
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartX.current;
    touchStartX.current = null;
    if (start == null || items.length < 2) return;
    const end = e.changedTouches[0]?.clientX ?? start;
    const delta = end - start;
    if (Math.abs(delta) < 40) return;
    setIndex((i) =>
      delta < 0 ? (i + 1) % items.length : (i - 1 + items.length) % items.length,
    );
  };

  return (
    <section
      className="bg-navy"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div className="section-pad px-[clamp(16px,4vw,64px)]">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="font-display text-[2.5rem] font-bold !text-white md:text-[2.75rem]">
              What our clients say
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 text-white hover:bg-white/10"
                aria-label="Previous testimonial"
                onClick={() =>
                  setIndex((i) => (i - 1 + items.length) % items.length)
                }
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 text-white hover:bg-white/10"
                aria-label="Next testimonial"
                onClick={() => setIndex((i) => (i + 1) % items.length)}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 text-white hover:bg-white/10"
                aria-label={paused ? "Play testimonials" : "Pause testimonials"}
                onClick={() => setPaused((p) => !p)}
              >
                {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div aria-live="polite">
            {caption ? (
              <div>
                <h3 className="font-display text-2xl font-bold !text-white">
                  {caption.title}
                </h3>
                {caption.lines?.length ? (
                  <div className="mt-3 space-y-1 text-[15px] text-white/80">
                    {caption.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                ) : null}
                {caption.paragraphs?.length || caption.quote ? (
                  <div className="mt-6">
                    <Quote className="mb-3 h-7 w-7 text-green" aria-hidden />
                    {caption.paragraphs?.length ? (
                      <div className="max-w-[70ch] space-y-3 text-lg leading-relaxed text-white md:text-xl">
                        {caption.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    ) : null}
                    {caption.quote ? (
                      <blockquote className="max-w-[70ch] text-lg leading-relaxed text-white md:text-xl">
                        “{caption.quote}”
                      </blockquote>
                    ) : null}
                    {caption.attribution ? (
                      <p className="mt-4 text-[15px] font-medium text-white/80">
                        {caption.attribution}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="mt-8 flex gap-2" role="tablist" aria-label="Testimonials">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                className={cn(
                  "h-2.5 w-2.5 rounded-full transition",
                  i === index ? "bg-green" : "bg-white/30 hover:bg-white/50",
                )}
                onClick={() => setIndex(i)}
                aria-label={`Show testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="flex min-h-[280px] items-center justify-center bg-navy-deep px-4 py-6 lg:min-h-full lg:px-8 lg:py-10">
          <BoardImage image={current.image} priority={index === 0} />
        </div>
      </div>
    </section>
  );
}

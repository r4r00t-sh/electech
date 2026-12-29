"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Photo = { src: string; alt: string };

/** Signed distance from the active slide, wrapped so the slider loops both ways. */
function offsetFrom(i: number, active: number, count: number) {
  const d = (((i - active) % count) + count) % count;
  return d > count / 2 ? d - count : d;
}

export function ProjectSlider({
  photos,
  label,
  compact = false,
  href,
}: {
  photos: Photo[];
  label: string;
  /** Smaller controls and no thumbnails, for listing cards. */
  compact?: boolean;
  /** When set, clicking a photo opens this page. */
  href?: string;
}) {
  const count = photos.length;
  const [{ index, prev, slide }, setState] = useState({
    index: 0,
    prev: 0,
    slide: false,
  });
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0]));
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const thumbs = useRef<HTMLDivElement>(null);

  const go = (target: number, animate = true) => {
    const next = ((target % count) + count) % count;
    setLoaded((current) => {
      const updated = new Set(current);
      for (const d of [-1, 0, 1]) updated.add((next + d + count) % count);
      return updated;
    });
    setState((s) =>
      s.index === next ? s : { index: next, prev: s.index, slide: animate },
    );
  };

  const preloadNeighbours = () => {
    if (loaded.size > 1) return;
    setLoaded(new Set([0, 1 % count, count - 1]));
  };

  // Keep the active thumbnail in view without scrolling the page.
  useEffect(() => {
    const strip = thumbs.current;
    const thumb = strip?.children[index] as HTMLElement | undefined;
    if (!strip || !thumb || strip.scrollWidth <= strip.clientWidth) return;
    strip.scrollTo({
      left: thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [index]);

  if (!count) return null;

  const sizes = compact
    ? "(max-width: 768px) 100vw, 33vw"
    : "(max-width: 1024px) 100vw, 60vw";

  const arrow = cn(
    "absolute top-1/2 z-10 flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-navy shadow-md transition-colors hover:bg-navy hover:text-white",
    compact ? "h-9 w-9" : "h-10 w-10 md:h-12 md:w-12",
  );
  const icon = compact ? "h-5 w-5" : "h-5 w-5 md:h-6 md:w-6";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`${label} photos`}
      className="min-w-0"
      onPointerEnter={preloadNeighbours}
      onFocus={preloadNeighbours}
      onKeyDown={(e) => {
        swiped.current = false;
        if (e.key === "ArrowLeft") go(index - 1);
        else if (e.key === "ArrowRight") go(index + 1);
        else return;
        e.preventDefault();
      }}
    >
      <div
        className={cn(
          "relative aspect-[4/3] touch-pan-y touch-pinch-zoom overflow-hidden bg-[#0a1428] select-none",
          !compact && "rounded-md",
        )}
        onPointerDown={(e) => {
          preloadNeighbours();
          swiped.current = false;
          swipe.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => {
          const start = swipe.current;
          swipe.current = null;
          if (!start) return;
          const dx = e.clientX - start.x;
          const dy = e.clientY - start.y;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            swiped.current = true;
            go(index + (dx < 0 ? 1 : -1));
          }
        }}
        onPointerCancel={() => {
          swipe.current = null;
        }}
        onClickCapture={(e) => {
          if (!swiped.current) return;
          swiped.current = false;
          e.preventDefault();
          e.stopPropagation();
        }}
        onDragStart={(e) => e.preventDefault()}
      >
        {photos.map((photo, i) => {
          const offset = offsetFrom(i, index, count);
          const moved = Math.abs(offset - offsetFrom(i, prev, count));
          const active = i === index;
          const image = loaded.has(i) ? (
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={sizes}
              draggable={false}
              priority={!compact && i === 0}
              loading={i === 0 ? undefined : "eager"}
              className="object-contain"
            />
          ) : null;
          return (
            <div
              key={photo.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={!active}
              inert={!active}
              className={cn(
                "absolute inset-0",
                slide && moved === 1 && "transition-transform duration-500 ease-out",
              )}
              style={{ transform: `translateX(${offset * 100}%)` }}
            >
              {image}
            </div>
          );
        })}

        {href ? (
          <Link
            href={href}
            tabIndex={-1}
            aria-label={`View ${label}`}
            className="absolute inset-0"
          />
        ) : null}

        {count > 1 ? (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              className={cn(arrow, compact ? "left-2" : "left-2 md:left-4")}
              onClick={() => go(index - 1)}
            >
              <ChevronLeft className={icon} aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              className={cn(arrow, compact ? "right-2" : "right-2 md:right-4")}
              onClick={() => go(index + 1)}
            >
              <ChevronRight className={icon} aria-hidden />
            </button>
            <p
              aria-live="polite"
              className={cn(
                "pointer-events-none absolute z-10 rounded-md bg-black/65 font-semibold text-white tabular-nums",
                compact
                  ? "right-2 bottom-2 px-2 py-0.5 text-[12px]"
                  : "right-3 bottom-3 px-3 py-1 text-[14px]",
              )}
            >
              <span className="sr-only">Photo </span>
              {index + 1} / {count}
            </p>
          </>
        ) : null}
      </div>

      {!compact && count > 1 ? (
        <div
          ref={thumbs}
          className="relative mt-2 flex gap-2 overflow-x-auto p-1.5 [scrollbar-width:none]"
        >
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              aria-label={`Show photo ${i + 1}: ${photo.alt}`}
              aria-current={i === index}
              onClick={() => go(i, Math.abs(offsetFrom(i, index, count)) === 1)}
              className={cn(
                "relative aspect-[4/3] min-w-[64px] flex-1 cursor-pointer overflow-hidden rounded-sm bg-mist transition-opacity",
                i === index
                  ? "ring-2 ring-green ring-offset-2"
                  : "opacity-60 hover:opacity-100",
              )}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                sizes="120px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import type { GalleryImage } from "@/lib/project-gallery";
import { cn } from "@/lib/utils";
import styles from "./ProjectGallery.module.css";

// Keep in sync with ProjectGallery.module.css.
const HEIGHT_MOBILE = 180;
const HEIGHT_DESKTOP = 280;
const GAP = 16;
const SPEED = 40; // px per second
const INITIAL_VIEWPORT = 3840;
const TOUCH_HOLD_MS = 1200;

type Direction = "left" | "right";

function setWidth(images: GalleryImage[], height: number) {
  return images.reduce(
    (sum, img) => sum + (height * img.width) / img.height + GAP,
    0,
  );
}

function repeatsFor(images: GalleryImage[], height: number, viewport: number) {
  return Math.max(1, Math.ceil(viewport / setWidth(images, height)));
}

function ratioStyle(img: GalleryImage) {
  return { "--ratio": img.width / img.height } as CSSProperties;
}

function GalleryRow({
  images,
  label,
  direction,
  paused,
  near,
  onOpen,
}: {
  images: GalleryImage[];
  label: string;
  direction: Direction;
  paused: boolean;
  near: boolean;
  onOpen: (index: number) => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchTimer = useRef<number | undefined>(undefined);
  const [touching, setTouching] = useState(false);
  const [focused, setFocused] = useState(false);
  const [repeats, setRepeats] = useState(() =>
    repeatsFor(images, HEIGHT_DESKTOP, INITIAL_VIEWPORT),
  );

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const observer = new ResizeObserver(() => {
      const height = window.matchMedia("(min-width: 768px)").matches
        ? HEIGHT_DESKTOP
        : HEIGHT_MOBILE;
      setRepeats(repeatsFor(images, height, row.clientWidth));
    });
    observer.observe(row);
    return () => observer.disconnect();
  }, [images]);

  useEffect(() => () => window.clearTimeout(touchTimer.current), []);

  const holdTouch = () => {
    window.clearTimeout(touchTimer.current);
    setTouching(true);
  };
  const releaseTouch = () => {
    window.clearTimeout(touchTimer.current);
    touchTimer.current = window.setTimeout(
      () => setTouching(false),
      TOUCH_HOLD_MS,
    );
  };

  /** Seek the animation so a keyboard-focused picture is on screen. */
  const onFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const row = rowRef.current;
    const track = trackRef.current;
    if (!row || !track || !target.matches(":focus-visible")) return;
    setFocused(true);
    const animation = track.getAnimations()[0];
    if (!animation) return;
    const rowBox = row.getBoundingClientRect();
    const box = target.getBoundingClientRect();
    if (box.left >= rowBox.left && box.right <= rowBox.right) return;

    const groupWidth = track.getBoundingClientRect().width / 2;
    const offset = box.left - track.getBoundingClientRect().left;
    const shift = Math.min(groupWidth, Math.max(0, offset - GAP));
    const progress =
      direction === "left" ? shift / groupWidth : 1 - shift / groupWidth;
    const duration = Number(animation.effect?.getTiming().duration ?? 0);
    animation.currentTime = Math.min(progress, 0.9999) * duration;
  };

  const trackStyle = {
    "--duration-mobile": `${(setWidth(images, HEIGHT_MOBILE) * repeats) / SPEED}s`,
    "--duration-desktop": `${(setWidth(images, HEIGHT_DESKTOP) * repeats) / SPEED}s`,
  } as CSSProperties;

  const renderGroup = (group: number) => (
    <div
      key={group}
      className={cn(styles.group, group > 0 && styles.clone)}
      aria-hidden={group > 0 || undefined}
    >
      {Array.from({ length: repeats }, (_, repeat) =>
        images.map((img, index) => {
          const clone = group > 0 || repeat > 0;
          const ratio = img.width / img.height;
          return (
            <button
              key={`${repeat}-${img.src}`}
              type="button"
              className={cn(styles.item, clone && styles.clone)}
              style={ratioStyle(img)}
              tabIndex={clone ? -1 : undefined}
              aria-hidden={clone || undefined}
              aria-label={`View full screen: ${img.alt}`}
              onClick={() => onOpen(index)}
            >
              <Image
                src={img.src}
                alt={clone ? "" : img.alt}
                width={img.width}
                height={img.height}
                data-gallery-src={clone ? undefined : img.src}
                loading={near && !clone ? "eager" : "lazy"}
                draggable={false}
                sizes={`(min-width: 768px) ${Math.ceil(HEIGHT_DESKTOP * ratio)}px, ${Math.ceil(HEIGHT_MOBILE * ratio)}px`}
              />
            </button>
          );
        }),
      )}
    </div>
  );

  const headingId = `project-gallery-${label.toLowerCase()}`;

  return (
    <div role="group" aria-labelledby={headingId}>
      <div className="container-site mb-4">
        <h3 id={headingId} className="text-xl font-bold text-navy md:text-2xl">
          {label}
        </h3>
      </div>
      <div
        ref={rowRef}
        className={styles.row}
        onTouchStart={holdTouch}
        onTouchEnd={releaseTouch}
        onTouchCancel={releaseTouch}
        onFocus={onFocus}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setFocused(false);
          }
        }}
      >
        <div
          ref={trackRef}
          className={styles.track}
          style={trackStyle}
          data-direction={direction}
          data-paused={paused || touching || focused}
        >
          {renderGroup(0)}
          {renderGroup(1)}
        </div>
      </div>
    </div>
  );
}

const controlClass =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-white/25 bg-white/10 text-white hover:bg-white/20";

function Lightbox({
  images,
  index,
  onChange,
  onClose,
}: {
  images: GalleryImage[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const swipeX = useRef<number | null>(null);
  const img = images[index];
  // Reuse the already loaded thumbnail while the full-size picture downloads.
  const thumb = document.querySelector<HTMLImageElement>(
    `img[data-gallery-src="${img.src}"]`,
  );
  const placeholder = thumb?.naturalWidth ? thumb.currentSrc : "";
  const many = images.length > 1;
  const step = (delta: number) =>
    onChange((index + delta + images.length) % images.length);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();
    return () => {
      root.style.overflow = previous;
      dialog.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-label="Project Gallery full screen view"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      onTouchStart={(e) => {
        swipeX.current =
          e.touches.length === 1 ? e.touches[0].clientX : null;
      }}
      onTouchEnd={(e) => {
        const start = swipeX.current;
        swipeX.current = null;
        if (start == null || (window.visualViewport?.scale ?? 1) > 1) return;
        const delta = e.changedTouches[0].clientX - start;
        if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1);
      }}
    >
      <div className="flex items-center justify-between gap-4 px-3 py-3 md:px-6">
        <p className="text-sm text-white/80" aria-live="polite">
          {index + 1} / {images.length}
        </p>
        <button
          type="button"
          className={controlClass}
          aria-label="Close full screen view"
          onClick={onClose}
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <div
        className={styles.stage}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <Image
          key={img.src}
          src={img.src}
          alt={img.alt}
          width={img.width}
          height={img.height}
          loading="eager"
          sizes="100vw"
          className={styles.full}
          style={{
            ...ratioStyle(img),
            backgroundImage: placeholder ? `url("${placeholder}")` : undefined,
          }}
        />
      </div>
      {many ? (
        <div className="flex justify-center gap-4 pb-4 md:pointer-events-none md:absolute md:inset-x-4 md:top-1/2 md:-translate-y-1/2 md:justify-between md:pb-0">
          <button
            type="button"
            className={cn(controlClass, "pointer-events-auto")}
            aria-label="Previous picture"
            onClick={() => step(-1)}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            className={cn(controlClass, "pointer-events-auto")}
            aria-label="Next picture"
            onClick={() => step(1)}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      ) : null}
    </dialog>
  );
}

export function ProjectGallery({
  commercial,
  residential,
}: {
  commercial: GalleryImage[];
  residential: GalleryImage[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [near, setNear] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const all = [...commercial, ...residential];

  // Load the remaining pictures shortly before the gallery scrolls into view,
  // so they are ready when the loop brings them on screen.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  if (!all.length) return null;
  const halted = paused || openIndex !== null;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="project-gallery-title"
      className={cn(
        styles.section,
        "overflow-hidden bg-white pb-[clamp(3.5rem,5.5vw,5.5rem)]",
      )}
    >
      <div className="container-site mb-8 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2
          id="project-gallery-title"
          className="text-[2.5rem] font-bold text-navy md:text-[2.75rem]"
        >
          Project Gallery
        </h2>
        <button
          type="button"
          className={cn(
            styles.toggle,
            "inline-flex items-center gap-2 rounded-md border border-navy/20 px-4 py-2.5 text-[15px] font-semibold text-navy transition-colors hover:border-navy/40 hover:bg-mist",
          )}
          aria-label={paused ? "Play gallery" : "Pause gallery"}
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? (
            <Play className="h-4 w-4" aria-hidden />
          ) : (
            <Pause className="h-4 w-4" aria-hidden />
          )}
          {paused ? "Play" : "Pause"}
        </button>
      </div>

      <div className={styles.rows}>
        {commercial.length ? (
          <GalleryRow
            images={commercial}
            label="Commercial"
            direction="right"
            paused={halted}
            near={near}
            onOpen={setOpenIndex}
          />
        ) : null}
        {residential.length ? (
          <GalleryRow
            images={residential}
            label="Residential"
            direction="left"
            paused={halted}
            near={near}
            onOpen={(i) => setOpenIndex(commercial.length + i)}
          />
        ) : null}
      </div>

      {openIndex !== null ? (
        <Lightbox
          images={all}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      ) : null}
    </section>
  );
}

import Image from "next/image";
import {
  Building2,
  Cable,
  Flame,
  Wrench,
  Settings2,
} from "lucide-react";
import type { MediaRef } from "@/lib/media";
import type { BucketId } from "@/lib/buckets";
import { cn } from "@/lib/utils";

const bucketIcons: Record<BucketId, typeof Wrench> = {
  mep: Settings2,
  "mechanical-plumbing": Wrench,
  electrical: Cable,
  "fire-protection": Flame,
  maintenance: Building2,
};

export function PhotoMedia({
  image,
  className,
  sizes = "100vw",
  priority,
  objectPosition,
  fill = true,
}: {
  image: MediaRef;
  className?: string;
  sizes?: string;
  priority?: boolean;
  objectPosition?: string;
  fill?: boolean;
}) {
  const position = objectPosition ?? image.objectPosition;

  // Blank navy only when no src is available — callers should prefer stock photos.
  if (!image.src) {
    const Icon = image.bucket ? bucketIcons[image.bucket] : Settings2;
    return (
      <div
        className={cn(
          "flex h-full w-full items-center justify-center bg-navy-deep text-white/70",
          className,
        )}
        role="img"
        aria-label={image.alt}
      >
        <Icon className="h-10 w-10 text-green" aria-hidden />
      </div>
    );
  }

  if (image.sources) {
    return (
      <picture className="absolute inset-0 block h-full w-full">
        <source media="(max-width: 767px)" srcSet={image.sources.mobile} />
        <source media="(max-width: 1439px)" srcSet={image.sources.laptop} />
        <img
          src={image.sources.desktop}
          alt={image.alt}
          className={cn(
            "hero-crop h-full w-full object-cover",
            className,
          )}
          style={{
            ["--hero-pos" as string]: image.objectPosition ?? "62% center",
            ["--hero-pos-mobile" as string]:
              image.mobileObjectPosition ?? "68% center",
          }}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : "auto"}
        />
      </picture>
    );
  }

  if (fill) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority={priority}
        className={cn("object-cover", className)}
        style={position ? { objectPosition: position } : undefined}
        sizes={sizes}
      />
    );
  }

  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={1200}
      height={800}
      priority={priority}
      className={cn("h-full w-full object-cover", className)}
      style={position ? { objectPosition: position } : undefined}
      sizes={sizes}
    />
  );
}

"use client";

import { useState } from "react";
import { ProjectSlider } from "@/components/projects/ProjectSlider";
import { cn } from "@/lib/utils";

type Photo = { src: string; alt: string };

export function ProjectGalleryTabs({
  groups,
  label,
}: {
  groups: { title: string; photos: Photo[] }[];
  label: string;
}) {
  const [active, setActive] = useState(0);
  const group = groups[active] ?? groups[0];
  if (!group) return null;

  return (
    <>
      <div
        role="tablist"
        aria-label={`${label} photo groups`}
        className="flex flex-wrap gap-2 lg:col-start-2 lg:row-start-2"
      >
        {groups.map((item, i) => (
          <button
            key={item.title}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={cn(
              "rounded-md px-4 py-2 text-[15px] font-semibold transition",
              i === active
                ? "bg-navy text-white"
                : "border border-navy/10 bg-white text-navy hover:border-navy/30",
            )}
            onClick={() => setActive(i)}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div className="min-w-0 lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:self-start">
        <ProjectSlider
          key={group.title}
          photos={group.photos}
          label={`${label} ${group.title}`}
        />
      </div>
    </>
  );
}

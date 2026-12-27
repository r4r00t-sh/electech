"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export function HeroVideo({
  src,
  poster,
}: {
  src: string;
  poster: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const reduce = mq.matches;
      setReduceMotion(reduce);
      const video = videoRef.current;
      if (!video) return;
      if (reduce) {
        video.pause();
        return;
      }
      video.muted = true;
      void video.play().catch(() => {});
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <div className="absolute inset-0">
      <Image
        src={poster}
        alt=""
        fill
        priority
        className="object-cover object-[55%_center] md:object-[68%_center]"
        sizes="100vw"
      />
      {reduceMotion ? null : (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover object-[55%_center] md:object-[68%_center]"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={poster}
          disablePictureInPicture
          aria-hidden
        >
          <source src={src} type="video/mp4" />
        </video>
      )}
    </div>
  );
}

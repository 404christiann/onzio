"use client";

import { useEffect, useRef } from "react";

/**
 * The Rose City homepage on a phone, playing: a muted 11-second loop cut from a
 * phone recording of the site (public/video). It stays on its poster when the
 * visitor asks for reduced motion.
 */
export function HeroClip({ label, className }: { label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.pause();
  }, []);
  return (
    <video ref={ref} className={className} aria-label={label} width={440} height={956} poster="/video/rose-city-phone.jpg" autoPlay muted loop playsInline preload="metadata">
      <source src="/video/rose-city-phone.mp4" type="video/mp4" />
    </video>
  );
}

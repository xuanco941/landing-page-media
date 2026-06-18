"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ScrollProgress({
  className = "",
  color = "var(--magenta)",
  height = 3,
}: {
  className?: string;
  color?: string;
  height?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const bar = ref.current;
    if (!bar) return;
    gsap.to(bar, {
      scaleX: 1,
      transformOrigin: "left center",
      ease: "none",
      scrollTrigger: {
        start: 0,
        end: "max",
        scrub: 0.3,
      },
    });
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-[60] pointer-events-none ${className}`}
      style={{ height }}
    >
      <div
        ref={ref}
        className="h-full w-full"
        style={{ background: color, transform: "scaleX(0)", transformOrigin: "left center" }}
      />
    </div>
  );
}

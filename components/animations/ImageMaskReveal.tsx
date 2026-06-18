"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type CSSProperties } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ImageMaskReveal({
  children,
  className = "",
  start = "top 80%",
  direction = "up",
  once = true,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  start?: string;
  direction?: "up" | "down" | "left" | "right";
  once?: boolean;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const fromClip =
    direction === "up"
      ? "inset(100% 0 0 0)"
      : direction === "down"
      ? "inset(0 0 100% 0)"
      : direction === "left"
      ? "inset(0 100% 0 0)"
      : "inset(0 0 0 100%)";

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      gsap.fromTo(
        el,
        { clipPath: fromClip, scale: 1.08 },
        {
          clipPath: "inset(0% 0 0 0)",
          scale: 1,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start, once },
        }
      );
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      className={className}
      style={{ clipPath: fromClip, willChange: "clip-path, transform", ...style }}
    >
      {children}
    </div>
  );
}

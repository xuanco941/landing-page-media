"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function StaggerGrid({
  children,
  selector = "[data-stagger]",
  className = "",
  start = "top 85%",
  stagger = 0.08,
  y = 40,
  scale = 0.96,
}: {
  children: React.ReactNode;
  selector?: string;
  className?: string;
  start?: string;
  stagger?: number;
  y?: number;
  scale?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const items = ref.current?.querySelectorAll(selector);
      if (!items?.length) return;
      gsap.fromTo(
        items,
        { opacity: 0, y, scale },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          stagger,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start, once: true },
        }
      );
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

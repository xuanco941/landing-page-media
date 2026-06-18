"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ScrollFloat({
  children,
  className = "",
  amount = 30,
  start = "top bottom",
  end = "bottom top",
}: {
  children: React.ReactNode;
  className?: string;
  amount?: number;
  start?: string;
  end?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const tween = gsap.fromTo(
        el,
        { y: amount, opacity: 0.6 },
        {
          y: -amount,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: el, start, end, scrub: 0.8 },
        }
      );
      return () => {
        tween.scrollTrigger?.kill();
      };
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className} style={{ willChange: "transform, opacity" }}>
      {children}
    </div>
  );
}

"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function CountUp({
  value,
  className = "",
  duration = 1.8,
  format = "int",
  start = "top 85%",
}: {
  value: number;
  className?: string;
  duration?: number;
  format?: "int" | "float" | "comma";
  start?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const obj = { v: 0 };
      gsap.to(obj, {
        v: value,
        duration,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start, once: true },
        onUpdate: () => {
          const n = obj.v;
          el.textContent =
            format === "int"
              ? Math.round(n).toString()
              : format === "float"
                ? n.toFixed(1)
                : Math.round(n).toLocaleString("vi-VN");
        },
      });
    },
    { scope: ref, dependencies: [value, format] }
  );

  const initial =
    format === "int"
      ? "0"
      : format === "float"
        ? "0.0"
        : "0";

  return (
    <span ref={ref} className={className} suppressHydrationWarning>
      {initial}
    </span>
  );
}

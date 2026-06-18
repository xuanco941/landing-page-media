"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Format = "compact" | "full" | "raw";

function formatValue(n: number, _target: string, format: Format): string {
  if (format === "raw") return Math.round(n).toString();
  const abs = Math.abs(n);
  let result: string;
  if (abs >= 1_000_000_000) result = (n / 1_000_000_000).toFixed(1).replace(/\.0$/, "") + "B";
  else if (abs >= 1_000_000) result = (n / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  else if (abs >= 1_000) result = (n / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
  else result = Math.round(n).toString();
  return result;
}

function parseTarget(target: string): { number: number; prefix: string; suffix: string } {
  const match = target.match(/^([^\d]*)([\d.,]+)([^\d]*)$/);
  if (!match) return { number: 0, prefix: target, suffix: "" };
  const numStr = match[2].replace(/,/g, "");
  const num = parseFloat(numStr);
  const suffix = match[3] || "";
  if (/[BKM]$/i.test(suffix)) {
    const multiplier = suffix.toUpperCase() === "B" ? 1_000_000_000 : suffix.toUpperCase() === "M" ? 1_000_000 : 1_000;
    return { number: num * multiplier, prefix: match[1], suffix: "" };
  }
  return { number: num, prefix: match[1], suffix };
}

export function CountUp({
  target,
  className = "",
  duration = 2,
  start = "top 85%",
  once = true,
  delay = 0,
  format = "full",
}: {
  target: string;
  className?: string;
  duration?: number;
  start?: string;
  once?: boolean;
  delay?: number;
  format?: Format;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const parsed = parseTarget(target);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const proxy = { v: 0 };

      gsap.to(proxy, {
        v: parsed.number,
        duration,
        delay,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = parsed.prefix + formatValue(proxy.v, target, format) + parsed.suffix;
        },
        scrollTrigger: { trigger: el, start, once },
      });
    },
    { scope: ref, dependencies: [target] }
  );

  return (
    <span ref={ref} className={className}>
      {parsed.prefix}0{parsed.suffix}
    </span>
  );
}

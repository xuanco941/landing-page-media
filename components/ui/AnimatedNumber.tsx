"use client";

import { useEffect, useRef, useState } from "react";

export function AnimatedNumber({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);
  // Force re-render on intersection
  const [, setStarted] = useState(false);

  // Extract numeric part (e.g. "2.5B+" -> 2.5, "100B" -> 100, "21" -> 21)
  const match = value.match(/^([\d.]+)([^\d.]*)$/);
  const target = match ? parseFloat(match[1]) : 0;
  const rest = match ? match[2] : value;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (hasAnimated.current) return;
    if (typeof window === "undefined") return;

    // Respect reduced motion: show target value immediately
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = format(target, target, rest);
      hasAnimated.current = true;
      setStarted(true);
      return;
    }

    const start = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;
      setStarted(true);

      const duration = 1800;
      const startTime = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
        el.textContent = format(target * eased, target, rest);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    // Use IntersectionObserver — fire when at least 30% visible
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            start();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);

    // Fallback: if element is already in viewport on mount, start immediately
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      start();
      observer.disconnect();
    }

    return () => observer.disconnect();
  }, [target, rest]);

  return (
    <span ref={ref} className={className} suppressHydrationWarning>
      {format(0, target, rest)}
    </span>
  );
}

function format(current: number, target: number, rest: string): string {
  const isInt = Number.isInteger(target);
  const display = isInt
    ? Math.round(current).toString()
    : current.toFixed(1);
  return display + rest;
}

"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

export function HoverGlowCard({
  children,
  className = "",
  radius = 24,
  innerClassName = "",
  borderWidth = 1.5,
}: {
  children: React.ReactNode;
  className?: string;
  radius?: number;
  innerClassName?: string;
  borderWidth?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useGSAP(
    ({ contextSafe }) => {
      const wrap = ref.current;
      const ring = ringRef.current;
      if (!wrap || !ring) return;

      const xTo = gsap.quickTo(ring, "x", { duration: 0.4, ease: "power3.out" });
      const yTo = gsap.quickTo(ring, "y", { duration: 0.4, ease: "power3.out" });
      const oTo = gsap.quickTo(ring, "opacity", { duration: 0.3, ease: "power2.out" });

      const onMove = contextSafe((e: MouseEvent) => {
        const rect = wrap.getBoundingClientRect();
        xTo(e.clientX - rect.left);
        yTo(e.clientY - rect.top);
        oTo(1);
      });
      const onLeave = contextSafe(() => oTo(0));

      wrap.addEventListener("mousemove", onMove);
      wrap.addEventListener("mouseleave", onLeave);
      return () => {
        wrap.removeEventListener("mousemove", onMove);
        wrap.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      className={`relative isolate ${className}`}
      style={{ borderRadius: radius, padding: borderWidth }}
    >
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none absolute w-64 h-64 -translate-x-1/2 -translate-y-1/2 opacity-0 mix-blend-screen"
        style={{
          background:
            "radial-gradient(circle, rgba(255,19,189,0.55) 0%, rgba(153,41,234,0.35) 35%, transparent 70%)",
        }}
      />
      <div
        className={`relative bg-white ${innerClassName}`}
        style={{ borderRadius: radius - borderWidth }}
      >
        {children}
      </div>
    </div>
  );
}

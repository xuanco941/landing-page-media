"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

export function ScrollIndicator({
  className = "",
  label = "Cuộn xuống",
}: {
  className?: string;
  label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const arrow = arrowRef.current;
      if (!arrow) return;
      gsap.to(arrow, {
        y: 10,
        duration: 1,
        ease: "power1.inOut",
        repeat: -1,
        yoyo: true,
      });
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      className={`flex flex-col items-center gap-2 text-ink/60 ${className}`}
    >
      <span className="text-[11px] uppercase tracking-[0.2em] font-medium">{label}</span>
      <svg
        ref={arrowRef}
        width="18"
        height="32"
        viewBox="0 0 18 32"
        fill="none"
        className="will-change-transform"
      >
        <path
          d="M9 2v26m0 0l-7-7m7 7l7-7"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

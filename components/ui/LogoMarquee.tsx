"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

export function LogoMarquee({
  items,
  speed = 40,
  reverse = false,
  pauseOnHover = true,
  className = "",
  separator = "✦",
}: {
  items: string[];
  speed?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  className?: string;
  separator?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track) return;
      const distance = track.scrollWidth / 2;
      if (!distance) return;
      const duration = distance / speed;
      const tween = gsap.to(track, {
        x: reverse ? distance : -distance,
        duration,
        ease: "none",
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize((x) => {
            const n = parseFloat(x);
            if (!reverse) return `${((n % distance) + distance) % distance - distance}px`;
            return `${((n % distance) - distance) % distance + distance}px`;
          }),
        },
      });

      if (pauseOnHover) {
        const wrap = ref.current;
        if (!wrap) return;
        const enter = () => tween.pause();
        const leave = () => tween.play();
        wrap.addEventListener("mouseenter", enter);
        wrap.addEventListener("mouseleave", leave);
        return () => {
          wrap.removeEventListener("mouseenter", enter);
          wrap.removeEventListener("mouseleave", leave);
        };
      }
    },
    { scope: ref, dependencies: [items.join("|"), speed, reverse] }
  );

  const renderItems = (key: string) => (
    <div className="flex shrink-0 items-center gap-12 px-6" key={key}>
      {items.map((it, i) => (
        <div key={i} className="flex items-center gap-12 shrink-0">
          <span className="font-display font-semibold text-[22px] md:text-[28px] text-ink/85 whitespace-nowrap">
            {it}
          </span>
          <span className="text-magenta/60 text-[14px]">{separator}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div ref={trackRef} className="flex w-max will-change-transform">
        {renderItems("a")}
        {renderItems("b")}
      </div>
    </div>
  );
}

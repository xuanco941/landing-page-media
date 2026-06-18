"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

export function FlipCard({
  front,
  back,
  className = "",
  trigger = "hover",
}: {
  front: React.ReactNode;
  back: React.ReactNode;
  className?: string;
  trigger?: "hover" | "click";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    ({ contextSafe }) => {
      const inner = innerRef.current;
      if (!inner) return;
      if (trigger !== "hover") return;

      const wrap = ref.current;
      if (!wrap) return;

      const onEnter = contextSafe(() => {
        gsap.to(inner, { rotateY: 180, duration: 0.7, ease: "power3.out" });
      });
      const onLeave = contextSafe(() => {
        gsap.to(inner, { rotateY: 0, duration: 0.7, ease: "power3.out" });
      });

      wrap.addEventListener("mouseenter", onEnter);
      wrap.addEventListener("mouseleave", onLeave);
      return () => {
        wrap.removeEventListener("mouseenter", onEnter);
        wrap.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: ref, dependencies: [trigger] }
  );

  const handleClick = () => {
    if (trigger !== "click" || !innerRef.current) return;
    const cur = gsap.getProperty(innerRef.current, "rotateY") as number;
    gsap.to(innerRef.current, {
      rotateY: cur > 90 ? 0 : 180,
      duration: 0.7,
      ease: "power3.out",
    });
  };

  return (
    <div
      ref={ref}
      onClick={handleClick}
      className={`relative [perspective:1200px] cursor-pointer ${className}`}
      style={{ aspectRatio: "3 / 4" }}
    >
      <div
        ref={innerRef}
        className="relative w-full h-full [transform-style:preserve-3d] will-change-transform"
      >
        <div className="absolute inset-0 [backface-visibility:hidden]">{front}</div>
        <div
          className="absolute inset-0 [backface-visibility:hidden]"
          style={{ transform: "rotateY(180deg)" }}
        >
          {back}
        </div>
      </div>
    </div>
  );
}

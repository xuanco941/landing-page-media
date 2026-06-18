"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Letter-by-letter reveal. Each character becomes a span.letter,
 * GSAP tweens color from magenta to currentColor as the element scrolls into view.
 */
export function RevealText({
  text,
  className = "",
  as: Tag = "h1",
}: {
  text: string;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const letters = ref.current?.querySelectorAll(".letter");
      if (!letters) return;
      gsap.fromTo(
        letters,
        { color: "#ff13bd", opacity: 0.2 },
        {
          color: "#0a0a0a",
          opacity: 1,
          stagger: 0.03,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 90%",
            once: true,
          },
        }
      );
    },
    { scope: ref }
  );

  const letters = text.split("");

  return (
    // @ts-expect-error - dynamic tag
    <Tag ref={ref} className={className}>
      {letters.map((c, i) => (
        <span key={i} className="letter" style={{ display: c === " " ? "inline" : "inline-block" }}>
          {c === " " ? "\u00A0" : c}
        </span>
      ))}
    </Tag>
  );
}

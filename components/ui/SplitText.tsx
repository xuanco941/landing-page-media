"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type SplitBy = "word" | "char" | "line";

export function SplitText({
  text,
  className = "",
  as: Tag = "h2",
  by = "word",
  stagger = 0.06,
  start = "top 85%",
  y = 40,
  once = true,
  trigger = false,
}: {
  text: string;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
  by?: SplitBy;
  stagger?: number;
  start?: string;
  y?: number;
  once?: boolean;
  trigger?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const targets = el.querySelectorAll(".split-target");
      if (!targets.length) return;

      gsap.fromTo(
        targets,
        { y, opacity: 0, rotateX: -40 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.9,
          stagger,
          ease: "power3.out",
          scrollTrigger: trigger
            ? undefined
            : {
                trigger: el,
                start,
                once,
              },
        }
      );
    },
    { scope: ref, dependencies: [text] }
  );

  const tokens =
    by === "char" ? Array.from(text) : by === "word" ? text.split(" ") : text.split("\n");

  return (
    // @ts-expect-error - dynamic tag
    <Tag ref={ref} className={className}>
      {tokens.map((t, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-bottom"
          style={{ marginRight: by === "word" ? "0.28em" : 0 }}
        >
          <span className="split-target inline-block will-change-transform">
            {t === " " ? "\u00A0" : t}
          </span>
        </span>
      ))}
    </Tag>
  );
}

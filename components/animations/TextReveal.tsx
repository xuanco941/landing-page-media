"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type SplitBy = "char" | "word" | "line";
type Variant = "rise" | "blur" | "rotate" | "scramble";

export function TextReveal({
  text,
  className = "",
  as: Tag = "h2",
  by = "word",
  variant = "rise",
  stagger = 0.05,
  duration = 0.9,
  start = "top 88%",
  once = true,
  delay = 0,
}: {
  text: string;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
  by?: SplitBy;
  variant?: Variant;
  stagger?: number;
  duration?: number;
  start?: string;
  once?: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const targets = el.querySelectorAll<HTMLElement>(".reveal-target");
      if (!targets.length) return;

      const baseFrom: gsap.TweenVars =
        variant === "blur"
          ? { y: 0, opacity: 0, filter: "blur(12px)" }
          : variant === "rotate"
          ? { y: 0, opacity: 0, rotateX: -60 }
          : { y: "110%", opacity: 1 };

      const baseTo: gsap.TweenVars =
        variant === "blur"
          ? { opacity: 1, filter: "blur(0px)" }
          : variant === "rotate"
          ? { opacity: 1, rotateX: 0 }
          : { y: "0%" };

      gsap.fromTo(
        targets,
        baseFrom,
        {
          ...baseTo,
          duration,
          stagger,
          delay,
          ease: variant === "rotate" ? "power4.out" : "power3.out",
          scrollTrigger: {
            trigger: el,
            start,
            once,
          },
        }
      );
    },
    { scope: ref, dependencies: [text, variant, by] }
  );

  const tokens =
    by === "char"
      ? Array.from(text)
      : by === "word"
      ? text.split(" ")
      : text.split("\n");

  return (
    // @ts-expect-error - dynamic tag
    <Tag ref={ref} className={className}>
      {tokens.map((t, i) => (
        <span
          key={i}
          className="reveal-mask"
          style={{ marginRight: by === "word" ? "0.28em" : 0 }}
        >
          <span className="reveal-target">
            {t === " " ? "\u00A0" : t}
          </span>
        </span>
      ))}
    </Tag>
  );
}

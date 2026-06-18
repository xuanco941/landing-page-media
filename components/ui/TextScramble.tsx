"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

export function TextScramble({
  text,
  className = "",
  as: Tag = "span",
  duration = 1.4,
  start = "top 85%",
  once = true,
  trigger = false,
}: {
  text: string;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
  duration?: number;
  start?: string;
  once?: boolean;
  trigger?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const play = () => {
        const len = text.length;
        const obj = { i: 0 };
        gsap.to(obj, {
          i: len,
          duration,
          ease: "none",
          onUpdate: () => {
            const idx = Math.floor(obj.i);
            let out = "";
            for (let i = 0; i < len; i++) {
              if (i < idx) {
                out += text[i];
              } else {
                out += CHARS[Math.floor(Math.random() * CHARS.length)];
              }
            }
            el.textContent = out;
          },
          onComplete: () => {
            el.textContent = text;
          },
        });
      };

      if (trigger) {
        play();
      } else {
        ScrollTrigger.create({
          trigger: el,
          start,
          once,
          onEnter: play,
        });
      }
    },
    { scope: ref, dependencies: [text] }
  );

  return (
    // @ts-expect-error - dynamic tag
    <Tag ref={ref} className={className} aria-label={text}>
      {text}
    </Tag>
  );
}

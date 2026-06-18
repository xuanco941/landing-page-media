"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function GradientText({
  text,
  className = "",
  as: Tag = "span",
}: {
  text: string;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const targets = el.querySelectorAll<HTMLElement>(".grad-letter");
      if (!targets.length) return;

      gsap.fromTo(
        targets,
        { backgroundSize: "0% 100%" },
        {
          backgroundSize: "100% 100%",
          duration: 1.2,
          stagger: 0.04,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        }
      );
    },
    { scope: ref, dependencies: [text] }
  );

  return (
    // @ts-expect-error - dynamic tag
    <Tag ref={ref} className={className}>
      {text.split("").map((ch, i) => (
        <span
          key={i}
          className="grad-letter inline-block"
          style={{
            backgroundImage: "linear-gradient(90deg,#fc21c6 0%,#9929ea 50%,#4d6bce 100%)",
            backgroundRepeat: "no-repeat",
            backgroundSize: "0% 100%",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </Tag>
  );
}

"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

type Orb = { color: string; size: number; x: string; y: string; delay?: number };

export function GradientOrbs({
  orbs = [
    { color: "var(--magenta)", size: 360, x: "10%", y: "20%", delay: 0 },
    { color: "var(--purple)", size: 300, x: "75%", y: "10%", delay: 0.4 },
    { color: "var(--blue)", size: 320, x: "55%", y: "75%", delay: 0.8 },
  ],
  className = "",
  interactive = true,
}: {
  orbs?: Orb[];
  className?: string;
  interactive?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    ({ contextSafe }) => {
      const wrap = ref.current;
      if (!wrap) return;
      const balls = wrap.querySelectorAll<HTMLDivElement>(".orb");

      balls.forEach((ball) => {
        gsap.to(ball, {
          x: "random(-60, 60)",
          y: "random(-60, 60)",
          duration: "random(6, 10)",
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
        gsap.to(ball, {
          scale: 1.15,
          duration: "random(3, 5)",
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      });

      if (interactive) {
        const onMove = contextSafe((e: MouseEvent) => {
          const rect = wrap.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          balls.forEach((ball, i) => {
            const k = (i + 1) * 30;
            gsap.to(ball, {
              x: `+=${px * k}`,
              y: `+=${py * k}`,
              duration: 1.2,
              ease: "power2.out",
              overwrite: "auto",
            });
          });
        });
        wrap.addEventListener("mousemove", onMove);
        return () => wrap.removeEventListener("mousemove", onMove);
      }
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      className={`pointer-events-auto absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      {orbs.map((o, i) => (
        <div
          key={i}
          className="orb absolute rounded-full will-change-transform"
          style={{
            left: o.x,
            top: o.y,
            width: o.size,
            height: o.size,
            background: o.color,
            filter: "blur(120px)",
            opacity: 0.55,
          }}
        />
      ))}
    </div>
  );
}

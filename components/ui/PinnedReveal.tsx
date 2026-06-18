"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function PinnedReveal({
  panels,
  className = "",
}: {
  panels: { eyebrow?: string; title: string; body?: string; cta?: { label: string; href: string } }[];
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const wrap = ref.current;
      if (!wrap) return;
      const items = wrap.querySelectorAll<HTMLElement>(".pinned-panel");
      if (!items.length) return;

      ScrollTrigger.create({
        trigger: wrap,
        start: "top top",
        end: () => `+=${(items.length - 1) * window.innerHeight}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
      });

      items.forEach((panel, i) => {
        if (i === 0) {
          gsap.set(panel, { opacity: 1, y: 0 });
        } else {
          gsap.set(panel, { opacity: 0, y: 80 });
        }
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: () => `+=${(items.length - 1) * window.innerHeight}`,
          scrub: 1,
        },
      });

      items.forEach((panel, i) => {
        if (i === 0) return;
        tl.to(
          items[i - 1],
          { opacity: 0, y: -80, duration: 1, ease: "power2.inOut" },
          i - 1
        );
        tl.to(
          panel,
          { opacity: 1, y: 0, duration: 1, ease: "power2.inOut" },
          i - 1
        );
      });
    },
    { scope: ref, dependencies: [panels.length] }
  );

  return (
    <div ref={ref} className={`relative h-screen w-full overflow-hidden ${className}`}>
      {panels.map((p, i) => (
        <div
          key={i}
          className="pinned-panel absolute inset-0 flex items-center justify-center px-6"
        >
          <div className="soul-container text-center max-w-3xl">
            {p.eyebrow && <span className="eyebrow mb-3 block">{p.eyebrow}</span>}
            <h2 className="hdg-2 mb-5">{p.title}</h2>
            {p.body && (
              <p className="text-ink/70 text-[18px] leading-relaxed mb-6">{p.body}</p>
            )}
            {p.cta && (
              <a href={p.cta.href} className="pill pill-magenta">
                {p.cta.label}
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

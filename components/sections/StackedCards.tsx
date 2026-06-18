"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export type StackedCardData = {
  title: string;
  description: string;
  cta: { label: string; href: string };
  gradient: string;
  glowColor: string;
  image?: string;
  imageAlt?: string;
};

export function StackedCards({
  eyebrow,
  title,
  cards,
}: {
  eyebrow?: string;
  title?: string;
  cards: StackedCardData[];
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cardEls = gsap.utils.toArray<HTMLElement>(".stacked-card");
      cardEls.forEach((card, i) => {
        if (i >= cardEls.length - 1) return;
        gsap.fromTo(
          card,
          { scale: 1, filter: "brightness(1) saturate(1)" },
          {
            scale: 0.92,
            filter: "brightness(0.55) saturate(0.9)",
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top top",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      });

      gsap.from(".stacked-header", {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".stacked-header",
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="relative">
      {(eyebrow || title) && (
        <div className="soul-container pt-24 md:pt-32 pb-12">
          <div className="stacked-header reveal-init text-center max-w-3xl mx-auto">
            {eyebrow && <span className="eyebrow mb-3 block">{eyebrow}</span>}
            {title && <h2 className="hdg-2">{title}</h2>}
          </div>
        </div>
      )}

      <div className="relative">
        {cards.map((card, i) => (
          <article
            key={i}
            className="stacked-card sticky top-0 h-screen w-full px-4 md:px-8"
            style={{ zIndex: i + 1 }}
          >
            <div
              className={`relative mx-auto h-[88vh] max-w-[1280px] rounded-[28px] md:rounded-[40px] overflow-hidden ${card.gradient}`}
            >
              {card.image ? (
                <Image
                  src={card.image}
                  alt={card.imageAlt ?? ""}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 1280px"
                />
              ) : null}
              {card.image ? (
                <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent pointer-events-none" />
              ) : (
                <>
                  <div
                    className={`absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full blur-[140px] opacity-50 ${card.glowColor}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent" />
                </>
              )}

              <div className="relative h-full flex items-center p-8 md:p-14">
                <div className="max-w-md text-white">
                  <h3 className="hdg-2 mb-4 text-white whitespace-pre-line">
                    {card.title}
                  </h3>
                  <p className="text-white/80 text-[15px] md:text-[17px] leading-relaxed mb-8 max-w-sm">
                    {card.description}
                  </p>
                  <Link
                    href={card.cta.href}
                    className="pill pill-magenta inline-flex"
                  >
                    {card.cta.label}
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="h-[15vh]" aria-hidden />
    </section>
  );
}

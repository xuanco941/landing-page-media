"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextReveal } from "@/components/animations/TextReveal";
import home from "@/data/home.json";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const STICKY_TOP = 96;

const TRAP_BG: Record<string, { src: string; alt: string; gradient: string }> = {
  "/for-creators": {
    src: "/images/d7YV9wyWgmVYbvYDwBqIhQ1cvw.jpg",
    alt: "Cho nhà sáng tạo",
    gradient: "linear-gradient(144deg,#5b27b8 0%,#3a1a6e 50%,#0a0420 100%)",
  },
  "/for-brands": {
    src: "/images/IpowV71Hv43Kq38b8GS8tpEq8fU.jpg",
    alt: "Cho thương hiệu",
    gradient: "linear-gradient(144deg,#0a6b3f 0%,#084a2c 50%,#021a0e 100%)",
  },
  "/for-publishers": {
    src: "/images/mjbxetvpuM6fhsYzWVAyBzXAsQY.jpg",
    alt: "Cho nhà xuất bản",
    gradient: "linear-gradient(144deg,#0579a3 0%,#035370 50%,#011a25 100%)",
  },
  "/for-music-artists": {
    src: "/images/LDGDLy9c6swPqLaNlsE9NKhz900.jpg",
    alt: "Cho nghệ sĩ âm nhạc",
    gradient: "linear-gradient(144deg,#690870 0%,#3f0542 50%,#160218 100%)",
  },
  "/for-production-services": {
    src: "/images/jb9Es4pY02vTWiWinwUWZ7zIHWE.jpg",
    alt: "Dịch vụ sản xuất",
    gradient: "linear-gradient(144deg,#1a1a8a 0%,#0e0e5c 50%,#020218 100%)",
  },
};

export function TrapezoidStack() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".trap-card");
      cards.forEach((card, i) => {
        if (i >= cards.length - 1) return;
        const nextCard = cards[i + 1];

        gsap.fromTo(
          card,
          {
            scale: 1,
            filter: "brightness(1) saturate(1)",
          },
          {
            scale: 0.94,
            filter: "brightness(0.55) saturate(0.9)",
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top bottom",
              end: `top ${STICKY_TOP}px`,
              scrub: 0.8,
            },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="relative pt-8 pb-32" id="services">
      <div className="flex flex-col gap-4 md:gap-6">
        {home.stack.map((c, i) => {
          const bg = TRAP_BG[c.href] ?? TRAP_BG["/for-creators"];
          return (
            <article
              key={c.href}
              className="trap-card sticky w-full px-4 md:px-10"
              style={{ top: `${STICKY_TOP}px`, zIndex: i + 1 }}
            >
              <Link
                href={c.href}
                aria-label={c.title.replace("\n", " ")}
                className="block group"
              >
                <div
                  className="relative h-[44vh] md:h-[60vh] max-w-[1400px] mx-auto rounded-3xl overflow-hidden"
                  style={{ willChange: "transform" }}
                >
                  <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2">
                    <div
                      className="relative hidden md:block"
                      style={{ background: bg.gradient }}
                    />
                    <div className="relative md:hidden" style={{ background: bg.gradient }} />
                    <div className="relative overflow-hidden">
                      <Image
                        src={bg.src}
                        alt={bg.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 700px"
                        quality={85}
                        priority={i === 0}
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  <div
                    className="absolute inset-0 md:left-0 md:w-1/2 bg-gradient-to-r from-black/55 via-black/20 to-transparent md:hidden"
                    aria-hidden
                  />

                  <div className="relative h-full flex items-center px-8 md:px-14 lg:px-20">
                    <div className="max-w-md text-white">
                      <TextReveal
                        as="h3"
                        text={c.title.replace("\n", " ")}
                        by="word"
                        variant="rise"
                        stagger={0.06}
                        duration={0.8}
                        start="top 90%"
                        className="font-display font-bold text-[28px] md:text-[40px] lg:text-[48px] leading-[1.05] tracking-tight whitespace-pre-line"
                      />
                      <p className="mt-3 md:mt-4 text-white/85 text-[14px] md:text-[15px] leading-relaxed max-w-sm reveal-init" style={{ animation: "fadeUp 0.8s 0.3s both" }}>
                        {c.desc}
                      </p>
                      <span className="mt-5 md:mt-6 inline-flex items-center gap-2 rounded-full bg-magenta text-white px-5 py-2.5 text-[13px] md:text-[14px] font-semibold transition-transform group-hover:translate-x-1">
                        Tìm hiểu thêm
                        <span aria-hidden>→</span>
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
      <div className="h-[20vh]" aria-hidden />
    </section>
  );
}

"use client";

import home from "@/data/home.json";
import { TextReveal } from "@/components/animations/TextReveal";
import { CountUp } from "@/components/animations/CountUp";
import { Parallax } from "@/components/animations/Parallax";

const HERO_BG = `
  radial-gradient(80% 60% at 15% 0%, #b4d4ff 0%, rgba(180,212,255,0) 60%),
  radial-gradient(80% 60% at 85% 0%, #ffc1d4 0%, rgba(255,193,212,0) 60%),
  radial-gradient(100% 70% at 50% 50%, #d8c2ff 0%, rgba(216,194,255,0) 70%),
  linear-gradient(180deg, #e8e4ff 0%, #f0dff0 35%, #ffd9e6 60%, #ffe8ef 80%, #f9f5ff 100%)
`;

export function HeroGradient() {
  const { title, subtitle, stats } = home.hero;
  const fullTitle = title.join(" ");
  return (
    <section
      className="relative pt-28 pb-20 md:pt-36 md:pb-24 overflow-hidden"
      style={{ background: HERO_BG }}
    >
      <Parallax speed={0.15} className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-magenta/15 blur-3xl pointer-events-none" />
      <Parallax speed={-0.2} className="absolute top-1/2 -right-32 w-96 h-96 rounded-full bg-blue/15 blur-3xl pointer-events-none" />

      <div className="soul-container relative flex flex-col items-center text-center">
        <TextReveal
          as="h1"
          text={fullTitle}
          by="char"
          variant="blur"
          stagger={0.025}
          duration={0.8}
          delay={0.1}
          className="font-display font-black text-ink leading-[0.95] tracking-[-0.03em] text-[34px] sm:text-[44px] md:text-[64px] lg:text-[80px]"
        />

        <p className="mt-6 md:mt-8 text-ink/75 text-[16px] md:text-[19px] max-w-2xl leading-relaxed reveal-init" style={{ animation: "fadeUp 0.8s 0.6s both" }}>
          {subtitle}
        </p>

        <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 w-full max-w-3xl">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="rounded-2xl px-6 py-5 soul-glass text-left hover-lift"
              style={{ animation: `fadeUp 0.8s ${0.8 + i * 0.15}s both` }}
            >
              <div className="text-ink font-display font-extrabold text-[34px] md:text-[42px] leading-none">
                <CountUp target={s.value} duration={2.2} delay={0.8 + i * 0.15} />
              </div>
              <div className="mt-2 text-ink/70 text-[13px] md:text-[14px] leading-snug">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 md:mt-20 flex flex-col items-center gap-2 text-ink/40 text-[12px]">
          <span>Cuộn xuống để khám phá</span>
          <span className="block w-px h-8 bg-gradient-to-b from-ink/30 to-transparent" aria-hidden />
        </div>
      </div>
    </section>
  );
}

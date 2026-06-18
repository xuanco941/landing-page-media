import Link from "next/link";
import home from "@/data/home.json";
import { GradientText } from "@/components/animations/GradientText";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { Parallax } from "@/components/animations/Parallax";

export function JoinTheTeam() {
  const { title, text, cta } = home.join;
  const isExternal = cta.href.startsWith("http");
  return (
    <section className="soul-section relative overflow-hidden">
      <Parallax speed={0.1} className="absolute top-20 left-10 w-64 h-64 rounded-full bg-magenta/10 blur-3xl pointer-events-none" />
      <Parallax speed={-0.15} className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-blue/10 blur-3xl pointer-events-none" />

      <div className="soul-container text-center relative">
        <h2 className="hdg-1 max-w-3xl mx-auto">
          <GradientText text={title} />
        </h2>
        <p className="mt-5 text-ink/70 max-w-2xl mx-auto text-[16px] md:text-[17px] leading-relaxed reveal-init" style={{ animation: "fadeUp 0.8s 0.4s both" }}>
          {text}
        </p>
        <div className="mt-10 reveal-init" style={{ animation: "fadeUp 0.8s 0.6s both" }}>
          {isExternal ? (
            <MagneticButton
              href={cta.href}
              external
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[15px] font-medium hover:bg-ink-2 transition-colors"
            >
              <span className="text-white">{cta.label}</span>
              <span className="text-white" aria-hidden>↗</span>
            </MagneticButton>
          ) : (
            <MagneticButton
              href={cta.href}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[15px] font-medium hover:bg-ink-2 transition-colors"
            >
              <span className="text-white">{cta.label}</span>
              <span className="text-white" aria-hidden>→</span>
            </MagneticButton>
          )}
        </div>
      </div>
    </section>
  );
}

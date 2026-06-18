import Link from "next/link";
import home from "@/data/home.json";
import { TextReveal } from "@/components/animations/TextReveal";
import { MagneticButton } from "@/components/animations/MagneticButton";

export function WhoWeAre() {
  const { title, text, cta, partners } = home.who;
  return (
    <section className="soul-section">
      <div className="soul-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div className="max-w-xl">
            <TextReveal
              as="h3"
              text={title}
              by="word"
              variant="rise"
              className="hdg-3 text-ink"
            />
            <p className="mt-5 text-ink/70 text-[16px] md:text-[17px] leading-relaxed reveal-init" style={{ animation: "fadeUp 0.8s 0.3s both" }}>
              {text}
            </p>
            <div className="mt-8" style={{ animation: "fadeUp 0.8s 0.5s both" }}>
              <MagneticButton
                href={cta.href}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium hover:bg-ink-2 transition-colors"
              >
                <span className="text-white">{cta.label}</span>
                <span className="text-white" aria-hidden>→</span>
              </MagneticButton>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:items-end">
            {partners.map((p, i) => (
              <Link
                key={p.name}
                href={p.href}
                className="group flex items-center gap-3 bg-white rounded-2xl px-6 py-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 w-full max-w-sm reveal-init"
                style={{ animation: `fadeUp 0.7s ${0.2 + i * 0.12}s both` }}
              >
                <span className="font-display font-extrabold text-[22px] text-ink tracking-tight">
                  {p.name}
                </span>
                <span
                  aria-hidden
                  className="ml-auto text-ink/40 group-hover:text-ink group-hover:translate-x-1 transition-all"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

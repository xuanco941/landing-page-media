import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { StatGrid } from "@/components/sections/StatGrid";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { CTABanner } from "@/components/sections/CTABanner";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import data from "@/data/content-partnerships.json";

export const metadata = {
  title: "Hợp tác Nội dung | UPPOW",
  description:
    "5 kênh FAST được tuyển chọn, hơn 10M+ giờ xem, sẵn sàng cho Samsung TV Plus, Rakuten TV, Pluto TV và 50+ nền tảng streaming.",
};

export default function ContentPartnershipsPage() {
  return (
    <>
      <Hero
        eyebrow={data.hero.eyebrow}
        title={data.hero.title}
        subtitle={data.hero.subtitle}
        primaryCta={{ label: "Bắt đầu hợp tác", href: "/contacts" }}
        secondaryCta={{ label: data.cta, href: "/contacts" }}
      />

      <StatGrid stats={data.stats} columns={3} />

      <section className="soul-section bg-bg">
        <div className="soul-container">
          <ScrollReveal>
            <div className="max-w-3xl mb-12">
              <span className="eyebrow">{data.intro.eyebrow}</span>
              <h2 className="hdg-2 mt-3 mb-5">{data.intro.title}</h2>
              <p className="text-[16px] md:text-[17px] text-ink/80 leading-relaxed">
                {data.intro.text}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {data.channels.map((ch, idx) => (
              <ScrollReveal key={ch.id} delay={idx * 0.05}>
                <article
                  id={ch.id}
                  className="bg-white rounded-3xl border border-line overflow-hidden flex flex-col hover-lift h-full"
                >
                  <div
                    className={`relative h-40 bg-gradient-to-br ${ch.gradient} flex items-end p-6`}
                  >
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.15em] text-white/80 font-semibold mb-1">
                        FAST Channel
                      </div>
                      <h3 className="text-white font-display font-bold text-[24px] md:text-[28px] leading-tight">
                        {ch.name}
                      </h3>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-[14px] font-display font-semibold text-magenta italic mb-3">
                      &ldquo;{ch.tagline}&rdquo;
                    </p>
                    <p className="text-[14px] text-ink/75 leading-relaxed mb-5 flex-1">
                      {ch.description}
                    </p>
                    <div className="grid grid-cols-2 gap-3 pt-5 border-t border-line">
                      {ch.stats.map((s) => (
                        <div key={s.label}>
                          <div className="text-[18px] font-display font-bold text-ink leading-tight">
                            {s.value}
                          </div>
                          <div className="text-[11px] text-muted uppercase tracking-wider mt-0.5">
                            {s.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/contacts" className="pill pill-magenta">
              {data.cta} →
            </Link>
          </div>
        </div>
      </section>

      <section className="soul-section bg-white">
        <div className="soul-container">
          <ServiceCards
            eyebrow="Lợi thế nội dung của UPPOW"
            title="Tại sao chọn UPPOW?"
            cards={data.advantages.map((a) => ({
              icon: a.icon,
              title: a.title,
              text: a.text,
            }))}
            columns={3}
          />
        </div>
      </section>

      <section className="soul-section bg-bg">
        <div className="soul-container">
          <ScrollReveal>
            <h2 className="hdg-3 text-center mb-10">IP đình đám toàn cầu</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {data.globalIps.map((ip) => (
              <div key={ip.name} className="bg-white rounded-3xl p-8 text-center border border-line">
                <div className="font-display font-bold text-[22px] md:text-[24px] mb-2">
                  {ip.name}
                </div>
                <div className="text-magenta font-semibold text-[15px]">{ip.reach}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { CTABanner } from "@/components/sections/CTABanner";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { PublishersServices } from "@/components/sections/PublishersServices";
import data from "@/data/for-production-services.json";

export const metadata = {
  title: "Dịch vụ Sản xuất cho thuê | UPPOW",
  description:
    "AI production, video, animation 2D/3D và localisation — năng lực sản xuất chuyên nghiệp cho thương hiệu và đối tác.",
};

export default function ForProductionServicesPage() {
  const services = data.services as Array<{
    id: string;
    icon: string;
    title: string;
    tagline?: string;
    text: string;
    cta?: { label: string; href: string };
    subs: Array<{ icon?: string; text: string }>;
  }>;

  return (
    <>
      <Hero
        eyebrow={data.hero.eyebrow}
        title={data.hero.title}
        subtitle={data.hero.subtitle}
        primaryCta={{ label: "Yêu cầu báo giá", href: "/contacts" }}
        secondaryCta={{ label: "AI Production", href: "/ai-production" }}
      />

      <section className="soul-section bg-bg">
        <div className="soul-container">
          <ScrollReveal>
            <div className="max-w-3xl">
              <span className="eyebrow">{data.intro.eyebrow}</span>
              <h2 className="hdg-2 mt-3 mb-5">{data.intro.title}</h2>
              <p className="text-[16px] md:text-[17px] text-ink/80 leading-relaxed">
                {data.intro.text}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <PublishersServices services={services} />

      <section className="soul-section bg-ink text-white">
        <div className="soul-container">
          <ScrollReveal>
            <div className="max-w-2xl mb-12">
              <span className="eyebrow" style={{ color: "#ff7aa8" }}>{data.partnership.eyebrow}</span>
              <h2 className="hdg-2 mt-3 mb-5 text-white">{data.partnership.title}</h2>
              <p className="text-white/70 text-[16px] leading-relaxed">
                {data.partnership.text}
              </p>
            </div>
          </ScrollReveal>
          <div className="grid gap-5 md:grid-cols-3 mb-12">
            {data.partnership.benefits.map((b) => (
              <div key={b.title} className="soul-glass rounded-3xl p-6 text-ink">
                <div className="text-3xl mb-3" aria-hidden>{b.icon}</div>
                <h3 className="text-[18px] font-display font-semibold mb-2">{b.title}</h3>
                <p className="text-[14px] text-ink/75 leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
          <Link href={data.partnership.cta.href} className="pill pill-magenta">
            {data.partnership.cta.label} →
          </Link>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

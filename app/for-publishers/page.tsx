import { Hero } from "@/components/sections/Hero";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { CTABanner } from "@/components/sections/CTABanner";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { PublishersServices } from "@/components/sections/PublishersServices";
import data from "@/data/for-publishers.json";

export const metadata = {
  title: "Dành cho Nhà xuất bản | UPPOW",
  description:
    "Data-driven content strategy, licensing, rights management, gamedev, OTT distribution và localisation cho publishers toàn cầu.",
};

export default function ForPublishersPage() {
  const services = data.services as Array<{
    id: string;
    icon: string;
    title: string;
    tagline?: string;
    text: string;
    subs: Array<{ icon?: string; text: string }>;
  }>;

  return (
    <>
      <Hero
        eyebrow={data.hero.eyebrow}
        title={data.hero.title}
        subtitle={data.hero.subtitle}
        primaryCta={{ label: "Bắt đầu hợp tác", href: "/contacts" }}
        secondaryCta={{ label: "Xem kênh FAST", href: "/content-partnerships" }}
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

      <ServiceCards
        eyebrow="Kênh FAST"
        title="Các kênh được tuyển chọn cho nền tảng của bạn"
        cards={data.channels.map((c) => ({
          icon: "📺",
          title: c.name,
          text: c.reach,
        }))}
        columns={3}
      />

      <CTABanner />
    </>
  );
}

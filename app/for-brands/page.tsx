import { Hero } from "@/components/sections/Hero";
import { CTABanner } from "@/components/sections/CTABanner";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { BrandsForm } from "@/components/forms/BrandsForm";
import { PublishersServices } from "@/components/sections/PublishersServices";
import data from "@/data/for-brands.json";

export const metadata = {
  title: "Dành cho Thương hiệu & Nhà quảng cáo | UPPOW",
  description:
    "Influencer marketing, creative agency, cấp phép và hợp tác thương hiệu — tiếp cận hơn 2,5 tỷ khán giả của UPPOW.",
};

export default function ForBrandsPage() {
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
        primaryCta={{ label: "Bắt đầu hợp tác", href: "#contact" }}
        secondaryCta={{ label: "Xem dịch vụ", href: "#influencer" }}
      />

      <section className="soul-section bg-bg">
        <div className="soul-container">
          <ScrollReveal>
            <div className="max-w-3xl">
              <span className="eyebrow">{data.intro.eyebrow}</span>
              <h2 className="hdg-2 mt-3 mb-5">
                <span className="soul-gradient">{data.intro.title}</span>
              </h2>
              <p className="text-[16px] md:text-[17px] text-ink/80 leading-relaxed">
                {data.intro.text}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <PublishersServices services={services} />

      <section className="soul-section bg-bg">
        <div className="soul-container">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="eyebrow mb-3 block">Được tin tưởng bởi những thương hiệu hàng đầu</span>
              <h2 className="hdg-2">
                <span className="text-magenta">Đối tác</span> của UPPOW
              </h2>
            </div>
          </ScrollReveal>
          <div className="flex flex-wrap gap-3 justify-center items-center">
            {data.partners.map((p) => (
              <div
                key={p}
                className="bg-white rounded-2xl px-6 py-4 font-display font-bold text-[16px] md:text-[18px] border border-line"
              >
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="soul-section bg-white scroll-mt-24">
        <div className="soul-container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <ScrollReveal>
              <span className="eyebrow mb-3 block">Hợp tác cùng chúng tôi</span>
              <h2 className="hdg-2 mb-4">Hãy cùng nhau hợp tác</h2>
              <p className="text-ink/70 text-[16px] leading-relaxed max-w-lg">
                Hãy cho chúng tôi biết về thương hiệu và mục tiêu của bạn. Đội ngũ Phát triển
                Kinh doanh sẽ liên hệ để thảo luận về các cơ hội hợp tác.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <BrandsForm />
            </ScrollReveal>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

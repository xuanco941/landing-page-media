import { Hero } from "@/components/sections/Hero";
import { StatGrid } from "@/components/sections/StatGrid";
import { Timeline } from "@/components/sections/Timeline";
import { AwardList } from "@/components/sections/AwardList";
import { BrandShowcase } from "@/components/sections/BrandShowcase";
import { CTABanner } from "@/components/sections/CTABanner";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { CountUp } from "@/components/animations/CountUp";
import timeline from "@/data/timeline.json";
import awards from "@/data/awards.json";
import about from "@/data/about.json";

export const metadata = {
  title: "Giới thiệu — Về chúng tôi",
  description:
    "UPPOW (trước đây là UPPOW Publishing) là nền tảng kinh doanh dành cho nhà sáng tạo hàng đầu, nằm ở trung tâm của ngành công nghiệp sáng tạo.",
};

export default function AboutPage() {
  return (
    <>
      <Hero
        eyebrow="UPPOW"
        title={about.hero.title}
        subtitle={about.hero.subtitle}
      />

      <StatGrid
        stats={[
          { value: "5B", label: about.stats[0].label },
          { value: "100B", label: about.stats[1].label },
          { value: "15K", label: about.stats[2].label },
        ]}
        columns={3}
      />

      <section className="soul-section">
        <div className="soul-container">
          <div className="text-center mb-12">
            <span className="eyebrow mb-3 block">Tập đoàn của chúng tôi</span>
            <TextReveal
              as="h2"
              text="Chúng tôi không ngừng phát triển và định hình lại nền kinh tế sáng tạo"
              by="word"
              variant="rise"
              className="hdg-2 max-w-4xl mx-auto"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {about.companies.map((c, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="bg-white rounded-3xl p-8 h-full hover-lift border border-line/50">
                  <h3 className="hdg-4 mb-3">{c.name}</h3>
                  <p className="text-ink/70 text-[15px] leading-relaxed">
                    {c.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="soul-section bg-white">
        <div className="soul-container">
          <div className="max-w-3xl">
            <TextReveal
              as="p"
              text={about.intro}
              by="word"
              variant="rise"
              stagger={0.008}
              className="text-[18px] text-ink/80 leading-relaxed"
            />
          </div>
        </div>
      </section>

      <BrandShowcase
        brands={about.brands}
        eyebrow="Nội dung của chúng tôi"
        title="Nội dung của chúng tôi thu hút 2,5 tỷ lượt đăng ký"
      />

      <Timeline items={timeline} />

      <section className="soul-section bg-white">
        <div className="soul-container">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 items-start">
              <div>
                <h2 className="hdg-2 mb-3">
                  Công ty <span className="text-magenta">làm việc từ xa</span> thực sự
                </h2>
                <p className="text-ink/60 text-[15px]">
                  80% nhân viên của chúng tôi làm việc từ xa toàn thời gian, trải rộng trên 70 quốc gia và 6 châu lục.
                </p>
              </div>
              <p className="text-ink/75 text-[16px] leading-relaxed">{about.remoteText}</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <AwardList sections={awards} />

      <CTABanner />
    </>
  );
}

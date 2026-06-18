import { Hero } from "@/components/sections/Hero";
import { CTABanner } from "@/components/sections/CTABanner";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { PublishersServices } from "@/components/sections/PublishersServices";
import data from "@/data/for-music-artists.json";

export const metadata = {
  title: "Dành cho Nghệ sĩ Âm nhạc | UPPOW Sound",
  description:
    "Phân phối 360°, quản lý tài chính, chiến lược nội dung, sync & publishing rights, video editing — tất cả cho nghệ sĩ âm nhạc hiện đại.",
};

export default function ForMusicArtistsPage() {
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
        primaryCta={{ label: "Bắt đầu ngay", href: "/contacts" }}
        secondaryCta={{ label: "Khám phá dịch vụ", href: "#distribution" }}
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

      <CTABanner />
    </>
  );
}

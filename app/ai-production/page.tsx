import { Hero } from "@/components/sections/Hero";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { CTABanner } from "@/components/sections/CTABanner";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import data from "@/data/ai-production.json";

export const metadata = {
  title: "Dịch vụ Sản xuất AI",
  description:
    "Nội dung hấp dẫn được tạo ra bởi AI. Chi phí tối thiểu. MV, quảng cáo, podcast, hoạt hình, trailer game và hơn thế nữa — trong thời gian kỷ lục.",
};

export default function AIProductionPage() {
  return (
    <>
      <Hero
        eyebrow={data.hero.title}
        title="Nội dung hấp dẫn. Chi phí tối thiểu."
        subtitle={data.intro}
        primaryCta={{ label: data.hero.cta, href: "/contacts" }}
      />

      <section className="soul-section">
        <div className="soul-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <ScrollReveal>
              <div className="bg-white rounded-3xl p-8 h-full">
                <div className="text-4xl mb-4">📊</div>
                <h3 className="hdg-4 mb-3">Mạng lưới nhà sáng tạo lớn nhất</h3>
                <p className="text-ink/70 text-[15px] leading-relaxed">
                  và chiến lược nội dung dựa trên dữ liệu, được thiết kế riêng cho mục tiêu của bạn
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.05}>
              <div className="bg-magenta text-white rounded-3xl p-8 h-full">
                <div className="text-4xl mb-4">💰</div>
                <h3 className="hdg-4 mb-3">Tiết kiệm đến 90% chi phí sản xuất</h3>
                <p className="text-white/80 text-[15px] leading-relaxed">
                  — mà không ảnh hưởng đến chất lượng
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="bg-ink text-white rounded-3xl p-8 h-full">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="hdg-4 mb-3">Cần một video trong ngày?</h3>
                <p className="text-white/80 text-[15px] leading-relaxed">Không vấn đề gì!</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <ServiceCards
        eyebrow="Khám phá nội dung được tạo ra bởi AI của chúng tôi"
        title="Từ MV đến podcast — hãy xem AI của chúng tôi có thể tạo ra gì"
        cards={data.services1.map((s) => ({ icon: s.icon, title: s.title, text: "" }))}
        columns={3}
      />

      <ServiceCards
        eyebrow="Biến ý tưởng thành nội dung mạnh mẽ được tạo ra bởi AI"
        title="Dành cho mọi thương hiệu hoặc dự án"
        cards={data.services2.map((s) => ({ icon: s.icon, title: s.title, text: "" }))}
        columns={3}
      />

      <section className="soul-section bg-white">
        <div className="soul-container text-center">
          <p className="hdg-3 max-w-2xl mx-auto">{data.outro}</p>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

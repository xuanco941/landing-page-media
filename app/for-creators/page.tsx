import { Hero } from "@/components/sections/Hero";
import { CTABanner } from "@/components/sections/CTABanner";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Tabs } from "@/components/ui/Tabs";
import data from "@/data/for-creators.json";
import { CreatorsForm } from "@/components/forms/CreatorsForm";

export const metadata = {
  title: "Dành cho Nhà sáng tạo",
  description:
    "Phân phối đa nền tảng, ứng dụng MC pay money, chiến lược nội dung và hợp tác thương hiệu — mọi thứ nhà sáng tạo cần để phát triển cùng UPPOW.",
};

export default function ForCreatorsPage() {
  const tabs = data.services.map((s) => ({
    id: s.title.toLowerCase().replace(/\s+/g, "-"),
    label: s.title,
    title: s.title,
    body: (
      <div className="space-y-4">
        <p>{s.text}</p>
        {s.points && (
          <ul className="space-y-3 mt-4">
            {s.points.map((p, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-2xl mt-0.5">{p.icon}</span>
                <span className="text-ink/80">{p.text}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    ),
  }));

  return (
    <>
      <Hero
        eyebrow="Dành cho nhà sáng tạo"
        title={data.hero.title}
        subtitle={data.hero.subtitle}
      />

      <section className="soul-section">
        <div className="soul-container">
          <ScrollReveal>
            <Tabs items={tabs} eyebrow="Chúng tôi cung cấp" />
          </ScrollReveal>
        </div>
      </section>

      <section className="soul-section bg-white">
        <div className="soul-container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <ScrollReveal>
              <span className="eyebrow mb-3 block">Liên hệ ngay</span>
              <h2 className="hdg-2 mb-4">Bạn muốn gia nhập mạng lưới của chúng tôi?</h2>
              <p className="text-ink/70 text-[16px] leading-relaxed max-w-lg">
                Hãy cho chúng tôi biết về kênh và mục tiêu của bạn. Đội ngũ của chúng tôi sẽ
                xem xét từng hồ sơ và phản hồi lại nếu thấy phù hợp.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <CreatorsForm />
            </ScrollReveal>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

import { Hero } from "@/components/sections/Hero";
import { BrandCard } from "@/components/sections/BrandCard";
import { CTABanner } from "@/components/sections/CTABanner";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ScrollBatchReveal } from "@/components/animations/ScrollBatchReveal";
import brands from "@/data/brands.json";

export const metadata = {
  title: "Thương hiệu",
  description:
    "Khám phá các thương hiệu số hàng đầu thế giới được UPPOW tạo ra — từ 5-Minute Crafts đến Bright Side.",
};

const WEBSITES = [
  { flag: "🇬🇧", name: "Bright Side" },
  { flag: "🇪🇸", name: "Genial Guru" },
  { flag: "🇵🇹", name: "Incrivel" },
  { flag: "🇫🇷", name: "Sympa" },
  { flag: "🇩🇪", name: "Sonnenseite" },
];

export default function OurBrandsPage() {
  return (
    <>
      <Hero
        eyebrow="Thương hiệu"
        title="Hình ảnh sáng tạo cho khán giả toàn cầu"
        subtitle="Bright Side và hơn thế nữa"
      />

      <section className="soul-section">
        <div className="soul-container">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="hdg-2 max-w-3xl mx-auto">
                Đội ngũ sáng tạo toàn cầu của chúng tôi liên tục cho ra đời những nội dung
                hấp dẫn và đầy sức lan tỏa, phù hợp với mọi lứa tuổi
              </h2>
            </div>
          </ScrollReveal>
          <ScrollBatchReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {brands.map((b) => (
                <div key={b.slug} className="batch-item reveal-init">
                  <BrandCard
                    name={b.name}
                    description={b.description}
                    stats={b.stats}
                    color={b.color}
                    href="/for-brands"
                  />
                </div>
              ))}
            </div>
          </ScrollBatchReveal>
        </div>
      </section>

      <section className="soul-section bg-white">
        <div className="soul-container">
          <ScrollReveal>
            <div className="text-center mb-10">
              <span className="eyebrow mb-3 block">Hệ thống website của chúng tôi</span>
              <h2 className="hdg-2 max-w-3xl mx-auto">
                Nói nhiều ngôn ngữ nhưng gắn kết bởi sự tò mò, các nền tảng của chúng tôi
                kết nối hàng triệu người trên toàn thế giới với những nội dung tích cực
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {WEBSITES.map((w) => (
              <div
                key={w.name}
                className="bg-bg rounded-2xl p-6 text-center"
              >
                <div className="text-4xl mb-2">{w.flag}</div>
                <div className="font-display font-bold text-[16px]">{w.name}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8 text-ink/60 text-[14px]">
            20 website với đa dạng ngôn ngữ · 35M+ lượt truy cập mỗi tháng
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

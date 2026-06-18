import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { CTABanner } from "@/components/sections/CTABanner";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactHub } from "@/components/sections/ContactHub";

export const metadata = {
  title: "Liên hệ",
  description:
    "Liên hệ với UPPOW — truyền thông, hợp tác thương hiệu, nghệ sĩ, phân phối OTT/FAST và trụ sở Limassol, Cyprus.",
};

export default function ContactsPage() {
  return (
    <>
      <Hero
        eyebrow="Liên hệ"
        title="Liên hệ với chúng tôi"
        subtitle="Bạn có câu hỏi, ý tưởng hợp tác, hay chỉ muốn chào hỏi? Chọn nhóm phù hợp bên dưới — chúng tôi sẽ phản hồi trong vòng 24 giờ."
      />

      <ContactHub />

      <section id="contact-form" className="soul-section bg-bg scroll-mt-24">
        <div className="soul-container">
          <div className="grid lg:grid-cols-[1.3fr_1fr] gap-12 items-start">
            <ScrollReveal>
              <span className="eyebrow">Gửi tin nhắn</span>
              <h2 className="hdg-3 mt-3 mb-6">Hoặc viết cho chúng tôi ngay</h2>
              <ContactForm />
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="bg-white rounded-3xl p-8 border border-line">
                <h3 className="text-[20px] font-display font-semibold mb-4">Cam kết của chúng tôi</h3>
                <ul className="space-y-3 text-[14px] text-ink/80 leading-relaxed">
                  <li className="flex gap-3">
                    <span className="text-magenta">✓</span>
                    <span>Phản hồi trong vòng <strong>24 giờ làm việc</strong>.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-magenta">✓</span>
                    <span>Mọi yêu cầu được chuyển đến <strong>đúng chuyên gia</strong> ngay khi tiếp nhận.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-magenta">✓</span>
                    <span>Thông tin của bạn chỉ được dùng để phản hồi — xem <Link href="/privacy-policy" className="underline hover:text-magenta">chính sách bảo mật</Link>.</span>
                  </li>
                </ul>
                <div className="mt-6 pt-6 border-t border-line text-[13px] text-ink/60">
                  Cần gấp? Email trực tiếp:{" "}
                  <a href="mailto:hello@uppow.net" className="text-ink font-medium hover:text-magenta">
                    hello@uppow.net
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

import Link from "next/link";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function CTABanner() {
  return (
    <section className="soul-section">
      <div className="soul-container">
        <ScrollReveal>
          <div className="bg-ink text-white rounded-[40px] px-8 py-16 md:px-16 md:py-24 text-center relative overflow-hidden">
            <div className="absolute -top-20 -left-20 w-72 h-72 bg-magenta rounded-full blur-[120px] opacity-30" />
            <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-blue rounded-full blur-[120px] opacity-30" />
            <h2 className="hdg-2 max-w-3xl mx-auto relative z-10">
              Cùng nhau xây dựng tương lai của bạn!
            </h2>
            <p className="mt-4 text-white/70 max-w-xl mx-auto text-[16px] relative z-10">
              Biến ý tưởng của bạn thành hiện thực mà bạn đam mê
            </p>
            <Link
              href="/contacts"
              className="pill pill-magenta mt-8 relative z-10 text-[16px]"
            >
              Liên hệ ngay
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

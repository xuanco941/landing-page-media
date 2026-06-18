import Link from "next/link";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function SuccessHero({
  title,
  message,
  ctaLabel = "Về trang chủ",
  ctaHref = "/",
}: {
  title: string;
  message: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section className="pt-44 pb-32 md:pt-56 md:pb-40">
      <div className="soul-container">
        <div className="max-w-2xl mx-auto text-center">
          <ScrollReveal>
            <div className="w-20 h-20 mx-auto rounded-full bg-magenta/10 flex items-center justify-center mb-8">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12l4 4L19 6"
                  stroke="#ff13bd"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h1 className="hdg-2 mb-6">{title}</h1>
            <p className="text-ink/70 text-[18px] leading-relaxed mb-8">{message}</p>
            <Link href={ctaHref} className="pill pill-primary">
              {ctaLabel}
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

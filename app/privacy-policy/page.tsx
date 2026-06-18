import { ScrollReveal } from "@/components/animations/ScrollReveal";
import data from "@/data/privacy.json";

export const metadata = {
  title: "Chính sách Bảo mật | UPPOW",
  description:
    "Chính sách bảo mật của UPPOW — cách chúng tôi thu thập, sử dụng và bảo vệ thông tin của bạn.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="pt-32 pb-24">
      <div className="soul-container max-w-6xl">
        <ScrollReveal>
          <span className="eyebrow mb-3 block">Pháp lý</span>
          <h1 className="hdg-1 mb-3">{data.intro.title}</h1>
          <p className="text-ink/50 text-[13px] mb-10">{data.intro.updated}</p>
        </ScrollReveal>

        <div className="grid gap-12 lg:grid-cols-[260px_1fr]">
          <aside className="lg:sticky lg:top-28 self-start">
            <div className="bg-white rounded-3xl p-6 border border-line">
              <div className="text-[11px] uppercase tracking-[0.15em] text-magenta font-semibold mb-4">
                Mục lục
              </div>
              <nav className="flex flex-col gap-2 text-[13px]">
                {data.sections.map((s, i) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="text-ink/70 hover:text-magenta transition-colors leading-snug"
                  >
                    <span className="text-ink/40 mr-1.5">{String(i + 1).padStart(2, "0")}.</span>
                    {s.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <div className="text-ink/80 text-[16px] leading-relaxed space-y-12">
            <ScrollReveal>
              <p className="text-[17px]">{data.intro.text}</p>
            </ScrollReveal>

            {data.sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-24">
                <ScrollReveal>
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="text-magenta text-[13px] font-display font-bold tabular-nums">
                      §{data.sections.indexOf(s) + 1}
                    </span>
                    <h2 className="hdg-3 flex-1">{s.title}</h2>
                  </div>
                  {s.paragraphs.map((p, i) => (
                    <p key={i} className="mb-4 last:mb-0 whitespace-pre-line">
                      {p}
                    </p>
                  ))}
                </ScrollReveal>
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

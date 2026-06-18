import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function Timeline({ items }: { items: { year: string; text: string }[] }) {
  return (
    <section className="soul-section">
      <div className="soul-container">
        <ScrollReveal>
          <span className="eyebrow mb-3 block">Lịch sử</span>
          <h2 className="hdg-2 mb-12">Chúng tôi thực sự là một công ty toàn cầu</h2>
        </ScrollReveal>
        <div className="relative">
          <div className="absolute left-[120px] top-0 bottom-0 w-px bg-line hidden md:block" />
          <ol className="space-y-10">
            {items.map((it, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <li className="grid grid-cols-[100px_1fr] md:grid-cols-[140px_1fr] gap-6 md:gap-10 relative">
                  <div className="text-[40px] md:text-[56px] font-display font-bold text-magenta leading-none">
                    {it.year}
                  </div>
                  <div className="md:pl-10 relative">
                    <span className="hidden md:block absolute -left-[6px] top-3 w-2.5 h-2.5 rounded-full bg-magenta" />
                    <p className="text-ink/75 text-[16px] leading-relaxed max-w-2xl">
                      {it.text}
                    </p>
                  </div>
                </li>
              </ScrollReveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

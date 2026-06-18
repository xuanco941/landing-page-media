import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ScrollBatchReveal } from "@/components/animations/ScrollBatchReveal";

type Award = { org: string; award: string };
type Section = { section: string; items: Award[] };

export function AwardList({ sections }: { sections: Section[] }) {
  return (
    <section className="soul-section">
      <div className="soul-container">
        <ScrollReveal>
          <span className="eyebrow mb-3 block">Giải thưởng</span>
          <h2 className="hdg-2 mb-12">
            Từ những người tiên phong trong ngành giải trí đến nhà lãnh đạo nền kinh tế sáng tạo
          </h2>
        </ScrollReveal>
        {sections.map((sec) => (
          <div key={sec.section} className="mb-12 last:mb-0">
            <h3 className="hdg-4 mb-6">{sec.section}</h3>
            <ScrollBatchReveal>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {sec.items.map((a, i) => (
                  <div
                    key={i}
                    className="batch-item reveal-init bg-white rounded-2xl p-5"
                  >
                    <div className="text-[12px] uppercase tracking-wider text-magenta font-semibold mb-1">
                      {a.org}
                    </div>
                    <div className="text-ink/85 text-[15px] leading-snug">{a.award}</div>
                  </div>
                ))}
              </div>
            </ScrollBatchReveal>
          </div>
        ))}
      </div>
    </section>
  );
}

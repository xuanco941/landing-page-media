import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";

export function StatGrid({
  stats,
  columns = 3,
}: {
  stats: { value: string; label: string }[];
  columns?: 2 | 3 | 4;
}) {
  const colClass = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-4",
  }[columns];
  return (
    <section className="soul-section">
      <div className="soul-container">
        <div className={`grid grid-cols-1 ${colClass} gap-6`}>
          {stats.map((s, i) => (
            <ScrollReveal key={i} delay={i * 0.05}>
              <div className="bg-white rounded-3xl p-8 md:p-10">
                <div className="h-display">
                  <AnimatedNumber value={s.value} />
                </div>
                <div className="mt-3 text-ink/60 text-[15px] leading-snug">
                  {s.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

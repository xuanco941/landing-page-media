import Link from "next/link";
import { ScrollBatchReveal } from "@/components/animations/ScrollBatchReveal";

export type ServiceCard = {
  icon: string;
  title: string;
  text: string;
  href?: string;
};

export function ServiceCards({
  eyebrow,
  title,
  cards,
  columns = 2,
}: {
  eyebrow?: string;
  title?: string;
  cards: ServiceCard[];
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
        {eyebrow && <span className="eyebrow mb-3 block">{eyebrow}</span>}
        {title && <h2 className="hdg-2 max-w-3xl mb-12">{title}</h2>}
        <ScrollBatchReveal>
          <div className={`grid grid-cols-1 ${colClass} gap-5`}>
            {cards.map((c, i) => (
              <div
                key={i}
                className="batch-item reveal-init bg-white rounded-3xl p-7 md:p-8 hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{c.icon}</div>
                <h3 className="hdg-4 mb-3">{c.title}</h3>
                <p className="text-ink/70 text-[15px] leading-relaxed">{c.text}</p>
                {c.href && (
                  <Link
                    href={c.href}
                    className="mt-4 inline-flex text-magenta font-semibold text-[14px] hover:underline"
                  >
                    Tìm hiểu thêm →
                  </Link>
                )}
              </div>
            ))}
          </div>
        </ScrollBatchReveal>
      </div>
    </section>
  );
}

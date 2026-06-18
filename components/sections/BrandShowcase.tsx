import { ScrollBatchReveal } from "@/components/animations/ScrollBatchReveal";

export function BrandShowcase({
  brands,
  eyebrow = "Thương hiệu",
  title,
}: {
  brands: { name: string; subs: string }[];
  eyebrow?: string;
  title?: string;
}) {
  return (
    <section className="soul-section">
      <div className="soul-container">
        {eyebrow && <span className="eyebrow mb-3 block">{eyebrow}</span>}
        {title && <h2 className="hdg-2 max-w-3xl mb-12">{title}</h2>}
        <ScrollBatchReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {brands.map((b, i) => (
              <div
                key={i}
                className="batch-item reveal-init bg-white rounded-2xl p-6 text-center"
              >
                <div className="font-display font-bold text-[18px] text-ink mb-2">
                  {b.name}
                </div>
                <div className="text-magenta font-semibold text-[14px]">{b.subs}</div>
              </div>
            ))}
          </div>
        </ScrollBatchReveal>
      </div>
    </section>
  );
}

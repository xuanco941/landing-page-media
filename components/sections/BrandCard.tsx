import Link from "next/link";

export function BrandCard({
  name,
  description,
  stats,
  href = "/for-brands",
  color = "#ff13bd",
}: {
  name: string;
  description: string;
  stats: { label: string; value: string }[];
  href?: string;
  color?: string;
}) {
  return (
    <div className="bg-white rounded-3xl p-8 md:p-10">
      <div className="flex items-center gap-3 mb-4">
        <span
          className="inline-block w-3 hdg-3 rounded-full"
          style={{ background: color }}
        />
        <h3 className="hdg-4">{name}</h3>
      </div>
      <p className="text-ink/70 text-[15px] leading-relaxed mb-6">{description}</p>
      <ul className="space-y-2">
        {stats.map((s, i) => (
          <li key={i} className="flex items-center gap-2 text-[14px]">
            <span className="font-bold text-ink">{s.value}</span>
            <span className="text-ink/60">{s.label}</span>
          </li>
        ))}
      </ul>
      <Link
        href={href}
        className="pill pill-outline mt-6 text-[14px] py-2.5 px-5"
      >
        Tìm hiểu thêm
      </Link>
    </div>
  );
}

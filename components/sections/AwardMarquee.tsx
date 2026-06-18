import home from "@/data/home.json";

const AWARDS = [
  { name: "Webby Awards", color: "#0a0a0a" },
  { name: "The Telly Awards", color: "#1a3a8a" },
  { name: "The Shorty Awards", color: "#9b1bff" },
  { name: "The Drum Awards", color: "#0a0a0a" },
  { name: "Streamy Awards", color: "#0a7cff" },
  { name: "Digiday Awards", color: "#0a0a0a" },
];

function AwardBadge({ name, color }: { name: string; color: string }) {
  return (
    <div
      className="shrink-0 w-40 h-40 md:w-45 md:h-45 rounded-full border border-line bg-white flex items-center justify-center text-center px-3"
      style={{ color }}
    >
      <div className="font-display font-extrabold text-[13px] md:text-[15px] leading-[1.15]">
        {name}
      </div>
    </div>
  );
}

export function AwardMarquee() {
  return (
    <section className="soul-section">
      <div className="soul-container text-center mb-12">
        <h2 className="hdg-2 text-ink">{home.award.title}</h2>
        <p className="mt-5 text-ink/70 max-w-2xl mx-auto text-[16px] leading-relaxed">
          {home.award.text}
        </p>
      </div>

      <div className="relative overflow-hidden">
        <div className="flex w-max gap-6 soul-marquee-track">
          {[...AWARDS, ...AWARDS].map((a, i) => (
            <AwardBadge key={i} name={a.name} color={a.color} />
          ))}
        </div>
      </div>
    </section>
  );
}

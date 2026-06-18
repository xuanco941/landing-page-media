import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { ImageMaskReveal } from "@/components/animations/ImageMaskReveal";

type Sub = { icon?: string; text: string };
type Service = {
  id: string;
  icon: string;
  title: string;
  tagline?: string;
  text: string;
  subs: Sub[];
};

export function PublishersServices({ services }: { services: Service[] }) {
  return (
    <div className="space-y-0">
      {services.map((s, i) => (
        <ServiceBlock key={s.id} service={s} index={i} />
      ))}
    </div>
  );
}

function ServiceBlock({ service, index }: { service: Service; index: number }) {
  const isEven = index % 2 === 0;
  return (
    <section
      id={service.id}
      className={`soul-section scroll-mt-24 ${isEven ? "bg-bg" : "bg-white"}`}
    >
      <div className="soul-container">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] items-start">
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-magenta/15 to-blue/15 flex items-center justify-center text-2xl">
                {service.icon}
              </span>
              <span className="text-[12px] uppercase tracking-[0.15em] text-magenta font-semibold">
                0{index + 1} / 0{service.subs.length || 1}
              </span>
            </div>
            <TextReveal
              as="h2"
              text={service.title}
              by="word"
              variant="rise"
              className="hdg-2 mb-3"
            />
            {service.tagline && (
              <p className="text-[15px] font-display font-semibold text-magenta italic reveal-init" style={{ animation: "fadeUp 0.7s 0.3s both" }}>
                &ldquo;{service.tagline}&rdquo;
              </p>
            )}
          </div>

          <div>
            <p className="text-[16px] md:text-[17px] text-ink/80 leading-relaxed mb-8 reveal-init" style={{ animation: "fadeUp 0.7s 0.2s both" }}>
              {service.text}
            </p>
            {service.subs.length > 0 && (
              <div
                className={`grid gap-3 ${
                  service.subs.length === 1
                    ? "grid-cols-1"
                    : service.subs.length === 2
                    ? "sm:grid-cols-2"
                    : "sm:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {service.subs.map((sub, idx) => (
                  <ScrollReveal key={idx} delay={idx * 0.08}>
                    <div
                      className={`rounded-2xl p-4 border border-line hover-lift ${
                        service.subs.length === 1 ? "bg-white" : "bg-bg"
                      }`}
                    >
                      {sub.icon && (
                        <div className="text-xl mb-2" aria-hidden>
                          {sub.icon}
                        </div>
                      )}
                      <p
                        className={`text-[14px] leading-relaxed ${
                          service.subs.length === 1
                            ? "text-ink/80"
                            : "text-ink/75 font-medium"
                        }`}
                      >
                        {sub.text}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

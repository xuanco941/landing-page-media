import { ReactNode } from "react";
import Link from "next/link";
import { TextReveal } from "@/components/animations/TextReveal";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { Parallax } from "@/components/animations/Parallax";

export function Hero({
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  children,
  reveal = true,
  bg = true,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  children?: ReactNode;
  reveal?: boolean;
  bg?: boolean;
}) {
  const titleText = typeof title === "string" ? title : "";
  return (
    <section
      className="relative pt-44 pb-24 md:pt-56 md:pb-32 overflow-hidden"
      style={
        bg
          ? {
              background:
                "radial-gradient(60% 50% at 20% 20%, #cfe0ff 0%, rgba(207,224,255,0) 60%), radial-gradient(60% 50% at 80% 30%, #ffd6e6 0%, rgba(255,214,230,0) 60%), linear-gradient(180deg, #f3eaff 0%, #fff 80%)",
            }
          : undefined
      }
    >
      {bg && (
        <>
          <Parallax speed={0.15} className="absolute top-32 -left-20 w-80 h-80 rounded-full bg-magenta/10 blur-3xl pointer-events-none" />
          <Parallax speed={-0.2} className="absolute top-40 right-0 w-72 h-72 rounded-full bg-blue/15 blur-3xl pointer-events-none" />
        </>
      )}

      <div className="soul-container relative">
        {eyebrow && (
          <span className="eyebrow mb-4 block reveal-init" style={{ animation: "fadeUp 0.7s 0.05s both" }}>
            {eyebrow}
          </span>
        )}
        {reveal && titleText ? (
          <TextReveal
            as="h1"
            text={titleText}
            by="word"
            variant="rise"
            className="h-display max-w-5xl"
          />
        ) : (
          <h1 className="h-display max-w-5xl reveal-init" style={{ animation: "fadeUp 0.8s 0.1s both" }}>
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="mt-6 text-ink/70 text-[18px] md:text-[20px] max-w-2xl leading-relaxed reveal-init" style={{ animation: "fadeUp 0.8s 0.4s both" }}>
            {subtitle}
          </p>
        )}
        {(primaryCta || secondaryCta) && (
          <div className="mt-8 flex flex-wrap gap-3 reveal-init" style={{ animation: "fadeUp 0.8s 0.6s both" }}>
            {primaryCta && (
              <MagneticButton href={primaryCta.href} className="pill pill-primary">
                {primaryCta.label}
              </MagneticButton>
            )}
            {secondaryCta && (
              <MagneticButton href={secondaryCta.href} className="pill pill-outline">
                {secondaryCta.label}
              </MagneticButton>
            )}
          </div>
        )}
        {children && <div className="mt-12">{children}</div>}
      </div>
    </section>
  );
}

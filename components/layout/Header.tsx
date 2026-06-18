"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LogoBlock } from "@/components/ui/Logo";
import { MobileMenu } from "./MobileMenu";
import { ServicesDropdown } from "./ServicesDropdown";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const NAV = [
  { label: "Trang chủ", href: "/" },
  { label: "Giới thiệu", href: "/about" },
  { type: "services" as const, label: "Dịch vụ" },
  { label: "Blog", href: "/blog" },
  { label: "Tuyển dụng", href: "https://jointhesoul.com/", external: true },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const pillRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const pill = pillRef.current;
      if (!pill) return;

      const trigger = ScrollTrigger.create({
        trigger: document.documentElement,
        start: 0,
        end: 140,
        scrub: 0.5,
        onUpdate: (self) => {
          const p = self.progress;
          gsap.set(pill, {
            "--hdr-blur": `${20 * p}px`,
            "--hdr-bg-alpha": 0.78 * p,
            "--hdr-border-alpha": p,
            "--hdr-shadow": 8 * p,
            "--hdr-pad-y": `${14 - 4 * p}px`,
            "--hdr-pad-x": `${24 - 6 * p}px`,
            "--hdr-max-w": `${1400 - 120 * p}px`,
          });
        },
      });

      return () => {
        trigger.kill();
      };
    },
    { scope: pillRef }
  );

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-3">
      <div
        ref={pillRef}
        className="header-pill mx-auto flex items-center justify-between gap-4"
      >
        <LogoBlock />

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((item) => {
            if (item.type === "services") {
              return <ServicesDropdown key="services" />;
            }
            const active = !item.external && pathname === item.href;
            if (item.external) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 text-[14px] font-medium rounded-full text-ink/80 hover:bg-black/5 transition-colors"
                >
                  {item.label}
                </a>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 text-[14px] font-medium rounded-full hover:bg-black/5 transition-colors ${
                  active ? "text-ink bg-black/5" : "text-ink/80"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Link
            href="/contacts"
            className="inline-flex items-center gap-2 rounded-full bg-ink text-[14px] font-medium py-2.5 px-5 hover:bg-ink-2 transition-colors"
            style={{ color: "#fff" }}
          >
            <span>Liên hệ ngay</span>
            <span aria-hidden>→</span>
          </Link>
        </div>

        <button
          aria-label="Mở menu"
          className="md:hidden p-2"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span className="block w-6 h-0.5 bg-ink mb-1.5" />
          <span className="block w-6 h-0.5 bg-ink mb-1.5" />
          <span className="block w-6 h-0.5 bg-ink" />
        </button>
      </div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} items={NAV} />
    </header>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

type ServiceItem = {
  label: string;
  href: string;
  description: string;
  icon: React.ReactNode;
};

const ICON_CLASS = "w-5 h-5";

const IconCreator = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={ICON_CLASS} aria-hidden>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
  </svg>
);

const IconBrand = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={ICON_CLASS} aria-hidden>
    <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
  </svg>
);

const IconPublisher = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={ICON_CLASS} aria-hidden>
    <path d="M4 4h13a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z" />
    <path d="M4 4v13" />
    <path d="M9 9h7M9 13h7" />
  </svg>
);

const IconMusic = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={ICON_CLASS} aria-hidden>
    <path d="M9 18V6l11-2v12" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="17" cy="16" r="3" />
  </svg>
);

const IconProduction = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={ICON_CLASS} aria-hidden>
    <rect x="3" y="6" width="13" height="12" rx="1.5" />
    <path d="M16 10l5-3v10l-5-3" />
  </svg>
);

const SERVICES: ServiceItem[] = [
  {
    label: "Cho nhà sáng tạo",
    href: "/for-creators",
    description: "Phân phối đa nền tảng, quản lý tài chính, hợp tác thương hiệu.",
    icon: IconCreator,
  },
  {
    label: "Cho thương hiệu",
    href: "/for-brands",
    description: "Influencer marketing, creative agency, licensing, brand partnership.",
    icon: IconBrand,
  },
  {
    label: "Cho nhà xuất bản",
    href: "/for-publishers",
    description: "Data-driven content, licensing, rights, gamedev, OTT, localisation.",
    icon: IconPublisher,
  },
  {
    label: "Cho nghệ sĩ âm nhạc",
    href: "/for-music-artists",
    description: "Phân phối 360°, quản lý tiền bản quyền, sync, video production.",
    icon: IconMusic,
  },
  {
    label: "Dịch vụ sản xuất",
    href: "/for-production-services",
    description: "AI production, video, animation 2D/3D, localisation.",
    icon: IconProduction,
  },
];

export function ServicesDropdown({ onNavigate }: { onNavigate?: () => void }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (!wrapRef.current) return;
      if (!wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className={`px-3 py-2 text-[14px] font-medium rounded-full transition-colors flex items-center gap-1.5 ${
          open ? "text-ink bg-black/5" : "text-ink/80 hover:bg-black/5"
        }`}
      >
        <span>Dịch vụ</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`w-3 h-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <div
        className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50 transition-all duration-200 ${
          open
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-1 pointer-events-none"
        }`}
        role="menu"
      >
        <div className="w-[min(720px,90vw)] soul-glass-nav rounded-3xl p-3">
          <div className="grid gap-1 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                onClick={() => {
                  onNavigate?.();
                  setOpen(false);
                }}
                role="menuitem"
                className="group flex items-start gap-3 rounded-2xl p-3 hover:bg-black/5 transition-colors"
              >
                <span className="shrink-0 w-9 h-9 rounded-xl bg-linear-to-br from-magenta/15 to-blue/15 text-ink/80 flex items-center justify-center group-hover:from-magenta/25 group-hover:to-blue/25 transition-colors">
                  {s.icon}
                </span>
                <span className="flex flex-col gap-0.5 min-w-0">
                  <span className="text-[14px] font-display font-semibold text-ink leading-tight">
                    {s.label}
                  </span>
                  <span className="text-[12px] text-muted leading-snug">
                    {s.description}
                  </span>
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-2 pt-2 border-t border-black/5 px-3 pb-1 flex items-center justify-between">
            <span className="text-[11px] text-muted">5 dịch vụ chuyên biệt</span>
            <Link
              href="/contacts"
              onClick={() => {
                onNavigate?.();
                setOpen(false);
              }}
              className="text-[12px] font-medium text-magenta hover:underline"
            >
              Liên hệ tư vấn →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

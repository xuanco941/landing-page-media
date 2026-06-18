"use client";

import Link from "next/link";
import { useState } from "react";

type NavItem =
  | { label: string; href: string; external?: boolean }
  | { type: "services"; label: string };

const SERVICE_CHILDREN = [
  { label: "Cho nhà sáng tạo", href: "/for-creators" },
  { label: "Cho thương hiệu", href: "/for-brands" },
  { label: "Cho nhà xuất bản", href: "/for-publishers" },
  { label: "Cho nghệ sĩ âm nhạc", href: "/for-music-artists" },
  { label: "Dịch vụ sản xuất", href: "/for-production-services" },
];

export function MobileMenu({
  open,
  onClose,
  items,
}: {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
}) {
  const [servicesOpen, setServicesOpen] = useState(false);
  if (!open) return null;
  return (
    <div className="md:hidden fixed inset-0 z-40 bg-bg/95 backdrop-blur pt-28 px-6">
      <nav className="flex flex-col gap-2 text-[28px] font-display font-semibold">
        {items.map((it) => {
          if ("type" in it) {
            return (
              <div key="services" className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setServicesOpen((v) => !v)}
                  aria-expanded={servicesOpen}
                  className="w-full flex items-center justify-between py-4"
                >
                  <span>{it.label}</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`w-5 h-5 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                    aria-hidden
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    servicesOpen ? "max-h-[400px] pb-3" : "max-h-0"
                  }`}
                >
                  <ul className="flex flex-col gap-2 pl-4 text-[18px] font-medium text-ink/80">
                    {SERVICE_CHILDREN.map((s) => (
                      <li key={s.href}>
                        <Link
                          href={s.href}
                          onClick={onClose}
                          className="block py-1.5 hover:text-magenta"
                        >
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          }
          const link = it;
          return (
            <div key={link.href} className="border-b border-line">
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="block py-4"
                >
                  {link.label}
                </a>
              ) : (
                <Link href={link.href} onClick={onClose} className="block py-4">
                  {link.label}
                </Link>
              )}
            </div>
          );
        })}
        <Link
          href="/contacts"
          onClick={onClose}
          className="pill pill-primary mt-6 self-start"
        >
          Liên hệ ngay
        </Link>
      </nav>
    </div>
  );
}

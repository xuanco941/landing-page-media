import Link from "next/link";
import { LogoBlock } from "@/components/ui/Logo";
import home from "@/data/home.json";

const FOOTER_LINKS = [
  { label: "Trang chủ", href: "/" },
  { label: "Giới thiệu", href: "/about" },
  { label: "Tuyển dụng", href: "https://jointhesoul.com/", external: true },
  { label: "Blog", href: "/blog" },
];

const SERVICE_LINKS = [
  { label: "Cho nhà sáng tạo", href: "/for-creators" },
  { label: "Cho thương hiệu", href: "/for-brands" },
  { label: "Cho nhà xuất bản", href: "/for-publishers" },
  { label: "Cho nghệ sĩ âm nhạc", href: "/for-music-artists" },
  { label: "Sản xuất", href: "/for-production-services" },
  { label: "Chính sách bảo mật", href: "/privacy-policy" },
];

function SocialIcon({ children, href, label }: { children: React.ReactNode; href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
    >
      {children}
    </a>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="soul-container py-16 md:py-24 grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-display font-extrabold text-[36px] md:text-[48px] leading-[1.05] max-w-lg">
            {home.footerCta.title}
          </h2>
          <p className="mt-4 text-white/70 text-[15px] max-w-md">
            {home.footerCta.text}
          </p>
          <Link
            href={home.footerCta.cta.href}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px] font-medium hover:bg-white/90 transition-colors"
            style={{ color: "#0a0a0a" }}
          >
            <span>{home.footerCta.cta.label}</span>
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="soul-container py-10 grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_auto] text-[13px]">
          <div>
            <LogoBlock variant="light" />
            <div className="mt-3 text-white/50">
              © {new Date().getFullYear()} uppow.net · UPPOW
            </div>
          </div>

          <div>
            <div className="text-white/40 uppercase tracking-[0.12em] text-[11px] mb-3">
              Công ty
            </div>
            <ul className="flex flex-col gap-2 text-white/80">
              {FOOTER_LINKS.map((l) =>
                l.external ? (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ) : (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <div className="text-white/40 uppercase tracking-[0.12em] text-[11px] mb-3">
              Dịch vụ
            </div>
            <ul className="flex flex-col gap-2 text-white/80">
              {SERVICE_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-white/40 uppercase tracking-[0.12em] text-[11px] mb-3">
              Mạng xã hội
            </div>
            <div className="flex items-center gap-2">
              <SocialIcon href="https://www.instagram.com/thesoul.group/" label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </SocialIcon>
              <SocialIcon href="https://www.linkedin.com/company/thesoul-group/" label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M4 4h4v4H4zM4 9h4v11H4zM10 9h4v1.6c.6-1 1.9-1.9 3.5-1.9 2.7 0 4.5 1.7 4.5 5V20h-4v-5.4c0-1.5-.5-2.5-2-2.5s-2 1-2 2.5V20h-4V9z" />
                </svg>
              </SocialIcon>
              <SocialIcon href="https://www.facebook.com/TheSoulGroup" label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M13 22v-8h3l.5-4H13V7.5c0-1 .3-1.5 1.6-1.5H17V2.2C16.6 2.1 15.3 2 13.8 2 11 2 9 3.7 9 6.7V10H6v4h3v8h4z" />
                </svg>
              </SocialIcon>
              <SocialIcon href="https://www.tiktok.com/@thesoulgroup" label="TikTok">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M16.5 3c.4 1.7 1.6 3.1 3.3 3.6v3.1a6.6 6.6 0 0 1-3.6-1.1v6.7a5.7 5.7 0 1 1-5.7-5.7c.3 0 .6 0 .9.1V13a2.7 2.7 0 1 0 1.9 2.6V3h3.2z" />
                </svg>
              </SocialIcon>
              <SocialIcon href="https://x.com/thesoulgroup" label="X (Twitter)">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M17.5 3h3.3l-7.2 8.2L22 21h-6.6l-5.2-6.6L4.2 21H1l7.7-8.8L1 3h6.7l4.7 6.1L17.5 3zm-1.2 16.2h1.8L7.7 4.7H5.7L16.3 19.2z" />
                </svg>
              </SocialIcon>
              <SocialIcon href="https://www.youtube.com/@TheSoulGroup" label="YouTube">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M22.5 7.2a3 3 0 0 0-2.1-2.1C18.5 4.5 12 4.5 12 4.5s-6.5 0-8.4.6A3 3 0 0 0 1.5 7.2C1 9.1 1 12 1 12s0 2.9.5 4.8a3 3 0 0 0 2.1 2.1c1.9.6 8.4.6 8.4.6s6.5 0 8.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-4.8.5-4.8s0-2.9-.5-4.8zM10 15.5v-7l6 3.5-6 3.5z" />
                </svg>
              </SocialIcon>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="soul-container py-6 text-[11px] text-white/40 leading-relaxed">
          ADME (CY) LTD · Mã số đăng ký: HE347617 · Địa chỉ đăng ký: 62, Agiou
          Athanasiou, &ldquo;BG WAYWIN PLAZA&rdquo;, tầng 4, văn phòng 402, 4102, Limassol, Cyprus.
        </div>
      </div>
    </footer>
  );
}

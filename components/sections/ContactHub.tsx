import Link from "next/link";

type Card = {
  icon: React.ReactNode;
  title: string;
  text: string;
  cta: { label: string; href: string; external?: boolean };
};

const ICON_CLASS = "w-6 h-6";

const IconMic = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={ICON_CLASS} aria-hidden>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
  </svg>
);

const IconShield = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={ICON_CLASS} aria-hidden>
    <path d="M12 3l8 3v6c0 4.5-3.2 8.6-8 9-4.8-.4-8-4.5-8-9V6l8-3z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

const IconDownload = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={ICON_CLASS} aria-hidden>
    <path d="M12 3v12m0 0l-4-4m4 4l4-4" />
    <path d="M4 17v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
  </svg>
);

const IconBrand = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={ICON_CLASS} aria-hidden>
    <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
  </svg>
);

const IconCreator = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={ICON_CLASS} aria-hidden>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
  </svg>
);

const IconTv = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={ICON_CLASS} aria-hidden>
    <rect x="3" y="5" width="18" height="13" rx="1.5" />
    <path d="M8 21h8M12 18v3" />
  </svg>
);

const MEDIA_CARDS: Card[] = [
  {
    icon: IconMic,
    title: "Yêu cầu truyền thông",
    text: "Muốn đưa tin về chúng tôi hoặc đặt lịch phỏng vấn? Đội ngũ PR sẵn sàng hỗ trợ.",
    cta: { label: "Gửi yêu cầu", href: "mailto:press@uppow.net" },
  },
  {
    icon: IconShield,
    title: "IP & quyền riêng tư",
    text: "Khiếu nại bản quyền, yêu cầu gỡ nội dung, hoặc các câu hỏi về quyền riêng tư.",
    cta: { label: "Liên hệ pháp lý", href: "mailto:legal@uppow.net" },
  },
  {
    icon: IconDownload,
    title: "Tải logo",
    text: "Phiên bản web-friendly của logo UPPOW ở định dạng đen, trắng và màu.",
    cta: { label: "Tải xuống (SVG)", href: "/logo-uppow-color.svg" },
  },
];

const AUDIENCE_CARDS: Card[] = [
  {
    icon: IconBrand,
    title: "Cho thương hiệu & công ty",
    text: "Kể chúng tôi nghe về thương hiệu của bạn và mục tiêu — chúng tôi sẽ kết nối bạn với đúng đội ngũ.",
    cta: { label: "Gửi yêu cầu hợp tác", href: "/contacts" },
  },
  {
    icon: IconCreator,
    title: "Cho nghệ sĩ & nhà sáng tạo",
    text: "Hợp tác sáng tạo, đề xuất dịch vụ, và các vấn đề kinh doanh khác.",
    cta: { label: "Liên hệ đội ngũ", href: "/for-creators" },
  },
  {
    icon: IconTv,
    title: "Phân phối OTT / FAST",
    text: "Thêm nội dung và kênh UPPOW vào nền tảng streaming hoặc FAST của bạn.",
    cta: { label: "Bắt đầu hợp tác", href: "/content-partnerships" },
  },
];

function ContactCard({ icon, title, text, cta, index = 0 }: Card & { index?: number }) {
  return (
    <div
      className="bg-white rounded-3xl p-6 md:p-7 border border-line hover-lift flex flex-col gap-4 hover:border-magenta/30 hover:shadow-[0_20px_50px_-20px_rgba(252,33,198,0.25)] transition-all duration-300 reveal-init"
      style={{ animation: `fadeUp 0.7s ${index * 0.1}s both` }}
    >
      <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-magenta/15 to-blue/15 text-ink/80 flex items-center justify-center group-hover:scale-110 transition-transform">
        {icon}
      </span>
      <h3 className="text-[18px] md:text-[20px] font-display font-semibold leading-tight">
        {title}
      </h3>
      <p className="text-[14px] text-ink/70 leading-relaxed flex-1">{text}</p>
      {cta.external ? (
        <a
          href={cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-magenta hover:underline self-start"
        >
          {cta.label} <span aria-hidden>→</span>
        </a>
      ) : (
        <Link
          href={cta.href}
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-magenta hover:underline self-start"
        >
          {cta.label} <span aria-hidden>→</span>
        </Link>
      )}
    </div>
  );
}

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="max-w-2xl mb-10">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="hdg-2 mt-3">{title}</h2>
      {subtitle && <p className="mt-4 text-ink/70 text-[15px] md:text-[16px] leading-relaxed">{subtitle}</p>}
    </div>
  );
}

export function ContactHub() {
  return (
    <>
      <section className="soul-section bg-bg">
        <div className="soul-container">
          <SectionHeading
            eyebrow="Báo chí & truyền thông"
            title="Yêu cầu truyền thông, IP và tài nguyên thương hiệu"
            subtitle="Tất cả những gì bạn cần để đưa tin, đặt phỏng vấn, hoặc sử dụng tài sản thương hiệu UPPOW."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {MEDIA_CARDS.map((c, i) => (
              <ContactCard key={c.title} {...c} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="soul-section bg-white">
        <div className="soul-container">
          <SectionHeading
            eyebrow="Đối tác"
            title="Kết nối với đội ngũ phù hợp"
            subtitle="Chọn nhóm phù hợp với yêu cầu của bạn — chúng tôi sẽ chuyển tiếp đến đúng người trong vòng 24 giờ."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {AUDIENCE_CARDS.map((c, i) => (
              <ContactCard key={c.title} {...c} index={i + 3} />
            ))}
          </div>
        </div>
      </section>

      <section className="soul-section bg-ink text-white">
        <div className="soul-container">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] items-start">
            <div>
              <span className="eyebrow" style={{ color: "#ff7aa8" }}>Trụ sở chính</span>
              <h2 className="hdg-2 mt-3 text-white">Văn phòng Limassol, Cyprus</h2>
              <p className="mt-4 text-white/70 text-[15px] leading-relaxed max-w-lg">
                Công ty mẹ ADME (CY) LTD hoạt động từ trụ sở chính tại Limassol, với studio sản xuất và văn phòng trải rộng khắp châu Âu và Hoa Kỳ. Khoảng 80% đội ngũ làm việc remote toàn thời gian.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://maps.google.com/?q=62+Agiou+Athanasiou+Limassol+Cyprus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill pill-white"
                >
                  Mở Google Maps →
                </a>
                <a href="mailto:hello@uppow.net" className="pill pill-outline" style={{ color: "#fff", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.4)" }}>
                  hello@uppow.net
                </a>
              </div>
            </div>

            <div className="soul-glass rounded-3xl p-6 md:p-7 text-ink">
              <div className="text-[11px] uppercase tracking-[0.15em] text-magenta font-semibold mb-3">
                Địa chỉ đăng ký
              </div>
              <address className="not-italic text-[15px] leading-relaxed text-ink/85">
                ADME (CY) LTD
                <br />
                62, Agiou Athanasiou Avenue
                <br />
                &ldquo;BG WAYWIN PLAZA&rdquo;, tầng 4, văn phòng 402
                <br />
                4102, Limassol, Cyprus
              </address>
              <div className="mt-5 pt-5 border-t border-line text-[13px] text-ink/70">
                <div className="flex justify-between gap-4 py-1">
                  <span>Mã số đăng ký</span>
                  <span className="font-medium text-ink">HE347617</span>
                </div>
                <div className="flex justify-between gap-4 py-1">
                  <span>Thành lập</span>
                  <span className="font-medium text-ink">2016</span>
                </div>
                <div className="flex justify-between gap-4 py-1">
                  <span>Đội ngũ</span>
                  <span className="font-medium text-ink">~80% remote</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

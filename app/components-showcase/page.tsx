import type { Metadata } from "next";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SplitText } from "@/components/ui/SplitText";
import { TextScramble } from "@/components/ui/TextScramble";
import { CountUp } from "@/components/ui/CountUp";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { LogoMarquee } from "@/components/ui/LogoMarquee";
import { ScrollFloat } from "@/components/ui/ScrollFloat";
import { RotateOnScroll } from "@/components/ui/RotateOnScroll";
import { MorphingBlob } from "@/components/ui/MorphingBlob";
import { GradientOrbs } from "@/components/ui/GradientOrbs";
import { Hover3DCard } from "@/components/ui/Hover3DCard";
import { HoverGlowCard } from "@/components/ui/HoverGlowCard";
import { FlipCard } from "@/components/ui/FlipCard";
import { PinnedReveal } from "@/components/ui/PinnedReveal";
import { ScrollIndicator } from "@/components/ui/ScrollIndicator";
import { StaggerGrid } from "@/components/ui/StaggerGrid";
import { HorizontalScroll } from "@/components/ui/HorizontalScroll";

export const metadata: Metadata = {
  title: "Trưng bày Components",
  description: "Bộ sưu tập trực tiếp các component tương tác được hỗ trợ bởi GSAP.",
};

const BRANDS = [
  "5-Minute Crafts",
  "Bright Side",
  "Avocado Couple",
  "123 Go!",
  "Slick Slime Sam",
  "Crafty Panda",
  "UPPOW Music",
  "Funny Punk",
];

const FEATURES = [
  { title: "Nút từ tính", body: "Nút CTA theo dõi con trỏ với hiệu ứng lò xo quickTo.", icon: "🧲" },
  { title: "Tách chữ", body: "Hiệu ứng xuất hiện từng chữ cái với xoay 3D rotateX.", icon: "✍️" },
  { title: "Xáo trộn chữ", body: "Các ký tự luân phiên cho đến khi hiện ra từ thật.", icon: "🔡" },
  { title: "Bộ đếm", body: "Hiệu ứng đếm số theo cuộn trang với easing ease-out.", icon: "🔢" },
  { title: "Logo chạy ngang", body: "Cuộn vô hạn có dừng khi hover, vòng lặp mượt mà.", icon: "♾️" },
  { title: "Trôi nổi parallax", body: "Hiệu ứng translateY liên kết với cuộn trang để tạo chiều sâu.", icon: "🪂" },
  { title: "Xoay theo cuộn", body: "Xoay liên tục được điều khiển bởi vị trí cuộn trang.", icon: "🌀" },
  { title: "Khối biến hình", body: "Keyframe đường dẫn SVG tạo ra hình dạng sống động.", icon: "🟣" },
  { title: "Quả cầu gradient", body: "Các quả cầu mờ ảo trôi nổi theo dõi con trỏ.", icon: "🟠" },
  { title: "Thẻ nghiêng 3D", body: "Nghiêng phối cảnh với xoay quickTo.", icon: "🪟" },
  { title: "Viền phát sáng", body: "Đèn spotlight theo dõi con trỏ bên trong bán kính.", icon: "✨" },
  { title: "Thẻ lật", body: "Lật xoay 3D trục Y khi hover hoặc click.", icon: "🔁" },
  { title: "Hiện khi ghim", body: "Ghim một khu vực và chuyển nội dung chồng chéo.", icon: "📌" },
  { title: "Tiến trình cuộn", body: "Thanh tiến trình đầu trang liên kết với cuộn.", icon: "📊" },
  { title: "Lưới so le", body: "Hiệu ứng scale + fade in khi xuất hiện trên màn hình.", icon: "🧱" },
  { title: "Cuộn ngang", body: "Cuộn dọc điều khiển ghim ngang.", icon: "↔️" },
];

export default function ShowcasePage() {
  return (
    <div className="relative">
      <ScrollProgress />

      {/* HERO */}
      <section className="relative min-h-[100svh] flex items-center overflow-hidden">
        <GradientOrbs
          interactive
          orbs={[
            { color: "#ff13bd", size: 480, x: "5%", y: "20%" },
            { color: "#9929ea", size: 380, x: "70%", y: "10%" },
            { color: "#4d6bce", size: 420, x: "55%", y: "70%" },
          ]}
        />
        <div className="soul-container relative z-10 pt-44 pb-24">
          <span className="eyebrow mb-4 block">Trưng bày Components</span>
          <SplitText
            text="Chuyển động xứng đáng với cuộn trang."
            as="h1"
            className="h-display max-w-5xl"
            by="word"
            stagger={0.08}
            y={50}
          />
          <p className="mt-6 text-ink/70 text-[18px] md:text-[22px] max-w-2xl leading-relaxed">
            Bộ sưu tập trực tiếp các component được hỗ trợ bởi GSAP, được xây dựng với{" "}
            <code className="px-1.5 py-0.5 rounded bg-black/5 text-magenta">useGSAP</code>{" "}
            và{" "}
            <code className="px-1.5 py-0.5 rounded bg-black/5 text-magenta">
              ScrollTrigger
            </code>
            . Tất cả chỉ chạy ở client, tất cả tự động dọn dẹp.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton href="#features" variant="magenta">
              Khám phá components <span aria-hidden>↓</span>
            </MagneticButton>
            <MagneticButton href="#showcase" variant="outline">
              Xem chúng hoạt động
            </MagneticButton>
          </div>
          <div className="mt-20 flex justify-center">
            <ScrollIndicator label="Cuộn xuống" />
          </div>
        </div>
      </section>

      {/* LIVE COUNTERS */}
      <section className="soul-section">
        <div className="soul-container">
          <span className="eyebrow mb-3 block">Bộ đếm trực tiếp</span>
          <h2 className="hdg-2 mb-12 max-w-3xl">
            <SplitText text="Những con số chuyển động khi xuất hiện." by="word" stagger={0.05} />
          </h2>
          <StaggerGrid className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { v: 2500, label: "Triệu+ lượt đăng ký", f: "comma" as const },
              { v: 100, label: "Tỷ+ lượt xem mỗi tháng", f: "int" as const },
              { v: 15, label: "Nghìn+ nhà sáng tạo", f: "comma" as const },
              { v: 4.9, label: "/5 Đánh giá trung bình", f: "float" as const },
            ].map((s, i) => (
              <div
                key={i}
                data-stagger
                className="bg-white rounded-3xl p-7 hover-lift"
              >
                <div className="h-display text-magenta">
                  <CountUp value={s.v} format={s.f} />
                  {s.f === "float" ? <span className="text-ink/30">★</span> : "+"}
                </div>
                <div className="mt-3 text-ink/60 text-[14px] leading-snug">{s.label}</div>
              </div>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* LOGO MARQUEE */}
      <section className="py-10 border-y border-line bg-white">
        <div className="soul-container mb-6">
          <span className="eyebrow">Thương hiệu chúng tôi hỗ trợ</span>
        </div>
        <LogoMarquee items={BRANDS} speed={50} className="py-2" />
      </section>

      {/* SPLIT TEXT + TEXT SCRAMBLE */}
      <section className="soul-section">
        <div className="soul-container grid gap-12 md:grid-cols-2 items-start">
          <div>
            <span className="eyebrow mb-3 block">Tách chữ</span>
            <SplitText
              text="Mỗi từ bay lên từ mặt đất."
              className="hdg-2 max-w-md"
              by="word"
              stagger={0.08}
              y={60}
            />
            <p className="mt-6 text-ink/70 max-w-md">
              Được bọc trong mặt nạ <code className="text-magenta">overflow:hidden</code> với hiệu ứng
              3D rotateX để tạo sự xuất hiện đầy ấn tượng.
            </p>
          </div>
          <div>
            <span className="eyebrow mb-3 block">Xáo trộn chữ</span>
            <TextScramble
              text="Các ký tự xáo trộn rồi hội tụ."
              className="hdg-3 max-w-md block"
              as="h3"
            />
            <p className="mt-6 text-ink/70 max-w-md">
              Như một terminal hacker. Mỗi chữ cái luân phiên cho đến khi khớp vào ký tự thật.
            </p>
          </div>
        </div>
      </section>

      {/* 3D + GLOW + FLIP CARDS */}
      <section id="features" className="soul-section">
        <div className="soul-container">
          <span className="eyebrow mb-3 block">Thẻ tương tác</span>
          <h2 className="hdg-2 mb-12 max-w-3xl">
            <SplitText text="Thẻ phản hồi theo con trỏ." by="word" stagger={0.05} />
          </h2>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div data-stagger>
              <Hover3DCard className="rounded-3xl">
                <div className="rounded-3xl overflow-hidden bg-white p-8 h-[320px] flex flex-col justify-between">
                  <div className="text-4xl">🪟</div>
                  <div>
                    <h3 className="hdg-4 mb-2">Nghiêng 3D</h3>
                    <p className="text-ink/70 text-[14px]">
                      Hover để nghiêng theo phối cảnh. Kèm lớp phủ ánh sáng mềm.
                    </p>
                  </div>
                </div>
              </Hover3DCard>
            </div>

            <div data-stagger>
              <HoverGlowCard radius={24} className="hover-lift">
                <div className="p-8 h-[320px] flex flex-col justify-between">
                  <div className="text-4xl">✨</div>
                  <div>
                    <h3 className="hdg-4 mb-2">Viền phát sáng</h3>
                    <p className="text-ink/70 text-[14px]">
                      Đèn spotlight màu hồng theo dõi con trỏ và lan tỏa vào thẻ.
                    </p>
                  </div>
                </div>
              </HoverGlowCard>
            </div>

            <div data-stagger>
              <FlipCard
                className="h-[320px]"
                trigger="hover"
                front={
                  <div className="w-full h-full bg-white rounded-3xl p-8 flex flex-col justify-between">
                    <div className="text-4xl">🔁</div>
                    <div>
                      <h3 className="hdg-4 mb-2">Thẻ lật</h3>
                      <p className="text-ink/70 text-[14px]">Hover để lật →</p>
                    </div>
                  </div>
                }
                back={
                  <div className="w-full h-full bg-ink text-white rounded-3xl p-8 flex flex-col justify-center">
                    <h3 className="hdg-4 mb-2">Và đây là mặt sau</h3>
                    <p className="text-white/70 text-[14px]">
                      Hoàn hảo cho CTA hiện khi hover, chi tiết tính năng hoặc tiểu sử thành viên.
                    </p>
                  </div>
                }
              />
            </div>
          </StaggerGrid>
        </div>
      </section>

      {/* PARALLAX / ROTATE / MORPHING BLOB */}
      <section id="showcase" className="soul-section bg-white">
        <div className="soul-container">
          <span className="eyebrow mb-3 block">Chuyển động theo cuộn</span>
          <h2 className="hdg-2 mb-16 max-w-3xl">
            <SplitText text="Chuyển động theo vị trí." by="word" stagger={0.05} />
          </h2>

          <div className="grid gap-8 md:grid-cols-3 items-stretch">
            <ScrollFloat speed={0.5} className="bg-[#fff5fa] rounded-3xl p-10">
              <div className="text-magenta text-[64px] font-display font-bold leading-none">
                ↑
              </div>
              <h3 className="hdg-4 mt-4 mb-2">Trôi nổi</h3>
              <p className="text-ink/70 text-[14px]">
                Dịch chuyển ngược với cuộn trang để tạo chiều sâu tự nhiên.
              </p>
            </ScrollFloat>

            <div className="bg-[#f5f3ff] rounded-3xl p-10 flex flex-col items-center justify-center min-h-[280px]">
              <RotateOnScroll speed={1.5}>
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-magenta via-purple to-blue" />
              </RotateOnScroll>
              <h3 className="hdg-4 mt-6 mb-2 text-center">Xoay</h3>
              <p className="text-ink/70 text-[14px] text-center">
                Xoay liên tục được điều khiển bởi scrub.
              </p>
            </div>

            <div className="bg-[#eef2ff] rounded-3xl p-10 flex flex-col items-center justify-center min-h-[280px] relative overflow-hidden">
              <MorphingBlob size={220} className="opacity-90" />
              <h3 className="hdg-4 mt-4 mb-2 text-center relative z-10">Biến hình</h3>
              <p className="text-ink/70 text-[14px] text-center relative z-10">
                Keyframe đường dẫn SVG cho hình dạng sống động.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HORIZONTAL SCROLL */}
      <section className="soul-section">
        <div className="soul-container mb-8">
          <span className="eyebrow mb-3 block">Cuộn ngang</span>
          <h2 className="hdg-2 max-w-3xl">
            <SplitText text="Cuộn xuống, hàng trượt sang phải." by="word" stagger={0.05} />
          </h2>
        </div>
        <HorizontalScroll
          items={FEATURES.map((f, i) => (
            <div
              key={i}
              className="w-[320px] md:w-[420px] h-[460px] bg-white rounded-3xl p-8 flex flex-col justify-between hover-lift"
            >
              <div className="text-5xl">{f.icon}</div>
              <div>
                <div className="text-[12px] uppercase tracking-[0.15em] text-magenta font-semibold mb-2">
                  Tính năng {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="hdg-4 mb-2">{f.title}</h3>
                <p className="text-ink/70 text-[15px] leading-relaxed">{f.body}</p>
              </div>
            </div>
          ))}
        />
      </section>

      {/* PINNED REVEAL */}
      <PinnedReveal
        panels={[
          {
            eyebrow: "Khu vực được ghim",
            title: "Câu chuyện được ghim theo cuộn.",
            body: "Một khu vực được ghim vào viewport trong khi nội dung chuyển chồng chéo. Tuyệt vời cho các bản trình bày sản phẩm.",
            cta: { label: "Bắt đầu ngay", href: "/contacts" },
          },
          {
            eyebrow: "Trường hợp sử dụng",
            title: "Hoàn hảo cho các câu chuyện.",
            body: "Dùng cho tour sản phẩm, chuỗi giá trị đề xuất hoặc tuyên bố sứ mệnh cần một nhịp nghỉ.",
          },
          {
            eyebrow: "Hoàn tất",
            title: "Bây giờ hãy cuộn qua nó.",
            body: "Khi đến cuối, khu vực sẽ tự động bỏ ghim và trang tiếp tục.",
            cta: { label: "Về đầu trang", href: "#" },
          },
        ]}
      />

      {/* FINAL CTA */}
      <section className="soul-section">
        <div className="soul-container">
          <div className="bg-ink text-white rounded-[40px] px-8 py-20 md:px-16 md:py-28 text-center relative overflow-hidden">
            <GradientOrbs
              interactive={false}
              orbs={[
                { color: "#ff13bd", size: 320, x: "10%", y: "10%" },
                { color: "#9929ea", size: 260, x: "75%", y: "60%" },
              ]}
            />
            <div className="relative z-10">
              <span className="eyebrow mb-3 block">Sẵn sàng khi bạn sẵn sàng</span>
              <h2 className="hdg-2 max-w-2xl mx-auto">
                <SplitText text="Hãy cùng nhau tạo nên điều lan tỏa." by="word" stagger={0.05} />
              </h2>
              <p className="mt-5 text-white/70 max-w-xl mx-auto text-[16px]">
                Sử dụng bất kỳ component nào trong số này trong các trang của bạn. Tất cả đều dùng{" "}
                <code className="text-magenta">useGSAP</code>, tất cả tự động dọn dẹp, tất cả chỉ chạy ở client.
              </p>
              <div className="mt-8 flex justify-center flex-wrap gap-3">
                <MagneticButton href="/contacts" variant="magenta">
                  Liên hệ ngay
                </MagneticButton>
                <MagneticButton href="/" variant="white">
                  Về trang chủ
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

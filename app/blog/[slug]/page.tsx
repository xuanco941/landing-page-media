import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getAllSlugs, getAllPosts, getPostBySlug } from "@/lib/blog";
import { CTABanner } from "@/components/sections/CTABanner";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { ImageMaskReveal } from "@/components/animations/ImageMaskReveal";
import { ShareButtons } from "@/components/blog/ShareButtons";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Không tìm thấy" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  };
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("vi-VN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return iso;
  }
}

function getRelated(slug: string, category: string, limit = 3) {
  const all = getAllPosts();
  const sameCat = all.filter((p) => p.slug !== slug && p.category === category);
  const others = all.filter((p) => p.slug !== slug && p.category !== category);
  return [...sameCat, ...others].slice(0, limit);
}

function cleanParagraphs(paragraphs: string[] | undefined, excerpt: string): string[] {
  const noise = new Set([
    "Trang chủ", "Giới thiệu", "Dịch vụ", "Blog", "Sự nghiệp", "Liên hệ",
    "TIN TỨC", "NEWS", "Xem tất cả", "See all",
    "Liên hệ ngay", "Reach out now",
    "Hãy cùng xây dựng tương lai của bạn!",
    "Biến ý tưởng của bạn thành hiện thực mà bạn đam mê",
    "uppow.net © 2026", "Career", "Production", "Privacy Policy",
    "Dành cho Nhà sáng tạo", "Dành cho Thương hiệu", "Dành cho Nhà xuất bản",
    "Dành cho Nghệ sĩ", "For Creators", "For Brands", "For Publishers",
    "For Musicians", "Chính sách bảo mật",
    "ADME (CY) LTD", "Số đăng ký: HE347617", "Registered number: HE347617",
    "Địa chỉ đăng ký/địa chỉ kinh doanh: 62, Agiou Athanasiou, \"BG WAYWIN PLAZA\", tầng 4, văn phòng 402, 4102, Limassol, Cyprus.",
    "Registered address/business address: 62, Agiou Athanasiou, \"BG WAYWIN PLAZA\", 4th floor, office 402, 4102, Limassol, Cyprus.",
    "bởi UPPOW", "by UPPOW",
  ]);
  const filtered = (paragraphs || []).filter(
    (p) =>
      p &&
      p.length > 40 &&
      !noise.has(p.trim()) &&
      !/^\d+ tháng \d+/.test(p.trim()) &&
      !/^[A-Z][a-z]+ \d+, \d{4}$/.test(p.trim())
  );
  return filtered.length > 0 ? filtered : [excerpt];
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelated(slug, post.category);
  const paragraphs = cleanParagraphs(post.bodyParagraphs, post.excerpt);

  return (
    <>
      <article className="pt-44 pb-16">
        <div className="soul-container max-w-3xl">
          <Link
            href="/blog"
            className="text-magenta text-[14px] font-semibold inline-flex items-center gap-2 mb-6 hover:underline reveal-init"
            style={{ animation: "fadeUp 0.6s 0.1s both" }}
          >
            ← Quay lại Blog
          </Link>
          <div className="flex items-center gap-3 text-[12px] uppercase tracking-wider text-magenta font-semibold mb-3 reveal-init" style={{ animation: "fadeUp 0.6s 0.2s both" }}>
            <span>{post.category}</span>
            <span className="text-ink/40">·</span>
            <span className="text-ink/50 normal-case font-normal">
              {formatDate(post.date)}
            </span>
            <span className="text-ink/40">·</span>
            <span className="text-ink/50 normal-case font-normal">{post.readTime}</span>
          </div>
          <TextReveal
            as="h1"
            text={post.title}
            by="word"
            variant="rise"
            className="hdg-1 mb-6"
          />
          <div className="text-ink/60 text-[14px] mb-6 reveal-init" style={{ animation: "fadeUp 0.6s 0.6s both" }}>{post.author}</div>
          <div className="reveal-init" style={{ animation: "fadeUp 0.6s 0.7s both" }}>
            <ShareButtons title={post.title} slug={post.slug} />
          </div>

          <div className="my-10 reveal-init" style={{ animation: "fadeUp 0.7s 0.8s both" }}>
            <ImageMaskReveal direction="up" className="aspect-[16/9] rounded-3xl relative">
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(135deg, #fc21c6 0%, #9929ea 50%, #4d6bce 100%)`,
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center text-white/15 font-display font-bold text-[200px] select-none">
                {post.title.charAt(0)}
              </div>
            </ImageMaskReveal>
          </div>

          <div className="space-y-6 text-ink/85 text-[17px] leading-relaxed">
            {paragraphs.map((p, i) => (
              <p
                key={i}
                className="reveal-init"
                style={{ animation: `fadeUp 0.7s ${0.2 + i * 0.08}s both` }}
              >
                {p}
              </p>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-line reveal-init" style={{ animation: "fadeUp 0.7s 0.4s both" }}>
            <ShareButtons title={post.title} slug={post.slug} />
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="soul-section bg-white">
          <div className="soul-container">
            <h2 className="hdg-3 mb-10 text-center">Bài viết liên quan</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((r, i) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="group bg-bg rounded-3xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-500 reveal-init"
                  style={{ animation: `fadeUp 0.7s ${0.1 + i * 0.1}s both` }}
                >
                  <div className="aspect-[16/9] bg-gradient-to-br from-magenta via-purple to-blue flex items-center justify-center text-white/20 font-display font-bold text-6xl group-hover:scale-110 transition-transform duration-700">
                    {r.title.charAt(0)}
                  </div>
                  <div className="p-5">
                    <div className="text-[12px] uppercase tracking-wider text-magenta font-semibold mb-2">
                      {r.category}
                    </div>
                    <h3 className="hdg-4 group-hover:text-magenta transition-colors line-clamp-2">
                      {r.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABanner />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            author: { "@type": "Organization", name: "UPPOW" },
            publisher: { "@type": "Organization", name: "UPPOW" },
          }),
        }}
      />
    </>
  );
}

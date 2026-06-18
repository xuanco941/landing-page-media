import { getAllPosts, getAllCategories } from "@/lib/blog";
import { Hero } from "@/components/sections/Hero";
import { CTABanner } from "@/components/sections/CTABanner";
import { BlogIndexClient } from "@/components/blog/BlogIndexClient";

export const metadata = {
  title: "Blog",
  description:
    "Tin tức mới nhất, các hợp tác và giải thưởng từ UPPOW.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const categories = getAllCategories();
  return (
    <>
      <Hero
        eyebrow="Tin tức"
        title="Tin tức UPPOW"
        subtitle="Những cập nhật mới nhất từ các thương hiệu, hợp tác và mạng lưới nhà sáng tạo của chúng tôi."
      />
      <section className="pb-24">
        <div className="soul-container">
          <BlogIndexClient
            posts={posts.map((p) => ({
              slug: p.slug,
              title: p.title,
              date: p.date,
              category: p.category,
              readTime: p.readTime,
              excerpt: p.excerpt,
            }))}
            categories={categories}
          />
        </div>
      </section>
      <CTABanner />
    </>
  );
}

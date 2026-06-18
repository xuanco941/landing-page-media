"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Post = {
  slug: string;
  title: string;
  date: string;
  category: string;
  readTime: string;
  excerpt: string;
};

const PAGE_SIZE = 12;

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("vi-VN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return iso;
  }
}

const PALETTE = ["#ff13bd", "#4d6bce", "#9929ea", "#0a0a0a", "#ff13bd", "#4d6bce"];

export function BlogIndexClient({
  posts,
  categories,
}: {
  posts: Post[];
  categories: string[];
}) {
  const [activeCategory, setActiveCategory] = useState<string | "ALL">("ALL");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!gridRef.current) return;
      const cards = gridRef.current.querySelectorAll<HTMLElement>(".blog-card");
      ScrollTrigger.batch(cards, {
        start: "top 88%",
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { y: 50, opacity: 0, scale: 0.96 },
            { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.08, ease: "power3.out" }
          ),
        once: true,
      });
    },
    { scope: gridRef, dependencies: [visible, activeCategory, query] }
  );

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      if (activeCategory !== "ALL" && p.category !== activeCategory) return false;
      if (query && !p.title.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [posts, activeCategory, query]);

  const shown = filtered.slice(0, visible);

  return (
    <>
      <div className="flex flex-col md:flex-row gap-3 mb-8 items-start md:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          <FilterChip
            active={activeCategory === "ALL"}
            label="Tất cả"
            onClick={() => {
              setActiveCategory("ALL");
              setVisible(PAGE_SIZE);
            }}
          />
          {categories.map((c) => (
            <FilterChip
              key={c}
              active={activeCategory === c}
              label={c}
              onClick={() => {
                setActiveCategory(c);
                setVisible(PAGE_SIZE);
              }}
            />
          ))}
        </div>
        <input
          type="search"
          placeholder="Tìm kiếm bài viết…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisible(PAGE_SIZE);
          }}
          className="bg-white rounded-full px-5 py-2.5 border border-line focus:border-ink focus:outline-none w-full md:w-64 text-[14px]"
        />
      </div>

      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shown.map((p, i) => (
          <Link
            key={p.slug}
            href={`/blog/${p.slug}`}
            className="blog-card group bg-white rounded-3xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-500"
          >
            <div
              className="aspect-[16/9] relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${PALETTE[i % PALETTE.length]} 0%, #0a0a0a 100%)`,
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center text-white/20 font-display font-bold text-7xl select-none group-hover:scale-110 transition-transform duration-700">
                {p.title.charAt(0)}
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 text-[12px] uppercase tracking-wider text-magenta font-semibold mb-2">
                <span>{p.category}</span>
                <span className="text-ink/40">·</span>
                <span className="text-ink/50">{formatDate(p.date)}</span>
              </div>
              <h3 className="hdg-4 mb-2 group-hover:text-magenta transition-colors line-clamp-2">
                {p.title}
              </h3>
              <p className="text-ink/60 text-[14px] leading-relaxed line-clamp-3 mb-3">
                {p.excerpt}
              </p>
              <div className="text-[12px] text-ink/40">{p.readTime}</div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-ink/60">Không có bài viết nào phù hợp với tìm kiếm của bạn.</div>
      )}

      {visible < filtered.length && (
        <div className="text-center mt-10">
          <button
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className="pill pill-outline"
          >
            Tải thêm (còn {filtered.length - visible} bài)
          </button>
        </div>
      )}
    </>
  );
}

function FilterChip({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-all ${
        active
          ? "bg-ink text-white scale-105"
          : "bg-white text-ink/70 hover:bg-black/5 hover:scale-105"
      }`}
    >
      {label}
    </button>
  );
}

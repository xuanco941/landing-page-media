import data from "@/data/blog.json";

export type BlogPost = {
  slug: string;
  url: string;
  title: string;
  date: string;
  category: string;
  readTime: string;
  author: string;
  excerpt: string;
  bodyHtml?: string;
  bodyParagraphs?: string[];
  headings?: {
    h1?: string[];
    h2?: string[];
    h3?: string[];
    h4?: string[];
    h5?: string[];
    h6?: string[];
  };
};

export function getAllPosts(): BlogPost[] {
  return data as unknown as BlogPost[];
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return getAllPosts().map((p) => p.slug);
}

export function getRecentPosts(limit = 3, excludeSlug?: string): BlogPost[] {
  return getAllPosts()
    .filter((p) => p.slug !== excludeSlug)
    .slice(0, limit);
}

export function getAllCategories(): string[] {
  return Array.from(new Set(getAllPosts().map((p) => p.category))).sort();
}

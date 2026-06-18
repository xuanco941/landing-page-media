"use client";

import { useState } from "react";
import Link from "next/link";

export type TabItem = {
  id: string;
  label: string;
  title: string;
  body: React.ReactNode;
  cta?: { label: string; href: string };
};

export function Tabs({ items, eyebrow }: { items: TabItem[]; eyebrow?: string }) {
  const [active, setActive] = useState(items[0]?.id);
  const current = items.find((i) => i.id === active) || items[0];
  return (
    <div className="grid gap-8 md:grid-cols-[260px_1fr]">
      <div className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible">
        {items.map((it) => (
          <button
            key={it.id}
            onClick={() => setActive(it.id)}
            className={`text-left px-4 py-3 rounded-full text-[15px] font-medium whitespace-nowrap transition-colors ${
              active === it.id
                ? "bg-ink text-white"
                : "text-ink/70 hover:bg-black/5"
            }`}
          >
            {it.label}
          </button>
        ))}
      </div>
      <div>
        {eyebrow && <span className="eyebrow mb-3">{eyebrow}</span>}
        <h3 className="hdg-3 mb-4">{current.title}</h3>
        <div className="text-ink/75 text-[16px] leading-relaxed">{current.body}</div>
        {current.cta && (
          <Link href={current.cta.href} className="pill pill-primary mt-6">
            {current.cta.label}
          </Link>
        )}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";

const ICON_CLASS = "w-4 h-4";

function IconLinkedIn() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={ICON_CLASS} aria-hidden>
      <path d="M4 4h4v4H4zM4 9h4v11H4zM10 9h4v1.6c.6-1 1.9-1.9 3.5-1.9 2.7 0 4.5 1.7 4.5 5V20h-4v-5.4c0-1.5-.5-2.5-2-2.5s-2 1-2 2.5V20h-4V9z" />
    </svg>
  );
}

function IconFacebook() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={ICON_CLASS} aria-hidden>
      <path d="M13 22v-8h3l.5-4H13V7.5c0-1 .3-1.5 1.6-1.5H17V2.2C16.6 2.1 15.3 2 13.8 2 11 2 9 3.7 9 6.7V10H6v4h3v8h4z" />
    </svg>
  );
}

function IconLink() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={ICON_CLASS} aria-hidden>
      <path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" />
      <path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" />
    </svg>
  );
}

export function ShareButtons({ title, slug }: { title: string; slug: string }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.origin + `/blog/${slug}` : `/blog/${slug}`;
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-[12px] uppercase tracking-wider text-ink/40 font-semibold mr-1">
        Chia sẻ
      </span>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chia sẻ trên LinkedIn"
        className="w-9 h-9 rounded-full bg-white border border-line hover:bg-ink hover:text-white hover:border-ink flex items-center justify-center transition-colors"
      >
        <IconLinkedIn />
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chia sẻ trên Facebook"
        className="w-9 h-9 rounded-full bg-white border border-line hover:bg-ink hover:text-white hover:border-ink flex items-center justify-center transition-colors"
      >
        <IconFacebook />
      </a>
      <a
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chia sẻ trên X"
        className="w-9 h-9 rounded-full bg-white border border-line hover:bg-ink hover:text-white hover:border-ink flex items-center justify-center text-[12px] font-bold"
      >
        𝕏
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label="Sao chép liên kết"
        className="w-9 h-9 rounded-full bg-white border border-line hover:bg-ink hover:text-white hover:border-ink flex items-center justify-center transition-colors"
      >
        <IconLink />
      </button>
      {copied && (
        <span className="text-[12px] text-magenta font-semibold ml-1">Đã sao chép!</span>
      )}
    </div>
  );
}

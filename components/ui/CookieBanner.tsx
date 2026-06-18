"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import home from "@/data/home.json";

const STORAGE_KEY = "uppow_cookie_ok";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm rounded-2xl bg-white shadow-[0_10px_30px_rgba(0,0,0,0.12)] border border-line p-4 flex items-start gap-3">
      <p className="text-ink/80 text-[13px] leading-relaxed flex-1">
        {home.cookie.text}{" "}
        <Link
          href="/privacy-policy"
          className="text-ink underline underline-offset-2 hover:text-magenta"
        >
          {home.cookie.policy}
        </Link>
        .
      </p>
      <button
        onClick={() => {
          try {
            localStorage.setItem(STORAGE_KEY, "1");
          } catch {}
          setVisible(false);
        }}
        className="rounded-full bg-ink text-white text-[13px] font-medium px-4 py-2 hover:bg-ink-2 transition-colors flex-shrink-0"
      >
        {home.cookie.button}
      </button>
    </div>
  );
}

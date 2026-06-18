"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Link from "next/link";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

type Variant = "primary" | "magenta" | "outline" | "white";

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  strength = 0.4,
  as = "link",
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  strength?: number;
  as?: "link" | "button";
}) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    ({ contextSafe }) => {
      const el = ref.current;
      const inner = innerRef.current;
      if (!el || !inner) return;

      const xTo = gsap.quickTo(inner, "x", { duration: 0.6, ease: "power3.out" });
      const yTo = gsap.quickTo(inner, "y", { duration: 0.6, ease: "power3.out" });

      const onMove = contextSafe((e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - (rect.left + rect.width / 2);
        const y = e.clientY - (rect.top + rect.height / 2);
        xTo(x * strength);
        yTo(y * strength);
      });

      const onLeave = contextSafe(() => {
        xTo(0);
        yTo(0);
      });

      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);

      return () => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: ref }
  );

  const variantClass = `pill-${variant}`;
  const baseClass = `pill ${variantClass} ${className}`;

  if (as === "button" || !href) {
    return (
      <button ref={ref} onClick={onClick} className={baseClass}>
        <span ref={innerRef} className="inline-flex items-center gap-2 will-change-transform">
          {children}
        </span>
      </button>
    );
  }

  return (
    <Link ref={ref} href={href} onClick={onClick} className={baseClass}>
      <span ref={innerRef} className="inline-flex items-center gap-2 will-change-transform">
        {children}
      </span>
    </Link>
  );
}

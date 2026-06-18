"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";

export function MagneticButton({
  href,
  className = "",
  children,
  strength = 0.3,
  external = false,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  strength?: number;
  external?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  if (external) {
    return (
      <a
        ref={ref}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={className}
        style={{ transition: "transform 0.3s cubic-bezier(0.2,0.8,0.2,1)" }}
      >
        {children}
      </a>
    );
  }
  return (
    <Link
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
      style={{ transition: "transform 0.3s cubic-bezier(0.2,0.8,0.2,1)" }}
    >
      {children}
    </Link>
  );
}

"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

export function FadeIn({
  as: Tag = "div",
  children,
  delay = 0,
  y: _y = 70,
  className = "",
}: {
  as?: keyof React.JSX.IntrinsicElements;
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.to(ref.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        delay,
        ease: "power3.out",
      });
    },
    { scope: ref }
  );
  return (
    // @ts-expect-error - dynamic tag
    <Tag ref={ref} className={`reveal-init ${className}`}>
      {children}
    </Tag>
  );
}

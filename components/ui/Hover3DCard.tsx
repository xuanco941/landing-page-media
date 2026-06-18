"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

export function Hover3DCard({
  children,
  className = "",
  max = 12,
  glare = true,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  useGSAP(
    ({ contextSafe }) => {
      const wrap = ref.current;
      const inner = innerRef.current;
      const gl = glareRef.current;
      if (!wrap || !inner) return;

      const rotX = gsap.quickTo(inner, "rotateX", { duration: 0.5, ease: "power3.out" });
      const rotY = gsap.quickTo(inner, "rotateY", { duration: 0.5, ease: "power3.out" });
      const glX = gl ? gsap.quickTo(gl, "xPercent", { duration: 0.5, ease: "power3.out" }) : null;
      const glY = gl ? gsap.quickTo(gl, "yPercent", { duration: 0.5, ease: "power3.out" }) : null;
      const glO = gl ? gsap.quickTo(gl, "opacity", { duration: 0.3, ease: "power2.out" }) : null;

      const onMove = contextSafe((e: MouseEvent) => {
        const rect = wrap.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        rotY((px - 0.5) * 2 * max);
        rotX(-(py - 0.5) * 2 * max);
        if (glX && glY && glO) {
          glX(px * 100);
          glY(py * 100);
          glO(1);
        }
      });

      const onLeave = contextSafe(() => {
        rotX(0);
        rotY(0);
        if (glO) glO(0);
      });

      wrap.addEventListener("mousemove", onMove);
      wrap.addEventListener("mouseleave", onLeave);

      return () => {
        wrap.removeEventListener("mousemove", onMove);
        wrap.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      className={`relative [perspective:1000px] ${className}`}
      style={{ touchAction: "none" }}
    >
      <div
        ref={innerRef}
        className="relative w-full h-full will-change-transform [transform-style:preserve-3d]"
      >
        {children}
        {glare && (
          <div
            ref={glareRef}
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay"
            style={{
              background:
                "radial-gradient(circle at center, rgba(255,255,255,0.45) 0%, transparent 60%)",
            }}
          />
        )}
      </div>
    </div>
  );
}

"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

export function MorphingBlob({
  className = "",
  size = 420,
  duration = 14,
}: {
  className?: string;
  size?: number;
  duration?: number;
}) {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(() => {
    const path = ref.current?.querySelector<SVGPathElement>(".blob-path");
    if (!path) return;

    const tl = gsap.timeline({ repeat: -1, yoyo: true });
    tl.to(path, {
      attr: { d: "M421,316Q408,382,338,418Q268,454,191,433Q114,412,71,341Q28,270,55,193Q82,116,158,79Q234,42,313,76Q392,110,420,184Q448,258,421,316Z" },
      duration: duration * 0.33,
      ease: "sine.inOut",
    });
    tl.to(path, {
      attr: { d: "M412,318Q416,386,353,427Q290,468,212,448Q134,428,82,361Q30,294,68,222Q106,150,176,114Q246,78,322,102Q398,126,421,198Q444,270,412,318Z" },
      duration: duration * 0.33,
      ease: "sine.inOut",
    });
    tl.to(path, {
      attr: { d: "M415,313Q394,376,332,409Q270,442,198,427Q126,412,76,348Q26,284,67,213Q108,142,180,108Q252,74,326,103Q400,132,424,201Q448,270,415,313Z" },
      duration: duration * 0.34,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 500 500"
      width={size}
      height={size}
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="blob-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--magenta)" />
          <stop offset="50%" stopColor="var(--purple)" />
          <stop offset="100%" stopColor="var(--blue)" />
        </linearGradient>
      </defs>
      <path
        className="blob-path"
        fill="url(#blob-grad)"
        opacity="0.85"
        d="M408,304Q390,358,344,402Q298,446,233,452Q168,458,113,415Q58,372,52,303Q46,234,86,184Q126,134,189,118Q252,102,317,121Q382,140,407,196Q432,252,408,304Z"
      />
    </svg>
  );
}

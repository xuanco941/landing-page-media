import Link from "next/link";

type Variant = "dark" | "light";

export function Logo({
  href = "/",
  variant = "dark",
  className = "",
}: {
  href?: string;
  variant?: Variant;
  className?: string;
}) {
  const color = variant === "dark" ? "text-ink" : "text-white";
  return (
    <Link
      href={href}
      aria-label="UPPOW - Trang chủ"
      className={`inline-flex items-center gap-2 font-display font-extrabold tracking-tight leading-none ${color} ${className}`}
    >
      <span className="text-[20px] md:text-[22px]">UPPOW</span>
    </Link>
  );
}

export function LogoBlock({
  href = "/",
  variant = "dark",
  className = "",
}: {
  href?: string;
  variant?: Variant;
  className?: string;
}) {
  const color = variant === "dark" ? "text-ink" : "text-white";
  return (
    <Link
      href={href}
      aria-label="UPPOW Group - Trang chủ"
      className={`inline-flex flex-col items-start leading-[0.95] font-display font-extrabold tracking-tight ${color} ${className}`}
    >
      <span className="text-[18px] md:text-[20px]">UPPOW</span>
      <span className="text-[18px] md:text-[20px]">GROUP</span>
    </Link>
  );
}

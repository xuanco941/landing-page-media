import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pt-44 pb-32 text-center">
      <div className="soul-container">
        <h1 className="h-display mb-4">404</h1>
        <p className="text-ink/70 text-[18px] mb-8">Trang này không tồn tại.</p>
        <Link href="/" className="pill pill-primary">Về trang chủ</Link>
      </div>
    </section>
  );
}

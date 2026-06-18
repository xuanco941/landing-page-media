"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function BrandsForm() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError(null);
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/brands-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || "Gửi biểu mẫu thất bại");
      }
      router.push("/thanks-brands-form");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Đã xảy ra lỗi");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 max-w-xl">
      <Field name="name" label="Họ và tên" required />
      <Field name="email" label="Email công việc" type="email" required />
      <Field name="company" label="Công ty" required />
      <Field name="budget" label="Ngân sách (USD)" />
      <Field name="message" label="Hãy cho chúng tôi biết về thương hiệu và mục tiêu của bạn" type="textarea" required />
      <button
        type="submit"
        disabled={status === "submitting"}
        className="pill pill-primary mt-2"
      >
        {status === "submitting" ? "Đang gửi…" : "Gửi yêu cầu hợp tác"}
      </button>
      {error && <div className="text-red-500 text-sm">{error}</div>}
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
}: {
  name: string;
  label: string;
  type?: "text" | "email" | "textarea";
  required?: boolean;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[13px] font-medium text-ink/70">
        {label}
        {required && <span className="text-magenta"> *</span>}
      </span>
      {type === "textarea" ? (
        <textarea
          name={name}
          required={required}
          rows={5}
          className="bg-white rounded-2xl px-4 py-3 border border-line focus:border-ink focus:outline-none transition-colors"
        />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          className="bg-white rounded-full px-5 py-3 border border-line focus:border-ink focus:outline-none transition-colors"
        />
      )}
    </label>
  );
}

import { NextResponse } from "next/server";
import { z } from "zod";
import { writeSubmission } from "@/lib/submissions";

const schema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email().max(300),
  country: z.string().min(1).max(100),
  channelUrl: z.string().url().max(500),
  audienceSize: z.string().max(100).optional().or(z.literal("")),
  message: z.string().min(1).max(5000),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON không hợp lệ" }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Xác thực thất bại", details: parsed.error.flatten() },
      { status: 400 }
    );
  }
  const submission = await writeSubmission("creators", parsed.data);
  return NextResponse.json({ ok: true, id: submission.id });
}

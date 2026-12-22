import { NextResponse } from "next/server";
import { checkRateLimit, submitContactInquiry } from "@/lib/adapters/submissions";
import { contactSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const clientIp = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!checkRateLimit(`contact:${clientIp}`, 6, 60_000)) {
    return NextResponse.json(
      { ok: false, error: "Too many inquiry attempts. Wait a minute and try again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload format." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      {
        ok: false,
        error: "Review the highlighted fields before submitting again.",
        fieldErrors,
      },
      { status: 422 }
    );
  }

  if (parsed.data.website) {
    return NextResponse.json(
      { ok: false, error: "Submission rejected." },
      { status: 400 }
    );
  }

  try {
    const result = await submitContactInquiry(parsed.data);
    return NextResponse.json(result, { status: 201 });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your inquiry right now. Your message is preserved so you can retry.",
      },
      { status: 502 }
    );
  }
}

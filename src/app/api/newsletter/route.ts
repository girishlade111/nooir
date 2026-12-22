import { NextResponse } from "next/server";
import { checkRateLimit, submitNewsletterSubscription } from "@/lib/adapters/submissions";
import { newsletterSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const clientIp = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!checkRateLimit(`newsletter:${clientIp}`, 8, 60_000)) {
    return NextResponse.json(
      { ok: false, error: "Too many subscription attempts. Wait a minute and retry." },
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

  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "email");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message || "Enter a valid email address.",
        fieldErrors,
      },
      { status: 422 }
    );
  }

  try {
    const result = await submitNewsletterSubscription(parsed.data);
    return NextResponse.json(result, { status: 200 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to subscribe right now. Please retry." },
      { status: 502 }
    );
  }
}

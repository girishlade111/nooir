import type { ContactFormInput, NewsletterInput } from "@/lib/validation";

export interface SubmissionResult {
  ok: boolean;
  provider: "local-dev" | "configured-webhook";
  id: string;
  delivered: boolean;
  message: string;
}

const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const seenNewsletterEmails = new Set<string>();

export function checkRateLimit(key: string, maxRequests = 6, windowMs = 60_000): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(key);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) {
    return false;
  }
  entry.count += 1;
  return true;
}

function escapePlain(value: string): string {
  return value.replace(/[\r\n]+/g, " ").replace(/[<>]/g, "");
}

export async function submitContactInquiry(
  payload: ContactFormInput
): Promise<SubmissionResult> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  const referenceId = `inq_${Date.now().toString(36)}`;

  const sanitized = {
    referenceId,
    firstName: escapePlain(payload.firstName),
    lastName: escapePlain(payload.lastName),
    email: escapePlain(payload.email),
    organization: escapePlain(payload.organization || ""),
    projectSummary: escapePlain(payload.projectSummary),
    service: escapePlain(payload.service),
    budget: escapePlain(payload.budget || ""),
    timeline: escapePlain(payload.timeline || ""),
    message: payload.message.replace(/[<>]/g, ""),
    receivedAt: new Date().toISOString(),
  };

  if (webhookUrl) {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CONTACT_WEBHOOK_TOKEN
          ? { Authorization: `Bearer ${process.env.CONTACT_WEBHOOK_TOKEN}` }
          : {}),
      },
      body: JSON.stringify(sanitized),
    });

    if (!response.ok) {
      throw new Error(`Upstream contact provider responded with status ${response.status}.`);
    }

    return {
      ok: true,
      provider: "configured-webhook",
      id: referenceId,
      delivered: true,
      message: "Your inquiry has been submitted successfully.",
    };
  }

  return {
    ok: true,
    provider: "local-dev",
    id: referenceId,
    delivered: false,
    message:
      "Inquiry validated and recorded by the local development adapter. No external email was sent because production delivery is not configured yet.",
  };
}

export async function submitNewsletterSubscription(
  payload: NewsletterInput
): Promise<SubmissionResult & { duplicate?: boolean }> {
  const normalized = payload.email.toLowerCase();
  const webhookUrl = process.env.NEWSLETTER_WEBHOOK_URL;
  const referenceId = `sub_${Date.now().toString(36)}`;

  if (seenNewsletterEmails.has(normalized)) {
    return {
      ok: true,
      provider: webhookUrl ? "configured-webhook" : "local-dev",
      id: referenceId,
      delivered: Boolean(webhookUrl),
      duplicate: true,
      message: "This address is already subscribed in this session.",
    };
  }

  if (webhookUrl) {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.NEWSLETTER_WEBHOOK_TOKEN
          ? { Authorization: `Bearer ${process.env.NEWSLETTER_WEBHOOK_TOKEN}` }
          : {}),
      },
      body: JSON.stringify({
        referenceId,
        email: escapePlain(normalized),
        subscribedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error(`Newsletter provider responded with status ${response.status}.`);
    }

    seenNewsletterEmails.add(normalized);
    return {
      ok: true,
      provider: "configured-webhook",
      id: referenceId,
      delivered: true,
      message: "Subscription confirmed.",
    };
  }

  seenNewsletterEmails.add(normalized);
  return {
    ok: true,
    provider: "local-dev",
    id: referenceId,
    delivered: false,
    message:
      "Subscription validated in local development mode. Connect a newsletter provider adapter for live list delivery.",
  };
}

export function resetSubmissionMemoryForTests() {
  rateBuckets.clear();
  seenNewsletterEmails.clear();
}

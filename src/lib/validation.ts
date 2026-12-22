import { z } from "zod";
import { getValidServiceKeys } from "@/lib/repositories";

const validServices = getValidServiceKeys();

const trimString = (val: unknown) => (typeof val === "string" ? val.trim() : val);

export const contactSchema = z.object({
  firstName: z.preprocess(
    trimString,
    z
      .string()
      .min(1, "Enter your first name.")
      .max(60, "First name must be 60 characters or fewer.")
  ),
  lastName: z.preprocess(
    trimString,
    z
      .string()
      .min(1, "Enter your last name.")
      .max(60, "Last name must be 60 characters or fewer.")
  ),
  email: z.preprocess(
    trimString,
    z
      .string()
      .min(1, "Enter your email address.")
      .email("Enter a valid email address.")
      .max(120, "Email address must be 120 characters or fewer.")
  ),
  organization: z.preprocess(
    trimString,
    z.string().max(100, "Organization must be 100 characters or fewer.").optional().default("")
  ),
  projectSummary: z.preprocess(
    trimString,
    z
      .string()
      .min(4, "Provide a brief project summary.")
      .max(140, "Summary must be 140 characters or fewer.")
  ),
  service: z.preprocess(
    trimString,
    z
      .string()
      .refine((value) => validServices.includes(value), {
        message: "Select a valid service discipline.",
      })
  ),
  budget: z.preprocess(
    trimString,
    z.string().max(60).optional().default("")
  ),
  timeline: z.preprocess(
    trimString,
    z.string().max(60).optional().default("")
  ),
  message: z.preprocess(
    trimString,
    z
      .string()
      .min(20, "Share at least 20 characters about your goals or scope.")
      .max(2000, "Message must be 2000 characters or fewer.")
  ),
  consent: z.boolean().refine((value) => value === true, {
    message: "Confirm consent so we can process this inquiry.",
  }),
  website: z.string().max(0, "Spam check triggered.").optional().default(""),
});

export type ContactFormInput = z.infer<typeof contactSchema>;

export const newsletterSchema = z.object({
  email: z.preprocess(
    trimString,
    z
      .string()
      .min(1, "Enter your email address.")
      .email("Enter a valid email address.")
      .max(120, "Email address must be 120 characters or fewer.")
  ),
  consent: z.boolean().refine((value) => value === true, {
    message: "Confirm subscription consent.",
  }),
  website: z.string().max(0, "Spam check triggered.").optional().default(""),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;

export function sanitizeServiceParam(raw: string | string[] | undefined): string {
  const candidate = Array.isArray(raw) ? raw[0] : raw;
  if (!candidate) return "web-design";
  const cleaned = candidate.trim().toLowerCase();
  return validServices.includes(cleaned) ? cleaned : "web-design";
}

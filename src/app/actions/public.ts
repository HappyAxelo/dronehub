"use server";

import { z } from "zod";
import { db } from "@/db";
import { newsletterSubscribers, messages, applications } from "@/db/schema";

const emailSchema = z.string().email();

export type ActionResult = { ok: boolean; error?: string };

/** Public: newsletter signup (idempotent on email). */
export async function subscribeToNewsletter(email: string): Promise<ActionResult> {
  const parsed = emailSchema.safeParse(email);
  if (!parsed.success) return { ok: false, error: "Enter a valid email." };

  try {
    await db
      .insert(newsletterSubscribers)
      .values({ email: parsed.data.toLowerCase() })
      .onConflictDoNothing({ target: newsletterSubscribers.email });
    return { ok: true };
  } catch {
    return { ok: false, error: "Something went wrong. Please try again." };
  }
}

const messageSchema = z.object({
  name: z.string().min(2).max(200),
  email: z.string().email(),
  subject: z.string().max(260).optional(),
  body: z.string().min(5).max(5000),
});

/** Public: contact form submission. */
export async function submitMessage(input: {
  name: string;
  email: string;
  subject?: string;
  body: string;
}): Promise<ActionResult> {
  const parsed = messageSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Please check the form fields." };

  try {
    await db.insert(messages).values(parsed.data);
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not send your message. Try again." };
  }
}

const applicationSchema = z.object({
  name: z.string().min(2).max(200),
  email: z.string().email(),
  organization: z.string().max(220).optional(),
  programSlug: z.string().max(200).optional(),
  message: z.string().max(2000).optional(),
});

/** Public: training / collaboration application. */
export async function submitApplication(input: {
  name: string;
  email: string;
  organization?: string;
  programSlug?: string;
  message?: string;
}): Promise<ActionResult> {
  const parsed = applicationSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Please check the form fields." };

  try {
    await db.insert(applications).values({ kind: "training", ...parsed.data });
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not submit your application. Try again." };
  }
}

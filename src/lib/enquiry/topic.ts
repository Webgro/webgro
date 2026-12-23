import type { EnquiryQuestion } from "./shared";

/**
 * Rough topic of a follow-up question, for the cookie-free step count. Fallback
 * questions carry it in their id ("fb:<set>:<topic>"). Claude's questions don't,
 * so a question with £ options counts as budget and a "when" question as timeline.
 */
export function questionTopic(q: Pick<EnquiryQuestion, "id" | "question" | "options">): "budget" | "timeline" | "other" {
  const fb = q.id.startsWith("fb:") ? q.id.split(":").at(-1) : undefined;
  if (fb === "budget" || fb === "timeline") return fb;
  if (fb) return "other";
  if (/budget/i.test(q.question) || q.options?.some((o) => o.includes("£"))) return "budget";
  if (/\b(when|timeline|deadline|go live|launch)\b/i.test(q.question)) return "timeline";
  return "other";
}

/** Step names the browser may report to /api/enquiry/step. */
export const COUNTED_STEPS = [
  "service",
  "project",
  "project_skipped",
  "follow_up_budget",
  "follow_up_timeline",
  "follow_up_other",
  "contact_details",
  "send_failed",
] as const;
export type CountedStep = (typeof COUNTED_STEPS)[number];

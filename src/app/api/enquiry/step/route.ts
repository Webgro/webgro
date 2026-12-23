import { clientIp, rateLimited } from "@/lib/enquiry/rate-limit";
import { COUNTED_STEPS, type CountedStep } from "@/lib/enquiry/topic";
import { countStep } from "@/lib/lead-count";

/**
 * POST /api/enquiry/step
 * Body: { step }
 * The browser reports each step of the enquiry form here so it can be counted
 * in GA4 from the server, with no cookie, for every visitor rather than only
 * those who accept analytics cookies. Nothing about the person is sent.
 */

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(req: Request) {
  if (rateLimited(`step:${clientIp(req)}`, 60, 15 * 60_000)) return new Response(null, { status: 429 });
  const body = (await req.json().catch(() => null)) as { step?: unknown } | null;
  const step = typeof body?.step === "string" ? body.step : "";
  if (!(COUNTED_STEPS as readonly string[]).includes(step)) return new Response(null, { status: 400 });
  await countStep(step as CountedStep);
  return new Response(null, { status: 204 });
}

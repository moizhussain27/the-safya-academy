/* POST /api/register — saves one enrollment to Supabase.
   Runs on the server only. The service_role key is read from the
   environment and never sent to the browser. Every field is checked again
   here (the browser can be bypassed) and the fee is worked out on the
   server, so nobody can register at a price they made up. */
import { randomInt } from "node:crypto";
import { CAMP_ID, CAMP_DATES_LABEL, campPartsLabel, firstMonthOff, getBatch, getCourse, getPlanPricing, parseCampParts } from "@/lib/courses";
import { promoDiscount } from "@/lib/promo";
import { checkPromo, SUBMIT_GRACE_MS } from "@/lib/promoCodes";
import { FIELD_ORDER, fieldError, isValidReceiptUrl, type RegistrationInput } from "@/lib/registration";

const MAX_BODY = 4096;
const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O or 1/I

// Best-effort limit: 5 registrations per IP per 10 minutes on a warm instance.
const hits = new Map<string, number[]>();
function tooMany(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

function makeReference(at: Date): string {
  const d = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Karachi", year: "2-digit", month: "2-digit", day: "2-digit" })
    .format(at).replace(/-/g, "");
  let code = "";
  for (let i = 0; i < 4; i++) code += REF_ALPHABET[randomInt(REF_ALPHABET.length)];
  return `SA-${d}-${code}`;
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");
const fail = (status: number, error: string, extra: Record<string, unknown> = {}) =>
  Response.json({ ok: false, error, ...extra }, { status });

export async function POST(request: Request) {
  // Values pasted into a dashboard often carry spaces, line breaks or quotes.
  const clean = (v?: string) => (v || "").trim().replace(/^["']|["']$/g, "").trim();
  const url = clean(process.env.SUPABASE_URL).replace(/\/(rest\/v1)?\/?$/, "");
  const key = clean(process.env.SUPABASE_SERVICE_ROLE_KEY);
  if (!url || !key) return fail(503, "not_configured");
  // Say which setting is wrong (never its value) so it can be fixed quickly.
  if (!/^(https:\/\/[a-z0-9.-]+|http:\/\/(localhost|127\.0\.0\.1))(:\d+)?$/i.test(url)) {
    console.error("register: SUPABASE_URL is not a plain https://<project>.supabase.co address");
    return fail(502, "bad_url_setting");
  }
  if (!/^[\x21-\x7e]+$/.test(key)) {
    console.error("register: SUPABASE_SERVICE_ROLE_KEY contains spaces or unusual characters");
    return fail(502, "bad_key_setting");
  }

  // Only accept posts from this site's own pages.
  const origin = request.headers.get("origin");
  if (origin) {
    let host = "";
    try { host = new URL(origin).host; } catch { /* "null" or garbage */ }
    if (host !== request.headers.get("host")) return fail(403, "forbidden");
  }

  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return fail(429, "too_many");

  const raw = await request.text();
  if (raw.length > MAX_BODY) return fail(413, "too_large");
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail(400, "bad_json");
  }
  if (!body || typeof body !== "object") return fail(400, "bad_json");

  // Hidden field real visitors never fill in; bots usually do.
  if (str(body.website, 200)) return Response.json({ ok: true, reference: makeReference(new Date()) });

  const input: RegistrationInput = {
    courseId: str(body.courseId, 40),
    batchId: str(body.batchId, 40),
    planId: str(body.planId, 20),
    studentName: str(body.studentName, 80).trim().replace(/\s+/g, " "),
    studentAge: str(body.studentAge, 4).trim(),
    parentName: str(body.parentName, 80).trim().replace(/\s+/g, " "),
    whatsapp: str(body.whatsapp, 30).trim(),
    email: str(body.email, 300).trim(),
    campParts: str(body.campParts, 60),
  };
  const receiptUrl = str(body.receiptUrl, 500);

  const fieldErrors: Record<string, string> = {};
  for (const name of FIELD_ORDER) {
    const msg = fieldError(name, input);
    if (msg) fieldErrors[name] = msg;
  }
  if (!isValidReceiptUrl(receiptUrl)) fieldErrors.receipt = "Please upload the payment screenshot again.";
  if (Object.keys(fieldErrors).length) return fail(422, "invalid", { fields: fieldErrors });

  const now = new Date();
  const course = getCourse(input.courseId)!;
  const batch = getBatch(input.courseId, input.batchId)!;
  // Winter Camp: the fee is the sum of the chosen camp courses, worked out here from their names only.
  const campParts = course.id === CAMP_ID ? parseCampParts(input.campParts) : [];
  const pricing = getPlanPricing(input.courseId, input.planId, now, campParts)!;

  // A code that is no longer valid stops here, so the parent sees the real fee.
  const promoCode = str(body.promoCode, 40).trim();
  const promo = promoCode ? checkPromo(promoCode, now, SUBMIT_GRACE_MS) : null;
  if (promo && !promo.ok) return fail(422, "promo_" + promo.reason);
  // The New Year offer, when the form showed it. Never on top of a code.
  const wantsFirstMonth = body.firstMonth === true && !promo;
  const firstOff = wantsFirstMonth ? firstMonthOff(course.id, pricing.planId, now, SUBMIT_GRACE_MS) : 0;
  if (wantsFirstMonth && !firstOff) return fail(422, "first_month_ended");
  const discount = promo?.ok ? promoDiscount(promo.promo, pricing) : firstOff;

  const notes: string[] = [];
  if (campParts.length) notes.push(`Camp courses: ${campParts.join(", ")} (${campParts.length} of 3)`);
  if (promo?.ok) notes.push(`Promo ${promo.promo.code}: ${promo.promo.percent}% (Rs. ${discount}) off ${campParts.length ? "the camp fee" : pricing.planId === "monthly" ? `every month, all ${pricing.courseMonths} months` : "the full course"} (fee without code: Rs. ${pricing.activeAmount})`);

  if (firstOff) notes.push(`New Year offer: Rs. ${firstOff} off month 1 only (every other month: Rs. ${pricing.activeAmount})`);

  const row = {
    course_id: course.id,
    course_name: campParts.length ? `${course.name}: ${campPartsLabel(campParts)}` : course.name,
    batch_id: batch.id,
    batch_label: campParts.length ? `${batch.label} · ${batch.time} · ${CAMP_DATES_LABEL}` : `${batch.label} · ${batch.time} · ${batch.days}`,
    plan_id: pricing.planId,
    fee_pkr: pricing.activeAmount - discount,
    pricing_tier: pricing.pricingTier,
    student_name: input.studentName,
    student_age: parseInt(input.studentAge, 10),
    parent_name: input.parentName || null,
    whatsapp: input.whatsapp,
    email: input.email,
    receipt_url: receiptUrl,
    ...(notes.length ? { notes: notes.join(". ") } : {}),
  };

  for (let attempt = 0; attempt < 3; attempt++) {
    const reference = makeReference(now);
    let res: Response;
    try {
      res = await fetch(`${url}/rest/v1/registrations`, {
        method: "POST",
        headers: {
          apikey: key,
          // New "sb_secret_..." keys go in apikey only; old JWT keys also need Bearer.
          ...(key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {}),
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({ ...row, reference }),
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      });
    } catch (e) {
      console.error("register: could not reach Supabase", (e as Error).name);
      return fail(502, "db_unreachable");
    }
    if (res.ok) return Response.json({ ok: true, reference });
    // 409 = the random reference already exists; try another one.
    if (res.status !== 409) {
      console.error("register: supabase insert failed", res.status);
      return fail(502, res.status === 401 ? "bad_key" : "db_error", { status: res.status });
    }
  }
  return fail(502, "db_error");
}

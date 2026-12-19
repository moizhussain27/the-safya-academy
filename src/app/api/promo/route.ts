/* POST /api/promo — tells the enrollment form whether a promo code is valid.
   /api/register checks the code again before saving the fee. */
import { checkPromo } from "@/lib/promoCodes";

export async function POST(request: Request) {
  let code = "";
  try {
    const body = JSON.parse((await request.text()).slice(0, 200));
    if (typeof body?.code === "string") code = body.code.slice(0, 40);
  } catch { /* treated as an unknown code */ }
  const result = checkPromo(code);
  return Response.json(result, { status: result.ok ? 200 : 422 });
}

import { Resend } from "resend";
import { randomInt } from "node:crypto";
import { normalize, sign, rate, coupon } from "@/lib/studioReward";
const attempts = new Map<string, number>();
export async function POST(req: Request) {
  const fail = (status = 400) => Response.json({ ok: false }, { status });
  if (!req.headers.get("content-type")?.startsWith("application/json"))
    return fail();
  if (
    !process.env.RESEND_API_KEY ||
    process.env.RESEND_API_KEY === "re_dummy_key"
  )
    return fail(503);
  try {
    const data = await req.json();
    if (data.action === "start") {
      const cards = [0, 1, 2, 0, 1, 2];
      for (let i = 5; i > 0; i--) {
        const j = randomInt(i + 1);
        [cards[i], cards[j]] = [cards[j], cards[i]];
      }
      const stamp = Date.now();
      return Response.json({
        cards,
        stamp,
        proof: sign("deck/" + stamp + "/" + cards.join("")),
      });
    }
    const email = normalize(data.email);
    if (!email) return fail();
    if (data.action === "validate")
      return Response.json({ rate: rate(email, data.code) });
    const { cards, stamp, proof, moves } = data;
    if (
      data.action !== "claim" ||
      !Array.isArray(cards) ||
      cards.length !== 6 ||
      !Number.isSafeInteger(stamp) ||
      Date.now() - stamp < 900 ||
      Date.now() - stamp > 3600000 ||
      proof !== sign("deck/" + stamp + "/" + cards.join("")) ||
      !Array.isArray(moves) ||
      moves.length !== 6 ||
      new Set(moves).size !== 6 ||
      moves.some((i: number) => !Number.isInteger(i) || i < 0 || i > 5) ||
      [0, 2, 4].some((i) => cards[moves[i]] !== cards[moves[i + 1]])
    )
      return fail();
    const now = Date.now();
    for (const [id, expiry] of attempts) if (expiry < now) attempts.delete(id);
    const ip =
      req.headers.get("x-real-ip") ||
      req.headers.get("x-forwarded-for")?.split(",")[0];
    const tag = sign("claim/" + (ip || email));
    if (attempts.has(tag) || attempts.size >= 5000) return fail(429);
    attempts.set(tag, now + 15000);
    const consent = data.consent === true;
    const code = coupon(email);
    const result = await new Resend(process.env.RESEND_API_KEY).emails.send(
      {
        from: "Magic Prints <noreply@magicprintsforyou.com>",
        to: "info@magicprintsforyou.com",
        subject: consent
          ? "Magic Match | Marketing opt-in"
          : "Magic Match | Coupon only",
        text: [
          "Magic Match – 10% first order",
          email,
          "Marketing consent: " +
            (consent ? "YES – offers by email" : "NO – coupon only"),
          "Reference: " + code,
          "Verify first order before issuing payment link.",
        ].join("\n"),
      },
      {
        idempotencyKey:
          "match-" +
          sign(email + "/" + consent + "/" + Math.floor(now / 86400000)),
      },
    );
    if (result.error || !result.data?.id) {
      attempts.delete(tag);
      return fail(502);
    }
    return Response.json(
      { code },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return fail(503);
  }
}

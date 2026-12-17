import { createHmac, timingSafeEqual } from "node:crypto";

export function normalize(value: unknown) {
  const email = typeof value === "string" ? value.trim().toLowerCase() : "";
  return email.length <= 254 &&
    /^[a-z0-9._+%-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)
    ? email
    : "";
}
export function sign(value: string) {
  const key = process.env.STUDIO_REWARD_SECRET || process.env.RESEND_API_KEY;
  if (!key) throw new Error("Missing signing key");
  return createHmac("sha256", key)
    .update("magic-prints/studio-v1/" + value)
    .digest("hex")
    .slice(0, 20)
    .toUpperCase();
}
export function coupon(email: string) {
  return "MAGIC10-" + sign("first/" + email);
}
export function rate(email: unknown, code: unknown) {
  if (typeof code !== "string") return 0;
  const clean = code.trim().toUpperCase();
  if (clean.startsWith("MAGIC10-")) {
    const address = normalize(email);
    if (!address || !/^MAGIC10-[0-9A-F]{20}$/.test(clean)) return 0;
    return timingSafeEqual(Buffer.from(clean), Buffer.from(coupon(address)))
      ? 10
      : 0;
  }
  const planners = (process.env.PLANNER_CODES || "")
    .split(",")
    .map((c) => c.trim().toUpperCase())
    .filter(Boolean);
  return planners.includes(clean) ? 5 : 0;
}

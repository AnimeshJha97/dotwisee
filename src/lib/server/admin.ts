import crypto from "node:crypto";
import { cookies } from "next/headers";
import { secret } from "./request";

const COOKIE = "dw_admin";
const DAYS = 30;

function sign(exp: number): string {
  return crypto.createHmac("sha256", secret("admin-cookie")).update(String(exp)).digest("base64url");
}

export function adminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD);
}

export function passwordMatches(input: string): boolean {
  const want = process.env.ADMIN_PASSWORD ?? "";
  if (!want) return false;
  const a = crypto.createHash("sha256").update(input).digest();
  const b = crypto.createHash("sha256").update(want).digest();
  return crypto.timingSafeEqual(a, b);
}

export async function isAdmin(): Promise<boolean> {
  if (!adminConfigured()) return false;
  const v = (await cookies()).get(COOKIE)?.value ?? "";
  const [exp, sig] = v.split(".");
  const n = Number(exp);
  if (!n || n < Date.now() || !sig) return false;
  const good = sign(n);
  return sig.length === good.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good));
}

export async function startAdminSession() {
  const exp = Date.now() + DAYS * 86400_000;
  (await cookies()).set(COOKIE, `${exp}.${sign(exp)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/stats",
    maxAge: DAYS * 86400,
  });
}

export async function endAdminSession() {
  (await cookies()).delete({ name: COOKIE, path: "/stats" });
}

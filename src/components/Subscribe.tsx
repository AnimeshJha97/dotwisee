import { dbConfigured } from "@/lib/server/db";
import { emailConfigured } from "@/lib/server/email";
import { SubscribeForm } from "./SubscribeForm";

/** The subscribe form, shown only once email sending is set up (RESEND_API_KEY + EMAIL_FROM + database). */
export function Subscribe({ variant }: { variant: "card" | "inline" | "footer" }) {
  if (!emailConfigured() || !dbConfigured()) return null;
  return <SubscribeForm variant={variant} />;
}

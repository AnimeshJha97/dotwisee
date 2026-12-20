import { emailConfigured } from "@/lib/server/email";
import { SubscribeForm } from "./SubscribeForm";

/** The subscribe form, shown only once email sending is set up (RESEND_API_KEY + EMAIL_FROM + MONGODB_URI). */
export function Subscribe({ variant }: { variant: "card" | "inline" | "footer" }) {
  if (!emailConfigured() || !process.env.MONGODB_URI) return null;
  return <SubscribeForm variant={variant} />;
}

import { site } from "@/lib/site";

export function ContactEmail() {
  if (!site.contactEmail) return <span>our contact address (coming soon)</span>;
  return <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>;
}

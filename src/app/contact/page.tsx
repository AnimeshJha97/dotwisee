import Link from "next/link";
import { ContactEmail } from "@/components/ContactEmail";
import { Prose } from "@/components/Prose";
import { site } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description: `How to reach ${site.name}.`,
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <Prose title="Contact" intro="We read every message.">
      <p>
        Email: <ContactEmail />
      </p>
      <ul>
        <li><strong>Found an error?</strong> Send the post link and what looks wrong. See our <Link href="/corrections">corrections policy</Link>.</li>
        <li><strong>Want to use a chart?</strong> Ask us about licensing; we usually say yes with a credit link.</li>
        <li>
          <strong>Need custom charts or a data report?</strong> These are made by{" "}
          <a href={site.parent.url}>{site.parent.name}</a>.
        </li>
        <li><strong>Advertising and sponsorship:</strong> write with &quot;Sponsorship&quot; in the subject.</li>
      </ul>
    </Prose>
  );
}

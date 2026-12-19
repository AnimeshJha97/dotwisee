import { ContactEmail } from "@/components/ContactEmail";
import { Prose } from "@/components/Prose";
import { site } from "@/lib/site";

export const metadata = {
  title: "Privacy policy",
  description: `How ${site.name} handles your data.`,
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <Prose title="Privacy policy" intro="Last updated 19 December 2026.">
      <p>
        {site.name} ({site.url.replace(/^https?:\/\//, "")}) is a free website. You can read everything without an
        account, and we don&apos;t ask for your name or email to use it.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Visit statistics.</strong> We use Vercel Web Analytics to count page views. It does not use cookies
          and does not identify individual visitors; it reports totals such as pages viewed, referring sites, country
          and device type.
        </li>
        <li>
          <strong>Server logs.</strong> Our host, Vercel, keeps standard technical logs (such as IP address and browser
          type) for a short time to run and secure the site.
        </li>
        <li>
          <strong>Emails you send us.</strong> If you write to us, we keep your message and address to reply.
        </li>
      </ul>
      <h2>Advertising</h2>
      <p>
        We may show ads served by Google AdSense. Google and its partners use cookies to show ads based on your visits
        to this and other websites. You can turn off personalised ads in{" "}
        <a href="https://adssettings.google.com">Google&apos;s Ad Settings</a>, and read{" "}
        <a href="https://policies.google.com/technologies/partner-sites">how Google uses data from sites that use its
        services</a>. Where the law requires it (for example in the EU, UK and Switzerland), you will be asked for
        consent before ad cookies are used.
      </p>
      <h2>Links and sharing</h2>
      <p>
        Posts link to data sources and offer share buttons for other sites. Those sites have their own privacy
        policies; we don&apos;t send them any data until you click.
      </p>
      <h2>Your rights</h2>
      <p>
        Depending on where you live (for example under the GDPR in Europe or India&apos;s Digital Personal Data
        Protection Act), you can ask what personal data we hold about you, and ask us to correct or delete it. Write to{" "}
        <ContactEmail />.
      </p>
      <h2>Changes</h2>
      <p>If we change this policy, we will update this page and the date at the top.</p>
    </Prose>
  );
}

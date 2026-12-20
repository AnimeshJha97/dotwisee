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
    <Prose title="Privacy policy" intro="Last updated 20 December 2026.">
      <p>
        {site.name} ({site.url.replace(/^https?:\/\//, "")}) is a free website. You can read everything without an
        account, and we don&apos;t ask for your name or email to use it. Giving us your email is optional and only
        needed for the email list.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Visit statistics.</strong> We use Vercel Web Analytics to count page views. It does not use cookies
          and does not identify individual visitors; it reports totals such as pages viewed, referring sites, country
          and device type.
        </li>
        <li>
          <strong>Reading statistics.</strong> We record which pages are opened, how long a page is actively read, how
          far down it is scrolled, the referring site, country (from the IP address, which we don&apos;t store), device
          type, and clicks on our like and share buttons. To count unique visitors we use a code made from the IP
          address and browser that changes every day and can&apos;t be turned back into either. We set no cookies and
          store nothing on your device for this, and we don&apos;t use it to identify you or follow you to other sites.
        </li>
        <li>
          <strong>Email list.</strong> If you subscribe, we keep your email address, when you subscribed and the page you
          subscribed from, and use it only to email you new charts (at most once a day). We send through Resend, our
          email provider. Every email has a one-click unsubscribe link. To have your address deleted completely, write
          to us.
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

import Link from "next/link";
import { ContactEmail } from "@/components/ContactEmail";
import { Prose } from "@/components/Prose";
import { site } from "@/lib/site";

export const metadata = {
  title: "About",
  description: `What ${site.name} is, who makes it and how the charts are made.`,
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <Prose title={`About ${site.name}`} intro="The world, ranked and compared, with India in every picture.">
      <p>
        {site.name} publishes short data stories built around one chart. Each one answers a single question, such as
        how much a software engineer earns in 25 countries or who spends the most on defence per person, and shows
        where each country stands.
      </p>
      <p>
        Most chart sites leave India out or bury it in &quot;rest of world&quot;. We always show it, highlighted in
        blue, so readers in India and everywhere else can see how it compares. That is the idea behind our name and
        our logo: one blue dot among the grey ones. Find your dot.
      </p>
      <h2>How we work</h2>
      <ul>
        <li>Every number comes from a public dataset, linked at the bottom of the post and under each chart.</li>
        <li>
          Charts are drawn from the data in code, and the numbers are also shown as a table, so you can check them.
        </li>
        <li>
          We use software, including AI tools, to gather data and draft posts. A person reviews and approves every
          post before it goes live. Read the full <Link href="/methodology">methodology</Link>.
        </li>
        <li>
          When we get something wrong, we fix it and say so on our <Link href="/corrections">corrections</Link> page.
        </li>
      </ul>
      <h2>Who we are</h2>
      <p>
        {site.name} is edited by {site.author} and is a project by{" "}
        <a href={site.parent.url}>{site.parent.name}</a>, which also makes custom charts and data reports for
        companies.
      </p>
      <p>
        Questions, tips or data you&apos;d like charted: write to <ContactEmail />.
      </p>
    </Prose>
  );
}

import Link from "next/link";
import { ContactEmail } from "@/components/ContactEmail";
import { JsonLd } from "@/components/JsonLd";
import { Prose } from "@/components/Prose";
import { organization, authorNodes } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata = {
  title: "About",
  description: `What ${site.name} is, who makes it and how the charts are made.`,
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <Prose title={`About ${site.name}`} intro="The world, ranked and compared, so everyone can find their place in it.">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [organization(), ...authorNodes()] }} />
      <p>
        {site.name} publishes short data stories built around one chart. Each one answers a single question, such as
        how much a software engineer earns in 25 countries or who spends the most on defence per person, and shows
        where each country stands.
      </p>
      <p>
        Many chart sites show only the biggest or richest countries and bury the rest in &quot;rest of world&quot;. We
        show 20 to 30 countries from every region in each ranking and single none of them out, so readers anywhere
        can see where their country stands. That is the idea behind our name and our logo: your dot among all the
        others. Find your dot.
      </p>
      <h2>How we work</h2>
      <ul>
        <li>Every number comes from a public dataset, linked at the bottom of the post and under each chart.</li>
        <li>
          Charts are drawn from the data in code, and the numbers are also shown as a table, so you can check them.
        </li>
        <li>
          We use software, including AI tools, to gather data and draft posts. Automatic checks run on every
          post before it goes live, and an editor reviews posts after they are published. Read the full <Link href="/methodology">methodology</Link>.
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

import Link from "next/link";
import { Prose } from "@/components/Prose";
import { site } from "@/lib/site";

export const metadata = {
  title: "Methodology",
  description: `How ${site.name} picks data, makes charts and checks numbers.`,
  alternates: { canonical: "/methodology" },
};

export default function Methodology() {
  return (
    <Prose title="Methodology" intro="How we choose data, make charts and check the numbers.">
      <h2>Where the data comes from</h2>
      <p>
        We use public datasets from bodies such as the World Bank, the IMF, the UN and its agencies, the OECD, national
        statistics offices, and research groups that publish their data openly. Each post lists its sources, and each
        chart names the dataset it was drawn from. We check each dataset&apos;s licence before we use it.
      </p>
      <h2>How charts are made</h2>
      <ul>
        <li>Charts are drawn directly from the data by code, not by hand, so the picture always matches the numbers.</li>
        <li>Every chart has a data table under it (&quot;Show the data&quot;) with the exact values plotted.</li>
        <li>Bar and column charts start at zero. Dot plots and line charts may not, and their axes are labelled.</li>
        <li>No country is highlighted by default. Bars are one colour unless the story is about a particular group, and then the post says why.</li>
        <li>
          When we compare countries of very different sizes, we also show the number per person, because totals and
          per-person figures often tell different stories.
        </li>
      </ul>
      <h2>Comparisons and new numbers</h2>
      <p>
        Many posts combine two datasets to make a new measure, such as salary divided by rent. When we do, the post
        explains the calculation and links every input. Different sources measure things in different years or ways;
        where that matters, the chart notes it.
      </p>
      <h2>Use of AI tools</h2>
      <p>
        We use software, including AI models, to collect data, run calculations and draft text. Numbers in charts come
        only from the datasets and the code, never from an AI model&apos;s memory. Automatic checks
        run on every post before it is published, and an editor reviews posts after they go live.
      </p>
      <p>
        The photo-style scenes on our preview images are made with an AI image generator. The people in them are not real. The
        rankings, flags and bars on top are drawn by our own code from the same data as the charts.
      </p>
      <h2>Updates</h2>
      <p>
        When a dataset is updated, we update the post on the same page. The year in a title is the year of that update, and the line
        under the headline gives the newest year in the data, which can be earlier. We also show the &quot;Updated&quot; date under the
        headline. Errors are fixed and listed on our <Link href="/corrections">corrections page</Link>.
      </p>
    </Prose>
  );
}

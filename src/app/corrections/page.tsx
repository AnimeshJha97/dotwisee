import { ContactEmail } from "@/components/ContactEmail";
import { Prose } from "@/components/Prose";
import { site } from "@/lib/site";

export const metadata = {
  title: "Corrections",
  description: `How ${site.name} fixes errors, and a list of corrections.`,
  alternates: { canonical: "/corrections" },
};

// Add corrections here, newest first.
const corrections: { date: string; post: string; href: string; note: string }[] = [];

export default function Corrections() {
  return (
    <Prose title="Corrections" intro="Getting the numbers right is the whole job. When we don't, we say so here.">
      <p>
        If you think a chart or number is wrong, write to <ContactEmail /> with the post link and what you found. We
        check every report. When we fix an error, we correct the post, add a note at the bottom saying what changed,
        and list it below.
      </p>
      <h2>Corrections log</h2>
      {corrections.length === 0 ? (
        <p>No corrections yet.</p>
      ) : (
        <ul>
          {corrections.map((c) => (
            <li key={c.href + c.date}>
              {c.date}: <a href={c.href}>{c.post}</a>. {c.note}
            </li>
          ))}
        </ul>
      )}
    </Prose>
  );
}

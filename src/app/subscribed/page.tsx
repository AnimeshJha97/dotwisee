import Link from "next/link";
import { Prose } from "@/components/Prose";
import { site } from "@/lib/site";

export const metadata = { title: "Subscription", robots: { index: false } };

export default async function Subscribed({ searchParams }: PageProps<"/subscribed">) {
  const { status } = await searchParams;
  const ok = status === "confirmed";
  return (
    <Prose title={ok ? "You're subscribed" : "That link didn't work"} intro={ok ? `Thanks for joining ${site.name}.` : undefined}>
      {ok ? (
        <p>
          We&apos;ll email you when new charts come out: at most once a day, and every email has a one-click unsubscribe
          link. Meanwhile, <Link href="/posts">browse all charts</Link>.
        </p>
      ) : (
        <p>
          The link may be old or already used. Try subscribing again from any page, or <Link href="/contact">contact us</Link>.
        </p>
      )}
    </Prose>
  );
}

import Link from "next/link";
import { Prose } from "@/components/Prose";

export const metadata = { title: "Unsubscribe", robots: { index: false } };

export default async function Unsubscribe({ searchParams }: PageProps<"/unsubscribe">) {
  const { token, done } = await searchParams;
  if (done !== undefined) {
    return (
      <Prose title={done === "1" ? "You're unsubscribed" : "That link didn't work"}>
        {done === "1" ? (
          <p>You won&apos;t get any more emails from us. Changed your mind? You can subscribe again from any page.</p>
        ) : (
          <p>We couldn&apos;t find that subscription. If emails keep coming, <Link href="/contact">contact us</Link>.</p>
        )}
      </Prose>
    );
  }
  return (
    <Prose title="Unsubscribe">
      <p>Stop getting new-chart emails from us?</p>
      <form method="post" action="/api/unsubscribe" className="mt-4">
        <input type="hidden" name="token" value={typeof token === "string" ? token : ""} />
        <button type="submit" className="rounded-full bg-zinc-900 px-5 py-2 text-sm font-semibold text-white hover:bg-zinc-700">
          Yes, unsubscribe me
        </button>
      </form>
    </Prose>
  );
}

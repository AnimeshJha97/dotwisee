import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl py-16 text-center">
      <p className="font-serif text-6xl font-semibold text-[var(--dw-blue)]">404</p>
      <h1 className="mt-4 font-serif text-2xl font-semibold">This dot is off the chart.</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">The page you wanted isn&apos;t here.</p>
      <Link href="/" className="mt-6 inline-block underline">Back to the latest charts</Link>
    </div>
  );
}

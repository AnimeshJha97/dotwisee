/** The Dotwisee mark: grey dots with one blue dot, "find your dot". */
export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="shrink-0">
      <circle cx="7" cy="9" r="3.2" className="fill-zinc-300 dark:fill-zinc-600" />
      <circle cx="16" cy="6" r="3.2" className="fill-zinc-300 dark:fill-zinc-600" />
      <circle cx="25" cy="10" r="3.2" className="fill-zinc-300 dark:fill-zinc-600" />
      <circle cx="9" cy="22" r="3.2" className="fill-zinc-300 dark:fill-zinc-600" />
      <circle cx="24" cy="24" r="3.2" className="fill-zinc-300 dark:fill-zinc-600" />
      <circle cx="16.5" cy="16.5" r="5" fill="var(--dw-blue)" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <LogoMark />
      <span className="font-serif text-[1.35rem] font-semibold tracking-tight">dotwisee</span>
    </span>
  );
}

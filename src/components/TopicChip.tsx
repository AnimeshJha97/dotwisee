import Link from "next/link";
import { topicOf } from "@/lib/site";

export function TopicChip({ tag, link = true }: { tag: string; link?: boolean }) {
  const t = topicOf(tag);
  const cls = "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wider";
  const style = { color: t.color, background: t.tint };
  const body = (
    <>
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: t.color }} />
      {t.name}
    </>
  );
  return link ? (
    <Link href={`/topics/${t.tag}`} className={`${cls} relative z-10 hover:brightness-95`} style={style}>
      {body}
    </Link>
  ) : (
    <span className={cls} style={style}>{body}</span>
  );
}

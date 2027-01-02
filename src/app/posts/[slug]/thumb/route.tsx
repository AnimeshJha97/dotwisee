import { getAllPosts, getPost } from "@/lib/posts";
import { topicOf } from "@/lib/site";
import { PostThumbImage, THUMB_SIZE, poster } from "@/lib/og";
import { freshness } from "@/lib/freshness";
import { postScene } from "@/lib/scene";

// Small card preview for each post, made at build time. The big share image (opengraph-image)
// stays the one shown in the article and picked up by Google and social sites.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts()
    .filter((p) => p.chart)
    .map((p) => ({ slug: p.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post?.chart) return new Response("Not found", { status: 404 });
  return poster(<PostThumbImage chart={post.chart} color={topicOf(post.tags[0] ?? "").color} fresh={freshness(post)} />, postScene(post), THUMB_SIZE, {
    "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
  });
}

import { ImageResponse } from "next/og";
import { getAllPosts, getPost } from "@/lib/posts";
import { topicOf } from "@/lib/site";
import { PostThumbImage, THUMB_SIZE, ogFonts } from "@/lib/og";
import { pickArt } from "@/lib/art";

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
  const topic = topicOf(post.tags[0] ?? "");
  return new ImageResponse(<PostThumbImage chart={post.chart} color={topic.color} tint={topic.tint} art={pickArt({ art: post.art, title: post.title, chartTitle: post.chart.title, tags: post.tags })} />, {
    ...THUMB_SIZE,
    fonts: ogFonts(),
    headers: { "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800" },
  });
}

import { ImageResponse } from "next/og";
import { getAllPosts, getPost } from "@/lib/posts";
import { site, topicName, topics } from "@/lib/site";
import { OG_SIZE, PostOgImage, SiteOgImage, ogFonts } from "@/lib/og";

export const alt = "Dotwisee chart";
export const size = OG_SIZE;
export const contentType = "image/png";
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  const opts = { ...size, fonts: ogFonts() };
  if (!post) return new ImageResponse(<SiteOgImage kicker={site.name} title={site.name} />, opts);
  const tag = post.tags[0];
  if (!post.chart) return new ImageResponse(<SiteOgImage kicker={tag ? topicName(tag) : site.name} title={post.title} />, opts);
  return new ImageResponse(
    <PostOgImage
      title={post.title}
      kicker={tag ? topicName(tag) : site.name}
      kickerColor={topics.find((t) => t.tag === tag)?.color ?? "#1b64be"}
      chart={post.chart}
      dataYear={post.dataYear}
      source={post.chart?.source}
    />,
    opts,
  );
}

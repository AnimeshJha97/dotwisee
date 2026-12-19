import { ImageResponse } from "next/og";
import { getAllPosts, getPost } from "@/lib/posts";
import { site, topicName } from "@/lib/site";
import { OgFrame } from "@/lib/og";

export const alt = "Dotwisee chart";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  return new ImageResponse(
    <OgFrame kicker={post?.tags[0] ? topicName(post.tags[0]) : site.name} title={post?.title ?? site.name} chart={post?.chart} />,
    size,
  );
}

import { ImageResponse } from "next/og";
import { getAllPosts, getPost } from "@/lib/posts";
import { site, topicOf } from "@/lib/site";
import { OG_SIZE, PostOgImage, SiteOgImage, ogFonts } from "@/lib/og";
import { pickArt } from "@/lib/art";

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
  const topic = topicOf(post.tags[0] ?? "");
  const kicker = post.tags[0] ? topic.name : site.name;
  if (!post.chart) return new ImageResponse(<SiteOgImage kicker={kicker} title={post.title} color={topic.color} tint={topic.tint} />, opts);
  return new ImageResponse(
    <PostOgImage
      title={post.title}
      kicker={kicker}
      color={topic.color}
      tint={topic.tint}
      chart={post.chart}
      dataYear={post.dataYear}
      latest={post.kind === "current"}
      source={post.chart.source}
      art={pickArt({ art: post.art, title: post.title, chartTitle: post.chart.title, tags: post.tags })}
    />,
    opts,
  );
}

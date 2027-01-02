import { getAllPosts, getPost } from "@/lib/posts";
import { site, topicOf } from "@/lib/site";
import { OG_SIZE, PostOgImage, SiteOgImage, poster, posterTitle } from "@/lib/og";
import { freshness } from "@/lib/freshness";
import { postScene, sceneFile } from "@/lib/scene";

export const alt = "Dotwisee chart";
export const size = OG_SIZE;
export const contentType = "image/jpeg";
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return poster(<SiteOgImage kicker={site.name} title={site.name} />, sceneFile("curious"), size);
  const topic = topicOf(post.tags[0] ?? "");
  const kicker = post.tags[0] ? topic.name : site.name;
  const headline = post.poster ?? posterTitle(post.title);
  const scene = postScene(post);
  if (!post.chart) return poster(<SiteOgImage kicker={kicker} title={headline} color={topic.color} />, scene, size);
  return poster(<PostOgImage headline={headline} kicker={kicker} color={topic.color} chart={post.chart} fresh={freshness(post)} />, scene, size);
}

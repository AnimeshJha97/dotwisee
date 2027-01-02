import { OG_SIZE, SiteOgImage, poster } from "@/lib/og";
import { sceneFile } from "@/lib/scene";

export const alt = "Dotwisee: the world in charts";
export const size = OG_SIZE;
export const contentType = "image/jpeg";

export default function Image() {
  return poster(<SiteOgImage kicker="Find your dot" title="The world, one chart at a time." />, sceneFile("curious"), size);
}

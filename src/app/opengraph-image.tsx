import { ImageResponse } from "next/og";
import { OG_SIZE, SiteOgImage, ogFonts } from "@/lib/og";

export const alt = "Dotwisee: the world in charts";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(<SiteOgImage kicker="Find your dot" title="The world, one chart at a time." />, { ...size, fonts: ogFonts() });
}

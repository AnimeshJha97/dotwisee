import { ImageResponse } from "next/og";
import { OgFrame } from "@/lib/og";

export const alt = "Dotwisee: the world in charts";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(<OgFrame kicker="Find your dot" title="The world, one chart at a time." />, size);
}

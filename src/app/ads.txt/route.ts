import { site } from "@/lib/site";

export const dynamic = "force-static";

// AdSense asks for /ads.txt. It is filled in from NEXT_PUBLIC_ADSENSE_CLIENT.
export function GET() {
  const pub = site.adsenseClient.replace(/^ca-/, "");
  const body = pub ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n` : "# Ads are not set up yet.\n";
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

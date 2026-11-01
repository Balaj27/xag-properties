import { NextRequest, NextResponse } from "next/server";
import { decapConfig } from "@/lib/cms-config";
import { cmsOrigin } from "@/lib/cms-origin";
import { oauthConfig } from "@/lib/cms-oauth";

export const dynamic = "force-dynamic";
export function GET(request: NextRequest) {
  const host = request.headers.get("host") || "";
  const local =
    process.env.NODE_ENV === "development" &&
    /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
  const origin = local ? `http://${host}` : cmsOrigin;
  return NextResponse.json(
    {
      config: decapConfig(origin, local),
      local,
      authConfigured: oauthConfig() !== null,
    },
    { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } },
  );
}

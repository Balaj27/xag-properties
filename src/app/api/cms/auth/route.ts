import { NextResponse } from "next/server";
import { oauthConfig, createAuthorization, oauthCookie } from "@/lib/cms-oauth";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export function GET() {
  const config = oauthConfig();
  if (!config)
    return new NextResponse(
      "GitHub sign-in is not configured. Add CMS_SITE_URL, CMS_GITHUB_CLIENT_ID and CMS_GITHUB_CLIENT_SECRET in your hosting settings, then redeploy.",
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
          "Content-Type": "text/plain; charset=utf-8",
          "X-Robots-Tag": "noindex",
        },
      },
    );
  const auth = createAuthorization(config);
  const response = NextResponse.redirect(auth.url);
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("Referrer-Policy", "no-referrer");
  response.cookies.set(oauthCookie, auth.cookie, {
    httpOnly: true,
    secure: config.origin.startsWith("https:"),
    sameSite: "lax",
    path: "/api/cms",
    maxAge: 600,
  });
  return response;
}

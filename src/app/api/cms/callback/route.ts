import { NextRequest, NextResponse } from "next/server";
import {
  oauthConfig,
  oauthCookie,
  validateAuthorization,
  exchangeAuthorization,
  authorizationPage,
} from "@/lib/cms-oauth";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET(request: NextRequest) {
  const config = oauthConfig();
  if (!config)
    return new NextResponse("GitHub sign-in is not configured.", {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  const code = request.nextUrl.searchParams.get("code");
  const verifier = validateAuthorization(
    request.cookies.get(oauthCookie)?.value,
    request.nextUrl.searchParams.get("state"),
  );
  let token: string | undefined;
  if (code && verifier && !request.nextUrl.searchParams.has("error")) {
    try {
      token = await exchangeAuthorization(config, code, verifier);
    } catch {
      /* Do not expose tokens, secrets, or provider response bodies. */
    }
  }
  const page = authorizationPage(config.origin, token);
  const response = new NextResponse(page.html, {
    status: token ? 200 : 400,
    headers: page.headers,
  });
  response.cookies.set(oauthCookie, "", {
    httpOnly: true,
    secure: config.origin.startsWith("https:"),
    sameSite: "lax",
    path: "/api/cms",
    maxAge: 0,
  });
  return response;
}

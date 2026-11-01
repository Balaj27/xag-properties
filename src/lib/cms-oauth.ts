import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { cmsOrigin } from "./cms-origin";

export const oauthCookie = "xag_cms_oauth";
export type OAuthConfig = {
  clientId: string;
  clientSecret: string;
  origin: string;
  repo: string;
};
export function oauthConfig(): OAuthConfig | null {
  const {
    CMS_GITHUB_CLIENT_ID: clientId,
    CMS_GITHUB_CLIENT_SECRET: clientSecret,
    CMS_GITHUB_REPO,
  } = process.env;
  if (!clientId || !clientSecret) return null;
  try {
    const url = new URL(cmsOrigin);
    const local =
      process.env.NODE_ENV !== "production" &&
      ["localhost", "127.0.0.1"].includes(url.hostname);
    if (
      (url.protocol !== "https:" && !local) ||
      url.username ||
      url.password ||
      url.pathname !== "/" ||
      url.search ||
      url.hash
    )
      return null;
    const repo = CMS_GITHUB_REPO || "Balaj27/xag-properties";
    if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) return null;
    return { clientId, clientSecret, origin: url.origin, repo };
  } catch {
    return null;
  }
}
export function createAuthorization(config: OAuthConfig) {
  const state = randomBytes(32).toString("base64url");
  const verifier = randomBytes(48).toString("base64url");
  const challenge = createHash("sha256").update(verifier).digest("base64url");
  const url = new URL("https://github.com/login/oauth/authorize");
  url.search = new URLSearchParams({
    client_id: config.clientId,
    redirect_uri: `${config.origin}/api/cms/callback`,
    scope: "repo",
    state,
    code_challenge: challenge,
    code_challenge_method: "S256",
    allow_signup: "false",
  }).toString();
  return {
    url,
    cookie: Buffer.from(JSON.stringify({ state, verifier })).toString(
      "base64url",
    ),
  };
}
export function validateAuthorization(
  cookie: string | undefined,
  state: string | null,
): string | null {
  if (!cookie || !state) return null;
  try {
    const saved = JSON.parse(Buffer.from(cookie, "base64url").toString("utf8"));
    if (
      typeof saved.state !== "string" ||
      typeof saved.verifier !== "string" ||
      saved.verifier.length < 43
    )
      return null;
    const actual = Buffer.from(state),
      expected = Buffer.from(saved.state);
    return actual.length === expected.length &&
      timingSafeEqual(actual, expected)
      ? saved.verifier
      : null;
  } catch {
    return null;
  }
}
export async function exchangeAuthorization(
  config: OAuthConfig,
  code: string,
  verifier: string,
  request: typeof fetch = fetch,
): Promise<string> {
  const response = await request(
    "https://github.com/login/oauth/access_token",
    {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        client_id: config.clientId,
        client_secret: config.clientSecret,
        code,
        redirect_uri: `${config.origin}/api/cms/callback`,
        code_verifier: verifier,
      }),
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    },
  );
  if (!response.ok) throw new Error("GitHub sign-in failed.");
  const result = await response.json();
  if (typeof result.access_token !== "string" || result.error)
    throw new Error("GitHub sign-in failed.");
  const permission = await request(
    `https://api.github.com/repos/${config.repo}`,
    {
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${result.access_token}`,
      },
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    },
  );
  if (!permission.ok) throw new Error("Repository access is required.");
  const repository = await permission.json();
  if (repository.permissions?.push !== true)
    throw new Error("Repository write access is required.");
  return result.access_token;
}
export function authorizationPage(origin: string, token?: string) {
  const nonce = randomBytes(18).toString("base64");
  const status = token ? "success" : "error";
  const data = token
    ? { token, provider: "github" }
    : {
        message:
          "Sign-in failed. Please retry and confirm you have write access to the website repository.",
      };
  const serialize = (value: unknown) =>
    JSON.stringify(value).replace(/</g, "\\u003c");
  const message = `authorization:github:${status}:${JSON.stringify(data)}`;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>XAG Properties sign-in</title></head><body><p>Completing sign-in. You can close this window after returning to the editor.</p><script nonce="${nonce}">(()=>{const origin=${serialize(origin)},message=${serialize(message)};if(!window.opener)return;const receive=event=>{if(event.origin!==origin||event.source!==window.opener)return;window.opener.postMessage(message,origin);window.removeEventListener('message',receive);window.close();};window.addEventListener('message',receive);window.opener.postMessage('authorizing:github',origin);})();</script></body></html>`;
  return {
    html,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
      "X-Robots-Tag": "noindex",
      "Content-Security-Policy": `default-src 'none'; script-src 'nonce-${nonce}'; frame-ancestors 'none'; base-uri 'none'`,
    },
  };
}

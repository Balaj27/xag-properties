const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { createHash } = require("node:crypto");
const ts = require("typescript");
require.extensions[".ts"] = (module, file) =>
  module._compile(
    ts.transpileModule(fs.readFileSync(file, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
      },
    }).outputText,
    file,
  );
const oauth = require(path.resolve("src/lib/cms-oauth.ts"));
const config = {
  clientId: "test-client",
  clientSecret: "server-only-secret",
  origin: "https://editor.example.com",
  repo: "owner/site",
};
test("authorization uses fresh state, PKCE and a fixed callback without exposing the secret", () => {
  const auth = oauth.createAuthorization(config),
    saved = JSON.parse(Buffer.from(auth.cookie, "base64url"));
  assert.equal(auth.url.origin, "https://github.com");
  assert.equal(
    auth.url.searchParams.get("redirect_uri"),
    config.origin + "/api/cms/callback",
  );
  assert.equal(auth.url.searchParams.get("code_challenge_method"), "S256");
  assert.equal(
    auth.url.searchParams.get("code_challenge"),
    createHash("sha256").update(saved.verifier).digest("base64url"),
  );
  assert.equal(auth.url.searchParams.get("state"), saved.state);
  assert.ok(!auth.url.href.includes(config.clientSecret));
  assert.notEqual(oauth.createAuthorization(config).cookie, auth.cookie);
});
test("state checks reject missing, malformed and mismatched OAuth cookies", () => {
  const auth = oauth.createAuthorization(config),
    state = auth.url.searchParams.get("state");
  assert.ok(oauth.validateAuthorization(auth.cookie, state));
  for (const [cookie, value] of [
    [undefined, state],
    [auth.cookie, null],
    ["bad-json", state],
    [auth.cookie, "wrong-state"],
  ])
    assert.equal(oauth.validateAuthorization(cookie, value), null);
});
test("token exchange requires repository write access", async () => {
  const calls = [];
  const request = async (url, options) => {
    calls.push({ url, options });
    return new Response(
      JSON.stringify(
        calls.length === 1
          ? { access_token: "test-token" }
          : { permissions: { push: true } },
      ),
      { status: 200 },
    );
  };
  assert.equal(
    await oauth.exchangeAuthorization(config, "code", "verifier", request),
    "test-token",
  );
  assert.equal(calls.length, 2);
  assert.equal(calls[1].url, "https://api.github.com/repos/owner/site");
  assert.equal(calls[0].options.body.get("code_verifier"), "verifier");
  assert.equal(calls[0].options.body.get("client_secret"), config.clientSecret);
});
test("read-only repository accounts cannot receive a CMS login token", async () => {
  let count = 0;
  const request = async () =>
    new Response(
      JSON.stringify(
        ++count === 1
          ? { access_token: "test-token" }
          : { permissions: { push: false } },
      ),
    );
  await assert.rejects(
    oauth.exchangeAuthorization(config, "code", "verifier", request),
    /write access/,
  );
});
test("failed provider exchanges do not continue to repository access", async () => {
  let count = 0;
  const request = async () => {
    count++;
    return new Response(JSON.stringify({ error: "bad_verification_code" }));
  };
  await assert.rejects(
    oauth.exchangeAuthorization(config, "code", "verifier", request),
    /sign-in failed/,
  );
  assert.equal(count, 1);
});
test("popup handshake sends the token only to its own opener and configured origin", () => {
  const page = oauth.authorizationPage(config.origin, "test-token");
  const script = page.html.match(
    /<script nonce="[^"]+">([\s\S]*?)<\/script>/,
  )[1];
  let listener,
    closed = false;
  const sent = [];
  const opener = {
    postMessage: (message, origin) => sent.push({ message, origin }),
  };
  const window = {
    opener,
    addEventListener: (_name, fn) => (listener = fn),
    removeEventListener: () => {},
    close: () => (closed = true),
  };
  vm.runInNewContext(script, { window });
  assert.deepEqual(sent, [
    { message: "authorizing:github", origin: config.origin },
  ]);
  listener({ origin: "https://evil.example", source: opener });
  listener({ origin: config.origin, source: {} });
  assert.equal(sent.length, 1);
  listener({ origin: config.origin, source: opener });
  assert.equal(sent.length, 2);
  assert.equal(sent[1].origin, config.origin);
  assert.equal(
    sent[1].message,
    'authorization:github:success:{"token":"test-token","provider":"github"}',
  );
  assert.ok(closed);
  assert.equal(page.headers["Cache-Control"], "no-store");
});
test("popup data cannot inject a closing script tag", () => {
  const page = oauth.authorizationPage(
    config.origin,
    "</script><script>bad()</script>",
  );
  assert.equal((page.html.match(/<script /g) || []).length, 1);
  assert.ok(!page.html.includes("<script>bad()"));
  assert.match(
    page.headers["Content-Security-Policy"],
    /frame-ancestors 'none'/,
  );
});
test("OAuth is disabled without environment credentials", () => {
  const saved = {};
  for (const key of [
    "CMS_GITHUB_CLIENT_ID",
    "CMS_GITHUB_CLIENT_SECRET",
    "CMS_SITE_URL",
  ]) {
    saved[key] = process.env[key];
    delete process.env[key];
  }
  try {
    assert.equal(oauth.oauthConfig(), null);
  } finally {
    for (const [key, value] of Object.entries(saved))
      if (value !== undefined) process.env[key] = value;
  }
});

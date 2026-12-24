// Signs the site's owner in to /admin with GitHub.
// Needs GITHUB_OAUTH_CLIENT_ID and GITHUB_OAUTH_CLIENT_SECRET in the Netlify project's settings.
// Ignores spaces and quotation marks picked up when a value was pasted in.
const setting = (name: string) => Netlify.env.get(name)?.replace(/^[\s"'“”‘’]+|[\s"'“”‘’,;]+$/g, "");
const COOKIE = "admin_auth_state";
const cookie = (value: string, age: number) =>
  `${COOKIE}=${value}; Path=/api; Max-Age=${age}; HttpOnly; Secure; SameSite=Lax`;

const page = (script: string, message: string, status = 200) => {
  const nonce = crypto.randomUUID();
  return new Response(
    `<!doctype html><meta charset="utf-8"><title>Admin sign-in</title>
<body style="font:18px/1.6 system-ui;margin:40px;max-width:40em"><p>${message}</p><script nonce="${nonce}">${script}</script></body>`,
    {
      status,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
        "content-security-policy": `default-src 'none'; frame-ancestors 'none'; base-uri 'none'; style-src 'unsafe-inline'; script-src 'nonce-${nonce}'`,
        "referrer-policy": "no-referrer",
        "x-content-type-options": "nosniff",
        "set-cookie": cookie("", 0),
      },
    },
  );
};
const fail = (message: string, status = 400) => page("", message, status);

export default async (req: Request) => {
  const url = new URL(req.url);
  const id = setting("GITHUB_OAUTH_CLIENT_ID");
  const secret = setting("GITHUB_OAUTH_CLIENT_SECRET");
  if (!id || !secret) {
    return fail("Sign-in is not set up yet. The GitHub client ID or client secret is missing in Netlify, or the site has not been deployed since they were added.", 503);
  }
  const callback = `${url.origin}/api/callback`;

  if (url.pathname === "/api/auth") {
    // public_repo is the narrowest access that can edit a public repository; it never reaches private ones.
    const state = crypto.randomUUID();
    const go = new URL("https://github.com/login/oauth/authorize");
    go.search = new URLSearchParams({ client_id: id, redirect_uri: callback, scope: "public_repo", state }).toString();
    return new Response(null, {
      status: 302,
      headers: { location: go.href, "set-cookie": cookie(state, 600), "cache-control": "no-store" },
    });
  }

  const saved = req.headers.get("cookie")?.match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`))?.[1];
  if (!saved || saved !== url.searchParams.get("state")) {
    return fail("This sign-in link has expired. Close this window and press Login with GitHub again.");
  }
  const code = url.searchParams.get("code");
  if (!code) return fail("GitHub sign-in was cancelled. Close this window and try again.");

  const res = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { accept: "application/json", "content-type": "application/json" },
    body: JSON.stringify({ client_id: id, client_secret: secret, code, redirect_uri: callback }),
  });
  const data = await res.json().catch(() => ({}));
  if (!data.access_token) {
    console.error("GitHub refused the sign-in:", data.error ?? res.status);
    return fail("GitHub did not accept the sign-in. Please check that the client secret in Netlify is correct.", 502);
  }

  // Hand the token to the admin page that opened this window, and to no other website.
  const message = JSON.stringify("authorization:github:success:" + JSON.stringify({ token: data.access_token, provider: "github" })).replace(/</g, "\\u003c");
  return page(
    `const o=${JSON.stringify(url.origin)};
addEventListener("message",e=>{if(e.origin===o&&e.source===opener){opener.postMessage(${message},o);}},{once:true});
if(opener)opener.postMessage("authorizing:github",o);`,
    "Signing you in. You can close this window if it stays open.",
  );
};

export const config = {
  path: ["/api/auth", "/api/callback"],
  method: "GET",
  rateLimit: { action: "rate_limit", aggregateBy: "ip", windowSize: 60, windowLimit: 20 },
};

/**
 * Cloudflare Worker — Store Web Push subscriptions in KV for Sienne Alerte Crue PWA.
 *
 * Bindings required (configured in wrangler.toml or Cloudflare Dashboard):
 *   - KV Namespace: SUBSCRIPTIONS
 *   - Secret:       PUSH_API_SECRET   (Bearer token used by GitHub Actions predict.py)
 *   - Var:          ALLOWED_ORIGIN    (default: https://fmayot.github.io)
 */

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = env.ALLOWED_ORIGIN || "https://fmayot.github.io";
  const allowOrigin =
    origin === allowed || origin.startsWith("http://localhost:") || origin.startsWith("http://127.0.0.1:")
      ? origin
      : allowed;
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Content-Type": "application/json; charset=utf-8",
  };
}

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 32);
}

function isAuthorized(request, env) {
  const secret = env.PUSH_API_SECRET;
  if (!secret) return false;
  const auth = request.headers.get("Authorization") || "";
  return auth === `Bearer ${secret}`;
}

export default {
  async fetch(request, env) {
    const headers = corsHeaders(request, env);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    // Health check (public)
    if (request.method === "GET" && (path === "/" || path === "/health")) {
      return new Response(JSON.stringify({ ok: true, service: "sienne-crue-push" }), { headers });
    }

    // Subscribe an iPhone / browser (public, validated)
    if (request.method === "POST" && path === "/subscribe") {
      let body;
      try {
        body = await request.json();
      } catch {
        return new Response(JSON.stringify({ error: "Invalid JSON" }), { status: 400, headers });
      }
      const sub = body && body.subscription;
      if (
        !sub ||
        typeof sub.endpoint !== "string" ||
        !sub.endpoint.startsWith("https://") ||
        !sub.keys ||
        typeof sub.keys.p256dh !== "string" ||
        typeof sub.keys.auth !== "string"
      ) {
        return new Response(JSON.stringify({ error: "Invalid PushSubscription" }), { status: 400, headers });
      }

      const id = await sha256Hex(sub.endpoint);
      const record = {
        id,
        subscription: {
          endpoint: sub.endpoint,
          keys: { p256dh: sub.keys.p256dh, auth: sub.keys.auth },
        },
        label: typeof body.label === "string" ? body.label.slice(0, 60) : "",
        updated_at: new Date().toISOString(),
      };
      await env.SUBSCRIPTIONS.put(`sub:${id}`, JSON.stringify(record));
      return new Response(JSON.stringify({ ok: true, id }), { status: 201, headers });
    }

    // Unsubscribe an iPhone / browser (public)
    if (request.method === "POST" && path === "/unsubscribe") {
      let body;
      try {
        body = await request.json();
      } catch {
        return new Response(JSON.stringify({ error: "Invalid JSON" }), { status: 400, headers });
      }
      if (!body || typeof body.endpoint !== "string") {
        return new Response(JSON.stringify({ error: "Missing endpoint" }), { status: 400, headers });
      }
      const id = await sha256Hex(body.endpoint);
      await env.SUBSCRIPTIONS.delete(`sub:${id}`);
      return new Response(JSON.stringify({ ok: true, deleted: id }), { headers });
    }

    // Admin routes (used exclusively by GitHub Actions predict.py)
    if (!isAuthorized(request, env)) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401, headers });
    }

    if (request.method === "GET" && path === "/subscriptions") {
      const list = await env.SUBSCRIPTIONS.list({ prefix: "sub:" });
      const items = [];
      for (const k of list.keys) {
        const raw = await env.SUBSCRIPTIONS.get(k.name);
        if (raw) {
          try {
            items.push(JSON.parse(raw));
          } catch {}
        }
      }
      return new Response(JSON.stringify({ count: items.length, items }), { headers });
    }

    if (request.method === "DELETE" && path.startsWith("/subscriptions/")) {
      const id = path.slice("/subscriptions/".length);
      if (!id || id.includes("/")) {
        return new Response(JSON.stringify({ error: "Invalid id" }), { status: 400, headers });
      }
      await env.SUBSCRIPTIONS.delete(`sub:${id}`);
      return new Response(JSON.stringify({ ok: true, deleted: id }), { headers });
    }

    return new Response(JSON.stringify({ error: "Not found" }), { status: 404, headers });
  },
};

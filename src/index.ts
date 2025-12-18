function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/health") {
      return json({ ok: true, ts: new Date().toISOString() });
    }

    if (path === "/whoami") {
      const ip =
        request.headers.get("CF-Connecting-IP") ??
        request.headers.get("X-Forwarded-For") ??
        "unknown";

      return json({
        ip,
        user_agent: request.headers.get("User-Agent") ?? "unknown",
        method: request.method,
        ts: new Date().toISOString(),
      });
    }

    if (path === "/headers") {
      return json({ headers: Object.fromEntries(request.headers.entries()) });
    }

    if (path === "/echo") {
      const msg = url.searchParams.get("msg") ?? "";
      return json({ msg, length: msg.length });
    }

    return json({ error: "Not found", path }, 404);
  },
};

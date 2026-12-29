const ROUTES = [
  [/^search$/, () => "/search/multi"],
  [/^anime\/(movie|tv)$/, (t) => `/discover/${t}`],
  [/^trending$/, () => "/trending/all/week"],
  [/^(movie|tv)\/(\d+)$/, (t, id) => `/${t}/${id}`],
  [/^tv\/(\d+)\/season\/(\d+)$/, (id, s) => `/tv/${id}/season/${s}`],
];
const json = (data, status = 200, headers = {}) => Response.json(data, { status, headers });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    if (request.method !== "GET") return json({ error: "GET only" }, 405);

    const path = url.pathname.slice(5);
    const route = ROUTES.find(([re]) => re.test(path));
    if (!route) return json({ error: "not found" }, 404);
    if (!env.TMDB_API_KEY) return json({ error: "TMDB_API_KEY is not set" }, 500);

    const [re, build] = route;
    const api = new URL("https://api.themoviedb.org/3" + build(...path.match(re).slice(1)));
    api.searchParams.set("api_key", env.TMDB_API_KEY);
    if (path.startsWith("anime/")) {
      api.searchParams.set("with_genres", "16"); // animation
      api.searchParams.set("with_original_language", "ja");
      api.searchParams.set("sort_by", "popularity.desc");
    }
    if (path === "search") api.searchParams.set("query", url.searchParams.get("query") || "");
    if (/^(movie|tv)\/\d+$/.test(path)) api.searchParams.set("append_to_response", "videos,watch/providers");

    const res = await fetch(api, { cf: { cacheTtl: 600, cacheEverything: true } });
    if (!res.ok) return json({ error: `TMDB returned ${res.status}` }, res.status);
    return json(await res.json(), 200, { "Cache-Control": "public, max-age=600" });
  },
};

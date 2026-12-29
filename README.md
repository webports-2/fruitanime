# FruitMovies - movies and TV (anime excluded)

## Deploy to the existing fruitanime.js8202878.workers.dev Worker

1. Replace the contents of the GitHub repository connected to your Cloudflare Worker with this project.
2. In Cloudflare, open Workers & Pages -> the fruitanime Worker -> Settings / Builds.
3. Ensure the build root is the folder containing wrangler.toml. Install dependencies, run `npm run build`, then deploy with `npx wrangler deploy`.
4. Add TMDB_API_KEY and PROXY_SECRET as Worker secrets/variables. Keep their values private.
5. Trigger a new deployment and check its build log.

The wrangler.toml Worker name is set to fruitanime to target the existing Worker name. If the project is inside a subfolder in GitHub, set that subfolder as the build root.

## Cloudflare Pages alternative

This project can also be deployed as Pages: use `node scripts/fetch-players.mjs` as the build command and `public` as the output directory, with the required environment variables configured. Pages deployment is separate from the workers.dev Worker deployment.

## Local development

Install dependencies, set TMDB_API_KEY and PROXY_SECRET, then run `npm run dev`.

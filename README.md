# Marketing OS Kit

Static site where visitors answer 4 questions and download a customized `.zip` Marketing OS. 100% client-side, no backend, no email gate.

## Develop
```bash
bun install
bun run dev        # http://localhost:4321
bun run test       # manifest + START_HERE unit tests
bun run build      # static output in dist/
```

## How it works
- **`/content/`** is the single source of truth. Folders map 1:1 to folders in the zip. Anything under a `_`-prefixed folder (`_start-here/`) is a build-time partial and never ships.
- **`src/lib/manifest.ts`** holds the assembly rules (`MODULES`) and the pure `buildManifest(answers, paths)`.
- **`src/lib/start-here.ts`** composes `START_HERE.md` from `content/_start-here/ai-tools/setup-<tool>.md` + `bottlenecks/<id>.md`. Partials can use `{{#if folder}}…{{/if}}` / `{{#if !folder}}…{{/if}}` to mention a folder only when it ships.
- **`src/lib/content-index.ts`** reads `/content` (including dotfiles) at build time; the page embeds it as JSON and `src/lib/zip.ts` zips it in the browser with a lazy-loaded JSZip.

To add a template, drop the file in the right `/content/<module>/` folder, then update the expected lists in `tests/manifest.test.ts` (the tests pin exact manifests on purpose).

## Deploy (Cloudflare)
- `bun run deploy` builds and uploads `dist/` as a static-assets-only Worker (Cloudflare Pages now runs on Workers). Config: `wrangler.jsonc`.
- Live at https://kit.traviszane.com (custom domain set in `wrangler.jsonc`) and https://marketing-os-kit.traviszane.workers.dev.
- `public/_headers` sets a strict CSP and long-cache headers for `/_astro/*`.

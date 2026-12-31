# BMPI OG image service on Cloudflare Pages
The existing Next.js/Vercel implementation is retained as a rollback origin. Dedicated Cloudflare Pages Functions use Cloudflare's official vercel-og API at the same slug URLs, the original gradient/dot/logo JSX, and the same repository-local LXGWWenKaiLite font as a Pages static asset (not a WASM bundle or remote request). The project name is bmpi-og-image. No other production site is part of this migration.

## Build / test / deploy
Use npm ci and run npm run cf:dev; test npm run cf:test -- http://127.0.0.1:8788 (Node and FFmpeg required). Run npm run cf:deploy against the already authorized account. Test https://bmpi-og-image.pages.dev/ before binding or changing the OG hostname.

## Contract and limits
- /TITLE.png and /TITLE.x1.png return 1200×630 PNG; /TITLE.x2.png returns 2400×1260. UTF-8, encoded spaces and slashes are supported. GET and HEAD use identical headers. Root is a service demo.
- Explicitly reject factor != 1/2, malformed UTF-8 and unreasonable title length (>512 Unicode codepoints); non-GET/HEAD returns 405. This prevents hostile allocation. Errors are no-store.
- Cache successful verified images only, keyed by canonical title/factor and renderer version; arbitrary query parameters cannot force duplicate rendering. On-cache-miss full PNG body and dimensions are verified before success and cache write. Original font data is cached in the isolate.
- A new image design should bump the cache key version. Browser/CDN cache-control is 1/7 days.

Rollback: prior to switching, record the existing exact DNS record's name, type, content, proxied status and TTL. Restore that record if production probes fail; no other DNS records or origin settings should change.

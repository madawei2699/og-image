import React from 'react';
import { ImageResponse } from '@cloudflare/pages-plugin-vercel-og/api';

const slogan = 'Build My #Personal_Intelligence #Programming_Insights #Passive_Income';
const PNG_MAGIC = [137,80,78,71,13,10,26,10];
type Env = { ASSETS: { fetch: (request: Request) => Promise<Response> } };
type Context = { request: Request; env: Env; waitUntil: (promise: Promise<unknown>) => void };
let fontPromise: Promise<ArrayBuffer> | undefined;
function loadFont(env: Env, origin: string): Promise<ArrayBuffer> {
  fontPromise ??= (async () => {
    const response = await env.ASSETS.fetch(new Request(new URL('/LXGWWenKaiLite-Regular.ttf', origin)));
    if (!response.ok) throw new Error('Font asset unavailable');
    const data = await response.arrayBuffer();
    if (data.byteLength < 1024 || data.byteLength > 16 * 1024 * 1024) throw new Error('Unexpected font asset size');
    return data;
  })().catch((error) => { fontPromise = undefined; throw error; });
  return fontPromise;
}
const fail = (status: number) => new Response(status === 400 ? 'Invalid image path or dimensions' : 'Failed to generate the image', {
  status, headers: { 'cache-control': 'no-store', 'content-type': 'text/plain; charset=utf-8' }
});

export async function onRequest(context: Context): Promise<Response> {
  const { request, env } = context;
  const url = new URL(request.url);
  if (!url.pathname.endsWith('.png')) return env.ASSETS.fetch(request);
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405, headers: { allow: 'GET, HEAD', 'cache-control': 'no-store' } });
  let path: string;
  try {
    path = decodeURIComponent(url.pathname.slice(1));
  } catch { return fail(400); }
  const match = path.match(/^(.+?)(\.x(\d+))?\.png$/u);
  if (!match) return fail(400);
  const [, title, , resolutionFactor = '1'] = match;
  const factor = Number(resolutionFactor);
  if (![1,2].includes(factor) || [...title].length > 512 || title.includes('\0')) return fail(400);
  const width = 1200 * factor;
  const height = 630 * factor;
  const background = '#FFFFFF';
  const radial = '#e5b751';
  // The URL path is the complete input; query parameters are deliberately not part of the key.
  const keyUrl = new URL('/' + encodeURIComponent(title) + '.x' + factor + '.png', url.origin);
  keyUrl.searchParams.set('__og_version', '2027-01-cf-v1');
  const key = new Request(keyUrl, { method: 'GET' });
  const cache = (caches as CacheStorage & { default: Cache }).default;
  const hit = await cache.match(key);
  if (hit) return request.method === 'HEAD' ? new Response(null, {status: hit.status, headers: hit.headers}) : hit;
  try {
    const fontData = await loadFont(env, url.origin);
    const image = new ImageResponse(
      (
        <div
          style={{
            background: background,
            backgroundImage: `radial-gradient(circle at ${25 * factor}px ${25 * factor}px, ${radial} 2%, transparent 0%), radial-gradient(circle at ${75 * factor}px ${75 * factor}px, ${radial} 2%, transparent 0%)`,
            backgroundSize: `${100 * factor}px ${100 * factor}px`,
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: `${40 * factor}px`,
            fontFamily: 'LXGWWenKaiLite, sans-serif',
          }}
        >
          <svg width={180 * factor} height={180 * factor} xmlns="http://www.w3.org/2000/svg">
            <defs>
              <clipPath id="circleClip">
                <circle cx={90 * factor} cy={90 * factor} r={70 * factor}/>
              </clipPath>
            </defs>
            <g clipPath="url(#circleClip)">
              <path fill="#cc5595" d={`M0,0 h${180 * factor} v${54 * factor} Q${135 * factor} ${36 * factor}, ${90 * factor} ${54 * factor} Q${45 * factor} ${72 * factor}, 0 ${54 * factor} Z`} />
              <path fill="#428bca" d={`M0,${58.5 * factor} Q${45 * factor} ${76.5 * factor}, ${90 * factor} ${58.5 * factor} Q${135 * factor} ${40.5 * factor}, ${180 * factor} ${58.5 * factor} v${85.5 * factor} Q${135 * factor} ${148.5 * factor}, ${126 * factor} ${126 * factor} Q${76.5 * factor} ${144 * factor}, 0 ${144 * factor} Z`} />
              <path fill="white" d={`M0,${130.5 * factor} Q${45 * factor} ${153 * factor}, ${90 * factor} ${130.5 * factor} Q${135 * factor} ${112.5 * factor}, ${180 * factor} ${130.5 * factor} v${18 * factor} H0 Z`} />
              <path fill="#e5b751" d={`M0,${135 * factor} Q${45 * factor} ${157.5 * factor}, ${90 * factor} ${135 * factor} Q${135 * factor} ${117 * factor}, ${180 * factor} ${135 * factor} v${45 * factor} H0 Z`} />
            </g>
          </svg>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              flexGrow: 1,
              width: '100%',
            }}
          >
            <div
              style={{
                fontSize: `${60 * factor}px`,
                fontWeight: 'bold',
                backgroundImage: 'linear-gradient(45deg, #e5b751, #1677b3, #cc5595)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                textAlign: 'center',
                maxWidth: '90%',
                marginBottom: `${30 * factor}px`,
                lineHeight: 1.2,
              }}
            >
              {title}
            </div>
            <div style={{ height: 20 * factor }} />
            <div
              style={{
                fontSize: `${20 * factor}px`,
                backgroundImage: 'linear-gradient(45deg, #e5b751, #1677b3, #cc5595)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                textAlign: 'center',
                maxWidth: '80%',
              }}
            >
              {slogan}
            </div>
          </div>
          <div
            style={{
              fontSize: `${50 * factor}px`,
              fontWeight: 'bold',
              backgroundImage: 'linear-gradient(45deg, #e5b751, #1677b3, #cc5595)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}
          >
            BMPI
          </div>
        </div>
      ),
      {
        width,
        height,
        fonts: [{ name: 'LXGWWenKaiLite', data: fontData, weight: 400, style: 'normal' }],
      }
    );
    // Force streaming renderer completion before exposing success or caching.
    const bytes = await image.arrayBuffer();
    const body = new Uint8Array(bytes);
    if (body.byteLength < 33 || !PNG_MAGIC.every((value, i) => body[i] === value)) throw new Error('Renderer did not return PNG');
    const view = new DataView(bytes);
    if (view.getUint32(16) !== width || view.getUint32(20) !== height) throw new Error('Unexpected PNG dimensions');
    const response = new Response(bytes, {
      status: 200,
      headers: { 'content-type': 'image/png', 'content-length': String(bytes.byteLength),
        'cache-control': 'public, max-age=86400, s-maxage=604800', 'x-content-type-options': 'nosniff' }
    });
    context.waitUntil(cache.put(key, response.clone()).catch(() => {}));
    return request.method === 'HEAD' ? new Response(null, { status: 200, headers: response.headers }) : response;
  } catch (error) {
    console.error('OG rendering failed', error instanceof Error ? error.message : 'Unknown error');
    return fail(500);
  }
}

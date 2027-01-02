import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { createServer } from 'node:net';
import { readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';

const routes = ['/', '/features', '/how-it-works', '/solutions/personal', '/solutions/group', '/solutions/business', '/faq', '/privacy-control', '/company', '/contact', '/privacy-policy', '/terms', '/acceptable-use'];
const authRoutes = ['/login', '/register', '/forgot-password', '/verify-email', '/reset-password'];
const legal = new Set(['/privacy-policy', '/terms', '/acceptable-use']);
const web = fileURLToPath(new URL('../web/', import.meta.url));
const require = createRequire(import.meta.url);
const probe = createServer();
await new Promise((resolve, reject) => { probe.once('error', reject); probe.listen(0, '127.0.0.1', resolve); });
const { port } = probe.address();
await new Promise(resolve => probe.close(resolve));
const origin = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, [require.resolve('next/dist/bin/next'), 'start', '-H', '127.0.0.1', '-p', String(port)], { cwd: web, stdio: ['ignore', 'pipe', 'pipe'] });
let logs = '';
server.stdout.on('data', bytes => { logs += bytes; });
server.stderr.on('data', bytes => { logs += bytes; });
const request = path => fetch(origin + path, { redirect: 'manual', signal: AbortSignal.timeout(10000) });
const extract = (html, tag, attr) => [...html.matchAll(new RegExp(`<${tag}\\b[^>]*\\b${attr}="([^"]+)"[^>]*>`, 'gi'))].map(match => match[1]);
const stripScripts = text => text.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
const decode = str => str.replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"');
const seenTitles = new Set();
const seenDescriptions = new Set();
const documents = new Map();
const assets = new Map();
let maxBytes = 0;
try {
  let ready = false;
  for (let i = 0; i < 50; i++) {
    if (server.exitCode !== null) break;
    try { const response = await request('/robots.txt'); if (response.status === 200) { ready = true; break; } } catch {}
    await sleep(150);
  }
  assert(ready, 'Next start did not become ready: '+logs);
  for (const path of routes) {
    const response = await request(path);
    assert.equal(response.status, 200, path);
    assert.equal(response.headers.get('x-robots-tag'), 'noindex, nofollow', path);
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff', path);
    assert.equal(response.headers.get('x-frame-options'), 'DENY', path);
    assert.match(response.headers.get('content-security-policy') ?? '', /frame-ancestors 'none'/);
    assert.match(response.headers.get('referrer-policy') ?? '', /strict-origin-when-cross-origin/);
    assert.equal(response.headers.get('x-powered-by'), null);
    const raw = await response.text();
    const html = stripScripts(raw);
    const title = html.match(/<title>([^<]+)<\/title>/i)?.[1];
    assert(title && !seenTitles.has(title), `Missing/duplicate title: ${path}`); seenTitles.add(title);
    assert.match(html, /<html[^>]+lang="en"/);
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert(description && !seenDescriptions.has(description), `Missing/duplicate description: ${path}`); seenDescriptions.add(description);
    assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
    assert.match(html, /<meta property="og:image" content="[^"]+"/);
    assert.match(html, /<link[^>]+rel="icon"/);
    assert.equal((html.match(/<h1\b/gi) ?? []).length, 1, path);
    assert.equal((html.match(/<main\b/gi) ?? []).length, 1, path);
    assert.match(html, /<main[^>]+id="main-content"/);
    assert.match(html, /href="#main-content"/);
    assert.doesNotMatch(html, /CircleUp is in development/);
    assert.match(html, /href="\/login"/);
    assert.match(html, /href="\/register"/);
    if (legal.has(path)) assert.match(html, /Not yet in effect/, path);
    const ids = new Set(extract(html, '[a-z][a-z0-9-]*', 'id'));
    const anchors = extract(html, 'a', 'href').map(decode);
    documents.set(path, { ids, anchors });
    for (const img of html.matchAll(/<img\b[^>]*>/gi)) assert.match(img[0], /\balt="[^"]*"/, path);
    const chunks = [...new Set([...extract(raw, 'script', 'src'), ...extract(raw, 'link', 'href')].filter(value => /^\/_next\/static\/.+\.(js|css)$/.test(value)))];
    let compressed = 0;
    for (const url of chunks) {
      if (!assets.has(url)) {
        const name = url.replace(/^\/_next\//, '');
        assets.set(url, gzipSync(await readFile(web + '.next/' + name)).length);
      }
      compressed += assets.get(url);
    }
    // A regression guard, not a Core Web Vitals score. Measures gzip of emitted route JS/CSS.
    assert(compressed > 0 && compressed <= 270000, path+' route asset budget: '+compressed);
    maxBytes = Math.max(maxBytes, compressed);
    console.log(`PASS ${path} — metadata, landmarks, review gates; ${Math.ceil(compressed/1024)} KiB gzip JS/CSS`);
  }
  for (const [path, { anchors }] of documents) for (const href of anchors) {
    if (!href.startsWith('/') && !href.startsWith('#')) continue;
    const target = new URL(href, origin+path);
    if (target.origin !== origin) continue;
    if (authRoutes.includes(target.pathname) && !target.hash) continue;
    assert(documents.has(target.pathname), `Broken route: ${path} -> ${href}`);
    if (target.hash) assert(documents.get(target.pathname).ids.has(decodeURIComponent(target.hash.slice(1))), `Broken anchor: ${path} -> ${href}`);
  }
  for (const path of authRoutes) {
    const response = await request(path);
    assert.equal(response.status, 200, path);
    assert.equal(response.headers.get('referrer-policy'), 'no-referrer', path);
    assert.match(response.headers.get('cache-control') ?? '', /private|no-store/, path);
    assert.equal(response.headers.get('x-robots-tag'), 'noindex, nofollow', path);
    const html = stripScripts(await response.text());
    assert.equal((html.match(/<h1\b/gi) ?? []).length, 1, path);
    assert.match(html, /<main[^>]+id="main-content"/);
    assert.match(html, /href="#main-content"/);
    assert.doesNotMatch(html, /CircleUp is in development/);
    if (path !== '/reset-password') assert.match(html, /<form\b/);
    console.log('PASS '+path+' — authentication route, privacy headers and layout');
  }
  const account = await request('/account');
  assert.equal(account.status, 307);
  assert.equal(account.headers.get('location'), '/login');
  const social = await request('/opengraph-image.jpg'); assert.equal(social.status, 200); assert.match(social.headers.get('content-type') ?? '', /image\/jpeg/);
  const icon = await request('/icon.png'); assert.equal(icon.status, 200); assert.match(icon.headers.get('content-type') ?? '', /image\/png/);
  const robots = await request('/robots.txt'); assert.equal(robots.status, 200); assert.match(await robots.text(), /Disallow: \/(?:\r?\n|$)/i);
  const missing = await request('/circleup-audit-missing-page'); assert.equal(missing.status, 404); assert.match(await missing.text(), /Page not found/);
  const sitemap = await request('/sitemap.xml'); assert.equal(sitemap.status, 404, 'No sitemap until approved canonical domain and launch gate');
  console.log(`PASS all ${routes.length} internal routes and anchors, robots.txt, custom 404, no sitemap until launch; highest asset budget ${Math.ceil(maxBytes/1024)} KiB gzip`);
} finally {
  if (server.exitCode === null) server.kill('SIGTERM');
}

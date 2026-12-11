import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const DATA_DIR = path.join(ROOT, 'data');
const ORIGIN = 'https://71three.com';

const ROUTES = [
  '',
  'latest-work',
  'about',
  'design-development',
  'digital-marketing-services',
  'contact',
  'blog',
  'houston-web-design',
  'services/website-design',
  'services/website-development',
  'services/logo-branding-design-company',
  'services/seo-marketing',
  'services/animated-explainer-videos',
  'services/mobile-applications-development',
  'industries/medical-web-design',
  'industries/real-estate-web-design',
  'industries/ecommerce-web-design',
  'industries/restaurant-web-design',
  'industries/salon-web-design',
  'industries/startup-web-design',
  'portfolio/corporate-catering-concierge',
  'portfolio/rki',
  'portfolio/pro-optix',
  'portfolio/koh-phi-phi'
];

const TRACKING_SRC = [
  'googletagmanager.com',
  'google-analytics.com',
  'google.com/recaptcha',
  'hotjar.com',
  'static.hotjar.com',
  'connect.facebook.net',
  'doubleclick.net',
  'player.vimeo.com',
  'wp-emoji',
  's.w.org'
];

const TRACKING_CODE = [
  'GoogleAnalyticsObject',
  'gtag(',
  'dataLayer',
  '_wpemojiSettings',
  'grecaptcha',
  'web3forms',
  'access_key',
  'hj(',
  '_hjSettings'
];

const assetCache = new Map();
const downloaded = new Set();

function slugOf(route) {
  return route.replace(/^\/+|\/+$/g, '');
}

function vendorName(url) {
  const u = new URL(url);
  const host = u.hostname.split('.').slice(-2).join('.');
  const prefix = host === 'jsdelivr.net' ? 'jsdelivr' : host === 'unpkg.com' ? 'unpkg' : host === 'cloudflare.com' ? 'cdnjs' : host.replace(/\./g, '-');
  const clean = u.pathname.replace(/^\/+/, '').replace(/[^a-zA-Z0-9._-]+/g, '-');
  return `/assets/vendor/${prefix}/${clean}`;
}

function localPathFor(url) {
  let u;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  if (u.hostname.endsWith('digitaloceanspaces.com')) {
    return `/assets/videos/${path.basename(u.pathname)}`;
  }
  if (u.hostname === '71three.com' || u.hostname === 'www.71three.com') {
    const p = decodeURIComponent(u.pathname);
    if (p.startsWith('/assets/')) return p;
    if (p.startsWith('/blog/wp-content/')) return `/assets/blog/wp-content/${p.slice('/blog/wp-content/'.length)}`;
    if (p.startsWith('/blog/wp-includes/')) return `/assets/blog/wp-includes/${p.slice('/blog/wp-includes/'.length)}`;
    if (p === '/' || p === '') return null;
    return `/assets/mirror${p}`;
  }
  if (u.hostname === 'cdnjs.cloudflare.com' || u.hostname === 'cdn.jsdelivr.net' || u.hostname === 'unpkg.com') {
    return vendorName(url);
  }
  if (u.hostname === 'vumbnail.com') {
    return `/assets/images/vimeo-${path.basename(u.pathname, path.extname(u.pathname))}.png`;
  }
  return null;
}

function rewriteUrl(url, base) {
  const hadBase = /BASE_URL/.test(url);
  let raw = url.trim().replace(/BASE_URL/g, '');
  if (hadBase && !raw.startsWith('/')) raw = `/${raw}`;
  if (!raw || raw.startsWith('data:') || raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('tel:')) return raw;
  let abs;
  try {
    abs = new URL(raw, base).toString();
  } catch {
    return raw;
  }
  const local = localPathFor(abs);
  if (!local) return raw;
  if (!assetCache.has(local)) assetCache.set(local, abs);
  return local;
}

function rewriteSrcset(value, base) {
  return value
    .split(',')
    .map((part) => {
      const bits = part.trim().split(/\s+/);
      if (!bits[0]) return part;
      bits[0] = rewriteUrl(bits[0], base);
      return bits.join(' ');
    })
    .join(', ');
}

function rewriteCssUrls(css, base) {
  return css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (m, q, u) => {
    if (u.startsWith('data:') || u.startsWith('#') || u.startsWith('/assets/')) return m;
    const local = rewriteUrl(u, base);
    return `url("${local}")`;
  });
}

function rewriteTextUrls(text, base) {
  return text.replace(/https?:\/\/[^\s"'`)<>\]]+/g, (u) => {
    const local = localPathFor(u);
    if (!local) return u;
    assetCache.set(local, u);
    return local;
  });
}

function sanitizeInline(code, base) {
  let out = code;
  out = out.replace(/https?:\/\/[^\s"'`)<>\]]+/g, (u) => {
    const local = localPathFor(u);
    if (!local) return u;
    assetCache.set(local, u);
    return local;
  });
  return out;
}

function attr(attrs, name) {
  const re = new RegExp(`${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i');
  const m = attrs.match(re);
  if (!m) return null;
  return m[2] ?? m[3] ?? m[4] ?? '';
}

function parseScripts(html, base) {
  const scripts = [];
  const stripped = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (m, attrs, body) => {
    const src = attr(attrs, 'src');
    const type = attr(attrs, 'type');
    if (src) {
      if (TRACKING_SRC.some((t) => src.includes(t))) return '';
      const local = rewriteUrl(src, base);
      scripts.push({ src: local, type: type || null });
      return '';
    }
    if (type && /ld\+json/i.test(type)) return '';
    if (TRACKING_CODE.some((t) => body.includes(t))) return '';
    const code = sanitizeInline(body.trim(), base);
    if (!code) return '';
    scripts.push({ code, type: type || null });
    return '';
  });
  return { scripts, stripped };
}

function sanitizeMarkup(html, base) {
  let out = html;
  out = out.replace(/<iframe\b([^>]*)>([\s\S]*?)<\/iframe>/gi, (m, attrs) => {
    const src = attr(attrs, 'src') || '';
    const style = attr(attrs, 'style') || '';
    const cls = attr(attrs, 'class') || '';
    const id = src.match(/vimeo\.com\/video\/(\d+)/);
    const poster = id ? `/assets/images/vimeo-${id[1]}.png` : '';
    if (poster) assetCache.set(poster, `https://vumbnail.com/${id[1]}.jpg`);
    return `<div class="${cls}" style="${style}${poster ? `;background:url('${poster}') center/cover no-repeat;` : ''}"></div>`;
  });
  out = out.replace(/<input\b[^>]*name=["'](access_key|g-recaptcha-response|botcheck)["'][^>]*>/gi, '');
  out = out.replace(/<form\b([^>]*)>/gi, (m, attrs) => {
    let a = attrs.replace(/\s(action|method)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '');
    if (!/data-local-form/.test(a)) a += ' data-local-form="true"';
    return `<form${a}>`;
  });
  out = out.replace(/\s(src|href|poster|data-src|data-poster)\s*=\s*("([^"]*)"|'([^']*)')/gi, (m, name, _q, dq, sq) => {
    const value = dq ?? sq ?? '';
    if (name.toLowerCase() === 'href' && !/\.(css|js|png|jpe?g|svg|webp|ico|woff2?|mp4|pdf)(\?|$)/i.test(value)) {
      const internal = value.replace(/^https?:\/\/(www\.)?71three\.com(?=\/|$)/i, '');
      return ` ${name}="${internal || '/'}"`;
    }
    return ` ${name}="${rewriteUrl(value, base)}"`;
  });
  out = out.replace(/\s(srcset)\s*=\s*("([^"]*)"|'([^']*)')/gi, (m, name, _q, dq, sq) => {
    return ` ${name}="${rewriteSrcset(dq ?? sq ?? '', base)}"`;
  });
  out = out.replace(/style\s*=\s*"([^"]*)"/gi, (m, css) => `style="${rewriteCssUrls(css, base)}"`);
  out = out.replace(/BASE_URLassets\//g, '/assets/');
  return out;
}

async function fetchText(url, attempt = 0) {
  try {
    const res = await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 replica-generator' } });
    if (!res.ok) throw new Error(`${res.status} ${url}`);
    return await res.text();
  } catch (err) {
    if (attempt < 2) {
      await new Promise((r) => setTimeout(r, 500 * (attempt + 1)));
      return fetchText(url, attempt + 1);
    }
    throw err;
  }
}

async function download(url, local, attempt = 0) {
  if (downloaded.has(local)) return;
  const dest = path.join(PUBLIC_DIR, local);
  try {
    await fs.access(dest);
    downloaded.add(local);
    return;
  } catch {}
  try {
    const res = await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 replica-generator' } });
    if (!res.ok) throw new Error(`${res.status} ${url}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.writeFile(dest, buf);
    downloaded.add(local);
  } catch (err) {
    if (attempt < 2) {
      await new Promise((r) => setTimeout(r, 500 * (attempt + 1)));
      return download(url, local, attempt + 1);
    }
    console.warn(`asset failed: ${url} -> ${err.message}`);
  }
}

async function mapLimit(items, limit, fn) {
  const queue = [...items];
  const workers = new Array(Math.min(limit, queue.length)).fill(0).map(async () => {
    while (queue.length) {
      const item = queue.shift();
      await fn(item);
    }
  });
  await Promise.all(workers);
}

function extractHead(html) {
  const m = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);
  return m ? m[1] : '';
}

function extractBody(html) {
  const m = html.match(/<body\b([^>]*)>([\s\S]*?)<\/body>/i);
  if (m) return { attrs: m[1], inner: m[2] };
  const start = html.search(/<(div|section|header|main|nav|footer)\b/i);
  if (start < 0) return { attrs: '', inner: '' };
  return {
    attrs: '',
    inner: html
      .slice(start)
      .replace(/<\/body>[\s\S]*$/i, '')
      .replace(/<\/html>[\s\S]*$/i, '')
  };
}

function metaContent(head, name) {
  const re = new RegExp(`<meta\\b[^>]*(?:name|property)\\s*=\\s*["']${name}["'][^>]*>`, 'i');
  const tag = head.match(re);
  if (!tag) return null;
  return attr(tag[0], 'content');
}

async function buildPage(route) {
  const url = route ? `${ORIGIN}/${route}` : `${ORIGIN}/`;
  const html = await fetchText(url);
  const head = extractHead(html);
  const body = extractBody(html);

  const styles = [];
  for (const m of head.matchAll(/<link\b([^>]*)>/gi)) {
    const attrs = m[1];
    if (!/rel\s*=\s*["']?stylesheet/i.test(attrs)) continue;
    const href = attr(attrs, 'href');
    if (!href) continue;
    const local = rewriteUrl(href, url);
    if (local && local.startsWith('/assets/')) styles.push(local);
  }

  const headParsed = parseScripts(head, url);
  const bodyParsed = parseScripts(body.inner, url);

  const headStyles = [];
  for (const m of head.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    const css = rewriteCssUrls(m[1], url);
    if (css.trim()) headStyles.push(css);
  }

  const titleMatch = head.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '71Three';
  const description = metaContent(head, 'description');
  const ogImage = metaContent(head, 'og:image');
  const canonical = (head.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i) || [''])[0];
  const canonicalHref = canonical ? attr(canonical, 'href') : null;

  const markup = sanitizeMarkup(bodyParsed.stripped, url);
  const bodyClass = attr(body.attrs, 'class') || '';

  return {
    slug: slugOf(route),
    path: route ? `/${route}` : '/',
    title,
    description,
    canonical: canonicalHref,
    ogImage: ogImage ? rewriteUrl(ogImage, url) : null,
    bodyClass,
    styles: [...new Set(styles)],
    headStyles,
    headScripts: headParsed.scripts,
    scripts: bodyParsed.scripts,
    markup
  };
}

async function main() {
  await fs.mkdir(path.join(DATA_DIR, 'pages'), { recursive: true });
  await fs.mkdir(PUBLIC_DIR, { recursive: true });

  const pages = [];
  for (const route of ROUTES) {
    process.stdout.write(`page ${route || '/'} ... `);
    const page = await buildPage(route);
    pages.push(page);
    console.log(`${page.markup.length} bytes, ${page.scripts.length} scripts`);
  }

  const blogIndex = pages.find((p) => p.slug === 'blog');
  const postLinks = new Set();
  if (blogIndex) {
    for (const m of blogIndex.markup.matchAll(/href="(?:https:\/\/71three\.com)?(\/blog\/[^"#?]+)"/g)) {
      const href = m[1];
      if (/^\/blog\/(page\/|feed|comments|wp-|xmlrpc)/.test(href)) continue;
      if (href === '/blog/') continue;
      postLinks.add(href.replace(/^\/blog\//, '').replace(/\/$/, ''));
    }
  }
  const posts = [...postLinks].sort();
  console.log(`blog posts discovered: ${posts.length}`);

  for (const post of posts) {
    const route = `blog/${post}`;
    process.stdout.write(`page ${route} ... `);
    try {
      const page = await buildPage(route);
      pages.push(page);
      console.log(`${page.markup.length} bytes`);
    } catch (err) {
      console.log(`failed: ${err.message}`);
    }
  }

  for (const page of pages) {
    const file = `${page.slug ? page.slug.replace(/\//g, '__') : 'home'}.json`;
    await fs.writeFile(path.join(DATA_DIR, 'pages', file), JSON.stringify(page));
  }
  await fs.writeFile(
    path.join(DATA_DIR, 'routes.json'),
    JSON.stringify(pages.map((p) => ({ slug: p.slug, path: p.path, title: p.title })), null, 2)
  );

  const assets = [...assetCache.entries()];
  console.log(`assets: ${assets.length}`);
  await mapLimit(assets, 8, async ([local, remote]) => {
    await download(remote, local);
  });

  const cssFiles = assets.filter(([local]) => local.endsWith('.css'));
  for (const [local, remote] of cssFiles) {
    const dest = path.join(PUBLIC_DIR, local);
    let css;
    try {
      css = await fs.readFile(dest, 'utf8');
    } catch {
      continue;
    }
    const rewritten = rewriteCssUrls(css, remote);
    if (rewritten !== css) await fs.writeFile(dest, rewritten);
  }
  const extra = [...assetCache.entries()].filter(([local]) => local.endsWith('.css'));
  if (extra.length) {
    await mapLimit(extra, 8, async ([local, remote]) => download(remote, local));
  }
  await mapLimit([...assetCache.entries()], 8, async ([local, remote]) => download(remote, local));

  const jsFiles = assets.filter(([local]) => local.endsWith('.js'));
  for (const [local, remote] of jsFiles) {
    const dest = path.join(PUBLIC_DIR, local);
    let js;
    try {
      js = await fs.readFile(dest, 'utf8');
    } catch {
      continue;
    }
    const rewritten = rewriteTextUrls(js, remote);
    if (rewritten !== js) await fs.writeFile(dest, rewritten);
  }
  await mapLimit([...assetCache.entries()], 8, async ([local, remote]) => download(remote, local));

  console.log('done');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

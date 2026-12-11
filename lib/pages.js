import fs from 'node:fs';
import path from 'node:path';
import { logoLoaderMarkup } from './logo';

const DATA_DIR = path.join(process.cwd(), 'data');
const cache = new Map();

const LOGO_ALT = { '71three': 'Anythinkmedia', '71Three': 'Anythinkmedia', '71three logo': 'Anythinkmedia logo' };

function withBrandLogo(markup) {
  return markup
    .replace(/<svg class="logoanimation"[\s\S]*?<\/svg>/, logoLoaderMarkup())
    .replace(/<img[^>]*site-logo[^>]*>/g, (tag) =>
      tag.replace(/alt="([^"]*)"/, (match, alt) => `alt="${LOGO_ALT[alt] || alt}"`)
    );
}

export function slugToFile(slug) {
  return slug ? slug.replace(/\//g, '__') : 'home';
}

export function getPage(slug) {
  const key = slug || '';
  if (cache.has(key)) return cache.get(key);
  const file = path.join(DATA_DIR, 'pages', `${slugToFile(key)}.json`);
  if (!fs.existsSync(file)) return null;
  const page = JSON.parse(fs.readFileSync(file, 'utf8'));
  page.markup = withBrandLogo(page.markup);
  cache.set(key, page);
  return page;
}

export function getRoutes() {
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'routes.json'), 'utf8'));
}

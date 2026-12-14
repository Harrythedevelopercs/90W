import fs from 'node:fs';
import path from 'node:path';


const DATA_DIR = path.join(process.cwd(), 'data');
const cache = new Map();

const logo = fs.readFileSync(path.join(process.cwd(), 'public', 'anythink.svg'), 'utf8');
const segments = [
  ['entry-m', 100, 260, 'M84 527 C110 513 240 507 319 511'],
  ['seven-m', 355, 310, 'M327 515 C320 504 295 518 297 526 Q300 533 328 515 C327 531 348 528 372 518 L375 508 L370 525 Q395 501 402 519 Q409 534 430 519'],
  ['seven-line-m', 660, 365, 'M434 507 C418 536 442 530 461 508 C450 558 426 632 418 619 C411 593 455 537 485 518'],
  ['one-m', 1030, 180, 'M504 445 Q485 515 472 579'],
  ['t-m', 1220, 410, 'M539 401 C522 430 492 537 504 526 C518 516 530 499 543 520 Q551 532 562 508 C548 537 588 525 607 518 L610 508 L605 525 Q630 500 637 519 Q644 536 665 518'],
  ['t-line-m', 1640, 300, 'M703 407 C687 436 671 501 656 556 C663 521 689 501 697 507 Q698 516 669 523'],
  ['last-m', 1935, 440, 'M668 522 Q676 529 686 530 ' + Array.from(logo.matchAll(/<path d="([^"]+)"/g), match => match[1]).slice(-3).join(' ')],
  ['exit-m', 2280, 190, 'M420 448 Q494 442 567 450 M564 502 L570 491']
];
const masks = segments.map(([id, delay, duration, path]) =>
  `<path id="${id}" class="mask" fill="none" stroke="white" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" style="animation:strokeOffset ${duration}ms ease-in-out ${delay}ms forwards" d="${path}"/>`
).join('');
const loader = logo.replace(/<svg[^>]*>/, `<svg class="logoanimation" id="Layer_1" viewBox="80 396 864 232" aria-label="Anythink Media"><defs><mask id="signature"><g class="group-mask">${masks}</g></mask></defs><g class="group-origin" mask="url(#signature)">`).replace('</svg>', '</g></svg>');

function withBrandLogo(markup) {
  return markup
    .replace(/<svg class="logoanimation"[\s\S]*?<\/svg>/, loader)
    .replace(/src="\/assets\/images\/site-logo(-white)?\.svg" alt="[^"]*"/g, (_, white) =>
      `src="/anythink.svg" alt="Anythink Media"${white ? ' style="filter:brightness(0) invert(1)"' : ''}`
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

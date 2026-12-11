// Shared helpers & layout for the static site generator.
import { readFileSync } from 'node:fs';
import { site, nav, utilityNav } from './data/site.mjs';

export const images = JSON.parse(readFileSync(new URL('./data/images.json', import.meta.url), 'utf8'));

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const attr = esc;
export const typo = (s = '') =>
  String(s)
    .replace(/ - /g, ' — ')
    .replace(/(^|[\s(])"(\S)/g, '$1«$2')
    .replace(/(\S)"/g, '$1»')
    .replace(/(\s)(в|у|і|й|з|та|до|на|за|від|по|для|не|що|як|а|о|чи)\s/gi, '$1$2 ');

export const fmtDate = (iso) => {
  const months = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${months[m - 1]} ${y}`;
};

// ---------- page context ----------
// Build environment:
//   BASE_PATH    — URL prefix the site is served under (default '/'; GitHub Pages project site: '/romb/').
//                  Only the 404 page needs it: every other page uses relative links.
//   SITE_PREVIEW — '1' for a test copy (e.g. GitHub Pages): pages get noindex so they never compete with romb.company.
export const BASE_PATH = ('/' + (process.env.BASE_PATH || '/').replace(/^\/+|\/+$/g, '') + '/').replace(/\/+/g, '/');
export const PREVIEW = process.env.SITE_PREVIEW === '1';

export function ctx(path) {
  // path like 'projects/parus/' or '' (home) or '404.html'
  const depth = path === '404.html' ? 0 : path.split('/').filter(Boolean).length;
  const abs = path === '404.html';
  const r = abs ? BASE_PATH : '../'.repeat(depth);
  const u = (p = '') => (r + p) || './';
  const asset = (p) => `${r}assets/${p}`;
  return { path, r, u, asset, canonical: site.domain + '/' + (path === 'index.html' ? '' : path) };
}

// ---------- images ----------
export function img(c, orig, { alt = '', sizes = '100vw', cls = '', lazy = true, priority = false, max } = {}) {
  const m = images[orig];
  if (!m) throw new Error('Image not in manifest: ' + orig);
  const ws = max ? m.w.filter((w) => w <= max).concat(m.w.find((w) => w > max) ? [] : []) : m.w;
  const list = ws.length ? ws : [m.w[0]];
  const src = (w) => c.asset(`img/${m.base}-${w}.webp`);
  const mid = list.find((w) => w >= 960) || list[list.length - 1];
  const h = Math.round((m.height * mid) / m.width);
  return `<img src="${src(mid)}" srcset="${list.map((w) => `${src(w)} ${w}w`).join(', ')}" sizes="${sizes}" width="${mid}" height="${h}" alt="${attr(alt)}"${cls ? ` class="${cls}"` : ''}${priority ? ' fetchpriority="high"' : lazy ? ' loading="lazy"' : ''} decoding="async">`;
}
export const imgUrl = (c, orig, w = 1600) => {
  const m = images[orig];
  const best = m.w.filter((x) => x <= w).pop() || m.w[0];
  return c.asset(`img/${m.base}-${best}.webp`);
};
export const imgAbs = (orig, w = 1600) => {
  const m = images[orig];
  const best = m.w.filter((x) => x <= w).pop() || m.w[0];
  return `${site.domain}/assets/img/${m.base}-${best}.webp`;
};

// ---------- icons ----------
const ic = (d, vb = '0 0 24 24', extra = '') => `<svg viewBox="${vb}" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"${extra}>${d}</svg>`;
export const icons = {
  arrow: ic('<path d="M4 12h15M13 6l6 6-6 6"/>', '0 0 24 24', ' class="arrow"'),
  arrowL: ic('<path d="M20 12H5M11 6l-6 6 6 6"/>'),
  arrowR: ic('<path d="M4 12h15M13 6l6 6-6 6"/>'),
  phone: ic('<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" stroke-linejoin="round"/>'),
  mail: ic('<path d="M3 5h18v14H3z"/><path d="M3 6l9 7 9-7"/>'),
  pin: ic('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" stroke-linejoin="round"/><circle cx="12" cy="9.5" r="2.5"/>'),
  clock: ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  close: ic('<path d="M5 5l14 14M19 5L5 19"/>'),
  play: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 3.5v17L21 12z" fill="currentColor"/></svg>',
  diamond: ic('<path d="M12 3l9 9-9 9-9-9z"/><path d="M12 8l4 4-4 4-4-4z" fill="currentColor" stroke="none"/>'),
  building: ic('<path d="M4 21V5l8-2v18M12 21V9l8 2v10M2 21h20M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2"/>'),
  people: ic('<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.3A5 5 0 0 1 21 19"/>'),
  tech: ic('<rect x="3" y="4" width="18" height="12"/><path d="M8 20h8M12 16v4M7 12l3-3 2 2 4-4"/>'),
  cycle: ic('<path d="M20 12a8 8 0 0 1-14.3 4.9M4 12A8 8 0 0 1 18.3 7.1"/><path d="M18.5 3v4.3h-4.3M5.5 21v-4.3h4.3"/>'),
  shield: ic('<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'),
  doc: ic('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>'),
  ext: ic('<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>'),
  arrowUR: ic('<path d="M7 17L17 7M8 7h9v9"/>', '0 0 24 24', ' class="arrow-ur"'),
  chevron: ic('<path d="M6 9l6 6 6-6"/>', '0 0 24 24', ' class="chev"'),
};

// ---------- brand ----------
// Logo mark: two interlocking diamonds — graphite and red — redrawn from the current logo.
export const logoMark = (cls = 'logo__mark') => `<svg class="${cls}" viewBox="0 0 330 370" aria-hidden="true" focusable="false"><g fill="none" stroke-width="15" stroke-linecap="butt" stroke-linejoin="miter">
<path d="M26.5 181.5L10 165 165 10l155 155-155 155L43.5 198.5" stroke="currentColor"/>
<path d="M304.5 197.5L318 210 165 360 15 210 165 58 287.5 180.5" stroke="#E50003"/></g></svg>`;

export const logo = (c, { tag = 'a' } = {}) =>
  `<a class="logo" href="${c.u('')}" aria-label="РОМБ — проектно-будівельна компанія, на головну">${logoMark()}<span class="logo__word"><span class="logo__name">РОМБ</span><span class="logo__sub">Проектно-будівельна<br>компанія</span></span></a>`;

// Decorative outline diamonds (logo motif)
export const diamondsDeco = (cls, { light = false } = {}) =>
  `<svg class="diamonds ${cls}" viewBox="0 0 400 440" aria-hidden="true" focusable="false"><path d="M200 12 388 200 200 388 12 200z" stroke="${light ? 'rgba(255,255,255,.22)' : 'rgba(26,28,31,.14)'}"/><path d="M200 52 384 236 200 420 16 236z" stroke="rgba(229,0,3,.55)"/></svg>`;

// ---------- blocks ----------
export const blocksHtml = (blocks = []) =>
  blocks
    .map((b) => {
      if (b.t === 'p') return `<p>${esc(typo(b.text))}</p>`;
      if (b.t === 'h') return `<h3>${esc(typo(b.text))}</h3>`;
      if (b.t === 'ul') return `<ul>${b.items.map((i) => `<li>${esc(typo(i))}</li>`).join('')}</ul>`;
      return '';
    })
    .join('\n');

export const crumbs = (c, items, { light = false } = {}) => {
  const list = [{ label: 'Головна', href: '' }, ...items];
  return `<nav aria-label="Навігаційний ланцюжок"><ol class="crumbs${light ? ' crumbs--light' : ''}">${list
    .map((it, i) => (i === list.length - 1 ? `<li><span aria-current="page">${esc(it.label)}</span></li>` : `<li><a href="${c.u(it.href)}">${esc(it.label)}</a></li>`))
    .join('')}</ol></nav>`;
};
export const crumbsLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ label: 'Головна', href: '' }, ...items].map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.label, item: `${site.domain}/${it.href}` })),
});

export const pageHero = (c, { eyebrow, title, lead, crumbItems, extra = '', image }) => `
<section class="page-hero${image ? ' page-hero--media' : ''}">
  ${diamondsDeco('page-hero__deco')}
  <div class="container">
    <div class="page-hero__inner">
      <div class="page-hero__head">
        ${crumbs(c, crumbItems)}
        ${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ''}
        <h1 class="h1" data-split>${title}</h1>
      </div>
      ${lead || extra ? `<div class="page-hero__side" data-reveal>${lead ? `<p class="lead">${lead}</p>` : ''}${extra}</div>` : ''}
    </div>
    ${image ? `<div class="page-hero__media" data-reveal="img">${img(c, image.src, { alt: image.alt, sizes: '(max-width: 1400px) 100vw, 1400px', priority: true, lazy: false })}</div>` : ''}
  </div>
</section>`;

// ---------- forms ----------
let formId = 0;
export const field = ({ name, label, type = 'text', required = false, placeholder = '', autocomplete = '', textarea = false, prefix }) => {
  const id = `${prefix || 'f'}-${name}-${++formId}`;
  const common = `id="${id}" name="${name}" class="input"${required ? ' required aria-required="true"' : ''}${placeholder ? ` placeholder="${attr(placeholder)}"` : ''}${autocomplete ? ` autocomplete="${autocomplete}"` : ''}`;
  return `<div class="field"><label for="${id}">${esc(label)}${required ? ' <span class="req" aria-hidden="true">*</span>' : ''}</label>${
    textarea ? `<textarea ${common} rows="4"></textarea>` : `<input type="${type}" ${common}${type === 'tel' ? ' inputmode="tel"' : ''}>`
  }<span class="field__error" aria-live="polite"></span></div>`;
};

export const requestForm = (c, { form = 'request', subject = 'Заявка з сайту', message = true, button = 'Надіслати заявку', id = form } = {}) => `
<form class="form" data-form="${form}" action="${c.r === '/' ? '/' : c.r}${site.formEndpoint}" method="post" data-email="${site.email}">
  <div class="form__fields form">
    <input type="hidden" name="subject" value="${attr(subject)}">
    <input type="hidden" name="form" value="${form}">
    <div class="hp" aria-hidden="true"><label>Website <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <div class="form__row">
      ${field({ name: 'name', label: 'Ім’я', required: true, autocomplete: 'name', placeholder: 'Як до вас звертатися', prefix: id })}
      ${field({ name: 'phone', label: 'Телефон', type: 'tel', required: true, autocomplete: 'tel', placeholder: '+38 0__ ___ __ __', prefix: id })}
    </div>
    ${message ? field({ name: 'message', label: 'Коментар', textarea: true, placeholder: 'Коротко опишіть задачу — об’єкт, терміни, техніку', prefix: id }) : ''}
    <button class="btn" type="submit">${esc(button)} ${icons.arrow}</button>
    <p class="form__note">Надсилаючи форму, ви погоджуєтеся на обробку контактних даних для зв’язку з вами.</p>
  </div>
  <div class="form__status" role="status" aria-live="polite"></div>
</form>`;

// ---------- layout ----------
const orgLd = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  '@id': site.domain + '/#org',
  name: 'Проектно-будівельна компанія «РОМБ»',
  alternateName: 'РОМБ',
  url: site.domain + '/',
  logo: site.domain + '/assets/img/logo.svg',
  foundingDate: '2007',
  email: site.email,
  telephone: ['+380738088881', '+380673132435'],
  address: { '@type': 'PostalAddress', streetAddress: 'вул. Шевченка, 317', addressLocality: 'Львів', postalCode: '79062', addressCountry: 'UA' },
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:30', closes: '17:00' }],
  areaServed: 'Львівська область',
};

// Keep meta descriptions within ~160 chars: cut at a sentence end, else at a word boundary.
export function metaDesc(d = '') {
  d = String(d).replace(/\s+/g, ' ').trim();
  if (d.length <= 160) return d;
  const cut = d.slice(0, 160);
  const s = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  if (s > 90) return cut.slice(0, s + 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:—–-]+$/, '') + '…';
}

export function layout(c, { title, description, active = '', body, ld = [], ogImage, ogType = 'website', bodyClass = '' }) {
  const fullTitle = title.includes('РОМБ') ? title : `${title} | РОМБ`;
  description = metaDesc(description);
  const og = ogImage || `${site.domain}/assets/img/og-default.jpg`;
  const navLinks = nav
    .map((n) => `<li><a href="${c.u(n.href)}"${active === n.key ? ' aria-current="page"' : ''}>${n.label}</a></li>`)
    .join('');
  const utilLinks = utilityNav.map((n) => `<a href="${c.u(n.href)}"${active === n.key ? ' aria-current="page"' : ''}>${n.label}</a>`).join('');
  const lds = [orgLd, ...ld].map((x) => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join('\n');
  return `<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(fullTitle)}</title>
${PREVIEW ? '<meta name="robots" content="noindex, nofollow">\n' : ''}<meta name="description" content="${attr(description)}">
<link rel="canonical" href="${c.canonical}">
<meta name="theme-color" content="#141619">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="РОМБ — проектно-будівельна компанія">
<meta property="og:locale" content="uk_UA">
<meta property="og:title" content="${attr(fullTitle)}">
<meta property="og:description" content="${attr(description)}">
<meta property="og:url" content="${c.canonical}">
<meta property="og:image" content="${og}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${c.asset('img/favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${c.r === '/' ? '/' : c.r}favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="${c.asset('img/apple-touch-icon.png')}">
<link rel="preload" href="${c.asset('fonts/montserrat-cyrillic-wght-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${c.asset('fonts/roboto-cyrillic-wght-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${c.asset('css/main.css')}">
${lds}
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
<a class="skip-link" href="#main">Перейти до змісту</a>
<header class="header" data-header>
  <div class="header__bar">
    ${logo(c)}
    <nav class="nav" aria-label="Головна навігація"><ul>${navLinks}<li class="nav__more"><details class="more">
      <summary>Ще ${icons.chevron}</summary>
      <div class="more__panel"><ul>${utilityNav.map((n) => `<li><a href="${c.u(n.href)}"${active === n.key ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('')}</ul></div>
    </details></li></ul></nav>
    <div class="header__cta">
      <a class="header__phone" href="${site.phones[0].href}" aria-label="Зателефонувати ${site.phones[0].label}">${icons.phone}<span>${site.phones[0].label}</span></a>
      <button class="btn btn--sm" type="button" data-request="" data-title="Зв’язатися з нами">Зв’язатися</button>
      <button class="icon-btn burger" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Відкрити меню"><span></span></button>
    </div>
  </div>
</header>
<div class="mnav" id="mnav">
  <div class="mnav__inner">
    <ul class="mnav__main">${nav.map((n, i) => `<li style="--i:${i}"><a href="${c.u(n.href)}"${active === n.key ? ' aria-current="page"' : ''}><span class="mnav__n">0${i + 1}</span>${n.label}${icons.arrowUR}</a></li>`).join('')}</ul>
    <div class="mnav__sub">${utilLinks}</div>
    <div class="mnav__contacts">
      ${site.phones.map((p) => `<a href="${p.href}">${p.label}</a>`).join('')}
      <a href="mailto:${site.email}">${site.email}</a>
      <span>${site.address.short} · <span style="white-space:nowrap">Пн–Пт 8:30–17:00</span></span>
    </div>
    <button class="btn" type="button" data-request="" data-title="Зв’язатися з нами">Залишити заявку ${icons.arrow}</button>
  </div>
</div>
<main id="main">
${body}
</main>
${footer(c)}
<aside class="mbar" aria-label="Швидкі дії">
  <a class="btn btn--outline" href="${site.phones[0].href}">${icons.phone.replace('<svg', '<svg width="18" height="18"')} Подзвонити</a>
  <button class="btn" type="button" data-request="" data-title="Зв’язатися з нами">Заявка</button>
</aside>
<dialog class="modal" id="request" aria-labelledby="request-title">
  <div class="modal__head">
    <div><h2 class="h3" id="request-title">Залишити заявку</h2><p>Залиште контакти — ми передзвонимо в робочі години.</p><span class="modal__subject" hidden></span></div>
    <button class="modal__close" type="button" data-close aria-label="Закрити">${icons.close}</button>
  </div>
  <div class="modal__body">${requestForm(c, { form: 'modal', id: 'modal' })}</div>
</dialog>
<dialog class="lightbox" id="lightbox" aria-label="Перегляд зображень">
  <div class="lightbox__bar"><span data-count></span><button class="modal__close" type="button" data-close aria-label="Закрити">${icons.close}</button></div>
  <div class="lightbox__stage">
    <button class="lightbox__btn lightbox__prev" type="button" aria-label="Попереднє">${icons.arrowL}</button>
    <img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt="" hidden>
    <video controls playsinline hidden></video>
    <button class="lightbox__btn lightbox__next" type="button" aria-label="Наступне">${icons.arrowR}</button>
  </div>
  <div class="lightbox__caption"></div>
</dialog>
<script src="${c.asset('js/main.js')}" defer></script>
</body>
</html>`;
}

export function footer(c) {
  const link = (href, label) => `<li><a href="${c.u(href)}">${label}</a></li>`;
  return `<footer class="footer on-dark">
  <div class="footer__sheet blueprint">
    <div class="container">
      <div class="footer__top">
        <div class="footer__about">
          ${logo(c)}
          <p>Проектування, будівництво та реконструкція житлових, офісних, торгових, готельних і виробничих будівель. На ринку з 2007 року.</p>
          <button class="btn btn--white btn--sm" type="button" data-request="" data-title="Зв’язатися з нами">Залишити заявку ${icons.arrow}</button>
        </div>
        <div>
          <h2>Компанія</h2>
          <ul>${link('about/', 'Про компанію')}${link('services/', 'Послуги')}${link('projects/', 'Проекти')}${link('documents/', 'Документи та сертифікати')}</ul>
        </div>
        <div>
          <h2>Корисне</h2>
          <ul>${link('rent/', 'Оренда спецтехніки')}${link('news/', 'Новини')}${link('blog/', 'Блог')}${link('careers/', 'Вакансії')}${link('tenders/', 'Тендери')}${link('contacts/', 'Контакти')}</ul>
        </div>
        <div class="footer__contacts">
          <h2>Контакти</h2>
          <ul>
            ${site.phones.map((p) => `<li><a class="big" href="${p.href}">${p.label}</a></li>`).join('')}
            <li><a href="mailto:${site.email}">${site.email}</a></li>
            <li>${site.address.short}</li>
            <li>Пн–Пт: 8:30 – 17:00</li>
          </ul>
        </div>
      </div>
      <div class="footer__word" aria-hidden="true">${logoMark('footer__mark')}<span>РОМБ</span></div>
      <div class="footer__bottom">
        <span>© 2007–<span data-year>2026</span> Проектно-будівельна компанія «РОМБ»</span>
        <span>Поштова адреса: ${site.address.postal}</span>
      </div>
    </div>
  </div>
</footer>`;
}

export const ctaBand = (c, { title = 'Обговоримо ваш проект?', text = 'Розкажіть про задачу — підготуємо пропозицію з проектування, будівництва або оренди техніки.', subject = 'Консультація' } = {}) => `
<section class="cta-band">
  <div class="container">
    <div class="cta-band__box" data-reveal>
      ${diamondsDeco('cta-band__deco', { light: true }).replace('rgba(229,0,3,.55)', 'rgba(255,255,255,.5)')}
      <div class="cta-band__text"><h2 class="cta-band__title">${title}</h2><p>${text}</p></div>
      <div class="btn-row">
        <button class="btn btn--white" type="button" data-request="${attr(subject)}" data-title="Отримати консультацію">Отримати консультацію ${icons.arrow}</button>
        <a class="btn btn--light" href="${site.phones[0].href}">${icons.phone}${site.phones[0].label}</a>
      </div>
    </div>
  </div>
</section>`;

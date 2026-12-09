// 404 page body: a blueprint-style construction site where a tower crane is still lowering the "0" into place.
// Links are absolute (c.u) because the 404 page is served from any URL.
import { site } from '../data/site.mjs';
import { icons } from '../lib.mjs';

const links = [
  ['about/', 'Про компанію'],
  ['services/', 'Послуги'],
  ['projects/', 'Проекти'],
  ['rent/', 'Оренда техніки'],
  ['news/', 'Новини'],
  ['careers/', 'Вакансії'],
  ['contacts/', 'Контакти'],
];

const css = `
.rb404{position:relative;padding-block:clamp(48px,7vw,104px);background:var(--paper);overflow:hidden}
.rb404__grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);gap:clamp(32px,5vw,80px);align-items:center}
.rb404__text .eyebrow{margin-bottom:20px}
.rb404__title{font-size:clamp(2.1rem,1.2rem + 3vw,3.9rem);letter-spacing:-.035em;line-height:1.04;margin:0 0 20px}
.rb404__title span{color:var(--red)}
.rb404__lead{margin:0 0 30px}
.rb404__label{font-family:var(--f-display);font-size:.75rem;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--muted);margin:36px 0 12px}
.rb404 .chip{background:var(--white)}
.rb404 .chip:hover{border-color:var(--red);color:var(--red-700)}
.rb404__phone{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin-top:28px;color:var(--muted)}
.rb404__phone svg{width:20px;height:20px;color:var(--red);flex:none}
.rb404__phone a{font-family:var(--f-display);font-weight:600;color:var(--text);border-bottom:1.5px solid var(--red)}
.rb404__phone a:hover{color:var(--red-700)}
.rb404__art{position:relative;margin:0}
.rb404__sheet{position:relative;background:var(--ink);border-radius:var(--radius);box-shadow:var(--shadow);padding:14px}
.rb404__sheet::before{content:"";position:absolute;inset:8px;border:1px solid rgba(255,255,255,.14);pointer-events:none}
.rb404__sheet svg{width:100%;height:auto}
.rb404__stamp{position:absolute;left:22px;top:22px;display:grid;grid-template-columns:auto auto;font-family:var(--f-display);font-size:.7rem;line-height:1.2;color:var(--on-dark-muted);background:var(--ink-2);border:1px solid rgba(255,255,255,.22)}
.rb404__stamp span,.rb404__stamp b{padding:6px 10px;border-bottom:1px solid rgba(255,255,255,.14)}
.rb404__stamp span{border-right:1px solid rgba(255,255,255,.14);letter-spacing:.08em;text-transform:uppercase}
.rb404__stamp b{color:#fff;font-weight:600}
.rb404__stamp b.red{color:#ff5a5c}
.rb404__stamp :nth-last-child(-n+2){border-bottom:0}
.rb404__load{transform-origin:262px 63px;animation:rb404Sway 5s ease-in-out infinite}
.rb404__drop{animation:rb404Drop 5s ease-in-out infinite}
.rb404__ghost{animation:rb404Blink 2.5s ease-in-out infinite}
.rb404__lamp{animation:rb404Blink 1.4s steps(2,jump-none) infinite}
@keyframes rb404Sway{0%,100%{transform:rotate(-2.2deg)}50%{transform:rotate(2.2deg)}}
@keyframes rb404Drop{0%,100%{transform:translateY(0)}50%{transform:translateY(10px)}}
@keyframes rb404Blink{0%,100%{opacity:1}50%{opacity:.35}}
@media (max-width:960px){
  .rb404__grid{grid-template-columns:1fr}
  .rb404__art{order:-1;max-width:620px;width:100%}
}
@media (max-width:520px){
  .rb404{padding-top:28px}
  .rb404__stamp{display:none}
  .rb404 .btn-row .btn{flex:1 1 100%}
}
@media (prefers-reduced-motion:reduce){
  .rb404 *{animation:none!important}
}`;

// Hand-drawn SVG: blueprint grid, tower crane, two "4" already standing, the "0" still on the hook.
const art = `<svg viewBox="0 0 560 420" aria-hidden="true" focusable="false">
  <defs>
    <pattern id="rb404g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#fff" stroke-opacity=".05"/></pattern>
    <pattern id="rb404G" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M100 0H0V100" fill="none" stroke="#fff" stroke-opacity=".08"/></pattern>
    <pattern id="rb404h" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8" stroke="#adafb2" stroke-opacity=".35" stroke-width="1.4"/></pattern>
  </defs>
  <rect width="560" height="420" fill="url(#rb404g)"/>
  <rect width="560" height="420" fill="url(#rb404G)"/>

  <!-- ground + foundation -->
  <path d="M24 352H536" stroke="#adafb2" stroke-width="1.5"/>
  <rect x="24" y="353" width="512" height="14" fill="url(#rb404h)"/>

  <!-- tower crane -->
  <g fill="none" stroke="#f2f2f0" stroke-width="1.6" stroke-linejoin="round">
    <path d="M462 352V58M490 352V58"/>
    <path d="M462 352L490 324L462 296L490 268L462 240L490 212L462 184L490 156L462 128L490 100L462 72"/>
    <path d="M454 352h44v-8h-44z" fill="#2a2e34"/>
    <path d="M462 44H490L476 12Z"/>
    <path d="M196 44H544M196 58H462M490 58H544"/>
    <path d="M196 44V58M196 58L218 44L240 58L262 44L284 58L306 44L328 58L350 44L372 58L394 44L416 58L438 44L462 58M490 58L508 44L526 58L544 44V58"/>
    <path d="M476 12L210 44M476 12L540 44" stroke-opacity=".6"/>
    <rect x="456" y="62" width="40" height="22" fill="#2a2e34"/>
  </g>
  <rect x="520" y="60" width="22" height="26" fill="#565b63"/>
  <circle class="rb404__lamp" cx="476" cy="10" r="3.5" fill="#e50003"/>
  <path d="M476 66l7 7-7 7-7-7z" fill="none" stroke="#e50003" stroke-width="1.6"/>

  <!-- ghost slot for the missing "0" -->
  <text class="rb404__ghost" x="262" y="346" text-anchor="middle" font-family="Montserrat, Arial, sans-serif" font-weight="700" font-size="150" fill="#e50003" fill-opacity=".08" stroke="#ff5a5c" stroke-width="1.3" stroke-dasharray="5 5">0</text>

  <!-- built "4"s -->
  <g font-family="Montserrat, Arial, sans-serif" font-weight="700" font-size="150" fill="#2a2e34" stroke="#f2f2f0" stroke-width="2" stroke-linejoin="round">
    <text x="138" y="346" text-anchor="middle">4</text>
    <text x="386" y="346" text-anchor="middle">4</text>
  </g>

  <!-- trolley, cable and the hanging "0" -->
  <rect x="250" y="58" width="24" height="10" fill="#adafb2"/>
  <g class="rb404__load">
    <g class="rb404__drop">
      <path d="M258 68V98M266 68V98" stroke="#adafb2" stroke-width="1.2"/>
      <path d="M254 98h16v8h-16z" fill="#e50003"/>
      <path d="M262 106v7c0 6-8 6-8 0" fill="none" stroke="#f2f2f0" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M262 113L226 146M262 113L298 146" stroke="#adafb2" stroke-width="1.2"/>
      <text x="262" y="250" text-anchor="middle" font-family="Montserrat, Arial, sans-serif" font-weight="700" font-size="150" fill="#e50003" stroke="#ff5a5c" stroke-width="1.2">0</text>
    </g>
  </g>

  <!-- dimension line -->
  <g stroke="#adafb2" stroke-width="1" fill="#adafb2">
    <path d="M84 390H440M84 382V398M440 382V398M80 394l8-8M436 394l8-8"/>
    <text x="262" y="384" text-anchor="middle" font-family="Montserrat, Arial, sans-serif" font-size="11" font-weight="600" letter-spacing="2" stroke="none">ОБ’ЄКТ «СТОРІНКА» · 404</text>
  </g>
</svg>`;

export const notFound = (c) => {
  const phone = site.phones[0];
  return `<style>${css}</style>
<section class="rb404" aria-labelledby="rb404-title">
  <div class="container rb404__grid">
    <div class="rb404__text">
      <span class="eyebrow">Помилка 404</span>
      <h1 class="rb404__title" id="rb404-title">Цю сторінку <span>ще не звели</span></h1>
      <p class="lead rb404__lead">За цією адресою поки лише будмайданчик: сторінку перенесли під час оновлення сайту або в посиланні помилка. Кран уже опускає «0» на місце, а ви тим часом перегляньте готові об’єкти.</p>
      <div class="btn-row">
        <a class="btn" href="${c.u('')}">На головну ${icons.arrow}</a>
        <a class="btn btn--outline" href="${c.u('projects/')}">Наші проекти</a>
      </div>
      <p class="rb404__label">Основні розділи</p>
      <nav class="chips" aria-label="Основні розділи сайту">
        ${links.map(([href, label]) => `<a class="chip" href="${c.u(href)}">${label}</a>`).join('\n        ')}
      </nav>
      <p class="rb404__phone">${icons.phone}<span>Обговорити проект:</span> <a href="${phone.href}">${phone.label}</a></p>
    </div>
    <figure class="rb404__art" aria-hidden="true">
      <div class="rb404__sheet">
        ${art}
        <div class="rb404__stamp"><span>Об’єкт</span><b>сторінка</b><span>Стадія</span><b class="red">монтаж «0»</b><span>Аркуш</span><b>404</b></div>
      </div>
    </figure>
  </div>
</section>`;
};

import { site, stats, pillars, partners } from '../data/site.mjs';
import { services, founderQuote, homeSeo, news } from '../data/content.mjs';
import { projects } from '../data/projects.mjs';
import { rentCategories } from '../data/rent.mjs';
import { layout, img, imgAbs, icons, esc, attr, typo, diamondsDeco, requestForm, blocksHtml, fmtDate } from '../lib.mjs';

export const projectCard = (c, p, { cls = '', sizes = '(max-width: 720px) 130vw, (max-width: 1024px) 70vw, 50vw', reveal = true, d = 0 } = {}) => `
<a class="pcard ${cls}" href="${c.u(`projects/${p.slug}/`)}" data-type="${p.type}"${reveal ? ` data-reveal style="--d:${d}s"` : ''}>
  ${img(c, p.cover, { alt: `${p.title}, ${p.city}`, sizes })}
  <span class="pcard__corner" aria-hidden="true"></span>
  <span class="pcard__body">
    <span class="pcard__meta">${esc(p.kind)} · ${esc(p.city)}</span>
    <span class="pcard__title">${esc(p.name)}</span>
    <span class="pcard__more">Детальніше про об’єкт ${icons.arrowR}</span>
  </span>
</a>`;

export const newsCard = (c, n, { href, d = 0, sizes = '(max-width: 720px) 100vw, 33vw' } = {}) => `
<a class="ncard" href="${href}" data-reveal style="--d:${d}s">
  <span class="ncard__img">${img(c, n.cover, { alt: '', sizes })}</span>
  ${n.date ? `<span class="ncard__date"><time datetime="${n.date}">${fmtDate(n.date)}</time></span>` : ''}
  <span class="ncard__title">${esc(typo(n.title))}</span>
  ${n.excerpt ? `<span class="ncard__text">${esc(n.excerpt)}</span>` : ''}
</a>`;

export function home(c) {
  const heroSlides = [
    { p: projects.find((p) => p.slug === 'park-arena'), img: 'photos/photos_5/f/20210923_125549_DSC_4194.jpg' },
    { p: projects.find((p) => p.slug === 'parus-park'), img: projects.find((p) => p.slug === 'parus-park').hero[0] },
    { p: projects.find((p) => p.slug === 'parus-smart'), img: projects.find((p) => p.slug === 'parus-smart').hero[1] },
  ];
  const featured = projects.filter((p) => p.featured && p.featured <= 6);
  const shown = [...featured].sort((a, b) => a.featured - b.featured);
  const svc = [
    ...services.map((s) => ({ n: s.n, title: s.title, text: s.lead, href: `services/#${s.slug}` })),
    { n: '05', title: 'Оренда спецтехніки', text: 'Крани, маніпулятори, екскаватори, самоскиди, бетононасоси — з екіпажем, у Львові та області.', href: 'rent/' },
  ];

  const body = `
<section class="hero" data-hero aria-label="Про компанію">
  <div class="container hero__grid">
    <div class="hero__content">
      <span class="eyebrow">Проектно-будівельна компанія · Львів · з 2007 року</span>
      <h1 class="hero__title">Проектуємо та будуємо будинки, в&nbsp;яких <em>хочеться жити</em></h1>
      <p class="hero__lead">Повний цикл робіт — від передпроектних досліджень і проектної документації до будівництва та здачі об’єкта в експлуатацію. Власна команда, власна техніка, власна відповідальність.</p>
      <div class="btn-row">
        <button class="btn" type="button" data-request="Обговорити проект" data-title="Обговорити проект">Обговорити проект ${icons.arrow}</button>
        <a class="btn btn--light" href="${c.u('projects/')}">Дивитися проекти</a>
      </div>
    </div>
    <div class="hero__media">
      ${diamondsDeco('hero__deco', { light: true })}
      <div class="hero__slides">
        ${heroSlides
          .map(
            (s, i) => `<div class="hero__slide${i === 0 ? ' is-active' : ''}" data-href="${c.u(`projects/${s.p.slug}/`)}" data-title="${attr(s.p.title)}" data-meta="${attr(s.p.city + ' · ' + s.p.kind)}">${img(c, s.img, {
              alt: `${s.p.title}, ${s.p.city}`,
              sizes: '(max-width: 1024px) 100vw, max(55vw, 125vh)',
              priority: i === 0,
              lazy: i !== 0,
            })}</div>`,
          )
          .join('')}
      </div>
      <div class="hero__caption">
        <a href="${c.u(`projects/${heroSlides[0].p.slug}/`)}" data-hero-caption><small>${esc(heroSlides[0].p.city + ' · ' + heroSlides[0].p.kind)}</small><strong>${esc(heroSlides[0].p.title)}</strong></a>
        <div class="hero__dots" role="group" aria-label="Слайди">${heroSlides.map((s, i) => `<button type="button" aria-label="Показати ${attr(s.p.title)}" aria-current="${i === 0}"></button>`).join('')}</div>
      </div>
    </div>
  </div>
  <div class="container">
    <dl class="stats">
      ${stats.map((s, i) => `<div class="stat" data-reveal style="--d:${i * 0.08}s"><dt class="stat__label">${esc(s.label)}</dt><dd class="stat__value">${s.value.replace(' м²', '<span class="unit">м²</span>')}</dd></div>`).join('')}
    </dl>
  </div>
</section>

<section class="section" aria-labelledby="services-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:20px">
        <span class="eyebrow" data-reveal>Що ми робимо</span>
        <h2 class="h2" id="services-title" data-reveal>Повний цикл — від ідеї до введення в експлуатацію</h2>
      </div>
      <p class="lead" data-reveal>Компанія є майстернею з усіх видів проектування та будівництва житлових, офісних, торгово-розважальних, готельних і виробничих будівель. Один підрядник на всіх етапах — менше ризиків і прозора відповідальність.</p>
    </div>
    <div class="rows">
      ${svc
        .map(
          (s, i) => `<a class="row-link" href="${c.u(s.href)}" data-reveal style="--d:${i * 0.05}s">
        <span class="row-link__n">${s.n}</span>
        <span class="row-link__title">${esc(s.title)}</span>
        <span class="row-link__text">${esc(s.text)}</span>
        <span class="row-link__arrow" aria-hidden="true">${icons.arrowR}</span>
      </a>`,
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="projects-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:20px">
        <span class="eyebrow" data-reveal>Проекти</span>
        <h2 class="h2" id="projects-title" data-reveal>Будинки, якими пишається Львів</h2>
      </div>
      <div class="stack" style="--stack:24px" data-reveal>
        <p class="lead">Житлові комплекси, готелі, торгові центри, школа та виробничі будівлі — ${projects.length} об’єктів у Львові та області.</p>
        <a class="link-arrow" href="${c.u('projects/')}">Усі ${projects.length} проектів ${icons.arrowR}</a>
      </div>
    </div>
    <div class="projects-grid">
      ${projectCard(c, shown[0], { cls: 'pcard--wide pcard--tall', sizes: '(max-width: 720px) 100vw, (max-width: 1024px) 100vw, 66vw' })}
      ${shown.slice(1).map((p, i) => projectCard(c, p, { d: (i % 3) * 0.08 })).join('')}
    </div>
  </div>
</section>

<section class="section section--dark blueprint" aria-labelledby="process-title">
  <div class="container">
    <div class="split" style="margin-bottom:clamp(48px,6vw,88px)">
      <div class="stack" style="--stack:22px">
        <span class="eyebrow" data-reveal>Як ми працюємо</span>
        <h2 class="h2" id="process-title" data-reveal>Від креслення до готового будинку</h2>
        <p class="lead" data-reveal>Фахівці компанії ведуть повний супровід об’єкта на всіх стадіях — від збору початкових даних до здачі в експлуатацію. Проектна і кошторисна документація розробляється з використанням новітніх програмних комплексів.</p>
        <div data-reveal><a class="btn btn--light" href="${c.u('services/')}">Детальніше про послуги ${icons.arrow}</a></div>
      </div>
      <div data-reveal>
        <a class="video-teaser" href="${c.asset('video/romb-design.mp4')}" data-lightbox="" data-video="${c.asset('video/romb-design.mp4')}" data-poster="${c.asset('video/romb-design-poster.webp')}" data-caption="Проектування житлового будинку — 3D-візуалізація РОМБ">
          <img src="${c.asset('video/romb-design-poster.webp')}" alt="Кадр 3D-візуалізації проекту житлового будинку" width="854" height="480" loading="lazy">
          <span class="video-teaser__play">${icons.play}</span>
          <span class="video-teaser__label">Відео · 0:30</span>
        </a>
      </div>
    </div>
    <ol class="steps">
      ${services.map((s, i) => `<li class="step" data-reveal style="--d:${i * 0.08}s"><h3>${esc(s.title)}</h3><p>${esc(s.lead)}</p></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section" aria-labelledby="why-title">
  <div class="container">
    <div class="split split--top">
      <div class="stack" style="--stack:28px">
        <span class="eyebrow" data-reveal>Чому РОМБ</span>
        <h2 class="h2 sr-only" id="why-title">Чому обирають РОМБ</h2>
        <figure data-reveal style="margin:0">
          <blockquote class="quote">${esc(founderQuote.text)}</blockquote>
          <figcaption class="quote__by"><span><strong>${esc(founderQuote.author)}</strong><span>${esc(founderQuote.role)}</span></span></figcaption>
        </figure>
        <p class="muted" data-reveal style="max-width:52ch">Професіоналізм і сміливість чесного та відповідального бізнесу. Ми не працюємо з посередниками — тому гарантуємо безпеку угоди та прозоре партнерство.</p>
        <div data-reveal><a class="link-arrow" href="${c.u('about/')}">Про компанію ${icons.arrowR}</a></div>
      </div>
      <div class="pillars">
        ${pillars.map((p, i) => `<div class="pillar" data-reveal style="--d:${i * 0.07}s"><span class="pillar__icon">${[icons.people, icons.tech, icons.cycle, icons.shield][i]}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join('')}
      </div>
    </div>
  </div>
</section>

<section class="section section--tight" aria-label="Група компаній та партнери" style="padding-top:0">
  <div class="container">
    <p class="eyebrow" style="margin-bottom:24px">Група компаній і проекти-партнери</p>
    <ul class="logos">${partners.map((p) => `<li>${img(c, p.src, { alt: p.alt, sizes: '220px' })}</li>`).join('')}</ul>
  </div>
</section>

<section class="section section--dark" aria-labelledby="rent-title">
  <div class="container split">
    <div class="media-frame media-frame--diamond" data-reveal style="color:#fff">
      ${img(c, rentCategories[0].items[3].img, { alt: rentCategories[0].items[3].name, sizes: '(max-width: 1024px) 100vw, 50vw' })}
    </div>
    <div class="stack" style="--stack:22px">
      <span class="eyebrow" data-reveal>Оренда спецтехніки</span>
      <h2 class="h2" id="rent-title" data-reveal>Власний парк техніки — для ваших об’єктів</h2>
      <p class="lead" data-reveal>Довгострокова або короткострокова оренда з кваліфікованим оператором. Оплата погодинно, позмінно або помісячно, доставка у Львові та області.</p>
      <ul class="cat-list" data-reveal>
        ${rentCategories.map((r) => `<li><a href="${c.u(`rent/${r.slug}/`)}">${esc(r.short)} ${icons.arrowR}</a></li>`).join('')}
      </ul>
      <div class="btn-row" data-reveal>
        <a class="btn" href="${c.u('rent/')}">Каталог техніки та ціни ${icons.arrow}</a>
      </div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="news-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:20px">
        <span class="eyebrow" data-reveal>Новини</span>
        <h2 class="h2" id="news-title" data-reveal>Живи разом з Ромбом</h2>
      </div>
      <div class="btn-row" data-reveal style="justify-self:end">
        <a class="link-arrow" href="${c.u('news/')}">Усі новини ${icons.arrowR}</a>
        <a class="link-arrow" href="${c.u('blog/')}" style="margin-left:24px">Блог ${icons.arrowR}</a>
      </div>
    </div>
    <div class="news-grid">${news.slice(0, 3).map((n, i) => newsCard(c, n, { href: c.u(`news/${n.slug}/`), d: i * 0.08 })).join('')}</div>
  </div>
</section>

<section class="section section--dark" id="contact" aria-labelledby="contact-title">
  <div class="container contact-cta">
    <div>
      <span class="eyebrow">Контакти</span>
      <h2 class="h2" id="contact-title" style="margin-top:20px">Розкажіть про ваш проект</h2>
      <p class="lead" style="margin-top:20px">Залиште заявку — ми зв’яжемося з вами, щоб обговорити задачу, терміни та формат співпраці.</p>
      <div class="contact-list">
        <div class="contact-item"><span class="contact-item__label">Телефони</span><span class="contact-item__value">${site.phones.map((p) => `<a href="${p.href}">${p.label}</a>`).join('<br>')}</span></div>
        <div class="contact-item"><span class="contact-item__label">E-mail</span><span class="contact-item__value"><a href="mailto:${site.email}">${site.email}</a></span></div>
        <div class="contact-item"><span class="contact-item__label">Офіс</span><span class="contact-item__value">${site.address.short}<br><span style="font-size:.95rem;color:var(--on-dark-muted)">Пн–Пт: 8:30 – 17:00</span></span></div>
      </div>
    </div>
    <div>${requestForm(c, { form: 'home', subject: 'Заявка з головної сторінки', id: 'home' })}</div>
  </div>
</section>

<section class="section--tight" aria-label="Про компанію детальніше">
  <div class="container">
    <details class="seo-more">
      <summary>${esc(homeSeo.title)}</summary>
      <div class="prose">${blocksHtml(homeSeo.blocks)}</div>
    </details>
  </div>
</section>`;

  return layout(c, {
    title: 'РОМБ — проектування і будівництво у Львові з 2007 року',
    description:
      'Проектно-будівельна компанія «РОМБ»: проектування та будівництво житлових комплексів, готелів, ТРЦ, офісних і виробничих будівель у Львові та області. Оренда спецтехніки. На ринку з 2007 року. ☎ +38 073 808-88-81',
    active: 'home',
    body,
    ogImage: imgAbs(heroSlides[0].img),
  });
}

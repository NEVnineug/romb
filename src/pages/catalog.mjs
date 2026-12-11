import { site } from '../data/site.mjs';
import { projects, projectTypes } from '../data/projects.mjs';
import { rentCategories, rentIntro } from '../data/rent.mjs';
import { news, projectsSeo } from '../data/content.mjs';
import { layout, img, imgUrl, imgAbs, icons, esc, attr, typo, pageHero, crumbs, crumbsLd, requestForm, ctaBand, blocksHtml, fmtDate, images } from '../lib.mjs';
import { projectCard, newsCard } from './home.mjs';

// Full-bleed cover hero (~78vh tall): a wide panorama needs more pixels than 100vw to fill the height.
const heroSizes = (key) => {
  const m = images[key];
  const ratio = m ? m.width / m.height : 1.5;
  return `max(100vw, ${Math.ceil(ratio * 78)}vh)`;
};

// ---------------- Projects list ----------------
export function projectsPage(c) {
  const crumbItems = [{ label: 'Проекти', href: 'projects/' }];
  const count = (k) => (k === 'all' ? projects.length : projects.filter((p) => p.type === k).length);
  const body = `
${pageHero(c, {
  crumbItems,
  eyebrow: 'Портфоліо',
  title: 'Ми будуємо будинки, в яких хочеться жити',
  lead: `${projects.length} об’єктів у Львові та області: житлові комплекси, котеджне містечко, готелі, торгові центри, школа та виробничо-офісні будівлі.`,
})}
<section class="section" style="padding-top:clamp(36px,4vw,56px)">
  <div class="container">
    <div class="filters" data-filters role="group" aria-label="Фільтр проектів">
      ${projectTypes.map((t, i) => `<button class="chip" type="button" data-filter="${t.key}" aria-pressed="${i === 0}">${esc(t.label)} <span class="count">${count(t.key)}</span></button>`).join('')}
    </div>
    <p class="sr-only" data-filter-status aria-live="polite"></p>
    <div class="projects-grid">
      ${projects.map((p, i) => projectCard(c, p, { d: (i % 3) * 0.06 })).join('')}
    </div>
  </div>
</section>
${ctaBand(c, { title: 'Цікавить квартира чи співпраця?', text: 'Підкажемо по наявних об’єктах, з’єднаємо з відділом продажу або обговоримо ваш проект.', subject: 'Проекти: консультація' })}
<section class="section--tight">
  <div class="container"><details class="seo-more"><summary>${esc(projectsSeo.title)}</summary><div class="prose">${blocksHtml(projectsSeo.blocks)}</div></details></div>
</section>`;
  return layout(c, {
    title: 'Проекти — житлові комплекси та комерційні об’єкти у Львові',
    description: 'Портфоліо проектно-будівельної компанії РОМБ: ЖК «Парк Арена», «Парус», «Парус Парк», «Парус Лайф», «Авалон Гарден», «Роял Парк», Waldhausen, готелі, ТРЦ та школа. Нерухомість у Львові від забудовника.',
    active: 'projects',
    body,
    ld: [crumbsLd(crumbItems)],
    ogImage: imgAbs(projects[0].cover),
  });
}

// ---------------- Project detail ----------------
export function projectPage(c, p, i) {
  const crumbItems = [{ label: 'Проекти', href: 'projects/' }, { label: p.title, href: `projects/${p.slug}/` }];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const sales = p.sales ? site.salesOffices[p.sales] : null;
  const sections = [];
  const hasAbout = p.about.length || p.highlights;
  if (hasAbout) sections.push(['about', 'Про об’єкт']);
  if (p.specs) sections.push(['specs', 'Конструктив']);
  if (p.infra.length) sections.push(['infra', 'Інфраструктура']);
  if (p.materials.length) sections.push(['tech', 'Матеріали та технології']);
  sections.push(['gallery', 'Галерея']);
  sections.push(['location', 'Розташування']);
  const mapSrc = `https://www.google.com/maps?q=${p.coords[0]},${p.coords[1]}&z=15&output=embed`;
  const gmaps = `https://www.google.com/maps/search/?api=1&query=${p.coords[0]},${p.coords[1]}`;
  const gallery = p.gallery.filter((g) => images[g]);
  const heroImg = p.hero[0];

  const body = `
<section class="p-hero">
  <div class="p-hero__img">${img(c, heroImg, { alt: `${p.title} — ${p.address}`, sizes: heroSizes(heroImg), priority: true, lazy: false })}</div>
  <div class="container p-hero__inner">
    ${crumbs(c, crumbItems, { light: true })}
    <div style="display:flex;gap:8px;flex-wrap:wrap"><span class="tag tag--red">${esc(p.kind)}</span><span class="tag" style="background:rgba(255,255,255,.14);color:#fff">${esc(p.typeLabel)}</span></div>
    <h1 class="p-hero__title">${esc(p.name)}</h1>
    <div class="p-hero__meta"><span>${icons.pin}${esc(p.address)}</span></div>
  </div>
</section>
<nav class="subnav" aria-label="Розділи сторінки проекту">
  <div class="container"><ul data-spy>${sections.map(([id, label]) => `<li><a href="#${id}">${label}</a></li>`).join('')}</ul></div>
</nav>
<section class="section" style="padding-top:clamp(40px,5vw,72px)">
  <div class="container p-layout">
    <div>
      <p class="lead" style="color:var(--text);font-size:clamp(1.15rem,1rem+.6vw,1.45rem);max-width:none;font-family:var(--f-display);font-weight:500;letter-spacing:-.01em;line-height:1.45" data-reveal>${esc(typo(p.lead))}</p>
      ${hasAbout ? `<div class="p-section" id="about" style="margin-top:48px">
        <h2 class="h3">Про об’єкт</h2>
        ${p.highlights ? `<ul class="highlights">${p.highlights.map((h) => `<li>${icons.diamond}<span>${esc(h)}</span></li>`).join('')}</ul>` : ''}
        ${p.about.length ? `<div class="prose">${blocksHtml(p.about)}</div>` : ''}
      </div>` : ''}
      ${p.specs ? `<div class="p-section" id="specs"><h2 class="h3">Конструктив та оздоблення</h2><div class="prose"><ul>${p.specs.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div></div>` : ''}
      ${p.infra.length ? `<div class="p-section" id="infra"><h2 class="h3">Інфраструктура</h2><div class="prose">${blocksHtml(p.infra)}</div></div>` : ''}
      ${p.materials.length ? `<div class="p-section" id="tech"><h2 class="h3">Матеріали та технології</h2><div class="prose">${blocksHtml(p.materials)}</div></div>` : ''}
      <div class="p-section" id="gallery">
        <h2 class="h3">Галерея <span style="color:var(--subtle);font-weight:500;font-size:.8em">${gallery.length} фото</span></h2>
        <div class="gallery">
          ${gallery
            .map((g, k) => `<a href="${imgUrl(c, g)}" data-lightbox="gallery" data-caption="${attr(`${p.title} — фото ${k + 1}`)}"${k >= 12 ? ' hidden' : ''}>${img(c, g, { alt: `${p.title} — фото ${k + 1}`, sizes: k % 6 === 0 ? '(max-width: 720px) 100vw, 50vw' : '(max-width: 720px) 50vw, 25vw' })}${k === 11 && gallery.length > 12 ? `<span class="gallery__more">+${gallery.length - 12} фото</span>` : ''}</a>`)
            .join('')}
        </div>
      </div>
      <div class="p-section" id="location">
        <h2 class="h3">Розташування</h2>
        <p class="muted" style="margin-bottom:20px">${esc(p.address)}</p>
        <div class="map" data-map="${attr(mapSrc)}" data-title="${attr(p.title)} на карті">
          <div class="map__load"><div style="display:grid;gap:14px;justify-items:center">
            <span style="color:var(--red);width:40px;height:40px;display:block">${icons.pin}</span>
            <div class="btn-row" style="justify-content:center"><button class="btn btn--sm" type="button">Показати карту</button><a class="btn btn--sm btn--outline" href="${gmaps}" target="_blank" rel="noopener">Відкрити в Google Maps</a></div>
          </div></div>
        </div>
      </div>
    </div>
    <aside class="p-aside" aria-label="Ключові характеристики">
      <div class="card">
        <h2 class="eyebrow" style="margin-bottom:18px">Ключові факти</h2>
        <dl class="facts">
          <div><dt>Тип</dt><dd>${esc(p.kind)}</dd></div>
          <div><dt>Адреса</dt><dd>${esc(p.address)}</dd></div>
          ${p.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
        </dl>
      </div>
      ${sales ? `<div class="aside-card">
        <span class="eyebrow">Купівля квартир</span>
        <h2 class="h3">${esc(sales.title)}</h2>
        <p>${esc(sales.address)}<br>${esc(sales.hours)}</p>
        <a class="tel" href="${sales.phone.href}">${sales.phone.label}</a>
        <a href="mailto:${sales.email}" style="color:var(--on-dark-muted)">${sales.email}</a>
        <button class="btn btn--white" type="button" data-request="${attr(p.title)}: консультація щодо квартир" data-title="Консультація щодо ${attr(p.title)}">Отримати консультацію ${icons.arrow}</button>
      </div>` : `<div class="aside-card">
        <span class="eyebrow">Схожий проект?</span>
        <h2 class="h3">Обговоримо вашу задачу</h2>
        <p>Проектування, будівництво чи реконструкція — розкажіть про об’єкт, і ми запропонуємо рішення.</p>
        <button class="btn btn--white" type="button" data-request="Проект на зразок: ${attr(p.title)}" data-title="Обговорити проект">Обговорити проект ${icons.arrow}</button>
        <a class="tel" href="${site.phones[0].href}">${site.phones[0].label}</a>
      </div>`}
    </aside>
  </div>
</section>
<section class="section--tight" style="padding-top:0">
  <div class="container">
    <nav class="pnav" aria-label="Інші проекти">
      <a href="${c.u(`projects/${prev.slug}/`)}"><small>← Попередній проект</small><strong>${esc(prev.name)}</strong></a>
      <a href="${c.u(`projects/${next.slug}/`)}"><small>Наступний проект →</small><strong>${esc(next.name)}</strong></a>
    </nav>
  </div>
</section>
${ctaBand(c, { subject: `Проект: ${p.title}` })}`;
  const ld = [
    crumbsLd(crumbItems),
    {
      '@context': 'https://schema.org',
      '@type': p.type === 'residential' ? 'ApartmentComplex' : 'LandmarksOrHistoricalBuildings',
      name: p.title,
      description: p.lead,
      address: { '@type': 'PostalAddress', streetAddress: p.address, addressCountry: 'UA' },
      geo: { '@type': 'GeoCoordinates', latitude: p.coords[0], longitude: p.coords[1] },
      image: imgAbs(heroImg),
    },
  ];
  const desc = `${p.title} — ${p.lead}`.slice(0, 300);
  return layout(c, {
    title: `${p.title} — ${p.city} | Проекти РОМБ`,
    description: desc.length > 158 ? desc.slice(0, desc.lastIndexOf(' ', 155)) + '…' : desc,
    active: 'projects',
    body,
    ld,
    ogImage: imgAbs(heroImg),
    bodyClass: 'has-overlay',
  });
}

// ---------------- Rent ----------------
const specLines = (specs) => {
  const out = [];
  specs.forEach((s) => (out.length && /:$/.test(out[out.length - 1]) ? (out[out.length - 1] += ' ' + s) : out.push(s)));
  return out.map((s) => s.replace(/\s-\s?/g, ' — ').replace(/^(\S)/, (m) => m.toUpperCase()));
};

export function rentPage(c) {
  const crumbItems = [{ label: 'Оренда техніки', href: 'rent/' }];
  const body = `
${pageHero(c, {
  crumbItems,
  eyebrow: 'Оренда спецтехніки · Львів та область',
  title: 'Спецтехніка в оренду з кваліфікованим оператором',
  lead: esc(rentIntro.lead),
  extra: `<div class="btn-row"><button class="btn" type="button" data-request="Оренда спецтехніки" data-title="Замовити спецтехніку">Замовити техніку ${icons.arrow}</button><a class="btn btn--outline" href="${site.phones[0].href}">${site.phones[0].label}</a></div>`,
})}
<section class="section" aria-labelledby="cats-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:20px"><span class="eyebrow">Каталог</span><h2 class="h2" id="cats-title">Оберіть вид техніки</h2></div>
      <p class="lead">Характеристики, фото та ціни кожної одиниці — у відповідному розділі.</p>
    </div>
    <div class="rent-cats">
      ${rentCategories
        .map(
          (r, i) => `<a class="rcat" href="${c.u(`rent/${r.slug}/`)}" data-reveal style="--d:${(i % 3) * 0.06}s">
        <span class="rcat__img">${img(c, r.cover, { alt: r.items[0].name, sizes: '(max-width: 720px) 100vw, 33vw' })}</span>
        <span class="rcat__body"><span><span class="rcat__title">${esc(r.short)}</span><br><span class="rcat__count">${r.items.length} ${r.items.length === 1 ? 'одиниця' : r.items.length < 5 ? 'одиниці' : 'одиниць'} у каталозі</span></span><span class="rcat__arrow" aria-hidden="true">${icons.arrowR}</span></span>
      </a>`,
        )
        .join('')}
    </div>
  </div>
</section>
<section class="section section--paper" aria-labelledby="benefits-title">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Умови</span><h2 class="h2" id="benefits-title">Оренда вигідніша за купівлю</h2></div>
    <div class="pillars pillars--3" style="background:#fff">
      ${rentIntro.benefits.map((b, i) => `<div class="pillar" data-reveal style="--d:${(i % 3) * 0.06}s"><span class="pillar__icon">${icons.diamond}</span><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p></div>`).join('')}
    </div>
  </div>
</section>
<section class="section section--dark blueprint" aria-labelledby="how-title">
  <div class="container">
    <div class="section-head section-head--split"><div class="stack" style="--stack:20px"><span class="eyebrow">Як замовити</span><h2 class="h2" id="how-title">П’ять кроків до техніки на об’єкті</h2></div><p class="lead">${esc(rentIntro.note)}</p></div>
    <ol class="steps" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">${rentIntro.steps.map((s, i) => `<li class="step" data-reveal style="--d:${i * 0.06}s"><p style="color:var(--on-dark)">${esc(s)}</p></li>`).join('')}</ol>
  </div>
</section>
<section class="section" aria-labelledby="uses-title">
  <div class="container split split--top">
    <div class="stack" style="--stack:20px"><span class="eyebrow">Сфери застосування</span><h2 class="h2" id="uses-title">Де знадобиться спецтехніка</h2><p class="muted">Спецтехніка прискорює та спрощує виконання робіт, дозволяючи дотримуватися встановлених нормативів безпеки.</p></div>
    <ul class="check-list cols-2">${rentIntro.uses.map((u) => `<li>${esc(u)}</li>`).join('')}</ul>
  </div>
</section>
${ctaBand(c, { title: 'Потрібна техніка на об’єкт?', text: 'Підберемо техніку під ваші роботи, розрахуємо вартість і доставку.', subject: 'Оренда спецтехніки' })}`;
  return layout(c, {
    title: 'Оренда спецтехніки у Львові — крани, екскаватори, самоскиди',
    description: 'Оренда спецтехніки у Львові та області від компанії РОМБ: баштові крани, автокрани, маніпулятори, екскаватори, самоскиди, бетононасоси, вишки. З оператором, погодинно, позмінно або помісячно.',
    active: 'rent',
    body,
    ld: [crumbsLd(crumbItems)],
    ogImage: imgAbs(rentCategories[0].cover),
  });
}

export function rentCategoryPage(c, r) {
  const crumbItems = [{ label: 'Оренда техніки', href: 'rent/' }, { label: r.short, href: `rent/${r.slug}/` }];
  // split SEO text: first heading onward is collapsed
  const firstH = r.text.findIndex((b) => b.t === 'h');
  const intro = firstH > 0 ? r.text.slice(0, Math.min(firstH, 2)) : r.text.slice(0, 2);
  const rest = r.text.slice(intro.length);
  const body = `
${pageHero(c, {
  crumbItems,
  eyebrow: 'Оренда спецтехніки',
  title: esc(r.title),
  lead: `${r.items.length} ${r.items.length === 1 ? 'одиниця' : r.items.length < 5 ? 'одиниці' : 'одиниць'} техніки з оператором. Ціни вказані за даними компанії; точну вартість менеджер розрахує з урахуванням терміну, доставки та обсягу робіт.`,
  extra: `<div class="toc-tabs">${rentCategories.map((x) => `<a class="chip" href="${c.u(`rent/${x.slug}/`)}"${x.slug === r.slug ? ' aria-current="page"' : ''}>${esc(x.short)}</a>`).join('')}</div>`,
})}
<section class="section" style="padding-top:clamp(36px,4vw,56px)">
  <div class="container">
    <div class="equip">
      ${r.items
        .map(
          (it, k) => `<article class="eq" data-reveal>
        <a class="eq__img" href="${imgUrl(c, it.img)}" data-lightbox="equip" data-caption="${attr(it.name)}">${img(c, it.img, { alt: it.name, sizes: '(max-width: 720px) 100vw, 340px' })}</a>
        <div>
          <h2 class="h3 eq__title">${esc(it.name)}</h2>
          <ul class="eq__specs">${specLines(it.specs).map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
        </div>
        <div class="eq__price">
          <dl>${it.prices.map((pr, j) => `<div${j === 0 ? ' class="is-main"' : pr.label === 'Примітка' || pr.value.length > 28 ? ' class="is-note"' : ''}><dt>${esc(pr.label)}</dt><dd>${esc(pr.value)}</dd></div>`).join('')}</dl>
          <button class="btn btn--block" type="button" data-request="${attr(it.name)} — замовити оренду" data-title="Замовити оренду">Замовити ${icons.arrow}</button>
        </div>
      </article>`,
        )
        .join('')}
    </div>
  </div>
</section>
<section class="section section--paper" aria-labelledby="about-rent">
  <div class="container split split--top">
    <div class="stack" style="--stack:20px">
      <span class="eyebrow">Про послугу</span>
      <h2 class="h2" id="about-rent">${esc(r.short)} в оренду від РОМБ</h2>
      <div class="btn-row"><button class="btn" type="button" data-request="${attr(r.title)}" data-title="Замовити оренду">Залишити заявку ${icons.arrow}</button></div>
      <p class="muted">Або телефонуйте: <a href="${site.phones[0].href}"><strong>${site.phones[0].label}</strong></a>, <a href="${site.phones[1].href}"><strong>${site.phones[1].label}</strong></a></p>
    </div>
    <div>
      <div class="prose">${blocksHtml(intro)}</div>
      ${rest.length ? `<details class="seo-more" style="margin-top:24px"><summary>Читати повністю</summary><div class="prose" style="color:#2a2d31;font-size:1rem">${blocksHtml(rest).replace(/<h3>/g, '<h3 style="font-size:1.2rem">')}</div></details>` : ''}
    </div>
  </div>
</section>
<section class="section section--tight" aria-label="Інші види техніки">
  <div class="container">
    <h2 class="eyebrow" style="margin-bottom:20px">Інші види техніки</h2>
    <ul class="cat-list">${rentCategories.filter((x) => x.slug !== r.slug).map((x) => `<li><a href="${c.u(`rent/${x.slug}/`)}">${esc(x.short)} ${icons.arrowR}</a></li>`).join('')}</ul>
  </div>
</section>`;
  const ld = [
    crumbsLd(crumbItems),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: r.title,
      provider: { '@id': site.domain + '/#org' },
      areaServed: 'Львів та Львівська область',
    },
  ];
  return layout(c, {
    title: `${r.title} у Львові — ціни`,
    description: (r.metaDesc && r.metaDesc.length > 50 ? r.metaDesc : `${r.title} у Львові та області від компанії РОМБ. Техніка з оператором, характеристики та ціни.`).slice(0, 300),
    active: 'rent',
    body,
    ld,
    ogImage: imgAbs(r.cover),
  });
}

// ---------------- News ----------------
// cover: the article's cover image — the same photo inline is dropped (it is already shown above the text)
const articleImg = (c, html, base, cover = '', title = '') => {
  let n = 0;
  return html.replace(/<img[^>]*(?:data-orig|src)="([^"]+)"[^>]*>/g, (m, src) => {
    const key = src.startsWith('files/') ? src : base + src.split('/').pop();
    if (!images[key]) return '';
    if (cover && key.split('/').pop() === cover.split('/').pop()) return '';
    const altM = m.match(/alt="([^"]*)"/);
    const alt = (altM && altM[1].trim()) || (title ? `${title} — фото ${++n}` : '');
    return `<a href="${imgUrl(c, key)}" data-lightbox="article" data-caption="${attr(alt)}" class="figure">${img(c, key, { alt, sizes: '(max-width: 1024px) 100vw, 760px' })}</a>`;
  }).replace(/<p>\s*<\/p>|<figure>\s*(?:<figcaption>[^<]*<\/figcaption>)?\s*<\/figure>/g, '');
};

export function newsPage(c) {
  const crumbItems = [{ label: 'Новини', href: 'news/' }];
  const [first, ...rest] = news;
  const body = `
${pageHero(c, {
  crumbItems,
  eyebrow: 'Новини',
  title: 'Живи разом з Ромбом',
  lead: 'Події компанії, нові проекти та відзнаки.',
  extra: `<div class="toc-tabs"><a class="chip" href="${c.u('news/')}" aria-current="page">Новини компанії</a><a class="chip" href="${c.u('blog/')}">Блог: корисні статті</a></div>`,
})}
<section class="section" style="padding-top:clamp(40px,5vw,72px)">
  <div class="container" style="display:grid;gap:clamp(48px,6vw,80px)">
    <a class="ncard ncard--row" href="${c.u(`news/${first.slug}/`)}" data-reveal>
      <span class="ncard__img" style="aspect-ratio:16/10">${img(c, first.cover, { alt: first.title, sizes: '(max-width: 720px) 100vw, 50vw' })}</span>
      <span style="display:grid;gap:16px"><span class="ncard__date"><time datetime="${first.date}">${fmtDate(first.date)}</time></span><span class="ncard__title" style="font-size:clamp(1.5rem,1.1rem+1.4vw,2.4rem);line-height:1.15">${esc(first.title)}</span><span class="ncard__text">${esc(first.excerpt)}</span><span class="link-arrow" style="justify-self:start">Читати статтю ${icons.arrowR}</span></span>
    </a>
    <div class="news-grid">${rest.map((n, i) => newsCard(c, n, { href: c.u(`news/${n.slug}/`), d: i * 0.08 })).join('')}</div>
  </div>
</section>
<section class="section section--paper">
  <div class="container">
    <div class="section-head section-head--split"><div class="stack" style="--stack:20px"><span class="eyebrow">Блог</span><h2 class="h2">Корисні статті про будівництво</h2></div><a class="link-arrow" href="${c.u('blog/')}" style="justify-self:end">Усі статті ${icons.arrowR}</a></div>
    <div class="news-grid">${blogCards(c, 3)}</div>
  </div>
</section>`;
  return layout(c, {
    title: 'Новини компанії РОМБ',
    description: 'Новини проектно-будівельної компанії РОМБ: нові проекти, нагороди та події групи компаній.',
    active: 'news',
    body,
    ld: [crumbsLd(crumbItems)],
  });
}

export function newsItemPage(c, n) {
  const crumbItems = [{ label: 'Новини', href: 'news/' }, { label: n.title, href: `news/${n.slug}/` }];
  const html = articleImg(c, n.html, 'files/', n.cover, n.title);
  return articleLayout(c, {
    crumbItems,
    kicker: `<time datetime="${n.date}">${fmtDate(n.date)}</time>`,
    title: n.title,
    sub: n.excerpt,
    cover: n.cover,
    html,
    active: 'news',
    description: n.excerpt,
    related: news.filter((x) => x.slug !== n.slug).slice(0, 3).map((x) => ({ ...x, href: c.u(`news/${x.slug}/`) })),
    relatedTitle: 'Інші новини',
    date: n.date,
  });
}

// ---------------- Blog ----------------
import { readFileSync } from 'node:fs';
export const articles = JSON.parse(readFileSync(new URL('../data/articles.json', import.meta.url), 'utf8')).map((a) => ({
  ...a,
  newSlug: a.slug.replace(/^news-/, '').replace(/-ua$/, ''),
}));
function blogCards(c, limit = articles.length) {
  return articles
    .slice(0, limit)
    .map((a, i) => newsCard(c, { title: a.list_title, cover: a.cover, excerpt: a.subtitle !== a.list_title ? a.subtitle : '' }, { href: c.u(`blog/${a.newSlug}/`), d: (i % 3) * 0.06 }))
    .join('');
}

export function blogPage(c) {
  const crumbItems = [{ label: 'Блог', href: 'blog/' }];
  const body = `
${pageHero(c, {
  crumbItems,
  eyebrow: 'Блог',
  title: 'Корисні статті про будівництво та нерухомість',
  lead: `${articles.length} статей: проектування, матеріали, технології будівництва, купівля житла та ремонт.`,
  extra: `<div class="toc-tabs"><a class="chip" href="${c.u('news/')}">Новини компанії</a><a class="chip" href="${c.u('blog/')}" aria-current="page">Блог: корисні статті</a></div>`,
})}
<section class="section" style="padding-top:clamp(40px,5vw,72px)">
  <div class="container"><div class="blog-grid">${blogCards(c)}</div></div>
</section>
${ctaBand(c)}`;
  return layout(c, {
    title: 'Блог про будівництво та нерухомість',
    description: 'Блог компанії РОМБ: проектування будинків, фундаменти, утеплення, газобетон, монолітне та каркасне будівництво, вибір надійного забудовника, купівля квартири в новобудові.',
    active: 'blog',
    body,
    ld: [crumbsLd(crumbItems)],
  });
}

export function blogItemPage(c, a) {
  const crumbItems = [{ label: 'Блог', href: 'blog/' }, { label: a.list_title, href: `blog/${a.newSlug}/` }];
  let html = a.body.replace(/src="\/assets\/img\/blog\/([^"]+)"/g, 'data-orig="files/$1"');
  html = articleImg(c, html, 'files/', a.cover, a.list_title);
  // YouTube embeds → responsive, lazy, privacy-enhanced, titled
  let vid = 0;
  html = html.replace(/(?:<center>)?\s*<iframe[^>]*src="https?:\/\/www\.youtube(?:-nocookie)?\.com\/embed\/([\w-]+)[^"]*"[^>]*><\/iframe>\s*(?:<\/center>)?/g, (m, id) =>
    `<div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${attr(`Відео ${++vid} до статті «${a.list_title}»`)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`);
  // old cross-links between articles (../news-<slug>-ua) → new blog URLs
  html = html.replace(/href="(?:\.\.\/|\/)?(news-[^"]+?-ua)"/g, (m, old) => {
    const t = articles.find((x) => x.slug === old);
    return t ? `href="${c.u(`blog/${t.newSlug}/`)}"` : m;
  });
  // drop images wrapped in <p> → keep figure links
  html = html.replace(/<p>\s*(<a [^>]*class="figure"[\s\S]*?<\/a>)\s*<\/p>/g, '$1');
  const idx = articles.indexOf(a);
  const related = [1, 2, 3].map((k) => articles[(idx + k) % articles.length]).map((x) => ({ title: x.list_title, cover: x.cover, href: c.u(`blog/${x.newSlug}/`) }));
  return articleLayout(c, {
    crumbItems,
    kicker: 'Блог',
    title: a.title,
    sub: a.subtitle !== a.title ? a.subtitle : '',
    cover: a.cover,
    html,
    active: 'blog',
    description: (a.meta_desc || '').trim().length > 60 ? a.meta_desc : `${a.subtitle}. ${a.body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}`,
    related,
    relatedTitle: 'Читайте також',
  });
}

function articleLayout(c, { crumbItems, kicker, title, sub, cover, html, active, description, related, relatedTitle, date }) {
  // build TOC from h2
  const toc = [];
  let n = 0;
  html = html.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g, (m, attrs, inner) => {
    const idm = attrs.match(/id="([^"]+)"/);
    const id = idm ? idm[1] : `s${++n}`;
    toc.push({ id, text: inner.replace(/<[^>]+>/g, '').trim() });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  const body = `
<header class="article-head">
  <div class="container"><div class="article-head__inner">
    ${crumbs(c, crumbItems)}
    <span class="eyebrow">${kicker}</span>
    <h1 class="h1" style="font-size:clamp(2rem,1.2rem+3vw,3.8rem)">${esc(typo(title))}</h1>
    ${sub ? `<p class="lead">${esc(sub)}</p>` : ''}
  </div></div>
</header>
<div class="container"><div class="article-cover">${img(c, cover, { alt: title, sizes: '100vw', priority: true, lazy: false })}</div></div>
<section class="section" style="padding-top:clamp(40px,5vw,72px)">
  <div class="container article-layout">
    <article class="prose">${html}</article>
    <aside class="toc">
      ${toc.length > 1 ? `<div><p class="toc__title">Зміст статті</p><nav data-spy aria-label="Зміст статті" style="margin-top:12px">${toc.map((t) => `<a href="#${t.id}">${t.text}</a>`).join('')}</nav></div>` : ''}
      <div class="aside-card">
        <span class="eyebrow">РОМБ</span>
        <h2 class="h3">Проектуємо і будуємо з 2007 року</h2>
        <p>Отримайте консультацію щодо проектування, будівництва чи реконструкції.</p>
        <button class="btn btn--white" type="button" data-request="Консультація (зі статті)" data-title="Отримати консультацію">Консультація ${icons.arrow}</button>
      </div>
    </aside>
  </div>
</section>
<section class="section section--paper">
  <div class="container">
    <div class="section-head section-head--split"><h2 class="h2">${relatedTitle}</h2><a class="link-arrow" href="${c.u(active === 'news' ? 'news/' : 'blog/')}" style="justify-self:end">${active === 'news' ? 'Усі новини' : 'Усі статті'} ${icons.arrowR}</a></div>
    <div class="news-grid">${related.map((r, i) => newsCard(c, r, { href: r.href, d: i * 0.06 })).join('')}</div>
  </div>
</section>`;
  const ld = [
    crumbsLd(crumbItems),
    {
      '@context': 'https://schema.org',
      '@type': active === 'news' ? 'NewsArticle' : 'Article',
      headline: title,
      image: imgAbs(cover),
      ...(date ? { datePublished: date } : {}),
      publisher: { '@id': site.domain + '/#org' },
      author: { '@type': 'Organization', name: 'РОМБ' },
    },
  ];
  return layout(c, { title, description: (description || title).slice(0, 300), active, body, ld, ogImage: imgAbs(cover), ogType: 'article' });
}

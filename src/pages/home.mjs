import { site, stats, pillars, partners } from '../data/site.mjs';
import { services, founderQuote, homeSeo, news } from '../data/content.mjs';
import { projects } from '../data/projects.mjs';
import { rentCategories } from '../data/rent.mjs';
import { layout, img, imgAbs, icons, esc, attr, typo, diamondsDeco, requestForm, blocksHtml, fmtDate } from '../lib.mjs';

export const projectCard = (c, p, { cls = '', sizes = '(max-width: 720px) 130vw, (max-width: 1024px) 70vw, 50vw', reveal = true, d = 0 } = {}) => `
<a class="pcard ${cls}" href="${c.u(`projects/${p.slug}/`)}" data-type="${p.type}"${reveal ? ` data-reveal style="--d:${d}s"` : ''}>
  ${img(c, p.cover, { alt: `${p.title}, ${p.city}`, sizes })}
  <span class="pcard__meta">${esc(p.kind)} · ${esc(p.city)}</span>
  <span class="pcard__body">
    <span class="pcard__title">${esc(p.name)}</span>
    <span class="pcard__more">Детальніше про об’єкт</span>
  </span>
  <span class="pcard__corner" aria-hidden="true">${icons.arrowUR}</span>
</a>`;

export const newsCard = (c, n, { href, d = 0, sizes = '(max-width: 720px) 100vw, 33vw' } = {}) => `
<a class="ncard" href="${href}" data-reveal style="--d:${d}s">
  <span class="ncard__img">${img(c, n.cover, { alt: '', sizes })}${n.date ? `<span class="ncard__date"><time datetime="${n.date}">${fmtDate(n.date)}</time></span>` : ''}</span>
  <span class="ncard__title">${esc(typo(n.title))}</span>
  ${n.excerpt ? `<span class="ncard__text">${esc(n.excerpt)}</span>` : ''}
  <span class="ncard__more">Читати ${icons.arrowR}</span>
</a>`;

const marquee = (items, cls = '') => {
  const row = (hidden) => `<ul class="marquee__row"${hidden ? ' aria-hidden="true"' : ''}>${items.map((t) => `<li>${t}</li>`).join('')}</ul>`;
  return `<div class="marquee ${cls}"><div class="marquee__track">${row(false)}${row(true)}</div></div>`;
};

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

  const parkArena = projects.find((p) => p.slug === 'park-arena');
  const statImg = heroSlides[0].img;
  const statTile = (st, i) => {
    const m = st.value.match(/^([\d\s]+)(.*)$/);
    const num = m ? m[1].trim() : st.value;
    const suffix = m ? m[2].trim() : '';
    const counter = i === 0 ? num : `<span data-countup="${num.replace(/\s/g, '')}">${num}</span>`;
    const val = `${counter}${suffix === 'м²' ? '<span class="unit">м²</span>' : suffix ? `<span class="plus">${suffix}</span>` : ''}`;
    if (i === 3) return `<li class="sb sb--img" data-reveal style="--d:.24s"><a href="${c.u(`projects/${parkArena.slug}/`)}">${img(c, statImg, { alt: '', sizes: '(max-width: 720px) 100vw, 40vw' })}<strong class="sb__value">${val}</strong><span class="sb__label">${esc(st.label)}</span><span class="sb__go" aria-hidden="true">${icons.arrowUR}</span></a></li>`;
    return `<li class="sb${i === 0 ? ' sb--red' : ''}" data-reveal style="--d:${i * 0.08}s"><strong class="sb__value">${val}</strong><span class="sb__label">${esc(st.label)}</span></li>`;
  };

  const body = `
<section class="hero" data-hero aria-label="Про компанію">
  <div class="hero__slides" data-parallax>
    ${heroSlides
      .map(
        (s, i) => `<div class="hero__slide${i === 0 ? ' is-active' : ''}" data-href="${c.u(`projects/${s.p.slug}/`)}" data-title="${attr(s.p.title)}" data-meta="${attr(s.p.city + ' · ' + s.p.kind)}">${img(c, s.img, {
          alt: `${s.p.title}, ${s.p.city}`,
          sizes: 'max(100vw, 150vh)',
          priority: i === 0,
          lazy: i !== 0,
        })}</div>`,
      )
      .join('')}
  </div>
  <div class="container hero__inner">
    <div class="hero__content">
      <span class="eyebrow">Проектно-будівельна компанія · Львів · з 2007 року</span>
      <h1 class="hero__title" data-split>Проектуємо та будуємо будинки, в&nbsp;яких <em>хочеться жити</em></h1>
      <div class="hero__bottom">
        <p class="hero__lead">Повний цикл робіт — від передпроектних досліджень і проектної документації до будівництва та здачі об’єкта в експлуатацію. Власна команда, власна техніка, власна відповідальність.</p>
        <div class="btn-row">
          <button class="btn" type="button" data-request="Обговорити проект" data-title="Обговорити проект">Обговорити проект ${icons.arrow}</button>
          <a class="btn btn--glass" href="${c.u('projects/')}">Дивитися проекти</a>
        </div>
      </div>
    </div>
    <div class="hero__aside">
      <a class="hero__card" href="${c.u(`projects/${heroSlides[0].p.slug}/`)}" data-hero-caption><small>${esc(heroSlides[0].p.city + ' · ' + heroSlides[0].p.kind)}</small><strong>${esc(heroSlides[0].p.title)}</strong><span class="hero__card-go" aria-hidden="true">${icons.arrowUR}</span></a>
      <div class="hero__controls">
        <span class="hero__count" aria-hidden="true"><b data-hero-index>01</b> / 0${heroSlides.length}</span>
        <div class="hero__dots" role="group" aria-label="Слайди">${heroSlides.map((s, i) => `<button type="button" aria-label="Показати ${attr(s.p.title)}" aria-current="${i === 0}"><i></i></button>`).join('')}</div>
      </div>
    </div>
  </div>
  <a class="hero__scroll" href="#intro" aria-label="Гортати до змісту"><span></span></a>
</section>

<section class="section intro" id="intro" aria-labelledby="intro-title">
  <div class="container">
    <div class="intro__head">
      <span class="eyebrow" data-reveal>Про компанію</span>
      <h2 class="sr-only" id="intro-title">Компанія РОМБ коротко</h2>
      <p class="statement" data-highlight>Компанія є майстернею з усіх видів проектування та будівництва житлових, офісних, торгово-розважальних, готельних і виробничих будівель. Один підрядник на всіх етапах — менше ризиків і прозора відповідальність.</p>
    </div>
    <ul class="stats-bento">${stats.map(statTile).join('')}</ul>
  </div>
</section>

${marquee(['Проектування', 'Будівництво', 'Реконструкція', 'Здача в експлуатацію', 'Оренда спецтехніки', 'Львів та область'].map((t) => `<span>${t}</span>${icons.diamond}`))}

<section class="section" aria-labelledby="services-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:20px">
        <span class="eyebrow" data-reveal>Що ми робимо</span>
        <h2 class="h2" id="services-title" data-split>Повний цикл — від ідеї до введення в експлуатацію</h2>
      </div>
      <div class="stack" style="--stack:24px" data-reveal>
        <p class="lead">Ведемо об’єкт на всіх стадіях — від збору початкових даних до здачі в експлуатацію.</p>
        <a class="link-arrow" href="${c.u('services/')}">Усі послуги ${icons.arrowR}</a>
      </div>
    </div>
    <div class="rows">
      ${svc
        .map(
          (s, i) => `<a class="row-link" href="${c.u(s.href)}" data-reveal style="--d:${i * 0.05}s">
        <span class="row-link__n">${s.n}</span>
        <span class="row-link__title">${esc(s.title)}</span>
        <span class="row-link__text">${esc(s.text)}</span>
        <span class="row-link__arrow" aria-hidden="true">${icons.arrowUR}</span>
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
        <h2 class="h2" id="projects-title" data-split>Будинки, якими пишається Львів</h2>
      </div>
      <div class="stack" style="--stack:24px" data-reveal>
        <p class="lead">Житлові комплекси, готелі, торгові центри, школа та виробничі будівлі — ${projects.length} об’єктів у Львові та області.</p>
        <a class="link-arrow" href="${c.u('projects/')}">Усі ${projects.length} проектів ${icons.arrowR}</a>
      </div>
    </div>
    <div class="projects-grid projects-grid--bento">
      ${shown.map((p, i) => projectCard(c, p, { cls: i === 0 ? 'pcard--feature' : '', d: (i % 3) * 0.08, sizes: i === 0 ? '(max-width: 720px) 130vw, 70vw' : undefined })).join('')}
    </div>
  </div>
</section>

<section class="section section--dark blueprint" aria-labelledby="process-title">
  <div class="container">
    <div class="split" style="margin-bottom:clamp(48px,6vw,88px)">
      <div class="stack" style="--stack:22px">
        <span class="eyebrow" data-reveal>Як ми працюємо</span>
        <h2 class="h2" id="process-title" data-split>Від креслення до готового будинку</h2>
        <p class="lead" data-reveal>Фахівці компанії ведуть повний супровід об’єкта на всіх стадіях — від збору початкових даних до здачі в експлуатацію. Проектна і кошторисна документація розробляється з використанням новітніх програмних комплексів.</p>
        <div data-reveal><a class="btn btn--light" href="${c.u('services/')}">Детальніше про послуги ${icons.arrow}</a></div>
      </div>
      <div data-reveal="img">
        <a class="video-teaser" href="${c.asset('video/romb-design.mp4')}" data-lightbox="" data-video="${c.asset('video/romb-design.mp4')}" data-poster="${c.asset('video/romb-design-poster.webp')}" data-caption="Проектування житлового будинку — 3D-візуалізація РОМБ">
          <img src="${c.asset('video/romb-design-poster.webp')}" alt="Кадр 3D-візуалізації проекту житлового будинку" width="854" height="480" loading="lazy">
          <span class="video-teaser__play">${icons.play}<span>Дивитися відео</span></span>
          <span class="video-teaser__label">3D-візуалізація · 0:30</span>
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
    <div class="why">
      <figure class="why__quote" data-reveal>
        <span class="eyebrow">Чому РОМБ</span>
        <h2 class="sr-only" id="why-title">Чому обирають РОМБ</h2>
        <blockquote class="quote">${esc(founderQuote.text)}</blockquote>
        <figcaption class="quote__by"><span><strong>${esc(founderQuote.author)}</strong><span>${esc(founderQuote.role)}</span></span></figcaption>
        <p class="muted">Професіоналізм і сміливість чесного та відповідального бізнесу. Ми не працюємо з посередниками — тому гарантуємо безпеку угоди та прозоре партнерство.</p>
        <a class="link-arrow" href="${c.u('about/')}">Про компанію ${icons.arrowR}</a>
      </figure>
      <div class="pillars pillars--bento">
        ${pillars.map((p, i) => `<div class="pillar" data-reveal style="--d:${i * 0.07}s"><span class="pillar__icon">${[icons.people, icons.tech, icons.cycle, icons.shield][i]}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join('')}
      </div>
    </div>
  </div>
</section>

<section class="section section--tight partners" aria-labelledby="partners-title" style="padding-top:0">
  <div class="container"><h2 class="eyebrow" id="partners-title" style="margin-bottom:24px">Група компаній і проекти-партнери</h2></div>
  ${marquee(partners.map((p) => img(c, p.src, { alt: p.alt, sizes: '220px' })), 'marquee--logos')}
</section>

<section class="section section--dark" aria-labelledby="rent-title">
  <div class="container split">
    <div class="media-frame media-frame--diamond" data-reveal="img" style="color:#fff">
      ${img(c, rentCategories[0].items[3].img, { alt: rentCategories[0].items[3].name, sizes: '(max-width: 1024px) 100vw, 50vw' })}
    </div>
    <div class="stack" style="--stack:22px">
      <span class="eyebrow" data-reveal>Оренда спецтехніки</span>
      <h2 class="h2" id="rent-title" data-split>Власний парк техніки — для ваших об’єктів</h2>
      <p class="lead" data-reveal>Довгострокова або короткострокова оренда з кваліфікованим оператором. Оплата погодинно, позмінно або помісячно, доставка у Львові та області.</p>
      <ul class="pill-list" data-reveal>
        ${rentCategories.map((r) => `<li><a href="${c.u(`rent/${r.slug}/`)}">${esc(r.short)}</a></li>`).join('')}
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
        <h2 class="h2" id="news-title" data-split>Живи разом з Ромбом</h2>
      </div>
      <div class="btn-row" data-reveal style="justify-self:end">
        <a class="link-arrow" href="${c.u('news/')}">Усі новини ${icons.arrowR}</a>
        <a class="link-arrow" href="${c.u('blog/')}" style="margin-left:24px">Блог ${icons.arrowR}</a>
      </div>
    </div>
    <div class="news-grid">${news.slice(0, 3).map((n, i) => newsCard(c, n, { href: c.u(`news/${n.slug}/`), d: i * 0.08 })).join('')}</div>
  </div>
</section>

<section class="section section--paper" id="contact" aria-labelledby="contact-title">
  <div class="container contact-cta">
    <div>
      <span class="eyebrow">Контакти</span>
      <h2 class="h2" id="contact-title" style="margin-top:20px" data-split>Розкажіть про ваш проект</h2>
      <p class="lead" style="margin-top:20px">Залиште заявку — ми зв’яжемося з вами, щоб обговорити задачу, терміни та формат співпраці.</p>
      <div class="contact-list">
        <div class="contact-item"><span class="contact-item__label">Телефони</span><span class="contact-item__value">${site.phones.map((p) => `<a href="${p.href}">${p.label}</a>`).join('<br>')}</span></div>
        <div class="contact-item"><span class="contact-item__label">E-mail</span><span class="contact-item__value"><a href="mailto:${site.email}">${site.email}</a></span></div>
        <div class="contact-item"><span class="contact-item__label">Офіс</span><span class="contact-item__value">${site.address.short}<br><span class="contact-item__note">Пн–Пт: 8:30 – 17:00</span></span></div>
      </div>
    </div>
    <div class="form-card">${requestForm(c, { form: 'home', subject: 'Заявка з головної сторінки', id: 'home' })}</div>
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
    bodyClass: 'has-overlay',
    ogImage: imgAbs(heroSlides[0].img),
  });
}

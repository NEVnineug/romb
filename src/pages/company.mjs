import { site, team, pillars, group, documents, stats } from '../data/site.mjs';
import { services, buildingTypes, companyIntro, crafts, earlyProjects, timeline, resources, philosophyQuote, vacancies, tenders } from '../data/content.mjs';
import { projects } from '../data/projects.mjs';
import { layout, img, imgUrl, imgAbs, icons, esc, attr, typo, pageHero, crumbsLd, requestForm, field, ctaBand, fmtDate } from '../lib.mjs';

// ---------------- About ----------------
export function about(c) {
  const crumbItems = [{ label: 'Про компанію', href: 'about/' }];
  const max = Math.max(...team.breakdown.map((b) => b.value));
  const body = `
${pageHero(c, {
  crumbItems,
  eyebrow: 'Про компанію',
  title: 'Будуємо з 2007 року. Відповідаємо за кожен етап',
  lead: 'Проектно-будівельна компанія РОМБ — майстерня з усіх видів проектування та будівництва житлових, офісних, торгово-розважальних, готельних і виробничих будівель. Сьогодні це група компаній з власною технікою, виробництвом і понад сотнею штатних фахівців.',
  image: { src: projects.find((p) => p.slug === 'parus').cover, alt: 'Житловий комплекс «Парус» у Львові, збудований компанією РОМБ' },
})}

<section class="section" aria-labelledby="about-intro">
  <div class="container split split--top">
    <div class="stack" style="--stack:22px">
      <span class="eyebrow" data-reveal>Хто ми</span>
      <h2 class="h2" id="about-intro" data-reveal>Майстерня повного циклу</h2>
      <div class="prose" data-reveal>${companyIntro.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    </div>
    <div class="media-frame media-frame--diamond media-frame--tall" data-reveal style="color:var(--text)">
      ${img(c, 'photos/cat_2/f/index_about_img.png', { alt: 'Команда РОМБ за роботою з проектною документацією', sizes: '(max-width: 1024px) 100vw, 50vw' })}
    </div>
  </div>
  <div class="container" style="margin-top:clamp(56px,7vw,96px)">
    <dl class="stats stats--light">
      ${stats.map((s, i) => `<div class="stat" data-reveal style="--d:${i * 0.08}s"><dt class="stat__label">${esc(s.label)}</dt><dd class="stat__value">${s.value.replace(' м²', '<span class="unit">м²</span>')}</dd></div>`).join('')}
    </dl>
  </div>
</section>

<section class="section section--paper" aria-labelledby="history-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:20px"><span class="eyebrow" data-reveal>Історія</span><h2 class="h2" id="history-title" data-reveal>Літопис невпинного росту</h2></div>
      <p class="lead" data-reveal>Історія «Ромбів» — це постійний ріст і підкорення нових технологічних вершин. Раз по раз у звітах про зроблене зустрічається слово «вперше».</p>
    </div>
    <ol class="timeline">
      ${timeline.map((t) => `<li class="tl" data-reveal><span class="tl__year">${t.year}</span><div class="tl__body"><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section" aria-labelledby="group-title">
  <div class="container split split--top">
    <div class="stack" style="--stack:22px">
      <span class="eyebrow" data-reveal>Група компаній</span>
      <h2 class="h2" id="group-title" data-reveal>Контролюємо всі процеси самі</h2>
      <figure data-reveal style="margin:0">
        <blockquote class="quote" style="font-size:clamp(1.25rem,1rem+1vw,1.8rem)">${esc(philosophyQuote.text)}</blockquote>
        <figcaption class="quote__by"><span><strong>${esc(philosophyQuote.author)}</strong><span>${esc(philosophyQuote.role)}</span></span></figcaption>
      </figure>
      <p class="muted" data-reveal>З часом бізнес переріс у цілий «пул Ромбів» — так засновники неформально називають свої підприємства. Мета — мати усі ресурси для повного циклу робіт і максимально обходитися без оренди стороннього обладнання та субпідрядників, що здорожчує проект.</p>
    </div>
    <ul class="group-list" data-reveal>
      ${group.map((g) => `<li><strong>${esc(g.name)}</strong><span>${esc(g.text)}</span></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section--dark blueprint" aria-labelledby="res-title">
  <div class="container">
    <div class="section-head"><span class="eyebrow" data-reveal>Ресурси</span><h2 class="h2" id="res-title" data-reveal>Все необхідне — у власному розпорядженні</h2></div>
    <div class="res-grid">${resources.map((r, i) => `<div class="res" data-reveal style="--d:${i * 0.08}s"><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p></div>`).join('')}</div>
    <div class="btn-row" style="margin-top:48px" data-reveal><a class="btn btn--light" href="${c.u('rent/')}">Оренда спецтехніки ${icons.arrow}</a></div>
  </div>
</section>

<section class="section" aria-labelledby="team-title">
  <div class="container split split--top">
    <div class="stack" style="--stack:22px">
      <span class="eyebrow" data-reveal>Команда</span>
      <h2 class="h2" id="team-title" data-reveal>${team.total} штатних працівники</h2>
      <p class="lead" data-reveal>${esc(team.intro)}</p>
      ${team.extra.map((t) => `<p class="muted" data-reveal>${esc(t)}</p>`).join('')}
      <p class="muted" data-reveal>Серед наших фахівців — ${crafts.join(', ')}. Багато хто володіє кількома суміжними професіями і має багаторічний стаж у проектуванні та будівництві.</p>
    </div>
    <div class="bars" aria-label="Склад команди групи компаній «РОМБ»">
      ${team.breakdown.map((b) => `<div class="bar"><div class="bar__top"><span>${esc(b.label)}</span><strong>${b.value}</strong></div><div class="bar__track"><span class="bar__fill" style="--w:${Math.round((b.value / max) * 100)}%"></span></div></div>`).join('')}
      <p class="form__note">Дані групи компаній «РОМБ» разом з дочірніми компаніями.</p>
    </div>
  </div>
  <div class="container" style="margin-top:clamp(48px,6vw,80px)">
    <div class="photo-strip">
      ${team.photos.map((p) => `<a href="${imgUrl(c, p.src)}" data-lightbox="team" data-caption="${attr(p.caption)}">${img(c, p.src, { alt: p.caption, sizes: '(max-width: 1024px) 33vw, 16vw' })}</a>`).join('')}
    </div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="why-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:20px"><span class="eyebrow" data-reveal>Чому ми</span><h2 class="h2" id="why-title" data-reveal>Для нас важлива ваша думка</h2></div>
      <a class="link-arrow" href="${c.u('documents/')}" data-reveal style="justify-self:end">Ліцензії та сертифікати ${icons.arrowR}</a>
    </div>
    <div class="pillars" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr));background:#fff">
      ${pillars.map((p, i) => `<div class="pillar" data-reveal style="--d:${i * 0.07}s"><span class="pillar__icon">${[icons.people, icons.tech, icons.cycle, icons.shield][i]}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="early-title">
  <div class="container split split--top">
    <div class="stack" style="--stack:20px">
      <span class="eyebrow" data-reveal>Досвід</span>
      <h2 class="h2" id="early-title" data-reveal>Об’єкти, з яких ми починали</h2>
      <p class="muted" data-reveal>За роки діяльності фірмою реалізована велика кількість проектів. Найбільш значущі з ранніх — у цьому списку, сучасні — у розділі «Проекти».</p>
      <div data-reveal><a class="btn btn--outline" href="${c.u('projects/')}">Усі проекти ${icons.arrow}</a></div>
    </div>
    <ul class="check-list" data-reveal>${earlyProjects.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
  </div>
</section>
${ctaBand(c)}`;
  return layout(c, {
    title: 'Про компанію — історія, команда та група компаній',
    description: 'РОМБ — проектно-будівельна компанія у Львові з 2007 року: група компаній з власною спецтехнікою, виробництвом ліфтів та 143 штатними працівниками. Історія, команда, ресурси.',
    active: 'about',
    body,
    ld: [crumbsLd(crumbItems)],
    ogImage: imgAbs('photos/cat_2/f/index_about_img.png'),
  });
}

// ---------------- Services ----------------
export function servicesPage(c) {
  const crumbItems = [{ label: 'Послуги', href: 'services/' }];
  const body = `
${pageHero(c, {
  crumbItems,
  eyebrow: 'Послуги',
  title: 'Проектування, будівництво і здача в експлуатацію',
  lead: 'Ведемо об’єкт на всіх стадіях — від збору початкових даних до введення в експлуатацію. Застосовуємо новітні економічні та енергозберігаючі технології і системи.',
  extra: `<div class="btn-row"><button class="btn" type="button" data-request="Послуги: обговорити проект" data-title="Обговорити проект">Обговорити проект ${icons.arrow}</button></div>
  <nav class="chips" aria-label="Етапи робіт" style="margin-top:8px">${services.map((s) => `<a class="chip" href="#${s.slug}">${s.n} ${esc(s.title)}</a>`).join('')}</nav>`,
  image: { src: projects.find((p) => p.slug === 'avalon-garden').cover, alt: 'Житловий комплекс «Авалон Гарден» у Львові' },
})}
<section class="section" style="padding-top:clamp(40px,5vw,72px)">
  <div class="container">
    ${services
      .map(
        (s) => `<article class="service" id="${s.slug}" aria-labelledby="${s.slug}-t">
      <div class="service__head">
        <span class="service__n" aria-hidden="true">${s.n}</span>
        <h2 class="h2" id="${s.slug}-t" style="font-size:clamp(1.7rem,1.2rem+1.6vw,2.6rem)">${esc(s.title)}</h2>
        <p class="muted">${esc(s.lead)}</p>
      </div>
      <div class="service__groups${s.groups.length === 1 ? ' service__groups--single' : ''}">
        ${s.groups.map((g) => `<div class="service__group" data-reveal>${g.title ? `<h3>${esc(g.title)}</h3>` : ''}<ul class="check-list">${g.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}
      </div>
    </article>`,
      )
      .join('')}
  </div>
</section>

<section class="section section--dark blueprint" aria-labelledby="video-title">
  <div class="container split">
    <div class="stack" style="--stack:22px">
      <span class="eyebrow" data-reveal>Проектний відділ</span>
      <h2 class="h2" id="video-title" data-reveal>Документація в новітніх програмних комплексах</h2>
      <p class="lead" data-reveal>Проектний відділ оснащений сучасною технікою; нормативна і програмна база постійно поповнюється і оновлюється. Розробляємо проекти для різних типів будівель:</p>
      <ul class="types" data-reveal>${buildingTypes.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
    </div>
    <div data-reveal>
      <a class="video-teaser" href="${c.asset('video/romb-design.mp4')}" data-lightbox="" data-video="${c.asset('video/romb-design.mp4')}" data-poster="${c.asset('video/romb-design-poster.webp')}" data-caption="Проектування житлового будинку — 3D-візуалізація РОМБ">
        <img src="${c.asset('video/romb-design-poster.webp')}" alt="Кадр 3D-візуалізації проекту житлового будинку" width="854" height="480" loading="lazy">
        <span class="video-teaser__play">${icons.play}</span>
        <span class="video-teaser__label">Відео · 0:30</span>
      </a>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="proof-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:20px"><span class="eyebrow">Результат</span><h2 class="h2" id="proof-title">Подивіться, що ми вже збудували</h2></div>
      <a class="link-arrow" href="${c.u('projects/')}" style="justify-self:end">Усі проекти ${icons.arrowR}</a>
    </div>
    <div class="projects-grid">
      ${projects.slice(0, 3).map((p, i) => `<a class="pcard" href="${c.u(`projects/${p.slug}/`)}" data-reveal style="--d:${i * 0.08}s">${img(c, p.cover, { alt: p.title, sizes: '(max-width: 720px) 100vw, 33vw' })}<span class="pcard__body"><span class="pcard__meta">${esc(p.kind)} · ${esc(p.city)}</span><span class="pcard__title">${esc(p.name)}</span></span></a>`).join('')}
    </div>
  </div>
</section>
${ctaBand(c, { title: 'Потрібен проект або підрядник?', subject: 'Послуги: консультація' })}`;
  return layout(c, {
    title: 'Послуги — проектування, будівництво, здача в експлуатацію',
    description: 'Передпроектні роботи, архітектурні, конструкторські та інженерні розділи, кошториси, дизайн, будівельні роботи та здача об’єкта в експлуатацію. Проектно-будівельна компанія РОМБ, Львів.',
    active: 'services',
    body,
    ld: [crumbsLd(crumbItems)],
  });
}

// ---------------- Documents ----------------
export function documentsPage(c) {
  const crumbItems = [{ label: 'Документи', href: 'documents/' }];
  const body = `
${pageHero(c, {
  crumbItems,
  eyebrow: 'Документи',
  title: 'Ліцензії, сертифікати та нагороди',
  lead: 'Наші можливості підтверджені дозволами, сертифікатами, дипломами і ліцензіями відповідних державних органів контролю, а також рекомендаціями Партнерів і Замовників.',
})}
<section class="section">
  <div class="container">
    <div class="gallery gallery--docs">
      ${documents
        .map(
          (d, i) => `<figure data-reveal style="--d:${(i % 4) * 0.06}s"><a href="${imgUrl(c, d.src)}" data-lightbox="docs" data-caption="${attr(d.title)}">${img(c, d.src, { alt: d.title, sizes: '(max-width: 720px) 50vw, 25vw' })}</a><figcaption>${esc(d.title)}</figcaption></figure>`,
        )
        .join('')}
    </div>
    <p class="muted" style="margin-top:40px;max-width:70ch">Також оформлюємо пакет документів для здачі в експлуатацію об’єктів нерухомості: реєстрація права власності, архітектурно-технічний паспорт на забудову. <a class="link-arrow" href="${c.u('services/#commissioning')}" style="margin-left:8px">Детальніше ${icons.arrowR}</a></p>
  </div>
</section>
${ctaBand(c)}`;
  return layout(c, {
    title: 'Документи — ліцензії, сертифікати, нагороди',
    description: 'Ліцензія, перелік робіт, виписка з ЄДР, сертифікати, дипломи та нагороди проектно-будівельної компанії РОМБ.',
    active: 'documents',
    body,
    ld: [crumbsLd(crumbItems)],
  });
}

// ---------------- Careers ----------------
export function careersPage(c) {
  const crumbItems = [{ label: 'Вакансії', href: 'careers/' }];
  const body = `
${pageHero(c, {
  crumbItems,
  eyebrow: 'Кар’єра',
  title: 'Робота в групі компаній «РОМБ»',
  lead: 'Найвищим досягненням будь-якої компанії є її персонал. Пропонуємо офіційне працевлаштування, а для робітничих спеціальностей — житло у Львові.',
  extra: `<div class="btn-row"><a class="btn" href="#anketa">Заповнити анкету ${icons.arrow}</a><a class="btn btn--outline" href="#vacancies">Відкриті вакансії</a></div>`,
})}
<section class="section" id="vacancies" aria-labelledby="vac-title">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Вакансії</span><h2 class="h2" id="vac-title">Кого ми шукаємо</h2></div>
    <div class="acc">
      ${vacancies
        .map(
          (v, i) => `<details${i === 0 ? ' open' : ''}>
        <summary><div><h3>${esc(v.title)}</h3><div class="meta"><span>${esc(v.employment)}</span>${v.salary ? `<span>Зарплата: ${esc(v.salary)}</span>` : ''}<span>Опубліковано ${fmtDate(v.date)}</span></div></div><span class="acc__icon" aria-hidden="true"></span></summary>
        <div class="acc__body">
          <dl class="facts">${v.rows.map(([k, val]) => `<div><dt>${esc(k)}</dt><dd>${esc(val)}</dd></div>`).join('')}<div><dt>Роботодавець</dt><dd>ТзОВ «Р.О.М.Б.»</dd></div><div><dt>Контактна особа</dt><dd>${esc(v.contact.name)}, <a href="${v.contact.href}">${esc(v.contact.phone)}</a></dd></div></dl>
          <div class="btn-row"><a class="btn btn--sm" href="#anketa" data-vacancy="${attr(v.title)}">Заповнити анкету</a><a class="btn btn--sm btn--outline" href="${v.contact.href}">${icons.phone.replace('<svg', '<svg width="18" height="18"')} Зателефонувати</a></div>
        </div>
      </details>`,
        )
        .join('')}
    </div>
  </div>
</section>
<section class="section section--paper" id="anketa" aria-labelledby="anketa-title">
  <div class="container split split--top">
    <div class="stack" style="--stack:20px">
      <span class="eyebrow">Анкета</span>
      <h2 class="h2" id="anketa-title">Розкажіть про себе</h2>
      <p class="lead">Не знайшли потрібну вакансію? Заповніть анкету — ми зв’яжемося, щойно з’явиться відповідна позиція.</p>
    </div>
    <form class="form card" data-form="vacancy" action="${c.r}${site.formEndpoint}" method="post" data-email="${site.email}">
      <div class="form__fields form">
        <input type="hidden" name="subject" value="Анкета кандидата">
        <input type="hidden" name="form" value="vacancy">
        <div class="hp" aria-hidden="true"><label>Website <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
        ${field({ name: 'name', label: 'ПІБ', required: true, autocomplete: 'name', prefix: 'cv' })}
        <div class="form__row">${field({ name: 'phone', label: 'Телефон', type: 'tel', required: true, autocomplete: 'tel', prefix: 'cv' })}${field({ name: 'email', label: 'E-mail', type: 'email', autocomplete: 'email', prefix: 'cv' })}</div>
        <div class="form__row">${field({ name: 'age', label: 'Вік', type: 'text', prefix: 'cv' })}${field({ name: 'profession', label: 'Професія', prefix: 'cv' })}</div>
        <div class="form__row">${field({ name: 'experience_years', label: 'Стаж роботи', prefix: 'cv' })}${field({ name: 'licenses', label: 'Наявність спеціальних посвідчень', prefix: 'cv' })}</div>
        ${field({ name: 'experience', label: 'Досвід роботи', textarea: true, prefix: 'cv' })}
        <div class="form__row">${field({ name: 'recommendations', label: 'Рекомендації', prefix: 'cv' })}${field({ name: 'courses', label: 'Кваліфікаційні курси', prefix: 'cv' })}</div>
        <button class="btn" type="submit">Надіслати анкету ${icons.arrow}</button>
        <p class="form__note">Надсилаючи форму, ви погоджуєтеся на обробку персональних даних з метою розгляду кандидатури.</p>
      </div>
      <div class="form__status" role="status" aria-live="polite"></div>
    </form>
  </div>
</section>`;
  return layout(c, {
    title: 'Вакансії — робота в будівельній компанії РОМБ, Львів',
    description: 'Вакансії групи компаній «РОМБ» у Львові: екскаваторник, кранівник, слюсар-механік, менеджер з постачання. Офіційне працевлаштування. Заповніть анкету кандидата онлайн.',
    active: 'careers',
    body,
    ld: [crumbsLd(crumbItems)],
  });
}

// ---------------- Tenders ----------------
export function tendersPage(c) {
  const crumbItems = [{ label: 'Тендери', href: 'tenders/' }];
  const cards = (cat) => {
    const list = tenders.items.filter((t) => t.cat === cat);
    if (!list.length) return `<div class="card card--paper"><h3>Наразі відкритих тендерів немає</h3><p class="muted">Слідкуйте за оновленнями або залиште контакти — повідомимо про нові закупівлі.</p></div>`;
    return list
      .map(
        (t) => `<article class="card" style="display:grid;gap:20px">
      <div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:flex-start"><h3 class="h3">${esc(t.title)}</h3><span class="tag tag--red">${esc(t.status)}</span></div>
      <dl class="facts"><div><dt>Початок</dt><dd>${fmtDate(t.start)}</dd></div><div><dt>Закінчення</dt><dd>${t.end ? fmtDate(t.end) : 'уточнюється'}</dd></div><div><dt>Бюджет</dt><dd>${t.budget || 'уточнюється'}</dd></div></dl>
      <div><button class="btn btn--sm" type="button" data-request="Заявка на участь у тендері: ${attr(t.title)}" data-title="Подати заявку на участь у тендері">Подати заявку на участь ${icons.arrow}</button></div>
    </article>`,
      )
      .join('');
  };
  const body = `
${pageHero(c, {
  crumbItems,
  eyebrow: 'Тендери',
  title: 'Тендери на послуги та постачання',
  lead: 'Запрошуємо підрядників і постачальників до співпраці. Оберіть тендер та подайте заявку на участь — ми зв’яжемося для уточнення умов.',
})}
<section class="section">
  <div class="container" style="display:grid;gap:clamp(48px,6vw,80px)">
    ${tenders.categories
      .map((cat) => `<div id="${cat.key}" class="split split--top" style="align-items:start"><div><span class="eyebrow">${cat.key === 'services' ? 'Послуги' : 'Матеріали'}</span><h2 class="h2" style="margin-top:16px;font-size:clamp(1.6rem,1.2rem+1.4vw,2.4rem)">${esc(cat.label)}</h2></div><div style="display:grid;gap:16px">${cards(cat.key)}</div></div>`)
      .join('')}
  </div>
</section>
${ctaBand(c, { title: 'Хочете стати нашим партнером?', text: 'Залиште контакти та коротко опишіть, які послуги чи матеріали пропонуєте.', subject: 'Пропозиція співпраці (тендери)' })}`;
  return layout(c, {
    title: 'Тендери — РОМБ',
    description: 'Тендери групи компаній «РОМБ» на виконання послуг та постачання матеріалів. Подайте заявку на участь онлайн.',
    active: 'tenders',
    body,
    ld: [crumbsLd(crumbItems)],
  });
}

// ---------------- Contacts ----------------
export function contactsPage(c) {
  const crumbItems = [{ label: 'Контакти', href: 'contacts/' }];
  const so = Object.values(site.salesOffices);
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.address.mapQuery)}&z=15&output=embed`;
  const body = `
${pageHero(c, {
  crumbItems,
  eyebrow: 'Контакти',
  title: 'Зв’яжіться з нами',
  lead: 'Головний офіс компанії працює з понеділка по п’ятницю з 8:30 до 17:00. З питань купівлі квартир звертайтеся до відділів продажу житлових комплексів.',
})}
<section class="section" style="padding-top:clamp(40px,5vw,64px)">
  <div class="container" style="display:grid;gap:clamp(40px,5vw,72px)">
    <div class="offices">
      <article class="office office--main">
        <span class="eyebrow">Головний офіс</span>
        <h2 class="h3">${site.legalName}</h2>
        <dl>
          <div><dt>Телефони</dt><dd>${site.phones.map((p) => `<a href="${p.href}" style="font-family:var(--f-display);font-weight:600;font-size:1.15rem">${p.label}</a>`).join('<br>')}</dd></div>
          <div><dt>E-mail</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd></div>
          <div><dt>Фактична адреса</dt><dd>${site.address.actual}</dd></div>
          <div><dt>Юридична адреса</dt><dd>${site.address.legal}</dd></div>
          <div><dt>Поштова адреса</dt><dd>${site.address.postal}</dd></div>
          <div><dt>Графік роботи</dt><dd>Пн–Пт: 8:30 – 17:00</dd></div>
        </dl>
      </article>
      ${so
        .map(
          (o) => `<article class="office">
        <span class="eyebrow">Відділ продажу</span>
        <h2 class="h3">${esc(o.title.replace('Відділ продажу ', ''))}</h2>
        <dl>
          <div><dt>Телефон</dt><dd><a href="${o.phone.href}" style="font-family:var(--f-display);font-weight:600;font-size:1.15rem">${o.phone.label}</a></dd></div>
          <div><dt>E-mail</dt><dd><a href="mailto:${o.email}">${o.email}</a></dd></div>
          <div><dt>Адреса</dt><dd>${esc(o.address)}</dd></div>
          <div><dt>Графік роботи</dt><dd>${esc(o.hours)}</dd></div>
        </dl>
      </article>`,
        )
        .join('')}
    </div>
    <div class="map" data-map="${attr(mapSrc)}" data-title="Офіс РОМБ на карті">
      <div class="map__load">
        <div style="display:grid;gap:14px;justify-items:center">
          <span style="color:var(--red);width:40px;height:40px;display:block">${icons.pin}</span>
          <strong style="font-family:var(--f-display);font-size:1.2rem">${site.address.short}</strong>
          <div class="btn-row" style="justify-content:center"><button class="btn btn--sm" type="button">Показати карту</button><a class="btn btn--sm btn--outline" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.mapQuery)}" target="_blank" rel="noopener">Відкрити в Google Maps</a></div>
        </div>
      </div>
    </div>
  </div>
</section>
<section class="section section--dark" aria-labelledby="cf-title">
  <div class="container contact-cta">
    <div class="stack" style="--stack:20px">
      <span class="eyebrow">Напишіть нам</span>
      <h2 class="h2" id="cf-title">Є питання або проект?</h2>
      <p class="lead">Заповніть форму — менеджер зв’яжеться з вами в робочий час.</p>
    </div>
    ${requestForm(c, { form: 'contacts', subject: 'Повідомлення зі сторінки «Контакти»', id: 'contacts', button: 'Надіслати повідомлення' })}
  </div>
</section>`;
  return layout(c, {
    title: 'Контакти — РОМБ, Львів, вул. Шевченка, 317',
    description: 'Контакти проектно-будівельної компанії РОМБ: +38 073 808-88-81, +38 067 313-24-35, r_project-build@ukr.net. Львів, вул. Шевченка, 317. Відділи продажу ЖК «Парк Арена», «Роял Парк» та Waldhausen.',
    active: 'contacts',
    body,
    ld: [crumbsLd(crumbItems)],
  });
}

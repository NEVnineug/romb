/* РОМБ — site interactions (no dependencies) */
(() => {
  'use strict';
  const doc = document.documentElement;
  doc.classList.add('js');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header state + mobile action bar ---------- */
  const header = $('.header');
  const mbar = $('.mbar');
  const onScroll = () => {
    const y = window.scrollY;
    header && header.classList.toggle('is-scrolled', y > 8);
    mbar && mbar.classList.toggle('is-visible', y > 480);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  const burger = $('.burger');
  const mnav = $('#mnav');
  const setMenu = (open) => {
    if (!burger || !mnav) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
    mnav.classList.toggle('is-open', open);
    mnav.inert = !open;
    document.body.classList.toggle('menu-open', open);
  };
  if (burger && mnav) {
    mnav.inert = true;
    burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
    mnav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && mnav.classList.contains('is-open')) { setMenu(false); burger.focus(); } });
    window.addEventListener('resize', () => { if (window.innerWidth > 1024) setMenu(false); });
  }

  /* ---------- reveal on scroll ---------- */
  const revealEls = $$('[data-reveal], .bars');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  } else revealEls.forEach((el) => el.classList.add('is-in'));

  /* ---------- hero slider ---------- */
  const hero = $('[data-hero]');
  if (hero) {
    const slides = $$('.hero__slide', hero);
    const dots = $$('.hero__dots button', hero);
    const cap = $('[data-hero-caption]', hero);
    let i = 0, timer;
    const show = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('is-active', k === i));
      dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
      if (cap) {
        const s = slides[i];
        cap.href = s.dataset.href;
        $('small', cap).textContent = s.dataset.meta;
        $('strong', cap).textContent = s.dataset.title;
      }
    };
    const play = () => { if (reduceMotion || slides.length < 2) return; clearInterval(timer); timer = setInterval(() => show(i + 1), 6000); };
    dots.forEach((d, k) => d.addEventListener('click', () => { show(k); play(); }));
    document.addEventListener('visibilitychange', () => (document.hidden ? clearInterval(timer) : play()));
    play();
  }

  /* ---------- project filters ---------- */
  const filterBar = $('[data-filters]');
  if (filterBar) {
    const cards = $$('[data-type]');
    const status = $('[data-filter-status]');
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      const f = btn.dataset.filter;
      $$('button[data-filter]', filterBar).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      let n = 0;
      cards.forEach((c) => { const show = f === 'all' || c.dataset.type === f; c.hidden = !show; if (show) n++; });
      if (status) status.textContent = `Показано проектів: ${n}`;
      const url = new URL(location.href);
      f === 'all' ? url.searchParams.delete('type') : url.searchParams.set('type', f);
      history.replaceState(null, '', url);
    });
    const initial = new URL(location.href).searchParams.get('type');
    if (initial) { const b = $(`button[data-filter="${CSS.escape(initial)}"]`, filterBar); b && b.click(); }
  }

  /* ---------- in-page subnav / TOC scrollspy ---------- */
  const spyLinks = $$('[data-spy] a[href^="#"]');
  if (spyLinks.length) {
    const pairs = spyLinks
      .map((a) => [document.getElementById(decodeURIComponent(a.hash.slice(1))), a])
      .filter(([t]) => t);
    let current = null, ticking = false;
    const update = () => {
      ticking = false;
      const line = window.innerHeight * 0.38;
      let active = null;
      pairs.forEach(([t, a]) => { if (t.getBoundingClientRect().top <= line) active = a; });
      if (!active && pairs.length) active = pairs[0][1];
      if (active === current) return;
      current && current.classList.remove('is-active');
      current = active;
      if (!active) return;
      active.classList.add('is-active');
      // keep the active tab visible inside a horizontally scrolling subnav (without moving the page)
      const box = active.closest('ul');
      if (box && box.scrollWidth > box.clientWidth) {
        box.scrollTo({ left: active.offsetLeft - box.clientWidth / 2 + active.offsetWidth / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* ---------- dialogs helpers ---------- */
  const openDialog = (dlg) => {
    if (!dlg) return;
    dlg._opener = document.activeElement;
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
  };
  const closeDialog = (dlg) => { if (!dlg) return; dlg.open && dlg.close ? dlg.close() : dlg.removeAttribute('open'); };
  $$('dialog').forEach((dlg) => {
    dlg.addEventListener('close', () => { document.body.style.overflow = ''; dlg._opener && dlg._opener.focus && dlg._opener.focus(); dlg.dispatchEvent(new Event('closed')); });
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg && dlg.classList.contains('modal')) closeDialog(dlg);
      if (e.target.closest('[data-close]')) closeDialog(dlg);
    });
  });

  /* ---------- request modal ---------- */
  const reqModal = $('#request');
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-request]');
    if (!t || !reqModal) return;
    e.preventDefault();
    const subject = t.dataset.request || 'Заявка з сайту';
    const form = $('form', reqModal);
    form.reset(); form.classList.remove('is-sent');
    $('.form__status', form).className = 'form__status';
    $('[name="subject"]', form).value = subject;
    const subj = $('.modal__subject', reqModal);
    subj.textContent = subject; subj.hidden = !t.dataset.request;
    $('#request-title').textContent = t.dataset.title || 'Залишити заявку';
    openDialog(reqModal);
    setTimeout(() => $('input[name="name"]', form).focus(), 60);
  });

  /* ---------- vacancy → prefill profession in the CV form ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-vacancy]');
    if (!t) return;
    const f = $('#anketa [name="profession"]');
    if (f && !f.value) f.value = t.dataset.vacancy;
  });

  /* ---------- forms ---------- */
  const phoneOk = (v) => v.replace(/\D/g, '').length >= 9;
  const emailOk = (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const setErr = (input, msg) => {
    const err = input.closest('.field')?.querySelector('.field__error');
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg || '';
  };
  const validate = (form) => {
    let ok = true;
    $$('input, textarea', form).forEach((inp) => {
      if (inp.type === 'hidden' || inp.closest('.hp')) return;
      let msg = '';
      const v = inp.value.trim();
      if (inp.required && !v) msg = 'Заповніть це поле';
      else if (inp.type === 'tel' && v && !phoneOk(v)) msg = 'Вкажіть коректний номер телефону';
      else if (inp.type === 'email' && !emailOk(v)) msg = 'Вкажіть коректний e-mail';
      setErr(inp, msg);
      if (msg && ok) { ok = false; inp.focus(); }
    });
    return ok;
  };
  $$('form[data-form]').forEach((form) => {
    form.setAttribute('novalidate', '');
    form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') === 'true') setErr(e.target, ''); });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validate(form)) return;
      const status = $('.form__status', form);
      const btn = $('button[type="submit"]', form);
      const data = new FormData(form);
      data.append('page', location.href);
      btn.disabled = true; const label = btn.innerHTML; btn.textContent = 'Надсилаємо…';
      let ok = false;
      try {
        const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        const json = await res.json().catch(() => ({}));
        ok = res.ok && json.ok !== false;
      } catch (_) { ok = false; }
      btn.disabled = false; btn.innerHTML = label;
      if (ok) {
        form.classList.add('is-sent');
        status.className = 'form__status form__status--ok is-visible';
        status.innerHTML = '<strong>Дякуємо! Заявку надіслано.</strong><br>Ми зв’яжемося з вами найближчим часом у робочі години (Пн–Пт, 8:30–17:00).';
        window.dataLayer && window.dataLayer.push({ event: 'formsent', form: form.dataset.form });
      } else {
        const lines = [];
        data.forEach((v, k) => { if (v && !['page', 'website'].includes(k)) lines.push(`${k}: ${v}`); });
        const mail = `mailto:${form.dataset.email}?subject=${encodeURIComponent(data.get('subject') || 'Заявка з сайту')}&body=${encodeURIComponent(lines.join('\n'))}`;
        status.className = 'form__status is-visible';
        status.innerHTML = `Не вдалося надіслати заявку автоматично. Будь ласка, зателефонуйте нам — <a href="tel:+380738088881"><strong>+38 073 808-88-81</strong></a> — або <a href="${mail}"><strong>надішліть її листом</strong></a>.`;
      }
      status.focus && status.setAttribute('tabindex', '-1');
      status.focus();
    });
  });

  /* ---------- lightbox (images + video) ---------- */
  const lb = $('#lightbox');
  if (lb) {
    const img = $('img', lb), vid = $('video', lb), cap = $('.lightbox__caption', lb), count = $('[data-count]', lb);
    let items = [], idx = 0;
    const render = () => {
      const it = items[idx];
      if (it.video) { img.hidden = true; vid.hidden = false; vid.src = it.video; vid.poster = it.poster || ''; vid.play().catch(() => {}); }
      else { vid.hidden = true; vid.pause(); vid.removeAttribute('src'); img.hidden = false; img.src = it.src; img.alt = it.caption || ''; }
      cap.textContent = it.caption || '';
      count.textContent = items.length > 1 ? `${idx + 1} / ${items.length}` : '';
      $$('.lightbox__btn', lb).forEach((b) => (b.hidden = items.length < 2));
      // preload neighbours
      [idx + 1, idx - 1].forEach((n) => { const x = items[(n + items.length) % items.length]; if (x && x.src) new Image().src = x.src; });
    };
    const go = (d) => { idx = (idx + d + items.length) % items.length; render(); };
    document.addEventListener('click', (e) => {
      const a = e.target.closest('[data-lightbox]');
      if (!a) return;
      e.preventDefault();
      const group = a.dataset.lightbox;
      const els = group ? $$(`[data-lightbox="${CSS.escape(group)}"]`) : [a];
      items = els.map((el) => ({ src: el.getAttribute('href'), video: el.dataset.video, poster: el.dataset.poster, caption: el.dataset.caption || el.querySelector('img')?.alt || '' }));
      idx = els.indexOf(a);
      render();
      openDialog(lb);
    });
    $('.lightbox__prev', lb).addEventListener('click', () => go(-1));
    $('.lightbox__next', lb).addEventListener('click', () => go(1));
    lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); });
    lb.addEventListener('closed', () => { vid.pause(); vid.removeAttribute('src'); img.removeAttribute('src'); });
    let x0 = null;
    lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); x0 = null; });
  }

  /* ---------- map facade (loads Google Maps only on demand) ---------- */
  $$('[data-map]').forEach((box) => {
    const btn = $('button', box);
    btn && btn.addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = box.dataset.map; f.title = box.dataset.title || 'Карта'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
      f.allowFullscreen = true;
      box.innerHTML = ''; box.appendChild(f);
    });
  });

  /* ---------- current year ---------- */
  $$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
})();

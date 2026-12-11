/* РОМБ — site interactions (no dependencies) */
(() => {
  'use strict';
  const doc = document.documentElement;
  doc.classList.add('js');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header state (scrolled / hide on scroll down) + mobile action bar ---------- */
  const header = $('.header');
  const mbar = $('.mbar');
  let lastY = window.scrollY, scrollTick = false;
  const onScroll = () => {
    scrollTick = false;
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
      const menuOpen = document.body.classList.contains('menu-open') || header.querySelector('details[open]');
      if (menuOpen || y < 320 || y < lastY - 4) header.classList.remove('is-hidden');
      else if (y > lastY + 4) header.classList.add('is-hidden');
    }
    mbar && mbar.classList.toggle('is-visible', y > 480);
    lastY = y;
  };
  onScroll();
  window.addEventListener('scroll', () => { if (!scrollTick) { scrollTick = true; requestAnimationFrame(onScroll); } }, { passive: true });

  /* ---------- "Ще" dropdown: close on outside click / Escape ---------- */
  $$('details.more').forEach((d) => {
    document.addEventListener('click', (e) => { if (d.open && !d.contains(e.target)) d.open = false; });
    d.addEventListener('keydown', (e) => { if (e.key === 'Escape' && d.open) { d.open = false; $('summary', d).focus(); } });
  });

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
    header && header.classList.remove('is-hidden');
  };
  if (burger && mnav) {
    mnav.inert = true;
    burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
    mnav.addEventListener('click', (e) => { if (e.target.closest('a, [data-request]')) setMenu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && mnav.classList.contains('is-open')) { setMenu(false); burger.focus(); } });
    window.addEventListener('resize', () => { if (window.innerWidth > 1024) setMenu(false); });
  }

  /* ---------- split headings into words (masked slide-up) ---------- */
  const wrapWords = (root, make) => {
    Array.from(root.childNodes).forEach((ch) => {
      if (ch.nodeType === 3) {
        const parts = ch.textContent.split(/( +|\n+)/);
        if (parts.every((p) => !p.trim())) return;
        const frag = document.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          frag.appendChild(p.trim() ? make(p) : document.createTextNode(p));
        });
        ch.replaceWith(frag);
      } else if (ch.nodeType === 1 && !ch.classList.contains('w') && !ch.classList.contains('hw')) wrapWords(ch, make);
    });
  };
  if (!reduceMotion) {
    $$('[data-split]').forEach((el) => {
      let n = 0;
      if (!el.querySelector('img, svg')) el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
      wrapWords(el, (txt) => {
        const w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
        const s = document.createElement('span'); s.textContent = txt; s.style.setProperty('--i', n++);
        w.appendChild(s); return w;
      });
    });
  }

  /* ---------- reveal on scroll ---------- */
  const revealEls = $$('[data-reveal], .bars, [data-split]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  } else revealEls.forEach((el) => el.classList.add('is-in'));

  /* ---------- count-up numbers ---------- */
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const counters = $$('[data-countup]');
  if (counters.length && 'IntersectionObserver' in window && !reduceMotion) {
    const run = (el) => {
      const to = parseInt(el.dataset.countup, 10), t0 = performance.now(), dur = 1600;
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
        el.textContent = fmt(Math.round(to * e));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { run(en.target); cio.unobserve(en.target); } });
    }, { threshold: 0.6 });
    counters.forEach((el) => {
      // screen readers get the final value right away
      const real = document.createElement('span'); real.className = 'sr-only'; real.textContent = el.textContent;
      el.setAttribute('aria-hidden', 'true'); el.after(real);
      el.textContent = '0'; cio.observe(el);
    });
  }

  /* ---------- statement: words light up as you scroll ---------- */
  const hl = $('[data-highlight]');
  if (hl && !reduceMotion) {
    const words = [];
    wrapWords(hl, (txt) => { const s = document.createElement('span'); s.className = 'hw'; s.textContent = txt; words.push(s); return s; });
    let tick = false;
    const upd = () => {
      tick = false;
      const r = hl.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.3)));
      const k = Math.round(p * words.length);
      words.forEach((w, j) => w.classList.toggle('on', j < k));
    };
    window.addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }

  /* ---------- hero slider + parallax ---------- */
  const hero = $('[data-hero]');
  if (hero) {
    const slides = $$('.hero__slide', hero);
    const dots = $$('.hero__dots button', hero);
    const cap = $('[data-hero-caption]', hero);
    const idxEl = $('[data-hero-index]', hero);
    let i = 0, timer;
    const show = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('is-active', k === i));
      dots.forEach((d) => d.setAttribute('aria-current', 'false'));
      if (dots[i]) { void dots[i].offsetWidth; dots[i].setAttribute('aria-current', 'true'); }
      if (idxEl) idxEl.textContent = String(i + 1).padStart(2, '0');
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
    const par = $('[data-parallax]', hero);
    if (par && !reduceMotion) {
      let t = false;
      const upd = () => { t = false; const y = Math.max(0, window.scrollY); if (y < hero.offsetHeight * 1.2) par.style.transform = `translate3d(0, ${Math.min(y * 0.14, par.offsetHeight * 0.095).toFixed(1)}px, 0)`; };
      window.addEventListener('scroll', () => { if (!t) { t = true; requestAnimationFrame(upd); } }, { passive: true });
    }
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

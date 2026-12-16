/* nomorevalid: shared site script (home + game pages). Content lives in data.js and i18n.js. */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const html = document.documentElement, body = document.body;
  const S = window.SITE, D = window.I18N, G = S.games, N = G.length;
  const PAGE = body.dataset.page, BASE = body.dataset.base || '';
  const LOCAL = location.protocol === 'file:';
  const store = (k, v) => { try { v === undefined ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} };
  const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const sread = k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } };
  const swrite = (k, v) => { try { v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch (e) {} };

  /* ---------- language ---------- */
  const LOCALE = { en: 'en-US', tr: 'tr-TR', de: 'de-DE', fr: 'fr-FR', es: 'es-ES', pt: 'pt-BR', ru: 'ru-RU', ja: 'ja-JP', zh: 'zh-CN' };
  const LANG = (() => {
    const q = new URLSearchParams(location.search).get('lang');
    if (q && D[q]) { store('nmv-lang', q); return q; }
    const s = read('nmv-lang'); if (s && D[s]) return s;
    for (const l of (navigator.languages || [navigator.language || 'en'])) { const c = String(l).toLowerCase().slice(0, 2); if (D[c]) return c; }
    return 'en';
  })();
  html.lang = LANG === 'zh' ? 'zh-CN' : LANG === 'pt' ? 'pt-BR' : LANG;
  const T = (k, vars) => { let s = (D[LANG] && D[LANG][k]) ?? D.en[k] ?? k; if (vars) for (const v in vars) s = s.replace('{' + v + '}', vars[v]); return s; };
  const GT = g => g.text[LANG] || g.text.en;
  $$('[data-i18n]').forEach(el => { el.textContent = T(el.dataset.i18n); });
  $$('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', T(el.dataset.i18nAria)));
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = T(el.dataset.i18nPh); });

  /* ---------- paths ---------- */
  const pageUrl = slug => { const p = BASE + (slug ? slug + '/' : ''); return LOCAL ? p + 'index.html' : (p || './'); };
  const homeUrl = hash => (PAGE === 'home' ? '' : pageUrl('')) + (hash || '');
  const CDN = 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/';
  const shot = (s, size) => /^assets\//.test(s) ? BASE + (size === 'sm' ? s.replace(/\.(jpg|webp)$/, '-sm.$1') : s)
    : /^https?:/.test(s) ? s : `${CDN}${s}.${size === 'sm' ? '600x338' : '1920x1080'}.jpg`;
  const media = u => /^assets\//.test(u) ? BASE + u : u;

  /* ---------- helpers ---------- */
  const fmtDate = d => d.toLocaleDateString(LOCALE[LANG], { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
  const status = g => {
    if (!g.release) return { soon: false, chip: '', d: null };
    const d = new Date(g.release + 'T00:00:00Z');
    const soon = d - Date.now() > 0;
    return { soon, d, chip: soon ? T('status.coming', { date: fmtDate(d) }) : T('status.out') };
  };
  const lines = arr => arr.map(l => `<span class="ln"><span>${esc(l)}</span></span>`).join('');
  const ICONS = {
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".9" fill="currentColor" stroke="none"/>',
    x: '<path d="M4 4h4.6L20 20h-4.6z"/><path d="M19.6 4l-6.5 7.4M4.4 20l6.5-7.4"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M12 17v-3.8a2.3 2.3 0 0 1 4.6 0V17M12 10.5V17"/><circle cx="8" cy="7.4" r=".9" fill="currentColor" stroke="none"/>',
    whatsapp: '<path d="M3.6 20.4l1.3-4.3A8.6 8.6 0 1 1 8 19.2z"/><path d="M9 8.3c-.4 2.8 2.9 6.1 5.8 5.8l.9-1.4-1.9-.9-.9.8c-1-.4-2-1.4-2.4-2.4l.8-.9-.9-1.9z" fill="currentColor" stroke="none"/>',
    facebook: '<circle cx="12" cy="12" r="9"/><path d="M13.2 21v-7.4h2.4l.4-2.8h-2.8V9.3c0-.8.3-1.3 1.4-1.3h1.5V5.6a19 19 0 0 0-2.2-.1c-2.2 0-3.6 1.3-3.6 3.7v1.6H8v2.8h2.3V21"/>',
    steam: '<circle cx="12" cy="12" r="9"/><circle cx="15.2" cy="9.2" r="2.4"/><circle cx="9" cy="15.4" r="1.7"/><path d="M13.4 10.9l-3.2 3.3M3.4 13.6l4.1 1.7"/>',
    youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor" stroke="none"/>',
    book: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H19v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H19v-3"/><path d="M8 7h7M8 10.5h5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/>',
    windows: '<path d="M3.5 5.5l7-1v7h-7zM12.5 4.3l8-1.3v8.5h-8zM3.5 12.5h7v7l-7-1zM12.5 12.5h8V21l-8-1.3z"/>',
    mac: '<path d="M15.5 3.5c.1 1.3-.4 2.5-1.2 3.3-.8.9-1.9 1.4-3 1.3-.1-1.2.4-2.4 1.2-3.2.8-.9 2-1.4 3-1.4zM19 16.6c-.5 1.1-.8 1.6-1.4 2.5-.9 1.3-2.1 2.9-3.6 2.9-1.3 0-1.7-.8-3.5-.8s-2.2.8-3.5.8c-1.5 0-2.7-1.5-3.5-2.8C1.3 15.6 1 11.5 2.6 9.2c1.1-1.6 2.8-2.5 4.4-2.5s2.7.9 4 .9c1.3 0 2.1-.9 4-.9 1.4 0 2.9.8 4 2.1-3.5 1.9-2.9 6.9 0 7.8z"/>',
    linux: '<path d="M12 3c-2.2 0-3.5 1.8-3.5 4.3 0 1.6.4 2.6-.7 4.3C6.4 13.7 5 15.8 5.6 18c.4 1.4 2.2 2.5 3.6 2.1 1-.3 1.5-.9 2.8-.9s1.8.6 2.8.9c1.4.4 3.2-.7 3.6-2.1.6-2.2-.8-4.3-2.2-6.4-1.1-1.7-.7-2.7-.7-4.3C15.5 4.8 14.2 3 12 3z"/><circle cx="10.5" cy="7.5" r=".8" fill="currentColor" stroke="none"/><circle cx="13.5" cy="7.5" r=".8" fill="currentColor" stroke="none"/>'
  };
  const icon = (k, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k] || ''}</svg>`;
  const PLAY = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z"/></svg>';
  const ARROW_UR = '<svg class="ar" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg>';
  const PLAT_NAME = { windows: 'Windows', mac: 'macOS', linux: 'Linux + SteamOS' };

  /* ---------- page transitions (veil) ---------- */
  const veil = $('#veil');
  requestAnimationFrame(() => requestAnimationFrame(() => html.classList.remove('veiled')));
  swrite('nmv-veil', null);
  const leaveTo = href => {
    if (reduce) { location.href = href; return; }
    swrite('nmv-veil', '1');
    veil.classList.add('on');
    setTimeout(() => { location.href = href; }, 380);
  };
  addEventListener('pageshow', e => { if (e.persisted) { veil.classList.remove('on'); html.classList.remove('veiled'); } });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || /^https?:/.test(href)) return;
    e.preventDefault();
    leaveTo(href);
  });

  /* ---------- nav, language switch, mobile menu ---------- */
  $$('[data-nav]').forEach(a => { a.href = homeUrl('#' + a.dataset.nav); });
  $$('.wordmark').forEach(a => { a.href = PAGE === 'home' ? '#top' : homeUrl(''); });
  const langBox = $('#lang');
  const setLang = code => {
    if (code === LANG) { langBox.classList.remove('open'); return; }
    store('nmv-lang', code);
    const u = new URL(location.href); u.searchParams.delete('lang');
    swrite('nmv-scroll', String(scrollY));
    leaveTo(u.pathname.split('/').pop() === '' && LOCAL ? 'index.html' : u.href);
  };
  if (langBox) {
    langBox.innerHTML = `<button class="lang-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="${esc(T('nav.language'))}">${icon('globe')}<span>${LANG.toUpperCase()}</span></button>
      <ul class="lang-list">${window.LANGS.map(([c, n]) => `<li><button type="button" data-lang="${c}" lang="${c}" class="${c === LANG ? 'on' : ''}">${esc(n)}<span class="code">${c.toUpperCase()}</span></button></li>`).join('')}</ul>`;
    const btn = $('.lang-btn', langBox);
    btn.addEventListener('click', e => { e.stopPropagation(); const o = !langBox.classList.contains('open'); langBox.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); });
    langBox.addEventListener('click', e => { const b = e.target.closest('[data-lang]'); if (b) setLang(b.dataset.lang); });
    document.addEventListener('click', e => { if (!langBox.contains(e.target)) { langBox.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); } });
  }
  const mlang = $('#mlang');
  if (mlang) {
    mlang.innerHTML = window.LANGS.map(([c]) => `<button type="button" data-lang="${c}" class="${c === LANG ? 'on' : ''}">${c.toUpperCase()}</button>`).join('');
    mlang.addEventListener('click', e => { const b = e.target.closest('[data-lang]'); if (b) setLang(b.dataset.lang); });
  }
  const restoreY = sread('nmv-scroll');
  if (restoreY !== null) { swrite('nmv-scroll', null); history.scrollRestoration = 'manual'; addEventListener('load', () => scrollTo(0, +restoreY)); }

  const menuBtn = $('.menu-btn'), mnav = $('#mnav');
  function setMenu(open) {
    if (!menuBtn || (!open && !body.classList.contains('menu-open'))) return;
    body.classList.toggle('menu-open', open);
    body.classList.toggle('lock', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.textContent = open ? T('nav.close') : T('nav.menu');
    mnav.setAttribute('aria-hidden', !open);
  }
  if (menuBtn) menuBtn.addEventListener('click', () => setMenu(!body.classList.contains('menu-open')));

  /* ---------- footer ---------- */
  const fl = (href, text, ext) => `<li><a href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ''}><span class="ul">${esc(text)}</span></a></li>`;
  $('#fGames').innerHTML = G.map(g => fl(pageUrl(g.slug), g.title)).join('');
  $('#fStudio').innerHTML = fl(homeUrl('#games'), T('nav.games')) + fl(homeUrl('#about'), T('nav.about')) + fl(pageUrl('press'), T('foot.press')) + fl(pageUrl('EULA'), T('foot.eula')) + fl(pageUrl('privacy'), T('foot.privacy')) + fl(homeUrl('#contact'), T('nav.contact')) + S.emails.map(m => fl('mailto:' + m, m)).join('');
  $('#fFollow').innerHTML = S.socials.map(l => `<li><a class="fa" href="${esc(l.url)}" target="_blank" rel="noopener">${icon(l.icon)}<span class="n">${esc(l.label)}</span>${ARROW_UR}</a></li>`).join('');
  $$('.foot ul li').forEach((li, k) => li.style.setProperty('--i', k % 6));
  $('#year').textContent = new Date().getFullYear();

  /* ---------- reveal on view ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15, rootMargin: '0px 0px -5% 0px' });
  const watch = () => $$('.reveal-watch, .head .h2, .rv, #aboutTitle, .foot, .comm-in .h2, .feat, .gal, .gp-h').forEach(el => { if (!el.classList.contains('in')) io.observe(el); });

  /* ---------- smooth wheel + jumps ---------- */
  let sT = scrollY, sC = scrollY, smooth = false, sK = .1, jumping = false;
  const maxS = () => document.documentElement.scrollHeight - innerHeight;
  if (fine && !reduce) addEventListener('wheel', e => {
    if (e.ctrlKey || body.classList.contains('lock') || e.target.closest('.tm, .lb, .lang-list')) return;
    e.preventDefault();
    if (!smooth) sT = sC = scrollY;
    sT = clamp(sT + e.deltaY * (e.deltaMode === 1 ? 40 : 1), 0, maxS());
    smooth = true; sK = .1;
  }, { passive: false });
  const goTo = y => {
    y = clamp(y, 0, maxS());
    if (reduce) return scrollTo(0, y);
    if (Math.abs(y - scrollY) < innerHeight * 1.5) { sC = scrollY; sT = y; smooth = true; sK = .075; return; }
    if (jumping) return;
    jumping = true; smooth = false; veil.classList.add('on');
    setTimeout(() => { scrollTo(0, y); sT = sC = y; requestAnimationFrame(() => requestAnimationFrame(() => { veil.classList.remove('on'); jumping = false; })); }, 400);
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href'), el = id === '#top' ? null : $(id);
    if (id !== '#top' && !el) return;
    e.preventDefault(); setMenu(false); a.blur();
    goTo(el ? el.getBoundingClientRect().top + scrollY : 0);
  });

  /* ---------- video (mp4 or Steam HLS) ---------- */
  let hlsLib = null;
  const loadHls = () => hlsLib || (hlsLib = new Promise((res, rej) => {
    if (window.Hls) return res();
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.min.js';
    s.onload = res; s.onerror = rej; document.head.appendChild(s);
  }));
  const isHls = u => /\.m3u8/.test(u);
  function attach(video, url, cap, onFatal) {
    url = media(url);
    if (!isHls(url)) { video.src = url; video.onerror = onFatal; return null; }
    if (window.Hls && Hls.isSupported()) {
      const h = new Hls({ capLevelToPlayerSize: true, maxBufferLength: 15 });
      h.loadSource(url); h.attachMedia(video);
      if (cap) h.on(Hls.Events.MANIFEST_PARSED, () => {
        let best = -1; h.levels.forEach((l, k) => { if (l.height <= cap && (best < 0 || l.height > h.levels[best].height)) best = k; });
        if (best >= 0) h.autoLevelCapping = best;
      });
      h.on(Hls.Events.ERROR, (e, d) => { if (d.fatal && onFatal) onFatal(); });
      return h;
    }
    if (video.canPlayType('application/vnd.apple.mpegurl')) { video.src = url; video.onerror = onFatal; return null; }
    if (onFatal) onFatal();
    return null;
  }
  const canBgVideo = fine && innerWidth > 900 && !reduce && !(navigator.connection && navigator.connection.saveData);

  /* ---------- trailer player ---------- */
  const tm = $('#tm'), tmV = $('#tmVideo');
  let tmOpen = false, tmHls = null, tmFocus = null, onTrailerClose = () => {};
  $('#tmX').setAttribute('aria-label', T('tm.close'));
  async function openTrailer(g, x, y, onOpen) {
    tmOpen = true; if (onOpen) onOpen();
    tm.classList.remove('err');
    tm.style.setProperty('--cx', x + 'px'); tm.style.setProperty('--cy', y + 'px');
    $('#tmTitle').textContent = T('tm.title', { game: g.title });
    $('#tmSteam').href = g.steam;
    tm.setAttribute('aria-hidden', 'false');
    tmFocus = document.activeElement;
    body.classList.add('lock');
    requestAnimationFrame(() => tm.classList.add('on'));
    setTimeout(() => $('#tmX').focus({ preventScroll: true }), 80);
    if (isHls(g.trailer)) { try { await loadHls(); } catch (e) { tm.classList.add('err'); return; } }
    if (!tmOpen) return;
    tmHls = attach(tmV, g.trailer, 0, () => tm.classList.add('err'));
    tmV.muted = false;
    tmV.play().catch(() => {});
  }
  function closeTrailer() {
    if (!tmOpen) return;
    tmOpen = false; tmV.pause();
    if (tmHls) { tmHls.destroy(); tmHls = null; }
    tmV.removeAttribute('src'); tmV.load();
    tm.classList.remove('on'); tm.setAttribute('aria-hidden', 'true');
    body.classList.remove('lock');
    if (tmFocus) tmFocus.focus({ preventScroll: true });
    onTrailerClose();
  }
  $('#tmX').addEventListener('click', closeTrailer);
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeTrailer(); setMenu(false); if (langBox) langBox.classList.remove('open'); } });

  /* ---------- shot slideshow (used in reel and game hero) ---------- */
  function slideshow(container, dots) {
    let timer = 0;
    return {
      start() {
        clearInterval(timer);
        const imgs = $$('.shots img', container); let k = 0;
        imgs.forEach(im => { if (im.dataset.src) { im.src = im.dataset.src; im.removeAttribute('data-src'); } });
        imgs.forEach((im, j) => { im.classList.toggle('cur', j === 0); im.classList.remove('was'); });
        if (dots) dots.innerHTML = imgs.map((_, j) => `<span class="${j === 0 ? 'cur' : ''}"></span>`).join('');
        if (reduce || imgs.length < 2) return;
        timer = setInterval(() => {
          const prev = imgs[k]; prev.classList.remove('cur'); prev.classList.add('was');
          setTimeout(() => prev.classList.remove('was'), 1700);
          k = (k + 1) % imgs.length; imgs[k].classList.remove('was'); imgs[k].classList.add('cur');
          if (dots) $$('span', dots).forEach((d, j) => { d.classList.remove('cur'); if (j === k) { void d.offsetWidth; d.classList.add('cur'); } });
        }, 4800);
      },
      stop() { clearInterval(timer); }
    };
  }

  /* ---------- per-frame work registry ---------- */
  const tasks = [];
  const nav = $('#nav');
  let lastY = scrollY;
  function frame(t) {
    if (smooth) { sC = lerp(sC, sT, sK); if (Math.abs(sT - sC) < .5) { sC = sT; smooth = false; } scrollTo(0, sC); }
    const y = scrollY;
    nav.classList.toggle('solid', y > 40);
    if (!body.classList.contains('menu-open')) {
      if (y > innerHeight * .6 && y > lastY + 1) { nav.classList.add('hide'); if (langBox) langBox.classList.remove('open'); }
      else if (y < lastY - 1 || y < innerHeight * .6) nav.classList.remove('hide');
    }
    lastY = y;
    for (const fn of tasks) fn(t, y);
    requestAnimationFrame(frame);
  }

  /* =================================================================
     HOME
     ================================================================= */
  if (PAGE === 'home') {
    $('#heroTitle').innerHTML = lines([T('hero.l1'), T('hero.l2')]);
    $('#aboutTitle').innerHTML = lines([T('about.l1'), T('about.l2'), T('about.l3'), T('about.l4')]);
    const mail = $('#mail'); mail.textContent = S.contactEmail; mail.href = 'mailto:' + S.contactEmail;

    /* community */
    const form = $('#notify'), msg = $('#notifyMsg');
    if (S.discord) { const d = $('#discordBtn'); d.href = S.discord; d.hidden = false; }
    form.addEventListener('input', () => { msg.textContent = ''; msg.classList.remove('err', 'ok'); });
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const email = form.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { msg.textContent = T('comm.invalid'); msg.classList.add('err'); form.email.focus(); return; }
      const btn = $('button', form), label = btn.innerHTML;
      btn.disabled = true; btn.textContent = T('comm.sending');
      msg.textContent = ''; msg.classList.remove('err', 'ok');
      const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 20000);
      try {
        const r = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(S.newsletter.to)}`, {
          method: 'POST', signal: ctl.signal,
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ email, language: LANG, _subject: 'Nuvereth launch list: new sign-up', _template: 'table', _captcha: 'false' })
        });
        const data = await r.json().catch(() => ({}));
        if (!r.ok || String(data.success) === 'false') { console.warn('notify:', r.status, data.message || ''); throw new Error(data.message || r.status); }
        msg.textContent = T('comm.ok'); msg.classList.add('ok'); form.reset();
      } catch (err) { msg.textContent = T('comm.err'); msg.classList.add('err'); }
      clearTimeout(timer); btn.disabled = false; btn.innerHTML = label;
    });

    /* hero wall */
    const pool = [];
    G.forEach(g => g.shots.forEach(s => pool.push(shot(s, 'sm'))));
    pool.splice(9, 0, BASE + 'assets/nuvereth-scene.webp');
    const rows = 4, per = Math.ceil(pool.length / rows);
    $('#wall').innerHTML = Array.from({ length: rows }, (_, r) => {
      const tiles = pool.slice(r * per, r * per + per).map(u => `<div class="tile"><img src="${u}" alt="" loading="${r < 3 ? 'eager' : 'lazy'}" decoding="async" referrerpolicy="no-referrer"></div>`).join('');
      return `<div class="row" style="--dur:${70 + r * 14}s">${tiles}${tiles}</div>`;
    }).join('');

    /* reel */
    $('#reel').style.height = (N * 100) + 'vh';
    $('#bgs').innerHTML = G.map((g, i) => `<div class="g-bg" data-i="${i}" style="z-index:${i === 0 ? 3 : 1}">
        <div class="shots">${g.shots.map(s => `<img data-src="${shot(s, 'lg')}" alt="" decoding="async" referrerpolicy="no-referrer">`).join('')}</div>
        <video muted playsinline loop preload="none" aria-hidden="true" style="transform:scale(${g.videoZoom || 1})"></video>
      </div>`).join('');
    $('#items').innerHTML = G.map((g, i) => {
      const s = status(g), x = GT(g);
      return `<article class="g-item" data-i="${i}" style="--c:${g.accent}" aria-hidden="${i !== 0}">
        <div class="meta label"><span class="dot"></span><span>${esc(x.genre)}</span>${s.d ? `<span class="rule"></span><span>${s.d.getUTCFullYear()}</span>` : ''}${s.chip ? `<span class="chip${s.soon ? ' soon' : ''}">${esc(s.chip)}</span>` : ''}</div>
        <h3 class="g-title"><span class="ln"><span>${esc(g.title)}</span></span></h3>
        <p class="g-tag">${esc(x.tagline)}</p>
        <div class="g-actions">
          ${g.trailer ? `<button class="btn solid play" data-i="${i}" type="button">${PLAY}${esc(T('reel.trailer'))}</button>` : ''}
          <a class="btn ghost" href="${pageUrl(g.slug)}">${esc(T('reel.explore'))}</a>
          <a class="btn ghost" href="${esc(g.steam)}" target="_blank" rel="noopener">${esc(s.soon ? T('reel.wishlist') : T('reel.steam'))}</a>
        </div>
      </article>`;
    }).join('');
    $('#gIndex').setAttribute('aria-label', T('reel.jump'));
    $('#gIndex').innerHTML = G.map((g, i) => `<li><button type="button" data-i="${i}"><span>${esc(g.title)}</span><span class="bar"><i></i></span></button></li>`).join('');
    const bgs = $$('.g-bg'), items = $$('.g-item'), idxLi = $$('#gIndex li'), idxBars = $$('#gIndex .bar i');
    const reel = $('#reel');
    $('#gIndex').addEventListener('click', e => { const b = e.target.closest('button'); if (b) goTo(reel.getBoundingClientRect().top + scrollY + (+b.dataset.i) * innerHeight + 2); });

    let active = -1, stageVisible = false, bgHls = null, bgVid = null, vidTimer = 0, show = null;
    function stopBg() {
      clearTimeout(vidTimer);
      if (bgVid) { bgVid.pause(); bgVid.closest('.g-bg').classList.remove('vid'); }
      if (bgHls) { bgHls.destroy(); bgHls = null; }
      if (bgVid) { bgVid.removeAttribute('src'); bgVid.load(); bgVid = null; }
    }
    function scheduleBg(i) {
      stopBg();
      if (!canBgVideo || !G[i].trailer || tmOpen || !stageVisible) return;
      vidTimer = setTimeout(async () => {
        if (isHls(G[i].trailer)) { try { await loadHls(); } catch (e) { return; } }
        if (active !== i || tmOpen || !stageVisible) return;
        bgVid = $('video', bgs[i]);
        bgHls = attach(bgVid, G[i].trailer, 720, stopBg);
        bgVid.muted = true;
        bgVid.onplaying = () => bgs[i].classList.add('vid');
        bgVid.play().catch(() => {});
      }, 1600);
    }
    function setActive(i, dir) {
      if (i === active) return;
      const prev = active; active = i;
      [i + 1, i - 1].forEach(k => { if (bgs[k]) $$('.shots img', bgs[k]).forEach(im => { if (im.dataset.src) { im.src = im.dataset.src; im.removeAttribute('data-src'); } }); });
      bgs.forEach((b, k) => { b.classList.remove('prev'); if (k !== i && k !== prev) b.style.zIndex = 1; });
      if (prev >= 0) { bgs[prev].style.zIndex = 2; bgs[prev].classList.add('prev'); }
      const b = bgs[i];
      b.style.zIndex = 3;
      if (prev >= 0 && !reduce) { b.style.transition = 'none'; b.style.clipPath = dir > 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)'; void b.offsetWidth; b.style.transition = ''; }
      b.style.clipPath = 'inset(0 0 0 0)';
      items.forEach((it, k) => {
        it.classList.toggle('on', k === i); it.classList.toggle('below', k > i);
        it.setAttribute('aria-hidden', k !== i);
        $$('a, button', it).forEach(el => { el.tabIndex = k === i ? 0 : -1; });
      });
      idxLi.forEach((li, k) => li.classList.toggle('on', k === i));
      $('#gCount').textContent = `${String(i + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
      html.style.setProperty('--accent', G[i].accent);
      if (show) show.stop();
      show = slideshow(b, $('#gDots')); show.start();
      scheduleBg(i);
    }
    onTrailerClose = () => scheduleBg(active);
    $('#items').addEventListener('click', e => {
      const b = e.target.closest('.play'); if (!b) return;
      const r = b.getBoundingClientRect();
      openTrailer(G[+b.dataset.i], r.left + r.width / 2, r.top + r.height / 2, stopBg);
    });
    $('#heroTrailer').addEventListener('click', e => {
      const g = G.find(x => x.slug === 'nuvereth') || G[0], r = e.currentTarget.getBoundingClientRect();
      openTrailer(g, r.left + r.width / 2, r.top + r.height / 2, stopBg);
    });

    /* loader */
    const loader = $('#loader');
    const ready = () => { html.classList.add('is-ready'); body.classList.remove('lock'); $('.hero h1').classList.add('in'); };
    (function runLoader() {
      if (reduce || sread('nmv3') === '1') { loader.remove(); ready(); return; }
      const word = 'nomorevalid', glyphs = 'abcdefghijklmnopqrstuvwxyz0123456789_/<>#$%&', lw = $('#lw'), lp = $('#lp');
      const t0 = performance.now(), dur = 1500;
      requestAnimationFrame(() => loader.classList.add('go'));
      (function tick(t) {
        const k = (t - t0) / dur;
        lw.textContent = [...word].map((c, i) => k * 1.25 > (i + 1) / word.length ? c : glyphs[(Math.random() * glyphs.length) | 0]).join('');
        lp.textContent = String(Math.min(100, Math.round(k * 100))).padStart(3, '0');
        if (k < 1) return requestAnimationFrame(tick);
        lw.textContent = word; swrite('nmv3', '1');
        setTimeout(() => { loader.classList.add('done'); ready(); setTimeout(() => loader.remove(), 1200); }, 250);
      })(t0);
    })();

    let mx = innerWidth / 2, my = innerHeight / 2, tx = 0, ty = 0;
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
    const wall = $('#wall'), hero = $('.hero');
    setActive(0, 1);
    tasks.push((t, y) => {
      const vw = innerWidth, vh = innerHeight;
      if (y < hero.offsetHeight && !reduce) {
        tx = lerp(tx, mx / vw - .5, .05); ty = lerp(ty, my / vh - .5, .05);
        wall.style.setProperty('--rx', (28 - ty * 6 + y / vh * 8).toFixed(2) + 'deg');
        wall.style.setProperty('--rz', (-14 + tx * 4).toFixed(2) + 'deg');
      }
      const rr = reel.getBoundingClientRect();
      const vis = rr.bottom > 0 && rr.top < vh;
      if (vis !== stageVisible) { stageVisible = vis; if (vis) scheduleBg(active); else stopBg(); }
      if (vis) {
        const pos = clamp(-rr.top / vh, 0, N - .001);
        const target = clamp(Math.floor(pos + .35), 0, N - 1);
        if (target !== active) setActive(target, target > active ? 1 : -1);
        idxBars.forEach((b, k) => { b.style.transform = `scaleX(${clamp(pos - k + .35, 0, 1).toFixed(3)})`; });
      } else if (rr.top >= vh && active !== 0) setActive(0, -1);
    });
  }

  /* =================================================================
     GAME PAGE
     ================================================================= */
  if (PAGE === 'game') {
    const gi = G.findIndex(g => g.slug === body.dataset.slug), g = G[gi], x = GT(g), s = status(g);
    html.style.setProperty('--accent', g.accent);
    document.title = `${g.title} | nomorevalid`;
    $('#gpBack').href = homeUrl('#games');

    /* hero */
    $('#gpMedia').innerHTML = `<div class="shots">${g.shots.map(sh => `<img data-src="${shot(sh, 'lg')}" alt="" decoding="async" referrerpolicy="no-referrer">`).join('')}</div>
      <video muted playsinline loop preload="none" aria-hidden="true" style="transform:scale(${g.videoZoom || 1})"></video>`;
    $('#gpMeta').innerHTML = `<span class="dot"></span><span>${esc(x.genre)}</span>${s.d ? `<span class="rule"></span><span>${s.d.getUTCFullYear()}</span>` : ''}${s.chip ? `<span class="chip${s.soon ? ' soon' : ''}" style="--c:${g.accent}">${esc(s.chip)}</span>` : ''}`;
    $('#gpTitle').textContent = g.title;
    $('#gpTag').textContent = x.tagline;
    $('#gpActions').innerHTML = `
      ${g.trailer ? `<button class="btn solid" id="gpPlay" type="button">${PLAY}${esc(T('reel.trailer'))}</button>` : ''}
      <a class="btn ghost" href="${esc(g.steam)}" target="_blank" rel="noopener">${esc(s.soon ? T('reel.wishlist') : T('reel.steam'))}</a>
      ${g.youtube ? `<a class="btn ghost" href="${esc(g.youtube)}" target="_blank" rel="noopener">${icon('youtube', 'yt')}${esc(T('game.youtube'))}</a>` : ''}
      ${g.wiki ? `<a class="btn ghost" href="${esc(g.wiki)}" target="_blank" rel="noopener">${icon('book', 'yt')}${esc(T('game.wiki'))}</a>` : ''}`;
    const heroShow = slideshow($('#gpMedia')); heroShow.start();
    let bgHls = null, bgVid = null, vidTimer = 0;
    const stopBg = () => { clearTimeout(vidTimer); if (bgVid) { bgVid.pause(); $('#gpMedia').classList.remove('vid'); } if (bgHls) { bgHls.destroy(); bgHls = null; } if (bgVid) { bgVid.removeAttribute('src'); bgVid.load(); bgVid = null; } };
    const startBg = () => {
      stopBg();
      if (!canBgVideo || !g.trailer) return;
      vidTimer = setTimeout(async () => {
        if (isHls(g.trailer)) { try { await loadHls(); } catch (e) { return; } }
        if (tmOpen) return;
        bgVid = $('#gpMedia video'); bgHls = attach(bgVid, g.trailer, 1080, stopBg);
        bgVid.muted = true; bgVid.onplaying = () => $('#gpMedia').classList.add('vid'); bgVid.play().catch(() => {});
      }, 1200);
    };
    startBg();
    onTrailerClose = startBg;
    if (g.trailer) $('#gpPlay').addEventListener('click', e => { const r = e.currentTarget.getBoundingClientRect(); openTrailer(g, r.left + r.width / 2, r.top + r.height / 2, stopBg); });
    requestAnimationFrame(() => requestAnimationFrame(() => $('.gp-hero').classList.add('in')));

    /* about + features */
    $('#gpAbout').innerHTML = x.about.map(p => `<p>${esc(p)}</p>`).join('');
    $('#gpFeatures').innerHTML = x.features.map((f, i) => `<li style="--i:${i}">${esc(f)}</li>`).join('');

    /* gallery + lightbox */
    const big = g.shots.map(sh => shot(sh, 'lg'));
    $('#gpGallery').innerHTML = g.shots.map((sh, i) => `<button type="button" data-i="${i}" style="--i:${i}" aria-label="${esc(g.title)} ${i + 1}/${g.shots.length}"><img src="${i === 0 ? big[0] : shot(sh, 'lg')}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"></button>`).join('');
    const lb = $('#lb'), lbImg = $('#lbImg'), lbCount = $('#lbCount');
    let lbI = 0, lbFocus = null;
    $('.lb-x', lb).setAttribute('aria-label', T('game.close'));
    $('.lb-prev', lb).setAttribute('aria-label', T('game.prev'));
    $('.lb-next', lb).setAttribute('aria-label', T('game.nextImg'));
    const lbShow = i => { lbI = (i + big.length) % big.length; lbImg.style.opacity = 0; const im = new Image(); im.referrerPolicy = 'no-referrer'; im.onload = () => { lbImg.src = im.src; lbImg.style.opacity = 1; }; im.src = big[lbI]; lbCount.textContent = `${lbI + 1} / ${big.length}`; };
    const lbOpen = i => { lbFocus = document.activeElement; lbShow(i); lb.classList.add('on'); lb.setAttribute('aria-hidden', 'false'); body.classList.add('lock'); $('.lb-x', lb).focus({ preventScroll: true }); };
    const lbClose = () => { if (!lb.classList.contains('on')) return; lb.classList.remove('on'); lb.setAttribute('aria-hidden', 'true'); body.classList.remove('lock'); if (lbFocus) lbFocus.focus({ preventScroll: true }); };
    $('#gpGallery').addEventListener('click', e => { const b = e.target.closest('button'); if (b) lbOpen(+b.dataset.i); });
    $('.lb-x', lb).addEventListener('click', lbClose);
    $('.lb-prev', lb).addEventListener('click', () => lbShow(lbI - 1));
    $('.lb-next', lb).addEventListener('click', () => lbShow(lbI + 1));
    lb.addEventListener('click', e => { if (e.target === lb) lbClose(); });
    addEventListener('keydown', e => { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') lbClose(); if (e.key === 'ArrowRight') lbShow(lbI + 1); if (e.key === 'ArrowLeft') lbShow(lbI - 1); });

    /* details */
    const plats = g.platforms.map(p => `<span>${icon(p)}${PLAT_NAME[p]}</span>`).join('');
    $('#gpDetails').innerHTML = [
      [T('game.release'), s.d ? fmtDate(s.d) : T('game.tba')],
      [T('game.genre'), x.genre],
      [T('game.developer'), g.developer],
      [T('game.publisher'), g.publisher]
    ].map(([k, v]) => `<div><dt class="label">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('') + `<div><dt class="label">${esc(T('game.platforms'))}</dt><dd class="plats">${plats}</dd></div>`;
    if (g.widget !== false) $('#gpWidget').innerHTML = `<iframe class="gp-widget" src="https://store.steampowered.com/widget/${g.appid}/" title="${esc(g.title)} Steam" loading="lazy"></iframe>`;

    /* system requirements */
    const keys = ['os', 'cpu', 'ram', 'gpu', 'dx', 'storage', 'sound'];
    const platsAvail = g.platforms.filter(p => g.sys[p]);
    const pane = p => {
      const r = g.sys[p], hasRec = !!r.rec;
      const rows = keys.filter(k => (r.min && r.min[k]) || (r.rec && r.rec[k])).map(k => `<tr><th scope="row">${esc(T('game.' + k))}</th><td>${esc((r.min && r.min[k]) || '')}</td>${hasRec ? `<td>${esc((r.rec && r.rec[k]) || '')}</td>` : ''}</tr>`).join('');
      return `<table class="sys-table sys-pane"><thead><tr><th></th><th>${esc(T('game.min'))}</th>${hasRec ? `<th>${esc(T('game.rec'))}</th>` : ''}</tr></thead><tbody>${rows}</tbody></table>`;
    };
    $('#gpSys').innerHTML = `<div class="sys-tabs" role="tablist">${platsAvail.map((p, i) => `<button type="button" role="tab" data-p="${p}" class="${i === 0 ? 'on' : ''}" aria-selected="${i === 0}">${PLAT_NAME[p]}</button>`).join('')}</div><div id="sysPane">${pane(platsAvail[0])}</div>`;
    $('#gpSys .sys-tabs').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('#gpSys .sys-tabs button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
      $('#sysPane').innerHTML = pane(b.dataset.p);
    });

    /* next game */
    const nx = G[(gi + 1) % N];
    const next = $('#gpNext');
    next.href = pageUrl(nx.slug);
    next.innerHTML = `<span class="bg" style="background-image:url('${shot(nx.shots[0], 'lg')}')"></span><span class="in"><span class="label">${esc(T('game.next'))}</span><span class="t">${esc(nx.title)}</span></span>`;
  }

  /* =================================================================
     LEGAL PAGES
     ================================================================= */
  if (PAGE === 'legal' || PAGE === 'press') {
    if (LANG !== 'en' && $('.legal-note')) $('.legal-note').hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => $('.legal-head').classList.add('in')));
    const links = new Map($$('.toc a').map(a => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.remove('on'));
      const a = links.get(e.target.id); if (a) a.classList.add('on');
    }), { rootMargin: '-30% 0px -60% 0px' });
    $$('.doc section').forEach(sec => spy.observe(sec));
  }

  watch();
  requestAnimationFrame(frame);
})();

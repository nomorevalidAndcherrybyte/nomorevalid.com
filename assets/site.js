/* nomorevalid: shared site script (home + game pages). Content lives in data.js and i18n.js. */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const MOTION = (() => { try { return localStorage.getItem('nmv-motion'); } catch (e) { return null; } })();
  let reduce = MOTION === 'reduce' || (MOTION !== 'full' && matchMedia('(prefers-reduced-motion: reduce)').matches);
  document.documentElement.classList.toggle('rm', MOTION === 'reduce');
  document.documentElement.classList.toggle('rm-off', MOTION === 'full');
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
    share: '<path d="M12 14.5V3.5M7.8 7.7L12 3.5l4.2 4.2"/><path d="M8 11H6.5A1.5 1.5 0 0 0 5 12.5v7A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-7a1.5 1.5 0 0 0-1.5-1.5H16"/>',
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
  let toastEl = null, toastT = 0;
  const toast = msg => {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); toastEl.setAttribute('aria-live', 'polite'); body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 2400);
  };
  /* hooks the page sections fill in, used by keyboard and gamepad controls */
  const PAD = {};

  /* reduce-motion switch in the nav (candle; struck through while motion is reduced) */
  const motionBtn = $('#motionBtn');
  const paintMotion = () => {
    if (!motionBtn) return;
    motionBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c-2.6 3.6-4.2 5.6-4.2 8.6a4.2 4.2 0 008.4 0C16.2 8.6 14.6 6.6 12 3z"/><path d="M10 21h4M12 16v5"/>${reduce ? '<path class="slash" d="M4 4l16 16"/>' : ''}</svg>`;
    motionBtn.setAttribute('aria-pressed', reduce);
    motionBtn.setAttribute('aria-label', T('foot.motion'));
    motionBtn.title = `${T('foot.motion')}: ${reduce ? T('foot.on') : T('foot.off')}`;
  };
  paintMotion();
  if (motionBtn) motionBtn.addEventListener('click', () => {
    reduce = !reduce;
    store('nmv-motion', reduce ? 'reduce' : 'full');
    html.classList.toggle('rm', reduce); html.classList.toggle('rm-off', !reduce);
    paintMotion();
    toast(T(reduce ? 'motion.reduced' : 'motion.full'));
    dispatchEvent(new Event('nmv-motion'));
  });

  /* ---------- reveal on view ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15, rootMargin: '0px 0px -5% 0px' });
  const watch = () => $$('.reveal-watch, .head .h2, .rv, #aboutTitle, .foot, .comm-in .h2, .feat, .gal, .gp-h').forEach(el => { if (!el.classList.contains('in')) io.observe(el); });

  /* ---------- smooth wheel + jumps ---------- */
  let sT = scrollY, sC = scrollY, smooth = false, sK = .1, jumping = false;
  const maxS = () => document.documentElement.scrollHeight - innerHeight;
  if (fine) addEventListener('wheel', e => {
    if (reduce || e.ctrlKey || body.classList.contains('lock') || e.target.closest('.tm, .lb, .lang-list')) return;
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
  const canBgVideo = () => fine && innerWidth > 900 && !reduce && !(navigator.connection && navigator.connection.saveData);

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
  const typing = el => !!el && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable);
  const tmToggle = () => { if (tmV.paused) tmV.play().catch(() => {}); else tmV.pause(); };
  const tmSeek = d => { if (isFinite(tmV.duration)) tmV.currentTime = clamp(tmV.currentTime + d, 0, tmV.duration - .1); };
  const tmFull = () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); else (tm.requestFullscreen ? tm.requestFullscreen() : Promise.reject()).catch(() => { if (tmV.webkitEnterFullscreen) tmV.webkitEnterFullscreen(); }); };
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (document.fullscreenElement) return; closeTrailer(); setMenu(false); if (langBox) langBox.classList.remove('open'); return; }
    if (!tmOpen || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toLowerCase(), onVideo = e.target === tmV;
    if ((k === ' ' || k === 'k') && !onVideo) { e.preventDefault(); tmToggle(); }
    else if (k === 'k' && onVideo) { e.preventDefault(); tmToggle(); }
    else if (k === 'm') { e.preventDefault(); tmV.muted = !tmV.muted; }
    else if (k === 'f') { e.preventDefault(); tmFull(); }
    else if ((k === 'arrowleft' || k === 'arrowright' || k === 'j' || k === 'l') && !onVideo) { e.preventDefault(); tmSeek(k === 'arrowleft' || k === 'j' ? -5 : 5); }
  });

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
        const NL = S.newsletter || {};
        if (NL.provider === 'buttondown' && NL.buttondown) {
          /* Buttondown keeps the list and sends the launch email with an unsubscribe link */
          const fd = new FormData(); fd.append('email', email); fd.append('tag', 'nuvereth-launch'); fd.append('metadata__language', LANG);
          await fetch(`https://buttondown.com/api/emails/embed-subscribe/${encodeURIComponent(NL.buttondown)}`, { method: 'POST', body: fd, mode: 'no-cors', signal: ctl.signal });
        } else {
          const r = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(NL.to)}`, {
            method: 'POST', signal: ctl.signal,
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ email, language: LANG, _subject: 'Nuvereth launch list: new sign-up', _template: 'table', _captcha: 'false' })
          });
          const data = await r.json().catch(() => ({}));
          if (!r.ok || String(data.success) === 'false') { console.warn('notify:', r.status, data.message || ''); throw new Error(data.message || r.status); }
        }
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
    const reelY = i => reel.getBoundingClientRect().top + scrollY + i * innerHeight + 2;
    const jumpGame = i => goTo(reelY(clamp(i, 0, N - 1)));
    $('#gIndex').addEventListener('click', e => { const b = e.target.closest('button'); if (b) jumpGame(+b.dataset.i); });

    let active = -1, stageVisible = false, bgHls = null, bgVid = null, vidTimer = 0, show = null;
    function stopBg() {
      clearTimeout(vidTimer);
      if (bgVid) { bgVid.pause(); bgVid.closest('.g-bg').classList.remove('vid'); }
      if (bgHls) { bgHls.destroy(); bgHls = null; }
      if (bgVid) { bgVid.removeAttribute('src'); bgVid.load(); bgVid = null; }
    }
    function scheduleBg(i) {
      stopBg();
      if (!canBgVideo() || !G[i].trailer || tmOpen || !stageVisible) return;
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
    addEventListener('nmv-motion', () => { if (reduce) { stopBg(); if (show) show.stop(); } else { if (show) show.start(); scheduleBg(active); } });

    /* keyboard: arrows / J K / Page keys move through the reel, 1-5 jump to a game */
    addEventListener('keydown', e => {
      if (tmOpen || e.ctrlKey || e.metaKey || e.altKey || typing(e.target) || body.classList.contains('lock')) return;
      const k = e.key;
      if (/^[1-9]$/.test(k) && +k <= N) { e.preventDefault(); jumpGame(+k - 1); return; }
      if (!stageVisible) return;
      const rr = reel.getBoundingClientRect(); if (rr.top > 2 || rr.bottom < innerHeight - 2) return;
      const dir = (k === 'ArrowDown' || k === 'PageDown' || k === 'j') ? 1 : (k === 'ArrowUp' || k === 'PageUp' || k === 'k') ? -1 : 0;
      if (!dir || (dir > 0 && active === N - 1) || (dir < 0 && active === 0)) return;
      e.preventDefault(); jumpGame(active + dir);
    });

    /* shareable links: nomorevalid.com/#draggable opens the reel at that game */
    const slugAt = h => G.findIndex(g => '#' + g.slug === h);
    const deep = slugAt(location.hash);
    if (deep >= 0) swrite('nmv3', '1');
    addEventListener('hashchange', () => { const i = slugAt(location.hash); if (i >= 0) jumpGame(i); });
    let hashSlug = '';
    tasks.push(() => {
      const want = stageVisible && active >= 0 ? '#' + G[active].slug : '';
      if (want === hashSlug) return;
      hashSlug = want;
      if (want || slugAt(location.hash) >= 0) history.replaceState(null, '', location.pathname + location.search + want);
    });

    PAD.games = dir => {
      const rr = reel.getBoundingClientRect(), inReel = rr.top <= 2 && rr.bottom >= innerHeight - 2;
      jumpGame(inReel ? active + dir : (active < 0 ? 0 : active));
    };
    PAD.trailer = () => { const b = stageVisible ? $('.play', items[active]) : null; (b || $('#heroTrailer')).click(); };
    PAD.reelItem = el => el.closest('.g-item');
    PAD.reelShow = i => { const rr = reel.getBoundingClientRect(); if (active !== i || rr.top > 2 || rr.bottom < innerHeight - 2) jumpGame(i); };
    PAD.reelMove = (dir, from) => { const to = from + dir; if (to < 0 || to > N - 1) return false; jumpGame(to); return to; };
    PAD.reelFocus = i => { const b = $('a, button', items[i]); if (b) b.focus({ preventScroll: true }); };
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
    if (deep >= 0) requestAnimationFrame(() => { const y = reelY(deep); scrollTo(0, y); sT = sC = y; });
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
      ${g.wiki ? `<a class="btn ghost" href="${esc(g.wiki)}" target="_blank" rel="noopener">${icon('book', 'yt')}${esc(T('game.wiki'))}</a>` : ''}
      <button class="btn ghost" id="gpShare" type="button">${icon('share', 'yt')}${esc(T('game.share'))}</button>`;
    $('#gpShare').addEventListener('click', async () => {
      const canon = $('link[rel="canonical"]');
      const url = canon ? canon.href : location.href;
      const data = { title: `${g.title} | nomorevalid`, text: T('share.text', { game: g.title }), url };
      if (navigator.share && !fine) { try { await navigator.share(data); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
      try { await navigator.clipboard.writeText(url); }
      catch (e) { const ta = document.createElement('textarea'); ta.value = url; ta.style.cssText = 'position:fixed;opacity:0'; body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (x) {} ta.remove(); }
      toast(T('share.copied'));
    });
    PAD.games = dir => leaveTo(pageUrl(G[(gi + dir + N) % N].slug));
    PAD.trailer = () => { const b = $('#gpPlay'); if (b) b.click(); };
    const heroShow = slideshow($('#gpMedia')); heroShow.start();
    let bgHls = null, bgVid = null, vidTimer = 0;
    const stopBg = () => { clearTimeout(vidTimer); if (bgVid) { bgVid.pause(); $('#gpMedia').classList.remove('vid'); } if (bgHls) { bgHls.destroy(); bgHls = null; } if (bgVid) { bgVid.removeAttribute('src'); bgVid.load(); bgVid = null; } };
    const startBg = () => {
      stopBg();
      if (!canBgVideo() || !g.trailer) return;
      vidTimer = setTimeout(async () => {
        if (isHls(g.trailer)) { try { await loadHls(); } catch (e) { return; } }
        if (tmOpen) return;
        bgVid = $('#gpMedia video'); bgHls = attach(bgVid, g.trailer, 1080, stopBg);
        bgVid.muted = true; bgVid.onplaying = () => $('#gpMedia').classList.add('vid'); bgVid.play().catch(() => {});
      }, 1200);
    };
    startBg();
    onTrailerClose = startBg;
    addEventListener('nmv-motion', () => { if (reduce) { stopBg(); heroShow.stop(); } else { heroShow.start(); startBg(); } });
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
    PAD.lbOpen = () => lb.classList.contains('on');
    PAD.lbClose = lbClose;
    PAD.images = d => lbShow(lbI + d);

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

  if (PAGE === 'press') {
    const CRC = new Uint32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
    const crc32 = u8 => { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
    const zip = files => {
      /* store-only zip: images are already compressed */
      const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
      const d = new Date(), dt = ((d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1)), dd = (((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate());
      for (const f of files) {
        const name = enc.encode(f.name), crc = crc32(f.data), n = f.data.length;
        const h = new DataView(new ArrayBuffer(30));
        [[0, 0x04034b50, 4], [4, 20, 2], [6, 0x0800, 2], [8, 0, 2], [10, dt, 2], [12, dd, 2], [14, crc, 4], [18, n, 4], [22, n, 4], [26, name.length, 2], [28, 0, 2]].forEach(([o, v, z]) => z === 4 ? h.setUint32(o, v, true) : h.setUint16(o, v, true));
        const c = new DataView(new ArrayBuffer(46));
        [[0, 0x02014b50, 4], [4, 20, 2], [6, 20, 2], [8, 0x0800, 2], [10, 0, 2], [12, dt, 2], [14, dd, 2], [16, crc, 4], [20, n, 4], [24, n, 4], [28, name.length, 2], [30, 0, 2], [32, 0, 2], [34, 0, 2], [36, 0, 2], [38, 0, 4], [42, off, 4]].forEach(([o, v, z]) => z === 4 ? c.setUint32(o, v, true) : c.setUint16(o, v, true));
        parts.push(h, name, f.data); cen.push(c, name); off += 30 + name.length + n;
      }
      const cenSize = cen.reduce((a, x) => a + x.byteLength, 0), e = new DataView(new ArrayBuffer(22));
      [[0, 0x06054b50, 4], [8, files.length, 2], [10, files.length, 2], [12, cenSize, 4], [16, off, 4]].forEach(([o, v, z]) => z === 4 ? e.setUint32(o, v, true) : e.setUint16(o, v, true));
      return new Blob([...parts, ...cen, e], { type: 'application/zip' });
    };
    $$('.pk-zip').forEach(btn => btn.addEventListener('click', async () => {
      if (btn.disabled) return;
      const art = btn.closest('.pk-game'), slug = art.id, label = btn.textContent;
      const urls = [...new Set($$('.pk-shots a, .pk-files a', art).map(a => a.href))];
      const names = new Set();
      const nameFor = (u, i) => {
        let n = /steamstatic/.test(u) ? `${slug}-screenshot-${i + 1}.jpg` : decodeURIComponent(u.split('/').pop().split('?')[0]);
        while (names.has(n)) n = n.replace(/(\.\w+)$/, '-' + i + '$1');
        names.add(n); return n;
      };
      btn.disabled = true;
      try {
        const files = []; let done = 0, shotN = 0;
        btn.textContent = T('press.zipping', { n: 0, t: urls.length });
        for (const u of urls) {
          const r = await fetch(u, { referrerPolicy: 'no-referrer' });
          if (!r.ok) throw new Error(r.status);
          files.push({ name: nameFor(u, /steamstatic/.test(u) ? shotN++ : done), data: new Uint8Array(await r.arrayBuffer()) });
          btn.textContent = T('press.zipping', { n: ++done, t: urls.length });
        }
        const a = document.createElement('a'); a.href = URL.createObjectURL(zip(files)); a.download = `${slug}-press-kit.zip`;
        body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 30000);
        btn.textContent = label;
      } catch (e) { console.warn('zip:', e); btn.textContent = label; toast(T('press.zipfail')); }
      btn.disabled = false;
    }));
  }

  /* =================================================================
     GAMEPAD: stick / d-pad move focus, A selects, B goes back,
     LB / RB switch games (or images), Y plays the trailer, right stick scrolls
     ================================================================= */
  if ('getGamepads' in navigator) {
    let running = false, reelAt = 0, kind = 'xbox', hintKey = '', hints = null, prev = [], rep = { dir: '', t: 0, n: 0 };
    const GLYPH = {
      xbox: { a: 'A', b: 'B', y: 'Y', lb: 'LB', rb: 'RB', start: '☰', rs: 'RS' },
      ps: { a: '✕', b: '○', y: '△', lb: 'L1', rb: 'R1', start: '≡', rs: 'R3' }
    };
    const lbOn = () => !!(PAD.lbOpen && PAD.lbOpen());
    const langOn = () => !!(langBox && langBox.classList.contains('open'));
    const visible = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    const scope = () => tmOpen ? tm : lbOn() ? $('#lb') : langOn() ? langBox : body.classList.contains('menu-open') ? [menuBtn, mnav] : document;
    const focusables = () => {
      const sc = scope(), roots = Array.isArray(sc) ? sc : [sc];
      return roots.flatMap(r => r.matches && r.matches('button') ? [r] : $$('a[href], button:not([disabled]), input:not([disabled]):not([type=hidden]), select, [tabindex]:not([tabindex="-1"])', r))
        .filter(el => el.tabIndex >= 0 && !el.closest('[aria-hidden="true"]') && !el.classList.contains('skip') && !el.closest('[hidden]')
          && (!el.closest('.lang-list') || langOn()) && !(el.closest('#nav') && nav.classList.contains('hide')) && visible(el));
    };
    const cur = () => { const a = document.activeElement; return a && a !== body && a !== html ? a : null; };
    const ensureVisible = el => {
      if (getComputedStyle(el).position === 'fixed' || el.closest('#nav, .tm, .lb, .mnav, .g-item, #gIndex')) return;
      const r = el.getBoundingClientRect();
      if (r.top < 90 || r.bottom > innerHeight - 80) goTo(scrollY + r.top - innerHeight * .38);
    };
    const focusEl = el => { if (!el) return; if (PAD.reelItem && PAD.reelItem(el)) PAD.reelShow(+PAD.reelItem(el).dataset.i); el.focus({ preventScroll: true }); if (el.closest('#nav')) nav.classList.remove('hide'); ensureVisible(el); };
    const firstInView = list => {
      const inView = list.filter(e => { const r = e.getBoundingClientRect(); return r.bottom > 70 && r.top < innerHeight - 40; });
      return (inView.length ? inView : list).sort((a, b) => { const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return (ra.top - rb.top) || (ra.left - rb.left); })[0];
    };
    const move = dir => {
      const list = focusables(), c = cur();
      if (!list.length) { if (dir === 'down' || dir === 'up') goTo(scrollY + (dir === 'down' ? 1 : -1) * innerHeight * .7); return; }
      /* in the home reel, up / down move to the previous / next game */
      if (c && PAD.reelItem && PAD.reelItem(c) && (dir === 'up' || dir === 'down')) {
        if (performance.now() - reelAt < 700) return;
        const k = $$('a, button', PAD.reelItem(c)).indexOf(c);
        const to = PAD.reelMove(dir === 'down' ? 1 : -1, +PAD.reelItem(c).dataset.i);
        if (to !== false) { reelAt = performance.now(); const btns = $$('a, button', $$('.g-item')[to]); focusEl(btns[Math.min(k, btns.length - 1)] || btns[0]); return; }
      }
      if (!c || !list.includes(c)) return focusEl(firstInView(list));
      /* focus scrolled out of view: pick up from what is on screen now */
      { const r = c.getBoundingClientRect(); if (!tmOpen && !lbOn() && getComputedStyle(c).position !== 'fixed' && !c.closest('#nav') && (r.bottom < 0 || r.top > innerHeight)) {
        const inView = list.filter(e => { const q = e.getBoundingClientRect(); return !e.closest('#nav') && q.bottom > 70 && q.top < innerHeight - 40; });
        if (inView.length) return focusEl(dir === 'up' ? inView.sort((x, y) => y.getBoundingClientRect().top - x.getBoundingClientRect().top)[0] : firstInView(inView));
        if (dir === 'up' || dir === 'down') return goTo(scrollY + (dir === 'down' ? 1 : -1) * innerHeight * .7);
      } }
      if (lbOn() && (dir === 'left' || dir === 'right')) { PAD.images(dir === 'left' ? -1 : 1); return; }
      if (tmOpen && (dir === 'left' || dir === 'right')) { tmSeek(dir === 'left' ? -5 : 5); return; }
      const a = c.getBoundingClientRect(), acx = a.left + a.width / 2, acy = a.top + a.height / 2;
      let best = null, bs = Infinity;
      for (const el of list) {
        if (el === c) continue;
        const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        let main, cross;
        if (dir === 'down') { if (cy <= acy + 4 || r.bottom <= a.bottom) continue; main = Math.max(0, r.top - a.bottom); cross = Math.max(0, r.left - a.right, a.left - r.right); }
        else if (dir === 'up') { if (cy >= acy - 4 || r.top >= a.top) continue; main = Math.max(0, a.top - r.bottom); cross = Math.max(0, r.left - a.right, a.left - r.right); }
        else if (dir === 'right') { if (cx <= acx + 4 || r.right <= a.right) continue; main = Math.max(0, r.left - a.right); cross = Math.max(0, r.top - a.bottom, a.top - r.bottom); }
        else { if (cx >= acx - 4 || r.left >= a.left) continue; main = Math.max(0, a.left - r.right); cross = Math.max(0, r.top - a.bottom, a.top - r.bottom); }
        const sc = main + cross * 3 + (dir === 'up' || dir === 'down' ? Math.abs(cx - acx) : Math.abs(cy - acy)) * .08;
        if (sc < bs) { bs = sc; best = el; }
      }
      const far = best && (dir === 'up' || dir === 'down') && bs > innerHeight * 1.1;
      if (best && !far) return focusEl(best);
      if (dir === 'up' || dir === 'down') goTo(scrollY + (dir === 'down' ? 1 : -1) * innerHeight * .7);
    };
    const press = () => {
      const c = cur();
      if (tmOpen && (!c || c === tmV || !tm.contains(c))) { tmToggle(); return; }
      if (!c) { const l = focusables(); if (l.length) focusEl(firstInView(l)); return; }
      if (c.tagName === 'INPUT' || c.tagName === 'SELECT') { c.focus(); return; }
      c.click();
    };
    const back = () => {
      if (document.fullscreenElement) { document.exitFullscreen().catch(() => {}); return; }
      if (tmOpen) return closeTrailer();
      if (lbOn()) return PAD.lbClose();
      if (langOn()) { langBox.classList.remove('open'); $('.lang-btn', langBox).focus(); return; }
      if (body.classList.contains('menu-open')) { setMenu(false); menuBtn.focus(); return; }
      if (PAGE === 'game') return leaveTo(homeUrl('#games'));
      if (PAGE !== 'home') return leaveTo(homeUrl(''));
      if (scrollY > 10) goTo(0);
    };
    const start = () => {
      if (menuBtn && getComputedStyle(menuBtn).display !== 'none') { setMenu(!body.classList.contains('menu-open')); if (body.classList.contains('menu-open')) setTimeout(() => focusEl($('a', mnav)), 60); else menuBtn.focus(); return; }
      nav.classList.remove('hide'); focusEl($('#nav a, #nav button'));
    };
    const ACT = {
      0: press, 1: back,
      3: () => { if (tmOpen) return; if (PAD.trailer) PAD.trailer(); },
      4: () => tmOpen ? tmSeek(-10) : lbOn() ? PAD.images(-1) : PAD.games && PAD.games(-1),
      5: () => tmOpen ? tmSeek(10) : lbOn() ? PAD.images(1) : PAD.games && PAD.games(1),
      9: start
    };
    const ctx = () => tmOpen ? 'tm' : lbOn() ? 'lb' : PAGE === 'home' ? 'home' : PAGE === 'game' ? 'game' : 'page';
    const renderHints = () => {
      const k = kind + ctx() + LANG; if (k === hintKey && hints) return; hintKey = k;
      if (!hints) { hints = document.createElement('div'); hints.className = 'pad-hints'; hints.setAttribute('aria-hidden', 'true'); body.appendChild(hints); }
      const g = GLYPH[kind], c = ctx(), it = [];
      const add = (keys, label) => it.push(`<span class="ph">${keys.map(x => `<b class="k${x.length > 1 ? ' w' : ''}">${esc(x)}</b>`).join('')}${esc(label)}</span>`);
      if (c === 'tm') { add([g.a], T('pad.play')); add([g.lb, g.rb], T('pad.seek')); add([g.b], T('pad.back')); }
      else if (c === 'lb') { add([g.lb, g.rb], T('pad.images')); add([g.b], T('pad.back')); }
      else {
        add([g.a], T('pad.select')); add([g.b], T('pad.back'));
        if (c === 'home' || c === 'game') { add([g.lb, g.rb], T('pad.games')); if (c === 'home' || G.find(x => x.slug === body.dataset.slug && x.trailer)) add([g.y], T('pad.trailer')); }
        add([g.rs], T('pad.scroll'));
      }
      hints.innerHTML = it.join('');
    };
    const padOn = () => { if (!html.classList.contains('pad')) html.classList.add('pad'); renderHints(); hints.classList.add('on'); };
    const padOff = () => { if (!html.classList.contains('pad')) return; html.classList.remove('pad'); if (hints) hints.classList.remove('on'); };
    addEventListener('pointermove', e => { if (e.movementX || e.movementY) padOff(); }, { passive: true });
    addEventListener('pointerdown', padOff, { passive: true });
    addEventListener('keydown', e => { if (e.key === 'Tab') padOff(); });
    const loop = t => {
      const pads = [...navigator.getGamepads()].filter(Boolean);
      if (!pads.length) { running = false; padOff(); return; }
      const p = pads.find(x => x.buttons.some(b => b.pressed) || x.axes.some(v => Math.abs(v) > .5)) || pads[0];
      kind = /xbox|045e|xinput/i.test(p.id) ? 'xbox' : /054c|playstation|dualsense|dualshock|^wireless controller/i.test(p.id) ? 'ps' : 'xbox';
      const btn = i => !!(p.buttons[i] && (p.buttons[i].pressed || p.buttons[i].value > .5));
      const ax = i => p.axes[i] || 0;
      let used = false;
      /* buttons: fire once per press */
      for (const i in ACT) { const now = btn(+i); if (now && !prev[i]) { used = true; padOn(); ACT[i](); } prev[i] = now; }
      /* directions with key-repeat */
      const dir = btn(12) || ax(1) < -.55 ? 'up' : btn(13) || ax(1) > .55 ? 'down' : btn(14) || ax(0) < -.55 ? 'left' : btn(15) || ax(0) > .55 ? 'right' : '';
      if (dir) {
        used = true;
        if (dir !== rep.dir) { rep = { dir, t: t + 380, n: 0 }; padOn(); move(dir); }
        else if (t >= rep.t) { rep.t = t + 130; move(dir); }
      } else rep.dir = '';
      /* right stick scrolls */
      const ry = Math.abs(ax(3)) > .2 ? ax(3) : 0;
      if (ry && !body.classList.contains('lock')) {
        used = true; padOn();
        if (!smooth) sT = sC = scrollY;
        sT = clamp(sT + ry * Math.abs(ry) * 34, 0, maxS()); smooth = true; sK = .2;
      }
      if (used) renderHints();
      requestAnimationFrame(loop);
    };
    const run = () => { if (running) return; running = true; requestAnimationFrame(loop); };
    addEventListener('gamepadconnected', run);
    if ([...navigator.getGamepads()].some(Boolean)) run();
  }

  watch();
  requestAnimationFrame(frame);
})();

// Forumun sol altına oyun menüsünü koyar; oyunu forumun üstünde pencere, sekmeyi kaplayan ya da tam ekran olarak açar.
(() => {
  const OPEN = 'som-acik';
  const MODES = [
    ['otoyol', 'Gece Otoyolu', 'Evi yüklemeden doğrudan sür', 'M8 3h8l5 18H3zM12 6v4M12 14v4'],
    ['ayri', 'Oyna', 'Kendi penceresinde açılır, forumu yenilesen de kapanmaz', 'M9 5h10v10M19 5l-9 9M15 13v6H5V9h6'],
    ['pencere', 'Pencere', 'Oynarken forumu kullan', 'M4 5h16v14H4zM4 9h16'],
    ['kapla', 'Pencereli tam ekran', 'Sekmenin tamamı', 'M4 5h16v14H4z'],
    ['tam', 'Tam ekran', 'Ekranın tamamı', 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5'],
    ['mini', 'Sol altta küçük', 'Sen gezin, ev açık kalsın', 'M4 5h16v14H4zM4 12h8v7H4z'],
  ];
  const CSS = `
    :host { all: initial; user-select: none !important; -webkit-user-select: none !important; } /* sayfada yazı seçilince tarayıcı oyunun çerçevesini de griye boyuyordu */
    * { box-sizing: border-box; }
    button { all: unset; box-sizing: border-box; cursor: pointer; }
    button:focus-visible { outline: 2px solid #f3e8d2; outline-offset: 2px; }
    svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; flex: none; }
    .kok { position: fixed; left: 16px; bottom: 16px; z-index: 2147483646; font: 600 14px/1.3 system-ui, sans-serif; color: #f3e8d2; }
    .ac { display: flex; align-items: center; gap: 10px; padding: 7px 16px 7px 8px; background: #173b3f; border-radius: 14px; box-shadow: 0 3px 0 #0f2a2d, 0 8px 22px rgba(0,0,0,.4); font-size: 15px; }
    .ac:hover { background: #28565a; }
    .ac img { width: 32px; height: 32px; border-radius: 8px; display: block; }
    .ac small { display: block; font-weight: 500; font-size: 12px; color: #b9c4b8; }
    .menu { position: absolute; left: 0; bottom: calc(100% + 10px); width: 258px; background: #173b3f; border-radius: 15px; padding: 8px; box-shadow: 0 4px 0 #0f2a2d, 0 14px 34px rgba(0,0,0,.5); }
    .menu button { display: flex; align-items: center; gap: 12px; width: 100%; padding: 9px 11px; border-radius: 10px; }
    .menu button:hover, .menu button:focus-visible { background: #28565a; }
    .menu small { display: block; font-weight: 500; font-size: 12px; color: #b9c4b8; }
    [hidden] { display: none !important; }
    .pencere { position: fixed; z-index: 2147483647; background: #120d0c; display: flex; flex-direction: column; overflow: hidden; will-change: transform; contain: layout paint style; }
    .pencere.pencere-m { border-radius: 14px; box-shadow: 0 0 0 2px #0f2a2d, 0 20px 60px rgba(0,0,0,.6); }
    .pencere.kapla-m, .pencere.tam-m { inset: 0 !important; width: 100% !important; height: 100% !important; }
    .baslik { display: none; align-items: center; gap: 4px; height: 36px; flex: none; padding: 0 6px 0 12px; background: #173b3f; color: #f3e8d2; font: 700 14px/1 system-ui, sans-serif; cursor: move; user-select: none; touch-action: none; }
    .pencere-m .baslik { display: flex; }
    .baslik span { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .baslik button { width: 32px; height: 26px; display: grid; place-items: center; border-radius: 7px; }
    .baslik button:hover { background: #28565a; } .baslik button.kapat:hover { background: #c2334d; }
    .baslik svg { width: 15px; height: 15px; }
    iframe { border: 0; flex: 1; width: 100%; min-height: 0; display: block; background: #120d0c; color-scheme: normal; }
    .kose { display: none; position: absolute; right: 0; bottom: 0; width: 22px; height: 22px; cursor: nwse-resize; touch-action: none; }
    .kose::after { content: ""; position: absolute; right: 4px; bottom: 4px; width: 10px; height: 10px; border: solid #f3e8d2; border-width: 0 2.5px 2.5px 0; border-radius: 0 0 5px 0; opacity: .8; }
    .pencere-m .kose { display: block; }
    /* sol altta duran küçük görüntü: üstte oda, altta isim ve düğmeler */
    .pencere.mini-m { left: 16px; bottom: 16px; width: 340px; height: 224px; max-width: calc(100vw - 32px); border-radius: 12px; box-shadow: 0 0 0 1px rgba(255,255,255,.09), 0 12px 34px rgba(0,0,0,.6); cursor: grab; touch-action: none; transition: left .22s cubic-bezier(.2,.8,.2,1), top .22s cubic-bezier(.2,.8,.2,1); }
    .pencere.mini-m.tasi { cursor: grabbing; transition: none; }
    .mini-m iframe { pointer-events: none; }
    .kus, .kal { display: none; position: absolute; left: 0; right: 0; align-items: center; gap: 8px; color: #fff; font: 700 14px/1.2 system-ui, sans-serif; user-select: none; text-shadow: 0 1px 3px rgba(0,0,0,.6); }
    .mini-m .kus, .mini-m .kal { display: flex; }
    .kus { top: 0; padding: 9px 12px 22px 8px; background: linear-gradient(rgba(0,0,0,.78), transparent); }
    .kal { bottom: 0; padding: 24px 8px 7px 14px; background: linear-gradient(transparent, rgba(0,0,0,.82)); }
    .kus img { width: 18px; height: 18px; border-radius: 5px; }
    .kus b, .kal span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 700; }
    .kal span { flex: 1; } .kal small { display: block; font-weight: 500; font-size: 12px; color: rgba(255,255,255,.74); } .kal small.uyari { color: #ffd76a; font-weight: 700; }
    .kus button, .kal button { width: 32px; height: 32px; display: grid; place-items: center; border-radius: 8px; flex: none; color: rgba(255,255,255,.85); }
    .kus button { width: 26px; height: 26px; }
    .kus button:hover, .kal button:hover { background: rgba(255,255,255,.16); color: #fff; } .kal button.kapat:hover { background: #c2334d; }
    .kal svg { width: 20px; height: 20px; stroke-width: 2; }
    .yok { display: none; position: absolute; inset: 0; flex-direction: column; align-items: center; justify-content: center; gap: 14px; background: linear-gradient(#1c1826, #0c0b10); color: #fff; font: 700 15px/1.3 system-ui, sans-serif; }
    .mini-m.bos .yok { display: flex; }
    .yok button { padding: 9px 16px; border-radius: 8px; background: rgba(255,255,255,.12); font-size: 14px; } .yok button:hover { background: rgba(255,255,255,.2); }`;

  // --- Oyuncu adı: herkes forumdaki adıyla oturur ---
  function readName(doc) {
    const link = doc.querySelector('.p-navgroup-link--user');
    if (!doc.querySelector('.p-nav, .p-navgroup')) return; // Cloudflare denetimi ya da hata sayfası: kayıtlı ada dokunma
    const name = (link?.querySelector('.p-navgroup-linkText')?.textContent || link?.querySelector('img[alt]')?.alt || '').trim().slice(0, 24);
    chrome.storage.local.set({ forumAdi: name });
  }
  readName(document);

  // --- Menü ---
  const el = (tag, cls, html = '') => Object.assign(document.createElement(tag), { className: cls, innerHTML: html });
  const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const host = document.createElement('div');
  host.id = 'som';
  const root = host.attachShadow({ mode: 'open' });
  root.append(el('style', '', CSS));
  const dock = el('div', 'kok');
  const menu = el('div', 'menu');
  menu.hidden = true;
  menu.role = 'menu';
  for (const [id, ad, alt, d] of MODES) {
    const b = el('button', '', `${icon(d)}<span>${ad}<small>${alt}</small></span>`);
    b.type = 'button'; b.role = 'menuitem';
    b.onclick = () => { menu.hidden = true; if (id === 'otoyol') chrome.runtime.sendMessage({som:'otoyol'}); else if (id === 'ayri') ayri(); else open(id); };
    menu.append(b);
  }
  const toggle = el('button', 'ac', `<img src="${chrome.runtime.getURL('assets/icon48.png')}" alt=""><span>Stuck On Me<small>Masalara bak</small></span>`);
  toggle.type = 'button';
  toggle.setAttribute('aria-haspopup', 'menu');
  toggle.onclick = () => { menu.hidden = !menu.hidden; if (!menu.hidden) menu.querySelector('button').focus(); };
  dock.append(menu, toggle);
  root.append(dock);
  document.documentElement.append(host);
  addEventListener('pointerdown', (e) => { if (e.target !== host) menu.hidden = true; });
  root.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { menu.hidden = true; toggle.focus(); } });

  // Varsayılan yol: oyun forum sayfasından bağımsız bir pencerede açılır
  const ayri = (room = '', db = '') => chrome.runtime.sendMessage({ som: 'ayri', room, db });

  // --- Forumun üstünde duran oyun penceresi ---
  let win, frame, mode = 'pencere', box;
  const clamp = (v, a, b) => Math.max(a, Math.min(Math.max(a, b), v));
  function place() {
    if (!win) return;
    box ??= { w: Math.round(innerWidth * 0.62), h: Math.round(innerHeight * 0.72), x: Math.round(innerWidth * 0.35), y: Math.round(innerHeight * 0.14) };
    if (mode === 'mini') { kose(); return; }
    const w = clamp(box.w, 420, innerWidth), h = clamp(box.h, 300, innerHeight);
    Object.assign(win.style, { width: `${w}px`, height: `${h}px`, left: `${clamp(box.x, 0, innerWidth - w)}px`, top: `${clamp(box.y, 0, innerHeight - h)}px` });
  }
  // Küçük görüntü hangi köşedeyse orada kalır: ys sağ mı, yu yukarı mı
  let kos = { s: 0, u: 0 };
  const kose = () => { win.style.width = win.style.height = ''; Object.assign(win.style, { left: `${kos.s ? Math.max(16, innerWidth - win.offsetWidth - 16) : 16}px`, top: `${kos.u ? 16 : Math.max(16, innerHeight - win.offsetHeight - 16)}px` }); };
  const save = () => chrome.storage.local.set({ pencere: { mode: mode === 'tam' ? 'kapla' : mode === 'mini' ? onceki : mode, box, kos } });
  let onceki = 'pencere';
  function setMode(m) {
    if (mode !== 'mini' && m === 'mini') onceki = mode === 'tam' ? 'kapla' : mode;
    mode = m; sessionStorage.setItem('som-mini', m === 'mini' ? '1' : '');
    win.className = `pencere ${m}-m`; bos();
    place();
    if (m === 'tam') win.requestFullscreen().catch(() => setMode('kapla'));
    else if (document.fullscreenElement) document.exitFullscreen();
    document.documentElement.style.overflow = (m === 'pencere' || m === 'mini') && !forum ? '' : 'hidden';
    frame.contentWindow?.postMessage({ som: 'mod', m }, '*');
    save();
  }
  const drag = (handle, move) => {
    handle.onpointerdown = (e) => {
      if (e.target.closest('button')) return;
      const from = { ...box, w: win.offsetWidth, h: win.offsetHeight, x: win.offsetLeft, y: win.offsetTop };
      handle.setPointerCapture(e.pointerId);
      frame.style.pointerEvents = 'none'; // yoksa farenin hareketini oyun çerçevesi yutar
      let raf = 0; handle.onpointermove = (g) => { box = { ...from, ...move(from, g.clientX - e.clientX, g.clientY - e.clientY) }; slid(); raf ||= requestAnimationFrame(() => { raf = 0; place(); }); };
      handle.onpointerup = handle.onpointercancel = () => { handle.onpointermove = null; frame.style.pointerEvents = ''; save(); };
    };
  };

  function build(room, db) {
    win = el('div', 'pencere');
    const bar = el('div', 'baslik', '<span>Stuck On Me</span>');
    const btn = (label, d, fn, cls = '') => { const b = el('button', cls, icon(d)); b.type = 'button'; b.title = label; b.setAttribute('aria-label', label); b.onclick = fn; bar.append(b); };
    btn('Küçült (masa açık kalır)', 'M5 18h14', kucult);
    btn('Pencereli tam ekran', MODES[2][3], () => setMode('kapla'));
    btn('Tam ekran', MODES[3][3], () => setMode('tam'));
    btn('Masadan kalk ve kapat', 'M5 5l14 14M19 5L5 19', close, 'kapat');
    bar.ondblclick = (e) => { if (!e.target.closest('button')) setMode('kapla'); };
    frame = document.createElement('iframe');
    frame.title = 'Stuck On Me';
    frame.allow = 'microphone; autoplay; clipboard-write; fullscreen; encrypted-media; gamepad; keyboard-map';
    frame.src = `${chrome.runtime.getURL('game.html')}#${new URLSearchParams({ oda: room, db })}`;
    const corner = el('div', 'kose');
    // küçük görüntünün üst ve alt şeridi
    const kus = el('div', 'kus', `<img src="${chrome.runtime.getURL('assets/icon48.png')}" alt=""><b>Stuck On Me</b>`), kal = el('div', 'kal', '<span>Stuck On Me<small></small></span>'), yok = el('div', 'yok', '<span>Masada değilsin.</span>');
    const kb = (yer, label, d, fn, cls = '', once) => { const b = el('button', cls, icon(d)); b.type = 'button'; b.title = label; b.setAttribute('aria-label', label); b.onclick = fn; if (once) yer.prepend(b); else yer.append(b); };
    kb(kus, 'Oyuna dön', 'M19 12H5M11 6l-6 6 6 6', geri, '', true); kb(kal, 'Büyüt', 'M14 4h6v6M20 4l-9 9M10 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5', geri); kb(kal, 'Kalk ve kapat', 'M3 5h18v12H3zM9 21h6M9.5 8.5l5 5M14.5 8.5l-5 5', close, 'kapat');
    const ac = el('button', '', 'Masalara bak'), kpt = el('button', '', 'Kapat'); ac.type = kpt.type = 'button'; ac.onclick = geri; kpt.onclick = close; const sira = el('div', ''); sira.style.cssText = 'display:flex;gap:8px'; sira.append(ac, kpt); yok.append(sira);
    win.append(bar, frame, corner, yok, kus, kal);
    win.addEventListener('pointerdown', (e) => { // tutup başka köşeye taşınır, dokununca büyür
      if (mode !== 'mini' || e.button || e.target.closest('button')) return; e.preventDefault(); win.setPointerCapture(e.pointerId); const x = win.offsetLeft, y = win.offsetTop; let oynadi = false;
      win.onpointermove = (g) => { const dx = g.clientX - e.clientX, dy = g.clientY - e.clientY; if (!oynadi && Math.hypot(dx, dy) < 5) return; oynadi = true; win.classList.add('tasi'); win.style.left = `${clamp(x + dx, 0, innerWidth - win.offsetWidth)}px`; win.style.top = `${clamp(y + dy, 0, innerHeight - win.offsetHeight)}px`; };
      win.onpointerup = win.onpointercancel = (g) => { win.onpointermove = win.onpointerup = win.onpointercancel = null; win.classList.remove('tasi'); if (!oynadi) { if (g.type === 'pointerup') geri(); return; } kos = { s: win.offsetLeft + win.offsetWidth / 2 > innerWidth / 2 ? 1 : 0, u: win.offsetTop + win.offsetHeight / 2 < innerHeight / 2 ? 1 : 0 }; kose(); save(); };
    });
    root.append(win);
    drag(bar, (f, dx, dy) => ({ x: clamp(f.x + dx, 0, innerWidth - f.w), y: clamp(f.y + dy, 0, innerHeight - f.h) }));
    drag(corner, (f, dx, dy) => ({ w: clamp(f.w + dx, 420, innerWidth - f.x), h: clamp(f.h + dy, 300, innerHeight - f.y) }));
  }
  async function open(m, room = '', db = '') {
    if (room && win && !sessionStorage.getItem(OPEN)) { win.remove(); win = null; } // masada değilken gelen davet, açık duran giriş ekranının yerine geçer
    if (!box) { const s = (await chrome.storage.local.get('pencere')).pencere; box = s?.box; kos = s?.kos || kos; onceki = s?.mode || onceki; m ??= sessionStorage.getItem('som-mini') ? 'mini' : s?.mode; }
    if (!win) build(room, db);
    win.hidden = false;
    dock.hidden = true;
    setMode(m || mode);
    getSelection()?.removeAllRanges();
    frame.focus();
  }
  // Forum kayarken oyun geri çekilir ki sayfa akıcı kalsın
  let slidT = 0;
  const slid = () => { const t = performance.now(); if (!win || win.hidden || mode !== 'pencere' || t - slidT < 90) return; slidT = t; frame.contentWindow?.postMessage({ som: 'kay' }, '*'); };
  addEventListener('scroll', slid, { passive: true, capture: true });
  const geri = () => { setMode(onceki); frame.focus(); };
  const bos = () => win?.classList.toggle('bos', !sessionStorage.getItem(OPEN));
  function kucult() { if (sessionStorage.getItem(OPEN)) setMode('mini'); else hide(); } // masadaysa köşede görünür kalır
  function hide() {
    if (document.fullscreenElement) document.exitFullscreen();
    win.hidden = true;
    dock.hidden = false;
    toggle.querySelector('small').textContent = sessionStorage.getItem(OPEN) ? 'Masan açık, geri dön' : 'Masalara bak';
    document.documentElement.style.overflow = forum ? 'hidden' : '';
  }
  // Oyuna haber verilir ki oyuncu masadan düzgün kalksın; yanıt gelmezse yine kapanır.
  let closing = 0;
  function close() { frame.contentWindow.postMessage({ som: 'kapat' }, '*'); clearTimeout(closing); closing = setTimeout(closed, 2500); }
  function closed() { clearTimeout(closing); if (!win) return; sessionStorage.removeItem(OPEN); sessionStorage.removeItem('som-mini'); hide(); win.remove(); win = null; }

  addEventListener('resize', () => { if (mode === 'pencere' || mode === 'mini') place(); });
  addEventListener('fullscreenchange', () => { if (win && mode === 'tam' && !document.fullscreenElement) setMode('kapla'); });
  addEventListener('message', (e) => {
    if (!win || e.source !== frame.contentWindow) return;
    if (e.data === 'som:gizle') kucult();
    if (e.data?.som === 'durum') { const q = e.data; root.querySelector('.kus b').textContent = q.oda; const s = root.querySelector('.kal span'); s.firstChild.data = q.ad; s.lastChild.textContent = q.not; s.lastChild.className = q.uyari ? 'uyari' : ''; }
    if (e.data === 'som:kapandi') closed();
    if (e.data === 'som:hazir') setMode(mode);
    if (e.data === 'som:odada') { sessionStorage.setItem(OPEN, '1'); bos(); }
    if (e.data === 'som:cikti') { sessionStorage.removeItem(OPEN); bos(); }
    const m = /^som:mod:(pencere|kapla|tam|mini)$/.exec(e.data);
    if (m) setMode(m[1]);
  });

  // --- Oyun açıkken forumda gezinme: sayfa yenilenirse oyun kapanır, bu yüzden forum kendi çerçevesinde açılır ---
  let forum;
  function browse(url) {
    if (!forum) {
      forum = document.createElement('iframe');
      forum.name = 'som-forum';
      forum.title = 'Forum';
      Object.assign(forum.style, { position: 'fixed', inset: 0, width: '100%', height: '100%', border: 0, zIndex: 2147483000, background: '#fff' });
      forum.onload = () => {
        let doc;
        try { doc = forum.contentDocument; if (!doc || forum.contentWindow.location.href === 'about:blank') return; } catch { return; }
        history.replaceState(null, '', forum.contentWindow.location.href);
        document.title = doc.title;
        readName(doc);
        doc.addEventListener('scroll', slid, { passive: true, capture: true });
        doc.addEventListener('pointerdown', () => { menu.hidden = true; });
        doc.defaultView.addEventListener('click', (e) => { const a = follow(e); if (a && a.origin !== location.origin) { e.preventDefault(); window.open(a.href, '_blank', 'noopener'); } });
      };
      host.before(forum); // oyunun çerçevesi yerinden oynatılmaz: taşınan iframe baştan yüklenir, oyun kapanırdı
      document.documentElement.style.overflow = 'hidden';
    }
    if (url) forum.src = url;
  }
  const follow = (e) => {
    const a = e.composedPath().find((n) => n.tagName === 'A' && n.href);
    if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return null;
    return /^https?:/.test(a.protocol) && (!a.target || a.target === '_self') && !a.hasAttribute('download') ? a : null;
  };
  addEventListener('click', (e) => { // window'da dinlenir: forumun kendi açılır pencereleri önce çalışır
    const a = win && follow(e);
    if (!a || (a.pathname === location.pathname && a.search === location.search && a.hash)) return;
    e.preventDefault();
    if (a.origin === location.origin) browse(a.href); else window.open(a.href, '_blank', 'noopener');
  });
  addEventListener('submit', (e) => {
    if (!win || e.defaultPrevented || e.target.target) return;
    browse();
    e.target.target = 'som-forum';
  });

  // --- Davet bağlantısı ---
  const fromLink = () => {
    const link = location.hash.match(/^#stuckonme(?:=([A-Z0-9]{5})(?:\/([a-z0-9.-]+))?)?$/i);
    if (!link) return false;
    history.replaceState(null, '', location.pathname + location.search);
    if (win && sessionStorage.getItem(OPEN)) open(undefined, (link[1] || '').toUpperCase(), link[2] || ''); else ayri((link[1] || '').toUpperCase(), link[2] || '');
    return true;
  };
  addEventListener('hashchange', fromLink); // davete forumun içinden tıklanınca sayfa yeniden yüklenmez
  if (!fromLink() && sessionStorage.getItem(OPEN)) open(); // sayfa yenilendi: masaya geri dön
})();

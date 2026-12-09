/* MyCard web: your card, scanning, groups, import and Excel, all kept on this device only. */
(function () {
  'use strict';
  const D = window.CardDesigns;
  const esc = D.esc;
  const KEY = 'mycard.web.v1';
  const WEB_CARD = 'https://muhabiba23-collab.github.io/card/';
  const $ = (sel, root) => (root || document).querySelector(sel);
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const ICON = (n) => `icons/${n}.webp`;

  /* ---------- data, kept in this browser only ---------- */
  const DEFAULT = {
    profile: { name: 'Your Name', title: 'Your job title', company: 'Your Company', phone: '', email: '', website: '', linkedin: '', location: '', photo: '', logo: '', circle: 'photo' },
    contacts: [],
    groups: [{ id: 'g-clients', name: 'Clients' }, { id: 'g-gov', name: 'Government' }, { id: 'g-partners', name: 'Partners' }, { id: 'g-vendors', name: 'Vendors' }],
    settings: { designId: D.BUILTIN[0].id, orientation: 'portrait', appBg: '#EEF1F5', appBtn: '#2563EB', appAuto: true },
  };
  let S;
  try { S = Object.assign({}, DEFAULT, JSON.parse(localStorage.getItem(KEY) || 'null') || {}); } catch (e) { S = JSON.parse(JSON.stringify(DEFAULT)); }
  S.settings = Object.assign({}, DEFAULT.settings, S.settings || {});
  S.profile = Object.assign({}, DEFAULT.profile, S.profile || {});
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Storage is full. Export a backup and remove some photos.'); }
  };
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

  let view = { name: 'home' };
  let query = '';

  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => t.classList.remove('on'), 2600);
  }

  /* ---------- app colours ---------- */
  const PRESETS = [['Cloud', '#EEF1F5', '#2563EB'], ['Sand', '#F6EFE3', '#9A6B2F'], ['Sage', '#E9F1EA', '#15803D'], ['Blush', '#FBEAF1', '#DB2777'], ['Lavender', '#F1ECFD', '#7C3AED'],
    ['Midnight', '#0B0B0D', '#D4B26A'], ['Navy', '#0B1530', '#60A5FA'], ['Forest', '#071A14', '#34D399'], ['Plum', '#1A0B1E', '#F472B6'], ['Graphite', '#1C1E22', '#F97316']];
  const BGS = ['#FFFFFF', '#EEF1F5', '#F6EFE3', '#E9F1EA', '#FBEAF1', '#F1ECFD', '#FDF1EC', '#0B0B0D', '#0B1530', '#071A14', '#1A0B1E', '#1C1E22'];
  const BTNS = ['#2563EB', '#1E3A8A', '#15803D', '#0F9F7A', '#9A6B2F', '#D4B26A', '#EA580C', '#DC2626', '#DB2777', '#B0606C', '#7C3AED', '#111111', '#60A5FA', '#34D399', '#F472B6', '#F97316'];
  const MATCH = { '#FFFFFF': '#2563EB', '#EEF1F5': '#2563EB', '#F6EFE3': '#9A6B2F', '#E9F1EA': '#15803D', '#FBEAF1': '#DB2777', '#F1ECFD': '#7C3AED', '#FDF1EC': '#EA580C', '#0B0B0D': '#D4B26A', '#0B1530': '#60A5FA', '#071A14': '#34D399', '#1A0B1E': '#F472B6', '#1C1E22': '#F97316' };
  function theme() {
    const st = S.settings, bg = st.appBg, dark = D.lum(bg) < 0.4;
    const btn = st.appAuto ? (MATCH[bg] || st.appBtn) : st.appBtn;
    return { bg, btn, dark, btnText: D.lum(btn) > 0.62 ? '#111111' : '#FFFFFF', surface: dark ? 'rgba(255,255,255,.08)' : '#FFFFFF', surface2: dark ? 'rgba(255,255,255,.05)' : '#F6F8FB', text: dark ? '#F5F5F4' : '#0B1220', muted: dark ? '#A8A29E' : '#64748B', border: dark ? 'rgba(255,255,255,.14)' : '#DCE2EA', sheet: dark ? '#1C1C20' : '#FFFFFF' };
  }
  function applyTheme() {
    const t = theme(), r = document.documentElement.style;
    Object.entries(t).forEach(([k, v]) => { if (typeof v === 'string') r.setProperty('--' + k, v); });
    r.colorScheme = t.dark ? 'dark' : 'light';
    const m = document.querySelector('meta[name=theme-color]');
    if (m) m.setAttribute('content', t.bg);
  }

  /* ---------- contacts helpers ---------- */
  function phoneKey(p) {
    let d = String(p || '').replace(/[^\d+]/g, '');
    if (d.startsWith('+')) d = d.slice(1);
    if (d.startsWith('00')) d = d.slice(2);
    if (d.startsWith('0') && d.length === 10) d = '971' + d.slice(1);
    return d.length >= 7 ? d.slice(-9) : '';
  }
  const emailKey = (e) => String(e || '').trim().toLowerCase();
  function findDup(c, ignoreId) {
    const pk = phoneKey(c.phone), ek = emailKey(c.email);
    return S.contacts.find((x) => x.id !== ignoreId && ((pk && phoneKey(x.phone) === pk) || (ek && emailKey(x.email) === ek)));
  }
  const vesc = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
  function vcard(p) {
    const parts = String(p.name || '').trim().split(/\s+/); const last = parts.length > 1 ? parts.pop() : ''; const first = parts.join(' ');
    return ['BEGIN:VCARD', 'VERSION:3.0', `N:${vesc(last)};${vesc(first)};;;`, `FN:${vesc(p.name)}`, p.company && `ORG:${vesc(p.company)}`, p.title && `TITLE:${vesc(p.title)}`,
      p.phone && `TEL;TYPE=CELL:${p.phone}`, p.email && `EMAIL:${p.email}`, p.website && `URL:${p.website}`, p.linkedin && `URL;TYPE=LinkedIn:${p.linkedin}`,
      p.location && `ADR;TYPE=WORK:;;;${vesc(p.location)};;;`, 'END:VCARD'].filter(Boolean).join('\n');
  }
  function cardUrl() {
    const p = S.profile, d = current();
    const o = { n: p.name, t: p.title, c: p.company, p: p.phone, e: p.email, w: p.website, l: p.linkedin, a: p.location, k: d.template === 'split' ? d.split.main : d.accent, b: d.template === 'split' ? '#FFFFFF' : d.bg[0] };
    Object.keys(o).forEach((k) => { if (!o[k]) delete o[k]; });
    return WEB_CARD + '#' + encodeURIComponent(JSON.stringify(o));
  }
  const blank = () => ({ name: '', title: '', company: '', phone: '', email: '', website: '' });
  function parseVcardBlock(t) {
    const r = blank();
    const lines = t.replace(/\r\n[ \t]/g, '').replace(/\n[ \t]/g, '').split(/\r?\n/);
    for (const raw of lines) {
      const i = raw.indexOf(':'); if (i < 0) continue;
      const key = raw.slice(0, i).split(';')[0].toUpperCase().replace(/^ITEM\d+\./, '');
      const val = raw.slice(i + 1).replace(/\\([,;\\])/g, '$1').replace(/\\n/gi, ' ').trim();
      if (key === 'FN') r.name = val;
      else if (key === 'N' && !r.name) r.name = val.split(';').slice(0, 2).reverse().filter(Boolean).join(' ');
      else if (key === 'ORG') r.company = val.split(';')[0];
      else if (key === 'TITLE') r.title = val;
      else if (key === 'TEL' && !r.phone) r.phone = val;
      else if (key === 'EMAIL' && !r.email) r.email = val;
      else if (key === 'URL' && !r.website) r.website = val;
    }
    return r;
  }
  function parseQr(data) {
    const t = String(data).trim();
    if (/BEGIN:VCARD/i.test(t)) return parseVcardBlock(t);
    const r = blank();
    if (/^MECARD:/i.test(t)) {
      t.slice(7).split(';').forEach((f) => { const [k, ...v] = f.split(':'); const val = v.join(':'); if (k === 'N') r.name = val.split(',').reverse().join(' ').trim(); if (k === 'TEL') r.phone = val; if (k === 'EMAIL') r.email = val; if (k === 'URL') r.website = val; if (k === 'ORG') r.company = val; });
      return r;
    }
    if (/^tel:/i.test(t)) r.phone = t.slice(4);
    else if (/^mailto:/i.test(t)) r.email = t.slice(7);
    else if (/@/.test(t)) r.email = t;
    else if (/^https?:\/\//i.test(t)) r.website = t;
    else if (/^[+\d][\d\s()-]{6,}$/.test(t)) r.phone = t;
    else r.name = t.slice(0, 60);
    return r;
  }
  const TITLE_W = /(manager|director|head|chief|officer|engineer|consultant|specialist|executive|president|founder|partner|lead|analyst|architect|sales|developer|designer|ceo|cto|cfo|coo|vp|advisor|associate)/i;
  const COMP_W = /(llc|l\.l\.c|ltd|inc|group|holding|company|co\.|corp|technolog|solutions|systems|bank|authority|ministry|fze|fzco|fz-llc|est\.|trading|consult)/i;
  function parseCardText(text) {
    const r = blank();
    const lines = String(text).split(/\n/).map((l) => l.trim()).filter((l) => l.length > 1);
    const used = new Set();
    lines.forEach((l, i) => {
      const em = l.match(/[\w.+-]+@[\w-]+\.[\w.-]+/);
      if (em && !r.email) { r.email = em[0].toLowerCase(); used.add(i); return; }
      const web = l.match(/(https?:\/\/)?(www\.)[\w-]+\.[\w./-]+/i) || (!em && l.match(/\b[\w-]+\.(com|ae|net|org|io|co|sa|qa|om|kw|eg)(\.\w{2})?\b/i));
      if (web && !r.website) { r.website = web[0]; used.add(i); return; }
      const ph = l.match(/(\+|00)?\d[\d\s().-]{7,}\d/);
      if (ph && !r.phone && ph[0].replace(/\D/g, '').length >= 8) { r.phone = ph[0].trim(); used.add(i); }
    });
    lines.forEach((l, i) => { if (!used.has(i) && !r.company && COMP_W.test(l)) { r.company = l; used.add(i); } });
    lines.forEach((l, i) => { if (!used.has(i) && !r.title && TITLE_W.test(l)) { r.title = l; used.add(i); } });
    const ni = lines.findIndex((l, i) => !used.has(i) && /^[A-Za-z][A-Za-z.'\- ]{2,40}$/.test(l) && l.split(/\s+/).length >= 2 && l.split(/\s+/).length <= 4);
    if (ni >= 0) { const n = lines[ni]; r.name = n === n.toUpperCase() ? n.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()) : n; }
    return r;
  }
  const newContact = (part, source) => Object.assign({ id: uid(), name: '', title: '', company: '', phone: '', email: '', website: '', groupId: '', note: '', source, createdAt: new Date().toISOString() }, part);
  const groupName = (id) => (S.groups.find((g) => g.id === id) || {}).name || 'No group';

  /* ---------- designs ---------- */
  const designs = () => (S.myDesigns || []).concat(D.BUILTIN);
  const current = () => designs().find((d) => d.id === S.settings.designId) || designs()[0];
  function cardHtml(d, maxW, maxH, withQr) {
    const r = D.renderCard(d, S.profile, { orientation: S.settings.orientation, vcard: withQr ? vcard(S.profile) : '', nfc: false });
    const k = Math.min(maxW / r.w, maxH / r.h);
    return `<div class="cardbox" style="width:${r.w * k}px;height:${r.h * k}px"><div class="scaled" style="transform:scale(${k})">${r.html}</div></div>`;
  }

  /* ---------- screens ---------- */
  function render() {
    applyTheme();
    const app = $('#app');
    if (view.name === 'home') app.innerHTML = homeView();
    else if (view.name === 'group') app.innerHTML = groupView(view.id);
    else if (view.name === 'edit') app.innerHTML = editView();
    else if (view.name === 'review') app.innerHTML = reviewView();
    else if (view.name === 'scan') app.innerHTML = scanView();
    else if (view.name === 'import') app.innerHTML = importView();
    else if (view.name === 'studio') { app.innerHTML = studioView(); renderStage(); }
    if (view.name === 'scan') startCamera(); else stopCamera();
    window.scrollTo(0, view.keepScroll || 0);
  }
  const go = (v) => { view = v; render(); };

  function homeView() {
    const d = current(), list = designs(), i = list.indexOf(d);
    const W = Math.min(window.innerWidth, 520) - 32, H = window.innerHeight * 0.55;
    return `<div class="wrap">
      <div class="top"><h1>My Card</h1><span style="display:flex;gap:8px">
        <button class="ib" data-a="themes" aria-label="App colors"><img src="${ICON('palette')}" alt=""></button>
        <button class="ib" data-a="edit" aria-label="Edit my card"><img src="${ICON('pencil')}" alt=""></button></span></div>
      <div class="slide" id="stage">${cardHtml(d, W, H, true)}</div>
      <div class="drow">
        <button class="ib" data-a="prev" aria-label="Previous design">‹</button>
        <button class="name" data-a="gallery"><b>${esc(d.name)}</b><small>${i + 1} / ${list.length} · tap to see all</small></button>
        <button class="ib" data-a="next" aria-label="Next design">›</button>
        <button class="ib" data-a="orient" aria-label="Vertical or horizontal">${S.settings.orientation === 'portrait' ? '▭' : '▯'}</button>
      </div>
      <div class="edit-row">
        <button class="btn pri" data-a="studio"><img src="${ICON('palette')}" alt="">Edit design</button>
        <button class="btn" data-a="edit"><img src="${ICON('pencil')}" alt="">My details</button>
      </div>
      <div class="actions">
        <button class="act pri" data-a="manual" aria-label="Add a contact by hand"><span class="plus">+</span></button>
        <button class="act pri" data-a="scan" aria-label="Scan a card or QR"><img src="${ICON('camera')}" alt=""></button>
        <button class="act" data-a="nfc" aria-label="NFC" style="background:#0B1220"><img src="${ICON('nfc')}" alt=""></button>
        <button class="act" data-a="share" aria-label="Share my card"><img src="${ICON('link')}" alt=""></button>
      </div>
      ${panelView()}
    </div>`;
  }

  const GI = ['brief', 'building', 'link', 'shield', 'folder', 'globe', 'group', 'chart'];
  const GT = ['#E8EEFB', '#E7F6EE', '#FFF4E5', '#FDECEC', '#F1EEFC', '#EAF6FB', '#FCEEF4', '#EEF2E6'];
  function contactRow(c) {
    const ph = String(c.phone || '').replace(/[^\d+]/g, '');
    return `<div class="row"><span class="ini">${esc(D.initials(c.name || '?'))}</span>
      <button class="t" data-a="editc" data-id="${c.id}"><b>${esc(c.name || c.phone || c.email)}</b><small>${esc([c.company, groupName(c.groupId)].filter(Boolean).join(' · '))}</small></button>
      ${ph ? `<a class="mini" href="tel:${esc(ph)}" aria-label="Call"><img src="${ICON('phone')}" alt=""></a><a class="mini" href="https://wa.me/${esc(ph.replace(/^\+/, '').replace(/^00/, ''))}" target="_blank" rel="noopener" style="color:#15803D" aria-label="WhatsApp">WA</a>` : ''}</div>`;
  }
  function panelView() {
    const t = theme();
    const k = query.trim().toLowerCase();
    const res = k ? S.contacts.filter((c) => (c.name + ' ' + c.company + ' ' + c.phone + ' ' + c.email + ' ' + c.title).toLowerCase().includes(k)).slice(0, 60) : [];
    return `<div class="panel"><div class="handle"></div>
      <label class="search"><img src="${ICON('search')}" alt=""><input id="q" type="search" value="${esc(query)}" placeholder="Search ${S.contacts.length} contacts" autocomplete="off"></label>
      <div id="results">${k ? resultsHtml(res, k) : groupsHtml(t)}</div></div>`;
  }
  function resultsHtml(res, k) {
    return `<div class="list">${res.length ? res.map(contactRow).join('') : `<div class="empty">No one matches “${esc(k)}”.</div>`}</div>`;
  }
  function groupsHtml(t) {
    return `<button class="all" data-a="group" data-id="all"><img src="${ICON('contacts')}" alt=""><span>All contacts</span>${S.contacts.length} ›</button>
      <div class="ggrid">${S.groups.map((g, i) => {
        const n = S.contacts.filter((c) => c.groupId === g.id).length;
        return `<button class="gcard" data-a="group" data-id="${g.id}"><span class="gi" style="background:${t.dark ? 'rgba(255,255,255,.08)' : GT[i % GT.length]}"><img src="${ICON(GI[i % GI.length])}" alt=""></span><b>${esc(g.name)}</b><small>${n} ${n === 1 ? 'person' : 'people'}</small></button>`;
      }).join('')}<button class="gcard gnew" data-a="newgroup"><img src="${ICON('plus')}" alt="" style="width:28px;height:28px">New group</button></div>
      <div class="duo"><button class="btn" data-a="import"><img src="${ICON('inbox')}" alt="">Import</button><button class="btn" data-a="excel"><img src="${ICON('chart')}" alt="">Excel</button></div>
      <div class="duo"><button class="btn line sm" data-a="backup">Save a backup</button><button class="btn line sm" data-a="restore">Restore a backup</button></div>
      <p class="muted" style="text-align:center;margin-top:14px">Everything stays on this phone only. Add MyCard to your Home Screen so iPhone keeps your data: Share › Add to Home Screen.</p>`;
  }

  function groupView(id) {
    const all = id === 'all', gi = S.groups.findIndex((g) => g.id === id), g = S.groups[gi];
    if (!all && !g) { setTimeout(() => go({ name: 'home' })); return ''; }
    const t = theme();
    const k = (view.q || '').toLowerCase();
    const list = S.contacts.filter((c) => all || c.groupId === id).filter((c) => !k || (c.name + ' ' + c.company + ' ' + c.phone + ' ' + c.email).toLowerCase().includes(k)).sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    return `<div class="wrap"><div class="top" style="justify-content:flex-start">
        <button class="ib" data-a="home" aria-label="Back">‹</button>
        <span class="gi" style="width:44px;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:${t.dark ? 'rgba(255,255,255,.08)' : GT[Math.max(gi, 0) % GT.length]}"><img src="${ICON(all ? 'contacts' : GI[gi % GI.length])}" alt="" style="width:28px;height:28px"></span>
        <span style="flex:1;min-width:0"><b style="display:block;font-size:21px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(all ? 'All contacts' : g.name)}</b><small class="muted">${list.length} ${list.length === 1 ? 'person' : 'people'}</small></span>
        ${all ? '' : `<button class="ib" data-a="renamegroup" data-id="${id}" aria-label="Rename or delete group"><img src="${ICON('pencil')}" alt=""></button>`}
      </div>
      <div class="page"><label class="search"><img src="${ICON('search')}" alt=""><input id="gq" type="search" value="${esc(view.q || '')}" placeholder="Search in ${esc(all ? 'all contacts' : g.name)}"></label>
      <div class="list" id="glist">${list.length ? list.map(contactRow).join('') : `<div class="empty">${k ? 'No one matches.' : 'No one here yet. Use + or the camera, or Import.'}</div>`}</div></div></div>`;
  }

  function editView() {
    const p = view.p;
    const f = (k, label, type, ph) => `<label class="f">${label}<input data-f="${k}" type="${type || 'text'}" value="${esc(p[k])}" placeholder="${esc(ph || '')}" ${type === 'email' || type === 'url' ? 'autocapitalize="off"' : ''}></label>`;
    return `<div class="wrap"><div class="top" style="justify-content:flex-start"><button class="ib" data-a="home" aria-label="Back">‹</button><h1>Edit my card</h1></div>
      <div class="page">
        <div class="box"><h2>Pictures</h2>
          <div style="display:flex;gap:14px;align-items:center">
            <label style="display:flex;flex-direction:column;align-items:center;gap:6px;font-size:12px;font-weight:600;color:var(--muted)">
              <span style="width:86px;height:86px;border-radius:43px;background:#E2E8F0;overflow:hidden;display:flex;align-items:center;justify-content:center">${p.photo ? `<img src="${esc(p.photo)}" alt="" style="width:100%;height:100%;object-fit:cover">` : '+ Photo'}</span>My photo
              <input type="file" accept="image/*" data-img="photo" hidden></label>
            <label style="display:flex;flex-direction:column;align-items:center;gap:6px;font-size:12px;font-weight:600;color:var(--muted)">
              <span style="width:120px;height:86px;border-radius:14px;background:repeating-conic-gradient(#E2E8F0 0 25%,#F8FAFC 0 50%) 0 0/16px 16px;overflow:hidden;display:flex;align-items:center;justify-content:center">${p.logo ? `<img src="${esc(p.logo)}" alt="" style="max-width:110px;max-height:76px;object-fit:contain">` : '+ Logo (PNG)'}</span>Company logo
              <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" data-img="logo" hidden></label>
          </div>
          <p class="muted">PNG logos keep their transparent background. Pick from Photos or Files.</p>
          <div class="chips"><span class="muted" style="align-self:center">Round picture shows:</span>
            <button class="chip ${p.circle === 'photo' ? 'on' : ''}" data-a="circle" data-v="photo">My photo</button>
            <button class="chip ${p.circle === 'logo' ? 'on' : ''}" data-a="circle" data-v="logo">Company logo</button></div>
        </div>
        <div class="box"><h2>My details</h2>
          ${f('name', 'FULL NAME')}${f('title', 'JOB TITLE')}${f('company', 'COMPANY')}${f('phone', 'MOBILE', 'tel', '+971 5X XXX XXXX')}${f('email', 'EMAIL', 'email')}${f('website', 'WEBSITE', 'url')}${f('linkedin', 'LINKEDIN LINK', 'url', 'https://linkedin.com/in/…')}${f('location', 'CITY')}
        </div>
        <button class="btn pri" data-a="saveprofile" style="width:100%;margin-top:14px"><img src="${ICON('check')}" alt="">Save my card</button>
      </div></div>`;
  }

  function reviewView() {
    const c = view.c, dup = findDup(c);
    const f = (k, label, type) => `<label class="f">${label}<input data-c="${k}" type="${type || 'text'}" value="${esc(c[k])}" ${type === 'email' ? 'autocapitalize="off"' : ''}></label>`;
    const titleTxt = c.source === 'qr' ? 'Read from QR' : c.source === 'card' ? 'Read from card' : 'New contact';
    return `<div class="wrap"><div class="top" style="justify-content:flex-start"><button class="ib" data-a="home" aria-label="Back">‹</button><h1 style="font-size:22px">${titleTxt}</h1></div>
      <div class="page">
        ${view.img ? `<img src="${view.img}" alt="" style="width:100%;max-height:180px;object-fit:contain;border-radius:16px;background:#0B1220">` : ''}
        <div class="box">
          <div class="two">${f('name', 'NAME')}${f('company', 'COMPANY')}</div>
          ${f('title', 'JOB TITLE')}
          <div class="two">${f('phone', 'MOBILE', 'tel')}${f('email', 'EMAIL', 'email')}</div>
          ${f('website', 'WEBSITE')}
          ${f('note', 'NOTE (WHERE WE MET)')}
          ${dup ? `<div class="warn"><img src="${ICON('warn')}" alt=""><span><b>Already saved:</b> ${esc(dup.name || dup.phone)} has the same ${phoneKey(dup.phone) && phoneKey(dup.phone) === phoneKey(c.phone) ? 'mobile' : 'email'}.</span></div>` : ''}
          <span class="muted" style="font-weight:700;font-size:11px">SAVE TO GROUP</span>
          <div class="chips">${S.groups.map((g) => `<button class="chip ${c.groupId === g.id ? 'on' : ''}" data-a="pickgroup" data-id="${g.id}">${esc(g.name)}</button>`).join('')}<button class="chip dash" data-a="newgroup" data-then="review">+ New</button></div>
          ${dup
            ? `<div class="two"><button class="btn" style="flex:1;background:#78350F;color:#FFF" data-a="savec" data-mode="merge">Merge</button><button class="btn line" style="flex:1" data-a="savec" data-mode="new">Keep both</button><button class="btn line" style="flex:1" data-a="home">Skip</button></div>`
            : `<button class="btn pri" data-a="savec" data-mode="new"><img src="${ICON('check')}" alt="">Save</button>`}
        </div></div></div>`;
  }

  function scanView() {
    return `<div class="wrap"><div class="top" style="justify-content:flex-start"><button class="ib" data-a="home" aria-label="Back">‹</button><h1 style="font-size:22px">Scan a card or QR</h1></div>
      <div class="page">
        <div class="cam"><video id="video" playsinline muted autoplay></video><div class="frame"></div><span class="hint">● QR codes are read by themselves. For a paper card, tap the round button.</span>
          <div class="bar"><label class="ib" style="background:rgba(255,255,255,.18)" aria-label="Pick a photo"><img src="${ICON('picture')}" alt=""><input type="file" accept="image/*" id="pickphoto" hidden></label>
          <button class="shutter" data-a="shoot" aria-label="Take a photo of the card"></button>
          <label class="ib" style="background:rgba(255,255,255,.18)" aria-label="Use the camera app"><img src="${ICON('camera')}" alt=""><input type="file" accept="image/*" capture="environment" id="snap" hidden></label></div>
          <div class="busy" id="busy" hidden><span>Reading the card…</span><small id="busyp"></small></div>
        </div>
        <p class="muted" id="camnote">If the camera doesn't start, allow it in Settings › Safari › Camera, or use the camera button.</p>
        <button class="btn line" data-a="manual" style="width:100%"><img src="${ICON('pencil')}" alt="">Type it in instead</button>
      </div></div>`;
  }

  function importView() {
    const im = view.im;
    if (!im) {
      return `<div class="wrap"><div class="top" style="justify-content:flex-start"><button class="ib" data-a="home" aria-label="Back">‹</button><h1 style="font-size:22px">Import contacts</h1></div>
        <div class="page"><div class="box"><h2>From your phone's Contacts</h2>
          <p class="muted">On iPhone: open Contacts › tap and hold a contact or a list › Share › Save to Files (or AirDrop / email it to yourself). Then pick that .vcf file here. Many contacts can come in one file.</p>
          <label class="btn pri" style="width:100%"><img src="${ICON('inbox')}" alt="">Pick a .vcf file<input type="file" id="vcf" accept=".vcf,text/vcard,text/x-vcard" multiple hidden></label>
        </div></div></div>`;
    }
    const taken = new Set(im.batches.flatMap((b) => b.rows));
    const k = (im.q || '').toLowerCase();
    const vis = im.rows.filter((r) => !taken.has(r.key) && (!k || (r.name + r.phone + r.company).toLowerCase().includes(k)));
    const count = Object.keys(im.sel).length, total = im.rows.length, assigned = taken.size;
    return `<div class="wrap"><div class="top" style="justify-content:flex-start"><button class="ib" data-a="home" aria-label="Cancel">‹</button><h1 style="font-size:22px">Import contacts</h1></div>
      <div class="page">
        <div class="box" style="flex-direction:row;align-items:center;gap:12px"><img src="${ICON('contacts')}" alt="" style="width:40px;height:40px"><div style="flex:1"><b>${total} found · ${total - assigned} left</b><div class="prog" style="margin-top:6px"><i style="width:${total ? (assigned / total) * 100 : 0}%"></i></div>
          <div class="chips" style="margin-top:6px">${im.batches.map((b) => `<span class="chip" style="height:24px;font-size:11px">${b.rows.length} → ${esc(groupName(b.groupId))}</span>`).join('')}</div></div></div>
        <div class="two" style="margin-top:10px"><input class="inp" id="iq" type="search" placeholder="Search" value="${esc(im.q || '')}"><button class="btn sm" data-a="selall">Select all</button></div>
        <div class="list">${vis.map((r) => `<button class="row" data-a="tog" data-k="${r.key}" ${r.dup ? 'disabled' : ''} style="width:100%;border:0;background:${im.sel[r.key] ? 'var(--surface2)' : 'transparent'};text-align:left;opacity:${r.dup ? .55 : 1}">
            <span class="check ${im.sel[r.key] ? 'on' : ''}">${im.sel[r.key] ? '✓' : ''}</span><span class="t"><b>${esc(r.name || r.phone || r.email)}</b><small>${esc(r.phone || r.email)}</small></span>${r.dup ? '<span class="tag">Duplicate</span>' : ''}</button>`).join('') || '<div class="empty">All done.</div>'}</div>
        <div class="batchbar"><b>${count ? `${count} selected → ${esc(groupName(im.groupId))}` : 'Tick contacts, pick a group'}</b>
          <div class="chips">${S.groups.map((g) => `<button class="chip ${g.id === im.groupId ? 'on' : ''}" data-a="imgroup" data-id="${g.id}">${esc(g.name)}</button>`).join('')}<button class="chip dash" data-a="newgroup" data-then="import">+ New</button></div>
          <div class="two"><button class="btn pri" style="flex:1" data-a="nextbatch" ${count ? '' : 'disabled'}>Next batch</button><button class="btn" style="flex:1;background:#0B1220;color:#FFF" data-a="saveimport">Save (${assigned + count})</button></div></div>
      </div></div>`;
  }

  /* ---------- card studio ---------- */
  const ITEMS = [['name', 'Name', 'name'], ['title', 'Job title', 'title'], ['company', 'Company', 'company'], ['logo', 'Logo'], ['avatar', 'Photo'],
    ['phone', 'Mobile', 'phone'], ['email', 'Email', 'email'], ['web', 'Website', 'website'], ['location', 'City', 'location'], ['qr', 'QR code'], ['divider', 'Line']];
  const FONT_LABEL = { modern: 'Modern', light: 'Light', condensed: 'Condensed', classic: 'Classic', elegant: 'Elegant', script: 'Script', code: 'Code', playful: 'Playful' };
  const SWATCH = ['#FFFFFF', '#111111', '#6B7280', '#D4B26A', '#E9CF8A', '#B91C1C', '#EF4444', '#EA580C', '#F59E0B', '#15803D', '#34D399', '#0EA5E9', '#2563EB', '#1E3A8A', '#7C3AED', '#DB2777'];
  const BG_PAIRS = [['#16161A', '#060607'], ['#0B1530', '#14295A'], ['#0E3B2E', '#041A13'], ['#251C5C', '#0B0820'], ['#2A2D33', '#17191D'], ['#1C1416', '#0B0708'],
    ['#FFFFFF', '#FFFFFF'], ['#FBF8F2', '#EDE7DB'], ['#FBEDEA', '#EBCBC4'], ['#EEF3FF', '#DDE7FF'], ['#E9F7F1', '#CFEDE0'], ['#FFE9C9', '#F3B387'],
    ['#2E1A47', '#E0674A'], ['#0E7490', '#0B3B4F'], ['#D5D9DF', '#A3ABB6'], ['#7F1D1D', '#1C0A0A']];
  const ACCENTS = ['#D4B26A', '#E2A598', '#C7CBD1', '#D28B52', '#EF4444', '#2563EB', '#60A5FA', '#22D3EE', '#00E08A', '#A3E635', '#F97316', '#FF3D7F', '#7C3AED', '#0E9F9E', '#111111', '#FFFFFF'];
  const deepen = (hex) => { const v = parseInt(hex.slice(1), 16); const f = (x) => Math.round(x * 0.72).toString(16).padStart(2, '0'); return '#' + f(v >> 16) + f((v >> 8) & 255) + f(v & 255); };
  function cu() {
    const o = S.settings.orientation, d = view.d;
    d.custom = d.custom || {};
    const c = d.custom[o] = d.custom[o] || {};
    ['offsets', 'scales', 'fonts', 'colors', 'hidden'].forEach((k) => { c[k] = c[k] || {}; });
    return c;
  }
  function openStudio() {
    const base = current();
    go({ name: 'studio', d: JSON.parse(JSON.stringify(base)), p: Object.assign({}, S.profile), sel: null, tab: 'move' });
  }
  const BAND = { none: 'None', grid: 'Grid', diag: 'Pattern', glowTR: 'Glow', fadeR: 'Fade', nodes: 'Nodes', ecg: 'Pulse line', waves: 'Waves', glowBL: 'Glow', skyline: 'Skyline', dunes: 'Dunes', code: 'Code',
    hairlines: 'Gold lines', leftBar: 'Side bar', double: 'Double frame', tab: 'Top tab', cmyk: 'Color strip', topHair: 'Top line' };
  const SIZE_LIMITS = { avatar: [56, 120, 4], name: [16, 32, 1], text: [10, 15, 0.5], qr: [80, 170, 6], logo: [20, 56, 2] };
  const SIZE_LABEL = { avatar: 'Photo', name: 'Name', text: 'Details', qr: 'QR code', logo: 'Logo' };
  const INKS = ['#FFFFFF', '#F5F1E8', '#E5E7EB', '#111111', '#0B1220', '#2B2418', '#3B2416', '#1E1B4B'];
  function studioView() {
    const v = view, d = v.d, sel = v.sel, it = ITEMS.find((x) => x[0] === sel);
    const c = cu();
    const row = (label, inner) => `<span class="muted" style="font-weight:700;font-size:11px">${label}</span><div class="chips">${inner}</div>`;
    const opt = (label, on, a, extra) => `<button class="chip ${on ? 'on' : ''}" data-a="${a}" ${extra || ''}>${label}</button>`;
    let body = '';
    if (v.tab === 'move') {
      body = `<div class="box">
        ${row('CARD SHAPE', opt('Vertical', S.settings.orientation === 'portrait', 'sorient', 'data-o="portrait"') + opt('Horizontal', S.settings.orientation === 'landscape', 'sorient', 'data-o="landscape"'))}
        <p class="muted" style="margin:0">Tap anything on the card, then drag it with your finger. Pinch with two fingers, or use A− / A+, to make only that thing bigger or smaller.</p>
        ${row('SELECT', ITEMS.map(([k, l]) => opt((c.hidden[k] ? '🚫 ' : '') + l, sel === k, 'ssel', `data-k="${k}"`)).join(''))}</div>` +
        (sel ? `<div class="box"><h2>${it ? it[1] : sel}</h2>
          <div class="two"><button class="btn ${c.hidden[sel] ? 'pri' : 'line'}" style="flex:1" data-a="shide">${c.hidden[sel] ? '👁 Show it on the card' : '🚫 Hide it from the card'}</button></div>
          ${sel === 'qr' ? `<div class="two"><button class="btn ${d.layout.pill ? 'line' : 'pri'}" style="flex:1" data-a="spill">${d.layout.pill ? 'Remove “Scan to Connect”' : 'Add “Scan to Connect”'}</button></div>` : ''}
          <div class="tool" style="background:var(--surface2)"><button class="ib" data-a="ssize" data-d="-0.1" aria-label="Smaller">−</button><b>Size ${Math.round((c.scales[sel] || 1) * 100)}%</b><button class="ib" data-a="ssize" data-d="0.1" aria-label="Bigger">+</button></div>
          ${row('MOVE A LITTLE', '<button class="ib" data-a="nudge" data-x="-4" data-y="0" aria-label="Left">←</button><button class="ib" data-a="nudge" data-x="0" data-y="-4" aria-label="Up">↑</button><button class="ib" data-a="nudge" data-x="0" data-y="4" aria-label="Down">↓</button><button class="ib" data-a="nudge" data-x="4" data-y="0" aria-label="Right">→</button>')}
          ${it && it[2] ? `<label class="f">TEXT<input id="stext" data-field="${it[2]}" value="${esc(v.p[it[2]])}"></label>` : ''}
          ${['qr', 'avatar', 'logo', 'divider'].includes(sel) ? '' : row('FONT', Object.keys(FONT_LABEL).map((f) => `<button class="chip ${c.fonts[sel] === f ? 'on' : ''}" data-a="sfont" data-f="${f}" style="font-family:${D.STUDIO_FONTS[f]}">${FONT_LABEL[f]}</button>`).join(''))}
          ${['qr', 'avatar', 'logo'].includes(sel) ? '' : row('COLOR', SWATCH.map((col) => `<button class="sw ${c.colors[sel] === col ? 'on' : ''}" style="background:${col};width:34px;height:34px" data-a="scolor" data-c="${col}" aria-label="Colour ${col}"></button>`).join(''))}
          <button class="btn line sm" data-a="sresetone">Put it back as it was</button></div>` : '') +
        `<button class="btn line" style="width:100%;margin-top:12px" data-a="sresetall">Reset everything I moved or changed</button>`;
    } else if (v.tab === 'colors') {
      const isLux = d.template === 'lux', isSplit = d.template === 'split', isClean = d.template === 'clean';
      const sw = (bg, on, a, extra, label) => `<button class="sw ${on ? 'on' : ''}" style="background:${bg}" data-a="${a}" ${extra} aria-label="${label}"></button>`;
      body = `<div class="box">
        ${row('BACKGROUND', BG_PAIRS.map((bp, i) => sw(`linear-gradient(135deg,${bp[0]},${bp[1]})`, d.bg[0] === bp[0] && d.bg[1] === bp[1], 'sbg', `data-i="${i}"`, 'Background')).join(''))}
        ${isLux ? row('METAL', Object.keys(D.METALS).map((m) => sw(`linear-gradient(135deg,${D.METALS[m].stops.join(',')})`, d.metal === m, 'smetal', `data-m="${m}"`, m)).join('')) : ''}
        ${!isLux ? row(isSplit ? 'MAIN COLOR' : 'ACCENT', ACCENTS.map((a2) => sw(a2, (isSplit ? d.split.main : d.accent) === a2, 'saccent', `data-c="${a2}"`, 'Colour ' + a2)).join('')) : ''}
        ${row('TEXT', INKS.map((c2) => sw(c2, d.ink === c2, 'sink', `data-c="${c2}"`, 'Text ' + c2)).join(''))}
        ${isClean ? row('TOP BAND', ['none', 'grid', 'diag', 'glowTR', 'fadeR', 'nodes', 'ecg'].map((h) => opt(BAND[h], d.clean.head === h, 'sclean', `data-p="head" data-v="${h}"`)).join('')) +
          row('BOTTOM BAND', ['none', 'waves', 'grid', 'diag', 'glowBL', 'skyline', 'dunes', 'code'].map((h) => opt(BAND[h], d.clean.foot === h, 'sclean', `data-p="foot" data-v="${h}"`)).join('')) +
          row('FRAME', ['none', 'hairlines', 'leftBar', 'double', 'tab', 'cmyk', 'topHair'].map((h) => opt(BAND[h], d.clean.frame === h, 'sclean', `data-p="frame" data-v="${h}"`)).join('')) : ''}</div>`;
    } else if (v.tab === 'layout') {
      const L = d.layout, lo = (label, k, val) => opt(label, L[k] === val, 'slayout', `data-k="${k}" data-v="${val}"`);
      body = `<div class="box">
        ${row('PHOTO / LOGO CIRCLE', lo('Center', 'avatar', 'center') + lo('Beside the name', 'avatar', 'left'))}
        ${row('COMPANY ROW (TOP)', lo('Center', 'header', 'center') + lo('Left', 'header', 'left') + lo('Hidden', 'header', 'hidden'))}
        ${row('CONTACT DETAILS', lo('Show', 'details', 'true') + lo('Hide', 'details', 'false'))}
        ${row('ICONS', lo('Lines', 'icons', 'line') + lo('In circles', 'icons', 'circle'))}
        ${row('QR CODE', lo('Plain', 'qrFrame', 'plain') + lo('With corners', 'qrFrame', 'corners') + opt(L.pill ? '“Scan to Connect” on' : '“Scan to Connect” off', L.pill, 'spill'))}
        ${row('FONT', opt('Modern', (d.font || 'sans') === 'sans', 'scardfont', 'data-f="sans"') + opt('Classic serif', d.font === 'serif', 'scardfont', 'data-f="serif"') + opt('Code', d.font === 'mono', 'scardfont', 'data-f="mono"'))}</div>`;
    } else {
      body = `<div class="box">${Object.keys(SIZE_LIMITS).map((k) => {
        const [mn, mx] = SIZE_LIMITS[k], val = d.sizes[k];
        return `<div style="display:flex;align-items:center;gap:10px"><b style="flex:1;font-size:15px">${SIZE_LABEL[k]}</b><button class="ib" data-a="ssizes" data-k="${k}" data-d="-1" aria-label="Smaller ${SIZE_LABEL[k]}" ${val <= mn ? 'disabled' : ''}>−</button>
          <div class="prog" style="width:90px"><i style="width:${((val - mn) / (mx - mn)) * 100}%"></i></div><button class="ib" data-a="ssizes" data-k="${k}" data-d="1" aria-label="Bigger ${SIZE_LABEL[k]}" ${val >= mx ? 'disabled' : ''}>+</button></div>`;
      }).join('')}</div>`;
    }
    if (d.id[0] === 'u') body += `<button class="btn line" style="width:100%;margin-top:12px;color:#DC2626;border-color:#FCA5A5" data-a="sdelete">Delete this design</button>`;
    return `<div class="wrap"><div class="top"><button class="btn sm" data-a="home">Cancel</button><h1 style="font-size:20px;flex:1;text-align:center">Card studio</h1><button class="btn pri sm" data-a="ssave">Save</button></div>
      <div class="studio-stage"><div><div id="sstage" style="display:flex;justify-content:center;touch-action:none"></div><div id="stool" style="margin-top:8px"></div></div></div>
      <div class="page"><div class="tabs">${[['move', 'Move'], ['colors', 'Colors'], ['layout', 'Layout'], ['sizes', 'Sizes']].map(([t, l]) => `<button class="${v.tab === t ? 'on' : ''}" data-a="stab" data-t="${t}">${l}</button>`).join('')}</div>${body}</div></div>`;
  }
  function renderStage() {
    const box = $('#sstage'); if (!box || view.name !== 'studio') return;
    const r = D.renderCard(view.d, view.p, { orientation: S.settings.orientation, vcard: vcard(view.p), editable: true, selected: view.sel });
    const maxW = Math.min(window.innerWidth, 520) - 32, maxH = window.innerHeight * (S.settings.orientation === 'portrait' ? 0.44 : 0.32);
    const k = view.k = Math.min(maxW / r.w, maxH / r.h);
    box.innerHTML = `<div class="cardbox" id="scard" style="width:${r.w * k}px;height:${r.h * k}px"><div class="scaled" style="transform:scale(${k})">${r.html}</div></div>`;
    const it = ITEMS.find((x) => x[0] === view.sel), sc = view.sel ? (cu().scales[view.sel] || 1) : 1;
    $('#stool').innerHTML = view.sel
      ? `<div class="tool"><button class="ib" data-a="ssize" data-d="-0.1" aria-label="Smaller">A−</button><b>${it ? it[1] : view.sel} · ${Math.round(sc * 100)}%</b><button class="ib" data-a="ssize" data-d="0.1" aria-label="Bigger">A+</button><button class="ib" data-a="sresetone" aria-label="Reset">⟲</button></div>`
      : `<div class="tool"><b style="font-weight:600;color:var(--muted)">Tap anything on the card to change it</b></div>`;
  }
  function restudio() { view.keepScroll = window.scrollY; render(); view.keepScroll = 0; }
  function setScale(k, val) { cu().scales[k] = Math.max(0.4, Math.min(3, Math.round(val * 100) / 100)); }

  // drag with one finger, pinch with two
  const ptrs = new Map(); let drag = null;
  document.addEventListener('pointerdown', (e) => {
    if (view.name !== 'studio' || !e.target.closest('#scard')) return;
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 1) {
      const el = e.target.closest('[data-k]');
      if (!el) { if (view.sel) { view.sel = null; render(); } return; }
      const k = el.dataset.k;
      if (view.sel !== k) { view.sel = k; view.keepScroll = window.scrollY; render(); view.keepScroll = 0; }
      const off = cu().offsets[k] || [0, 0];
      drag = { k, x0: e.clientX, y0: e.clientY, off0: off.slice(), moved: false };
    } else if (ptrs.size === 2 && view.sel) {
      const [a, b] = [...ptrs.values()];
      drag = { k: view.sel, pinch: Math.hypot(a.x - b.x, a.y - b.y), s0: cu().scales[view.sel] || 1 };
    }
    e.preventDefault();
  });
  document.addEventListener('pointermove', (e) => {
    if (!drag || !ptrs.has(e.pointerId)) return;
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const el = document.querySelector(`#scard [data-k="${drag.k}"]`); if (!el) return;
    const c = cu();
    if (drag.pinch && ptrs.size >= 2) {
      const [a, b] = [...ptrs.values()];
      setScale(drag.k, drag.s0 * Math.hypot(a.x - b.x, a.y - b.y) / drag.pinch);
    } else if (!drag.pinch) {
      c.offsets[drag.k] = [Math.round(drag.off0[0] + (e.clientX - drag.x0) / view.k), Math.round(drag.off0[1] + (e.clientY - drag.y0) / view.k)];
      drag.moved = true;
    }
    const off = c.offsets[drag.k] || [0, 0];
    el.style.transform = `translate(${off[0]}px,${off[1]}px) scale(${c.scales[drag.k] || 1})`;
    e.preventDefault();
  }, { passive: false });
  const endPtr = (e) => { ptrs.delete(e.pointerId); if (!ptrs.size && drag) { drag = null; renderStage(); } };
  document.addEventListener('pointerup', endPtr);
  document.addEventListener('pointercancel', endPtr);

  /* ---------- sheets ---------- */
  function sheet(html) {
    $('#sheet-root').innerHTML = `<div class="veil" data-a="closesheet"><div class="sheet" role="dialog" aria-modal="true">${html}</div></div>`;
  }
  const closeSheet = () => { $('#sheet-root').innerHTML = ''; };

  function themesSheet() {
    const st = S.settings, t = theme();
    sheet(`<h2>App colors</h2><p class="muted">Pick a full theme, or set the screen and buttons yourself.</p>
      <b style="font-size:11px;color:var(--muted)">FULL THEMES</b>
      <div class="chips" style="gap:10px">${PRESETS.map(([n, bg, btn]) => { const dk = D.lum(bg) < 0.4; return `<button class="theme ${st.appBg === bg && t.btn === btn ? 'on' : ''}" data-a="preset" data-bg="${bg}" data-btn="${btn}"><span style="background:${bg}"><i style="height:22px;background:${dk ? 'rgba(255,255,255,.12)' : '#FFF'}"></i><i style="height:6px;width:70%;background:${dk ? '#F5F5F4' : '#0B1220'};opacity:.7"></i><i style="margin-top:auto;height:12px;background:${btn}"></i></span>${n}</button>`; }).join('')}</div>
      <div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:11px;color:var(--muted)">CUSTOM</b><label style="display:flex;gap:8px;align-items:center;font-size:13px;font-weight:600">Match buttons automatically <input type="checkbox" data-a="auto" ${st.appAuto ? 'checked' : ''}></label></div>
      <b style="font-size:13px">Screen background</b><div class="chips" style="gap:10px">${BGS.map((c) => `<button class="sw ${st.appBg === c ? 'on' : ''}" style="background:${c}" data-a="bg" data-c="${c}" aria-label="Background ${c}"></button>`).join('')}</div>
      <b style="font-size:13px;opacity:${st.appAuto ? .4 : 1}">Buttons</b><div class="chips" style="gap:10px;opacity:${st.appAuto ? .4 : 1}">${BTNS.map((c) => `<button class="sw swsq ${t.btn === c ? 'on' : ''}" style="background:${c}" data-a="btncol" data-c="${c}" aria-label="Button ${c}"></button>`).join('')}</div>`);
  }
  function gallerySheet() {
    const cur = current();
    const W = (Math.min(window.innerWidth, 560) - 36 - 20) / 3;
    sheet(`<div style="display:flex;justify-content:space-between;align-items:center"><h2>Designs</h2><button class="btn sm" data-a="closesheet">Close</button></div>
      <div class="gal">${designs().map((d) => `<button data-a="pick" data-id="${d.id}"><span class="th ${d.id === cur.id ? 'on' : ''}">${cardHtml(d, W, W * 1.45, false)}</span>${esc(d.name)}</button>`).join('')}</div>`);
  }
  function nfcSheet() {
    sheet(`<h2>Share by NFC</h2><p class="muted">iPhone doesn't let a web page or an app act as an NFC card. Put your card link on an NFC sticker once with the free app “NFC Tools” (Write › Add a record › URL) and stick it on your phone case. Any phone that taps it opens your card.</p>
      <button class="btn pri" data-a="copylink">Copy my card link</button><button class="btn line" data-a="bigqr">Show my QR instead</button>`);
  }
  function renameSheet(id) {
    const g = S.groups.find((x) => x.id === id);
    sheet(`<h2>Group</h2><label class="f">NAME<input id="gname" value="${esc(g.name)}"></label>
      <button class="btn pri" data-a="dorename" data-id="${id}">Save name</button><button class="btn line" style="color:#DC2626" data-a="delgroup" data-id="${id}">Delete group (people stay)</button>`);
  }
  function newGroupSheet(then) {
    sheet(`<h2>New group</h2><label class="f">NAME<input id="ngname" placeholder="e.g. GITEX 2026"></label><button class="btn pri" data-a="addgroup" data-then="${then || ''}">Add group</button>`);
    setTimeout(() => { const i = $('#ngname'); if (i) i.focus(); }, 60);
  }
  function editContactSheet(id) {
    const c = S.contacts.find((x) => x.id === id); if (!c) return;
    const f = (k, l) => `<label class="f">${l}<input data-ec="${k}" value="${esc(c[k])}"></label>`;
    sheet(`<h2>Edit contact</h2>${f('name', 'NAME')}${f('title', 'JOB TITLE')}${f('company', 'COMPANY')}${f('phone', 'MOBILE')}${f('email', 'EMAIL')}${f('note', 'NOTE')}
      <div class="chips">${S.groups.map((g) => `<button class="chip ${c.groupId === g.id ? 'on' : ''}" data-a="ecgroup" data-id="${g.id}" data-c="${c.id}">${esc(g.name)}</button>`).join('')}</div>
      <button class="btn pri" data-a="ecsave" data-id="${c.id}">Save</button><button class="btn line" style="color:#DC2626" data-a="ecdel" data-id="${c.id}">Delete contact</button>`);
  }
  function bigQr() {
    closeSheet();
    const q = document.createElement('div');
    q.className = 'qrbig';
    q.setAttribute('role', 'dialog');
    const r = D.renderCard(current(), S.profile, { vcard: vcard(S.profile) });
    const tmp = document.createElement('div'); tmp.innerHTML = r.html;
    const svg = tmp.querySelector('.c-qr svg');
    q.innerHTML = (svg ? svg.outerHTML : '') + `<b style="font-size:18px">${esc(S.profile.name)}</b><span style="color:#64748B">Tap anywhere to close</span>`;
    q.addEventListener('click', () => q.remove());
    document.body.appendChild(q);
  }

  /* ---------- camera, QR and card reading ---------- */
  let stream = null, scanTimer = 0;
  async function startCamera() {
    const v = $('#video'); if (!v) return;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false });
      v.srcObject = stream; await v.play();
      loadScript('lib/jsQR.js').then(() => {
        const c = document.createElement('canvas'), ctx = c.getContext('2d', { willReadFrequently: true });
        const tick = () => {
          if (!stream || view.name !== 'scan') return;
          if (v.videoWidth) {
            const sw = 640, sh = Math.round((v.videoHeight / v.videoWidth) * sw);
            c.width = sw; c.height = sh; ctx.drawImage(v, 0, 0, sw, sh);
            const code = window.jsQR(ctx.getImageData(0, 0, sw, sh).data, sw, sh, { inversionAttempts: 'attemptBoth' });
            if (code && code.data) { if (navigator.vibrate) navigator.vibrate(40); go({ name: 'review', c: newContact(parseQr(code.data), 'qr') }); return; }
          }
          scanTimer = setTimeout(tick, 250);
        };
        tick();
      });
    } catch (e) {
      const n = $('#camnote'); if (n) n.textContent = 'Camera not available here. Use the camera button below the frame to take a photo, or type it in.';
    }
  }
  function stopCamera() {
    clearTimeout(scanTimer);
    if (stream) { stream.getTracks().forEach((t) => t.stop()); stream = null; }
  }
  const loaded = {};
  function loadScript(src) {
    if (!loaded[src]) loaded[src] = new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    return loaded[src];
  }
  async function readCardImage(dataUrl) {
    const busy = $('#busy'), bp = $('#busyp');
    if (busy) busy.hidden = false;
    try {
      await loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js');
      const res = await window.Tesseract.recognize(dataUrl, 'eng', { logger: (m) => { if (bp && m.status) bp.textContent = m.status + (m.progress ? ' ' + Math.round(m.progress * 100) + '%' : ''); } });
      const fields = parseCardText(res.data.text || '');
      const code = await qrFromImage(dataUrl);
      go({ name: 'review', c: newContact(code ? parseQr(code) : fields, code ? 'qr' : 'card'), img: dataUrl });
    } catch (e) {
      const code = await qrFromImage(dataUrl);
      go({ name: 'review', c: newContact(code ? parseQr(code) : {}, code ? 'qr' : 'card'), img: dataUrl });
      if (!code) toast('Could not read the card. Please type the details.');
    }
  }
  async function qrFromImage(dataUrl) {
    try {
      await loadScript('lib/jsQR.js');
      const img = await loadImg(dataUrl);
      const c = document.createElement('canvas'), w = Math.min(1200, img.width), h = Math.round((img.height / img.width) * w);
      c.width = w; c.height = h; const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0, w, h);
      const code = window.jsQR(ctx.getImageData(0, 0, w, h).data, w, h);
      return code ? code.data : null;
    } catch (e) { return null; }
  }
  const loadImg = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
  const fileToDataUrl = (file) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); });
  /** Shrinks a picture before saving it, so this phone's storage isn't filled. PNG stays PNG (keeps transparency). */
  async function shrink(file, max, keepPng) {
    const url = await fileToDataUrl(file);
    if (/svg/.test(file.type)) return url;
    const img = await loadImg(url);
    const k = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return keepPng && /png|webp/.test(file.type) ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.82);
  }

  /* ---------- Excel and backups ---------- */
  async function exportExcel() {
    await loadScript('lib/xlsx.mini.min.js');
    const X = window.XLSX, wb = X.utils.book_new();
    const head = ['Name', 'Job title', 'Company', 'Mobile', 'Email', 'Website', 'Group', 'Source', 'Note', 'Added'];
    const row = (c) => [c.name, c.title, c.company, c.phone, c.email, c.website, groupName(c.groupId), c.source, c.note, String(c.createdAt || '').slice(0, 10)];
    const add = (name, list) => {
      const ws = X.utils.aoa_to_sheet([head].concat(list.map(row)));
      ws['!cols'] = [24, 30, 28, 18, 30, 24, 16, 8, 24, 12].map((w) => ({ wch: w }));
      const safe = name.replace(/[\\/?*[\]:]/g, ' ').slice(0, 31) || 'Group';
      if (!wb.SheetNames.includes(safe)) X.utils.book_append_sheet(wb, ws, safe);
    };
    add('All contacts', S.contacts);
    S.groups.forEach((g) => add(g.name, S.contacts.filter((c) => c.groupId === g.id)));
    const out = X.write(wb, { type: 'array', bookType: 'xlsx' });
    deliver(new Blob([out], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), 'Contacts.xlsx');
  }
  async function deliver(blob, name) {
    const file = new File([blob], name, { type: blob.type });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: name }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast(name + ' saved. On iPhone: Files › Downloads.');
  }

  /* ---------- import ---------- */
  async function importVcf(files) {
    let text = '';
    for (const f of files) text += '\n' + (await f.text());
    const blocks = text.split(/BEGIN:VCARD/i).slice(1).map((b) => 'BEGIN:VCARD' + b);
    const seen = new Set(), rows = [];
    blocks.forEach((b, i) => {
      const r = parseVcardBlock(b);
      if (!r.name && !r.phone && !r.email) return;
      const k = phoneKey(r.phone) || emailKey(r.email) || r.name;
      const dup = seen.has(k) || !!findDup(r);
      seen.add(k);
      rows.push(Object.assign({ key: 'r' + i, dup }, r));
    });
    rows.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    view = { name: 'import', im: { rows, sel: {}, batches: [], groupId: (S.groups[0] || {}).id || '', q: '' } };
    render();
    toast(rows.length + ' contacts found');
  }
  function takeBatch(im) {
    const keys = Object.keys(im.sel);
    if (!keys.length) return;
    im.batches.push({ groupId: im.groupId, rows: keys });
    im.sel = {};
  }

  /* ---------- events ---------- */
  document.addEventListener('click', async (e) => {
    const el = e.target.closest('[data-a]');
    if (!el) return;
    const a = el.dataset.a;
    if (a === 'closesheet') { if (e.target === el || el.tagName === 'BUTTON') closeSheet(); return; }
    const st = S.settings;
    switch (a) {
      case 'home': go({ name: 'home' }); break;
      case 'themes': themesSheet(); break;
      case 'edit': go({ name: 'edit', p: Object.assign({}, S.profile) }); break;
      case 'prev': case 'next': { const L = designs(), i = L.indexOf(current()); st.designId = L[(i + (a === 'next' ? 1 : L.length - 1)) % L.length].id; save(); render(); break; }
      case 'orient': st.orientation = st.orientation === 'portrait' ? 'landscape' : 'portrait'; save(); render(); break;
      case 'gallery': gallerySheet(); break;
      case 'pick': st.designId = el.dataset.id; save(); closeSheet(); render(); break;
      case 'manual': go({ name: 'review', c: newContact({}, 'manual') }); break;
      case 'scan': go({ name: 'scan' }); break;
      case 'nfc': nfcSheet(); break;
      case 'share': {
        const url = cardUrl();
        if (navigator.share) { try { await navigator.share({ title: S.profile.name, text: S.profile.name + ' — business card', url }); } catch (er) {} }
        else { await navigator.clipboard.writeText(url).catch(() => {}); toast('Link copied'); }
        break;
      }
      case 'copylink': await navigator.clipboard.writeText(cardUrl()).then(() => toast('Link copied. Paste it in NFC Tools as a URL.'), () => toast('Could not copy')); break;
      case 'bigqr': bigQr(); break;
      case 'group': go({ name: 'group', id: el.dataset.id, q: '' }); break;
      case 'newgroup': newGroupSheet(el.dataset.then); break;
      case 'addgroup': {
        const n = ($('#ngname') || {}).value || ''; if (!n.trim()) return;
        const g = { id: 'g-' + uid(), name: n.trim() }; S.groups.push(g); save(); closeSheet();
        if (el.dataset.then === 'review' && view.c) view.c.groupId = g.id;
        if (el.dataset.then === 'import' && view.im) view.im.groupId = g.id;
        render(); break;
      }
      case 'renamegroup': renameSheet(el.dataset.id); break;
      case 'dorename': { const g = S.groups.find((x) => x.id === el.dataset.id); const v = ($('#gname') || {}).value || ''; if (g && v.trim()) g.name = v.trim(); save(); closeSheet(); render(); break; }
      case 'delgroup': {
        if (!confirm('Delete this group? Its people stay in your contacts, without a group.')) return;
        const id = el.dataset.id; S.groups = S.groups.filter((g) => g.id !== id); S.contacts.forEach((c) => { if (c.groupId === id) c.groupId = ''; });
        save(); closeSheet(); go({ name: 'home' }); break;
      }
      case 'editc': editContactSheet(el.dataset.id); break;
      case 'ecgroup': { const c = S.contacts.find((x) => x.id === el.dataset.c); if (c) c.groupId = el.dataset.id; document.querySelectorAll('[data-a=ecgroup]').forEach((b) => b.classList.toggle('on', b === el)); break; }
      case 'ecsave': { const c = S.contacts.find((x) => x.id === el.dataset.id); document.querySelectorAll('[data-ec]').forEach((i) => { c[i.dataset.ec] = i.value.trim(); }); save(); closeSheet(); view.keepScroll = window.scrollY; render(); view.keepScroll = 0; break; }
      case 'ecdel': if (confirm('Delete this contact?')) { S.contacts = S.contacts.filter((x) => x.id !== el.dataset.id); save(); closeSheet(); render(); } break;
      case 'circle': view.p.circle = el.dataset.v; render(); break;
      case 'saveprofile': document.querySelectorAll('[data-f]').forEach((i) => { view.p[i.dataset.f] = i.value.trim(); }); S.profile = view.p; save(); go({ name: 'home' }); toast('Card saved'); break;
      case 'pickgroup': view.c.groupId = el.dataset.id; syncReview(); render(); break;
      case 'savec': {
        syncReview();
        const c = view.c;
        if (!c.name && !c.phone && !c.email) { toast('Add at least a name, mobile or email'); return; }
        const dup = findDup(c);
        if (el.dataset.mode === 'merge' && dup) { ['name', 'title', 'company', 'phone', 'email', 'website', 'note'].forEach((k) => { if (c[k]) dup[k] = c[k]; }); if (c.groupId) dup.groupId = c.groupId; }
        else S.contacts.unshift(c);
        save(); go({ name: 'home' }); toast('Saved' + (c.groupId ? ' to ' + groupName(c.groupId) : '')); break;
      }
      case 'shoot': {
        const v = $('#video'); if (!v || !v.videoWidth) { toast('Camera not ready'); return; }
        const c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight; c.getContext('2d').drawImage(v, 0, 0);
        stopCamera(); readCardImage(c.toDataURL('image/jpeg', 0.9)); break;
      }
      case 'import': go({ name: 'import' }); break;
      case 'tog': { const im = view.im, k = el.dataset.k; if (im.sel[k]) delete im.sel[k]; else im.sel[k] = true; view.keepScroll = window.scrollY; render(); view.keepScroll = 0; break; }
      case 'selall': { const im = view.im, taken = new Set(im.batches.flatMap((b) => b.rows)), k = (im.q || '').toLowerCase(); im.rows.forEach((r) => { if (!r.dup && !taken.has(r.key) && (!k || (r.name + r.phone + r.company).toLowerCase().includes(k))) im.sel[r.key] = true; }); render(); break; }
      case 'imgroup': view.im.groupId = el.dataset.id; view.keepScroll = window.scrollY; render(); view.keepScroll = 0; break;
      case 'nextbatch': takeBatch(view.im); render(); break;
      case 'saveimport': {
        const im = view.im; takeBatch(im);
        const byKey = Object.fromEntries(im.rows.map((r) => [r.key, r]));
        const now = new Date().toISOString(); let n = 0;
        im.batches.forEach((b) => b.rows.forEach((k) => { const r = byKey[k]; S.contacts.unshift(newContact({ name: r.name, title: r.title, company: r.company, phone: r.phone, email: r.email, website: r.website, groupId: b.groupId, createdAt: now }, 'import')); n++; }));
        save(); go({ name: 'home' }); toast(n + ' contacts added. The rest were not added.'); break;
      }
      case 'studio': openStudio(); break;
      case 'stab': view.tab = el.dataset.t; render(); break;
      case 'ssel': view.sel = view.sel === el.dataset.k ? null : el.dataset.k; view.keepScroll = window.scrollY; render(); view.keepScroll = 0; break;
      case 'ssize': if (view.sel) { setScale(view.sel, (cu().scales[view.sel] || 1) + Number(el.dataset.d)); restudio(); } break;
      case 'nudge': if (view.sel) { const c = cu(), o = c.offsets[view.sel] || [0, 0]; c.offsets[view.sel] = [o[0] + Number(el.dataset.x), o[1] + Number(el.dataset.y)]; renderStage(); } break;
      case 'sfont': { const c = cu(); if (c.fonts[view.sel] === el.dataset.f) delete c.fonts[view.sel]; else c.fonts[view.sel] = el.dataset.f; view.keepScroll = window.scrollY; render(); view.keepScroll = 0; break; }
      case 'scolor': { const c = cu(); if (c.colors[view.sel] === el.dataset.c) delete c.colors[view.sel]; else c.colors[view.sel] = el.dataset.c; view.keepScroll = window.scrollY; render(); view.keepScroll = 0; break; }
      case 'sresetone': if (view.sel) { const c = cu(); ['offsets', 'scales', 'fonts', 'colors', 'hidden'].forEach((x) => delete c[x][view.sel]); view.keepScroll = window.scrollY; render(); view.keepScroll = 0; } break;
      case 'sresetall': if (confirm('Put every element back where it was?')) { view.d.custom = {}; render(); } break;
      case 'sorient': st.orientation = el.dataset.o; save(); view.sel = null; render(); break;
      case 'sbg': { const b = BG_PAIRS[Number(el.dataset.i)]; view.d.bg = b.slice(); if (view.d.template !== 'split') { const lt = D.isLight(b[1]); view.d.ink = lt ? '#111111' : '#F5F5F4'; view.d.sub = lt ? '#475569' : '#C9C9C9'; } restudio(); break; }
      case 'saccent': { const a2 = el.dataset.c; if (view.d.template === 'split') view.d.split = { main: a2, deep: deepen(a2) }; else view.d.accent = a2; view.keepScroll = window.scrollY; render(); view.keepScroll = 0; break; }
      case 'smetal': view.d.metal = el.dataset.m; view.d.accent = D.METALS[el.dataset.m].mid; restudio(); break;
      case 'sink': view.d.ink = el.dataset.c; view.d.sub = el.dataset.c; restudio(); break;
      case 'shide': { const c = cu(); if (c.hidden[view.sel]) delete c.hidden[view.sel]; else c.hidden[view.sel] = true; restudio(); break; }
      case 'sclean': view.d.clean = Object.assign({}, view.d.clean, { [el.dataset.p]: el.dataset.v }); restudio(); break;
      case 'slayout': { const val = el.dataset.v; view.d.layout = Object.assign({}, view.d.layout, { [el.dataset.k]: val === 'true' ? true : val === 'false' ? false : val }); restudio(); break; }
      case 'spill': view.d.layout = Object.assign({}, view.d.layout, { pill: !view.d.layout.pill }); restudio(); break;
      case 'scardfont': view.d.font = el.dataset.f; restudio(); break;
      case 'ssizes': { const k = el.dataset.k, [mn, mx, stp] = SIZE_LIMITS[k]; view.d.sizes = Object.assign({}, view.d.sizes, { [k]: Math.max(mn, Math.min(mx, view.d.sizes[k] + stp * Number(el.dataset.d))) }); restudio(); break; }
      case 'ssave': {
        const d = view.d; S.myDesigns = S.myDesigns || [];
        if (d.id[0] === 'u' && S.myDesigns.some((x) => x.id === d.id)) S.myDesigns = S.myDesigns.map((x) => (x.id === d.id ? d : x));
        else { d.id = 'u' + Date.now().toString(36); d.name = d.name.replace(/ \(mine\)$/, '') + ' (mine)'; S.myDesigns.unshift(d); }
        S.profile = view.p; st.designId = d.id; save(); go({ name: 'home' }); toast('Design saved'); break;
      }
      case 'sdelete': if (confirm('Delete this design?')) { S.myDesigns = (S.myDesigns || []).filter((x) => x.id !== view.d.id); st.designId = D.BUILTIN[0].id; save(); go({ name: 'home' }); } break;
      case 'excel': exportExcel().catch(() => toast('Could not make the Excel file')); break;
      case 'backup': deliver(new Blob([JSON.stringify(S)], { type: 'application/json' }), 'MyCard-backup.json'); break;
      case 'restore': {
        const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json';
        i.onchange = async () => { try { const d = JSON.parse(await i.files[0].text()); if (!d.contacts || !d.profile) throw 0; S = Object.assign({}, DEFAULT, d); save(); render(); toast('Backup restored'); } catch (er) { toast('That file is not a MyCard backup'); } };
        i.click(); break;
      }
      case 'preset': st.appBg = el.dataset.bg; st.appBtn = el.dataset.btn; st.appAuto = true; save(); render(); themesSheet(); break;
      case 'bg': st.appBg = el.dataset.c; save(); render(); themesSheet(); break;
      case 'btncol': st.appBtn = el.dataset.c; st.appAuto = false; save(); render(); themesSheet(); break;
      case 'auto': st.appBtn = theme().btn; st.appAuto = el.checked; save(); render(); themesSheet(); break;
    }
  });
  // tap the QR on the card for a big QR
  document.addEventListener('click', (e) => { if (e.target.closest('.c-qr') && view.name === 'home') bigQr(); });

  function syncReview() { document.querySelectorAll('[data-c]').forEach((i) => { view.c[i.dataset.c] = i.value.trim(); }); }

  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.id === 'q') { query = t.value; const k = query.trim().toLowerCase(); const box = $('#results'); if (box) box.innerHTML = k ? resultsHtml(S.contacts.filter((c) => (c.name + ' ' + c.company + ' ' + c.phone + ' ' + c.email + ' ' + c.title).toLowerCase().includes(k)).slice(0, 60), k) : groupsHtml(theme()); }
    if (t.id === 'stext' && view.name === 'studio') { view.p[t.dataset.field] = t.value; renderStage(); }
    if (t.id === 'gq') { view.q = t.value; const pos = t.selectionStart; render(); const n = $('#gq'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }
    if (t.id === 'iq') { view.im.q = t.value; const pos = t.selectionStart; render(); const n = $('#iq'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }
  });
  document.addEventListener('change', async (e) => {
    const t = e.target;
    if (t.dataset.img && t.files[0]) { syncEdit(); view.p[t.dataset.img] = await shrink(t.files[0], t.dataset.img === 'logo' ? 480 : 360, t.dataset.img === 'logo'); render(); }
    if ((t.id === 'snap' || t.id === 'pickphoto') && t.files[0]) { stopCamera(); readCardImage(await shrink(t.files[0], 1600, false)); }
    if (t.id === 'vcf' && t.files.length) importVcf(Array.from(t.files)).catch(() => toast('Could not read that file'));
  });
  function syncEdit() { document.querySelectorAll('[data-f]').forEach((i) => { view.p[i.dataset.f] = i.value.trim(); }); }

  // swipe the card left or right to change design
  let sx = 0, sy = 0;
  document.addEventListener('touchstart', (e) => { if (e.target.closest('#stage')) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } else sx = 0; }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (!sx) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { const L = designs(), i = L.indexOf(current()); S.settings.designId = L[(i + (dx < 0 ? 1 : L.length - 1)) % L.length].id; save(); render(); }
    sx = 0;
  }, { passive: true });

  // light moves across the card as the phone tilts (asks once on iPhone)
  let tiltAsked = false;
  function onTilt(ev) { const g = Math.max(-30, Math.min(30, ev.gamma || 0)); document.querySelectorAll('.c-shine').forEach((s) => s.style.setProperty('--shine', (50 - g * 2) + '%')); }
  document.addEventListener('click', (e) => {
    if (tiltAsked || !e.target.closest('#stage')) return;
    tiltAsked = true;
    const DOE = window.DeviceOrientationEvent;
    if (DOE && typeof DOE.requestPermission === 'function') DOE.requestPermission().then((r) => { if (r === 'granted') addEventListener('deviceorientation', onTilt); }).catch(() => {});
    else addEventListener('deviceorientation', onTilt);
  });

  let rz = 0;
  addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (view.name === 'home') render(); }, 200); });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  render();
})();

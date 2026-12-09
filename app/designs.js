/* Card designs for the web version: the same specs as the phone app, drawn with HTML and SVG.
   A card is drawn at its base size (portrait 358 x 506, landscape 506 x 320) and scaled to fit. */
(function () {
  'use strict';

  const METALS = {
    gold: { stops: ['#8A6A1F', '#F7E3A1', '#C9A13B', '#FFF1BF', '#9C7A2B'], text: '#E9CF8A', mid: '#D4B26A', tile: '#FFF8E1' },
    rose: { stops: ['#8E4E4E', '#F6C9BE', '#C98579', '#FBE0D8', '#9A5A55'], text: '#F2C4B8', mid: '#E2A598', tile: '#FFF5F2' },
    plat: { stops: ['#6B7280', '#F3F4F6', '#9CA3AF', '#FFFFFF', '#6B7280'], text: '#E5E7EB', mid: '#C7CBD1', tile: '#FFFFFF' },
    bronze: { stops: ['#6B3A1E', '#E8A86B', '#A4622F', '#F3C08E', '#7A4423'], text: '#EDB27E', mid: '#D28B52', tile: '#FFF3E6' },
    red: { stops: ['#7F1D1D', '#F87171', '#B91C1C', '#FCA5A5', '#7F1D1D'], text: '#FCA5A5', mid: '#EF4444', tile: '#FFFFFF' },
  };
  const metalCss = (m) => 'linear-gradient(135deg,' + METALS[m].stops.join(',') + ')';

  const CLEAN = { avatar: 'left', header: 'left', icons: 'line', qrFrame: 'plain', pill: false, details: true };
  const LUX = { avatar: 'center', header: 'center', icons: 'circle', qrFrame: 'corners', pill: true, details: true };
  const ART = { avatar: 'center', header: 'hidden', icons: 'line', qrFrame: 'plain', pill: false, details: true };
  const SPLIT = { avatar: 'left', header: 'left', icons: 'circle', qrFrame: 'plain', pill: false, details: true };
  const SIZES = { avatar: 84, name: 22, text: 12, qr: 120, logo: 30 };

  let n = 0;
  const id = () => 'b' + String(++n).padStart(2, '0');
  const clean = (name, bg, ink, sub, accent, c, font) => ({ id: id(), name, template: 'clean', bg, ink, sub, accent, clean: c, font, layout: CLEAN, sizes: SIZES });
  const lux = (name, metal, bg, ink, sub, texture) => ({ id: id(), name, template: 'lux', metal, bg, ink, sub, accent: METALS[metal].mid, texture, font: 'serif', layout: LUX, sizes: { avatar: 90, name: 22, text: 12, qr: 104, logo: 34 } });
  const split = (name, main, deep) => ({ id: id(), name, template: 'split', bg: ['#FFFFFF', '#FFFFFF'], ink: '#222222', sub: '#444444', accent: main, split: { main, deep }, layout: SPLIT, sizes: { avatar: 76, name: 24, text: 12, qr: 110, logo: 30 } });
  const art = (name, a, bg, ink, sub, accent, font) => ({ id: id(), name, template: 'art', art: a, bg, ink, sub, accent, font, layout: ART, sizes: { avatar: 92, name: 23, text: 12, qr: 108, logo: 30 } });

  const BUILTIN = [
    lux('Royal Gold', 'gold', ['#16161A', '#060607'], '#EDE6D6', '#BFA76A', 'leather'),
    split('Corporate Red', '#D7262E', '#A3141B'),
    lux('Rose Gold', 'rose', ['#1C1416', '#0B0708'], '#F3E4E0', '#D9A79C', 'leather'),
    lux('Platinum', 'plat', ['#1A1C20', '#0A0B0D'], '#E5E7EB', '#9CA3AF', 'carbon'),
    lux('Emerald Gold', 'gold', ['#0E3B2E', '#041A13'], '#EAF2EC', '#C9A961', 'leather'),
    lux('Navy Gold', 'gold', ['#16244A', '#070C1C'], '#E8ECF8', '#C9A961', 'carbon'),
    lux('Ivory Marble', 'gold', ['#FBF8F2', '#EDE7DB'], '#2B2418', '#8A6A1F', 'marble'),
    lux('Bronze Carbon', 'bronze', ['#1B1714', '#0A0807'], '#F1E3D6', '#C48A5A', 'carbon'),
    lux('Crimson Steel', 'red', ['#18181B', '#0A0A0B'], '#F4F4F5', '#F87171', 'carbon'),
    lux('Champagne Pearl', 'gold', ['#FFFDF8', '#F1E9DA'], '#3A2E1C', '#9C7A2B', 'pearl'),
    split('Royal Blue Split', '#1D4ED8', '#1E3A8A'),
    split('Teal Split', '#0F8B8D', '#0B5F61'),
    art('Aurora', 'aurora', ['#030712', '#0B1226'], '#ECFFF8', '#A7CFC1', '#6EE7B7'),
    art('Holographic Foil', 'holo', ['#F5F3FF', '#ECFEFF'], '#1E1B4B', '#4C4A75', '#7C3AED'),
    art('Arabesque', 'arabesque', ['#0E3A34', '#071E1B'], '#F3EFE2', '#BFD8CF', '#D4B26A', 'serif'),
    art('Ink Brush', 'ink', ['#F6F1E7', '#F6F1E7'], '#141414', '#4B4B4B', '#B91C1C', 'serif'),
    art('Topographic', 'topo', ['#24352A', '#141F18'], '#EEF4E8', '#B9C8AC', '#DDA15E'),
    art('Bauhaus', 'bauhaus', ['#F2E8D5', '#F2E8D5'], '#111111', '#333333', '#D62828'),
    art('Liquid Chrome', 'chrome', ['#0E0F11', '#1F2226'], '#F3F4F6', '#9CA3AF', '#E5E7EB'),
    art('Constellation', 'stars', ['#18214A', '#05060F'], '#F1F5FF', '#AEB8E8', '#F8E7B5', 'serif'),
    art('Paper Layers', 'paper', ['#FFF4EC', '#FFF4EC'], '#3B1F1A', '#7A4A3E', '#E4572E', 'serif'),
    art('Desert Dusk', 'dusk', ['#2E1A47', '#E0674A'], '#FFFFFF', '#FBD9CB', '#FFD27A'),
    clean('Onyx Gold', ['#18181B', '#09090B'], '#F5F1E8', '#C9C2B2', '#D4B26A', { head: 'none', foot: 'none', frame: 'hairlines' }),
    clean('Midnight Code', ['#0D1117', '#0D1117'], '#E6EDF3', '#9DA7B3', '#7EE787', { head: 'solid', headColor: '#161B22', foot: 'code', frame: 'none' }, 'mono'),
    clean('Cyber Shield', ['#06140F', '#020806'], '#D8FFEE', '#86C8A9', '#00E08A', { head: 'grid', foot: 'grid', frame: 'none' }, 'mono'),
    clean('Neural', ['#251C5C', '#0B0820'], '#F1EEFF', '#BDB4E8', '#22D3EE', { head: 'nodes', foot: 'nodes', frame: 'none' }),
    clean('Data Wave', ['#0B1530', '#14295A'], '#EEF2FF', '#AFC0E8', '#60A5FA', { head: 'none', foot: 'waves', frame: 'none' }),
    clean('Blueprint', ['#0F3D8C', '#0F3D8C'], '#F0F6FF', '#C2D6F5', '#BFDBFE', { head: 'grid', foot: 'grid', frame: 'none' }, 'mono'),
    clean('Titanium', ['#D5D9DF', '#A3ABB6'], '#111827', '#374151', '#1F2937', { head: 'none', foot: 'none', frame: 'brushed' }),
    clean('Sovereign', ['#0E3B2E', '#072018'], '#F3EFE2', '#C9C3AE', '#C9A961', { head: 'diag', foot: 'diag', frame: 'none' }),
    clean('Desert Dune', ['#F7EDDD', '#EAD7B7'], '#2B1D0E', '#5C4630', '#9A6B2F', { head: 'none', foot: 'dunes', frame: 'none' }),
    clean('Pearl', ['#FFFFFF', '#FFFFFF'], '#0B1220', '#475569', '#2563EB', { head: 'none', foot: 'none', frame: 'leftBar' }),
    clean('Graphite', ['#2A2D33', '#17191D'], '#F3F4F6', '#B4B9C2', '#F97316', { head: 'fadeR', foot: 'fadeL', frame: 'none' }),
    clean('Ocean Glass', ['#0E7490', '#0B3B4F'], '#ECFEFF', '#BDE9F0', '#67E8F9', { head: 'shineTR', foot: 'glowBL', frame: 'none' }),
    clean('Royal Navy', ['#1E2A55', '#0D1430'], '#F1F4FF', '#B8C1E0', '#C7CEDB', { head: 'none', foot: 'none', frame: 'tab' }),
    clean('Artboard', ['#FFFFFF', '#FFFFFF'], '#111111', '#444444', '#FF3D7F', { head: 'none', foot: 'none', frame: 'cmyk' }),
    clean('Letterpress', ['#F5F0E6', '#F5F0E6'], '#2A2420', '#5A4E44', '#8B1E1E', { head: 'none', foot: 'none', frame: 'double' }, 'serif'),
    clean('Pulse', ['#FFFFFF', '#EFFBF9'], '#0F2E2E', '#3F5F5F', '#0E9F9E', { head: 'ecg', foot: 'none', frame: 'none' }),
    clean('Skyline', ['#FFE9C9', '#F3B387'], '#3B2416', '#6B4630', '#8A4B26', { head: 'none', foot: 'skyline', frame: 'none' }),
    clean('Boarding', ['#FFFFFF', '#FFFFFF'], '#111827', '#4B5563', '#F97316', { head: 'solid', headColor: '#F97316', foot: 'dashed', frame: 'none' }),
    clean('Lime Night', ['#0A0A0C', '#16141E'], '#F4F4F5', '#B5B5BE', '#A3E635', { head: 'glowTR', foot: 'glowBL', frame: 'none' }),
    clean('Rose Gold Soft', ['#FBEDEA', '#EBCBC4'], '#3D2226', '#6E4A4F', '#B0606C', { head: 'none', foot: 'glowC', frame: 'topHair' }, 'serif'),
  ];

  const BASE = { portrait: { w: 358, h: 506 }, landscape: { w: 506, h: 320 } };
  const HEAD = 58, FOOT = 44;
  const FONT = {
    sans: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    mono: "Menlo, Consolas, monospace",
  };

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lum = (hex) => { const v = parseInt(String(hex).replace('#', '').slice(0, 6), 16); if (isNaN(v)) return 1; return (0.299 * (v >> 16) + 0.587 * ((v >> 8) & 255) + 0.114 * (v & 255)) / 255; };
  const isLight = (hex) => lum(hex) > 0.6;
  const initials = (n) => String(n || '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
  const range = (k) => Array.from({ length: k }, (_, i) => i);

  const ICON = {
    phone: '<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6l8.5 7 8.5-7"/>',
    web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    pin: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    nfc: '<path d="M8 7c2 3 2 7 0 10M12 5c3 4 3 10 0 14M16 3c4 5 4 13 0 18"/>',
  };
  const lineIcon = (name, color, size) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="${color}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;

  /* ---------- QR (vCard) ---------- */
  function qrSvg(text, size) {
    const q = window.qrcode(0, 'M');
    q.addData(text, 'Byte');
    q.make();
    const m = q.getModuleCount();
    let d = '';
    for (let r = 0; r < m; r++) for (let c = 0; c < m; c++) if (q.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`;
    return `<svg viewBox="-1 -1 ${m + 2} ${m + 2}" width="${size}" height="${size}" shape-rendering="crispEdges" aria-label="QR code with my contact" role="img"><path d="${d}" fill="#111111"/></svg>`;
  }

  /* ---------- clean decorations ---------- */
  function gridLines(w, h, step, color) {
    let s = `<g stroke="${color}" stroke-width="1">`;
    for (let x = 0; x <= w; x += step) s += `<line x1="${x}" y1="0" x2="${x}" y2="${h}"/>`;
    for (let y = 0; y <= h; y += step) s += `<line x1="0" y1="${y}" x2="${w}" y2="${y}"/>`;
    return s + '</g>';
  }
  function diagLines(w, h, color) {
    let s = `<g stroke="${color}" stroke-width="1">`;
    for (let i = 0; i < (w + h) / 10; i++) s += `<line x1="${i * 10}" y1="0" x2="${i * 10 - h}" y2="${h}"/><line x1="${i * 10 - h}" y1="0" x2="${i * 10}" y2="${h}"/>`;
    return s + '</g>';
  }
  const abs = 'position:absolute;inset:0;';
  function cleanHead(d, w) {
    const a = d.accent, c = d.clean;
    switch (c.head) {
      case 'solid': return `<div style="${abs}background:${c.headColor}"></div>`;
      case 'grid': return `<svg style="${abs}" width="${w}" height="${HEAD}">${gridLines(w, HEAD, 12, a + '1F')}</svg>`;
      case 'diag': return `<svg style="${abs}" width="${w}" height="${HEAD}">${diagLines(w, HEAD, a + '29')}</svg>`;
      case 'nodes': return `<svg style="${abs}" class="pulse" width="${w}" height="${HEAD}"><g stroke="#A78BFA" stroke-opacity=".35"><line x1="${w * .74}" y1="18" x2="${w * .82}" y2="38"/><line x1="${w * .82}" y1="38" x2="${w * .9}" y2="16"/></g><circle cx="${w * .74}" cy="18" r="3" fill="#A78BFA"/><circle cx="${w * .82}" cy="38" r="3" fill="${a}"/><circle cx="${w * .9}" cy="16" r="2.5" fill="#A78BFA"/></svg>`;
      case 'glowTR': return `<div style="${abs}background:linear-gradient(225deg,${a}38,transparent 60%)"></div>`;
      case 'shineTR': return `<div style="${abs}background:linear-gradient(225deg,#FFFFFF2E,transparent 60%)"></div>`;
      case 'fadeR': return `<div style="${abs}background:linear-gradient(90deg,transparent 60%,${a}40)"></div>`;
      case 'ecg': { const y = HEAD / 2; return `<svg style="${abs}" width="${w}" height="${HEAD}"><polyline points="${w * .42},${y} ${w * .62},${y} ${w * .66},${y - 14} ${w * .7},${y + 14} ${w * .74},${y} ${w * .82},${y}" fill="none" stroke="#14B8A6" stroke-opacity=".6" stroke-width="2"/></svg>`; }
      default: return '';
    }
  }
  function cleanFoot(d, w) {
    const a = d.accent, c = d.clean;
    switch (c.foot) {
      case 'code': return `<div style="${abs}display:flex;align-items:center;gap:8px;padding:0 20px">${[40, 26, 52, 18].map((x) => `<span style="width:${x}px;height:6px;border-radius:3px;background:#30363D"></span>`).join('')}<span class="blink" style="width:8px;height:14px;background:${a}"></span></div>`;
      case 'grid': return `<svg style="${abs}" width="${w}" height="${FOOT}">${gridLines(w, FOOT, 12, a + '1F')}</svg>`;
      case 'diag': return `<svg style="${abs}" width="${w}" height="${FOOT}">${diagLines(w, FOOT, a + '29')}</svg>`;
      case 'nodes': return `<svg style="${abs}" width="${w}" height="${FOOT}"><circle cx="${w * .1}" cy="22" r="2.5" fill="#A78BFA"/><circle cx="${w * .2}" cy="14" r="2" fill="${a}"/><line x1="${w * .1}" y1="22" x2="${w * .2}" y2="14" stroke="#A78BFA" stroke-opacity=".35"/></svg>`;
      case 'waves': return `<svg style="${abs}" width="${w}" height="${FOOT}"><path d="M0 ${FOOT * .6} Q ${w * .25} ${FOOT * .2} ${w * .5} ${FOOT * .6} T ${w} ${FOOT * .6} V ${FOOT} H 0 Z" fill="${a}" fill-opacity=".18"/><path d="M0 ${FOOT * .8} Q ${w * .25} ${FOOT * .45} ${w * .5} ${FOOT * .8} T ${w} ${FOOT * .8} V ${FOOT} H 0 Z" fill="${a}" fill-opacity=".22"/></svg>`;
      case 'dunes': return `<svg style="${abs}" width="${w}" height="${FOOT}"><ellipse cx="${w * .25}" cy="${FOOT + 10}" rx="${w * .4}" ry="26" fill="#D9B98A"/><ellipse cx="${w * .82}" cy="${FOOT + 14}" rx="${w * .45}" ry="30" fill="#CFA874"/></svg>`;
      case 'fadeL': return `<div style="${abs}background:linear-gradient(90deg,${a}40,transparent 40%)"></div>`;
      case 'glowBL': return `<div style="${abs}background:linear-gradient(45deg,${a}33,transparent 50%)"></div>`;
      case 'glowC': return `<div style="${abs}background:linear-gradient(180deg,transparent,${a}40)"></div>`;
      case 'dashed': return `<div style="${abs}border-top:2px dashed #E5E7EB"></div>`;
      case 'skyline': return `<svg style="${abs}" width="${w}" height="${FOOT}">${[[.04, 22, 26], [.13, 18, 38], [.23, 14, 30], [.33, 10, 44], [.42, 24, 34], [.55, 16, 40], [.66, 20, 28], [.78, 18, 36], [.9, 22, 24]].map(([x, bw, bh]) => `<rect x="${w * x}" y="${FOOT - bh}" width="${bw}" height="${bh}" fill="#5A3826"/>`).join('')}</svg>`;
      default: return '';
    }
  }
  function cleanFrame(d, w, h) {
    const a = d.accent;
    switch (d.clean.frame) {
      case 'hairlines': return `<svg style="${abs}" width="${w}" height="${h}"><line x1="12" y1="12" x2="${w - 12}" y2="12" stroke="${a}" stroke-opacity=".7"/><line x1="12" y1="${h - 12}" x2="${w - 12}" y2="${h - 12}" stroke="${a}" stroke-opacity=".7"/></svg>`;
      case 'double': return `<svg style="${abs}" width="${w}" height="${h}"><rect x="9" y="9" width="${w - 18}" height="${h - 18}" fill="none" stroke="${a}"/><rect x="13" y="13" width="${w - 26}" height="${h - 26}" fill="none" stroke="${a}" stroke-width=".6"/></svg>`;
      case 'leftBar': return `<div style="position:absolute;left:0;top:0;bottom:0;width:5px;background:${a}"></div>`;
      case 'tab': return `<div style="position:absolute;left:20px;top:0;width:40px;height:4px;background:${a}"></div>`;
      case 'topHair': return `<div style="position:absolute;left:12px;right:12px;top:12px;height:1px;background:${a}"></div>`;
      case 'cmyk': return `<div style="position:absolute;left:0;right:0;top:0;height:6px;background:linear-gradient(90deg,#FF3D7F 0 25%,#2B59C3 25% 50%,#FFC83D 50% 75%,#111 75%)"></div>`;
      case 'brushed': return `<div style="${abs}background:repeating-linear-gradient(90deg,rgba(255,255,255,.12) 0 1px,transparent 1px 3px)"></div>`;
      default: return '';
    }
  }

  /* ---------- luxe ribbons ---------- */
  function luxDecor(d, land) {
    const m = METALS[d.metal], base = d.bg[1], gid = 'm' + d.id + (land ? 'l' : 'p') + Math.random().toString(36).slice(2, 6);
    const VW = land ? 574 : 324, VH = land ? 324 : 574;
    const P = land
      ? ['M0 0 H210 C140 16 76 56 40 122 C26 150 12 172 0 186 Z', 'M0 0 H150 C98 20 52 66 24 128 L0 160 Z', 'M210 0 C140 16 76 56 40 122', 'M574 324 H364 C434 308 498 268 534 202 C548 174 562 152 574 138 Z', 'M574 324 H424 C476 304 522 258 550 196 L574 164 Z', 'M364 324 C434 308 498 268 534 202']
      : ['M0 0 H126 C84 22 44 74 24 156 C15 192 7 216 0 232 Z', 'M0 0 H92 C60 26 30 82 14 160 L0 198 Z', 'M126 0 C84 22 44 74 24 156', 'M324 574 H196 C246 556 286 514 302 438 C311 404 318 384 324 368 Z', 'M324 574 H232 C266 552 294 506 308 440 L324 398 Z', 'M196 574 C246 556 286 514 302 438'];
    let tex = '';
    if (d.texture === 'carbon') tex = `<g stroke="#FFF" stroke-opacity=".03">${range(110).map((i) => `<line x1="${i * 8 - 300}" y1="0" x2="${i * 8 - 300 + VH}" y2="${VH}"/>`).join('')}</g>`;
    if (d.texture === 'marble') tex = `<g stroke="#000" stroke-opacity=".07" fill="none"><path d="M0 ${VH * .28} C${VW * .25} ${VH * .24} ${VW * .37} ${VH * .38} ${VW * .62} ${VH * .33} S${VW * .93} ${VH * .28} ${VW} ${VH * .35}"/><path d="M0 ${VH * .66} C${VW * .19} ${VH * .63} ${VW * .43} ${VH * .73} ${VW * .68} ${VH * .66} S${VW * .93} ${VH * .61} ${VW} ${VH * .64}"/></g>`;
    if (d.texture === 'pearl') tex = `<circle cx="${VW * .77}" cy="${VH * .21}" r="${Math.min(VW, VH) * .5}" fill="#FFF" fill-opacity=".35"/>`;
    if (d.texture === 'leather') tex = `<circle cx="${VW * .28}" cy="${VH * .19}" r="${Math.min(VW, VH) * .6}" fill="#FFF" fill-opacity=".03"/>`;
    return `<svg style="${abs}width:100%;height:100%" viewBox="0 0 ${VW} ${VH}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">${m.stops.map((c, i) => `<stop offset="${i / (m.stops.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient></defs>${tex}
      <path d="${P[0]}" fill="url(#${gid})"/><path d="${P[1]}" fill="${base}"/><path d="${P[2]}" fill="none" stroke="${m.stops[3]}" stroke-width="1.4" stroke-opacity=".9"/>
      <path d="${P[3]}" fill="url(#${gid})"/><path d="${P[4]}" fill="${base}"/><path d="${P[5]}" fill="none" stroke="${m.stops[3]}" stroke-width="1.4" stroke-opacity=".9"/></svg>`;
  }

  /* ---------- split ---------- */
  function splitDecor(d, w, h, land) {
    const s = d.split;
    if (land) {
      const cut = w * .5, x1 = cut + 40, x2 = cut - 40;
      return `<svg style="${abs}" width="${w}" height="${h}"><g stroke="#000" stroke-opacity=".045">${range(16).map((i) => `<line x1="${i * 46 - 200}" y1="0" x2="${i * 46 + 60}" y2="${h}"/>`).join('')}</g><path d="M${x1} 0 H${w} V${h} H${x2} Z" fill="${s.main}"/><path d="M${x1} 0 L${x2} ${h}" stroke="${s.deep}" stroke-width="6"/><g stroke="#FFF" stroke-opacity=".12"><line x1="${x1}" y1="${h * .3}" x2="${w}" y2="0"/><line x1="${x2 + 60}" y1="${h}" x2="${w}" y2="${h * .25}"/></g></svg>`;
    }
    const cut = h * .5, y1 = cut + 34, y2 = cut - 34;
    return `<svg style="${abs}" width="${w}" height="${h}"><g stroke="#000" stroke-opacity=".045">${range(14).map((i) => `<line x1="${i * 46 - 200}" y1="0" x2="${i * 46 + 160}" y2="${h}"/>`).join('')}</g><path d="M0 ${y1} L${w} ${y2} V${h} H0 Z" fill="${s.main}"/><path d="M0 ${y1} L${w} ${y2}" stroke="${s.deep}" stroke-width="6"/><g stroke="#FFF" stroke-opacity=".12"><line x1="0" y1="${y1 + 90}" x2="${w}" y2="${y2 + 40}"/><line x1="${w * .2}" y1="${h}" x2="${w}" y2="${y2 + 120}"/><line x1="${w * .4}" y1="${y1}" x2="${w}" y2="${h - 40}"/></g></svg>`;
  }

  /* ---------- art ---------- */
  const STARS = [[30, 30], [70, 18], [120, 46], [210, 22], [255, 52], [300, 28], [40, 95], [290, 110], [22, 520], [80, 548], [150, 560], [230, 530], [300, 556], [60, 470], [310, 480]];
  const LX = 580 / 330;
  function artDecor(d, land) {
    const W = land ? 580 : 330, H = land ? 330 : 580;
    const stars = (r, op) => `<g fill="#FFF" fill-opacity="${op}">${STARS.map(([x, y]) => { const p = land ? [x * LX, y > 300 ? y - 250 : y] : [x, y]; return `<circle cx="${p[0]}" cy="${p[1]}" r="${r}"/>`; }).join('')}</g>`;
    let defs = '', under = '', top = '', bottom = '', over = '';
    switch (d.art) {
      case 'aurora':
        top = '<ellipse cx="60" cy="20" rx="150" ry="70" fill="#34D399" fill-opacity=".28"/><ellipse cx="260" cy="10" rx="150" ry="60" fill="#A78BFA" fill-opacity=".28"/><path d="M0 44 C60 10 120 74 190 30 S300 18 330 52 V0 H0 Z" fill="#6EE7B7" fill-opacity=".22"/><path d="M0 18 C80 50 150 0 230 26 S310 40 330 10 V0 H0 Z" fill="#C4B5FD" fill-opacity=".2"/>';
        bottom = '<ellipse cx="165" cy="590" rx="220" ry="70" fill="#22D3EE" fill-opacity=".2"/>';
        over = stars(1.3, .8); break;
      case 'holo':
        defs = '<linearGradient id="holo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C4B5FD"/><stop offset=".3" stop-color="#FBCFE8"/><stop offset=".55" stop-color="#A5F3FC"/><stop offset=".8" stop-color="#FEF08A"/><stop offset="1" stop-color="#C4B5FD"/></linearGradient>';
        under = `<rect width="${W}" height="${H}" fill="url(#holo)" opacity=".55"/><g stroke="#FFF" stroke-opacity=".6" stroke-width="3">${range(30).map((i) => `<line x1="${i * 40 - H * .45}" y1="0" x2="${i * 40}" y2="${H}"/>`).join('')}</g>`; break;
      case 'arabesque':
        defs = '<pattern id="girih" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M15 3 L18.5 11.5 L27 15 L18.5 18.5 L15 27 L11.5 18.5 L3 15 L11.5 11.5 Z" fill="none" stroke="#D4B26A"/><path d="M6 6 L24 24 M24 6 L6 24" stroke="#D4B26A" stroke-width=".5" stroke-opacity=".6"/></pattern>';
        under = `<rect width="${W}" height="${land ? 36 : 52}" fill="url(#girih)" opacity=".55"/><rect y="${land ? H - 40 : 492}" width="${W}" height="${land ? 40 : 88}" fill="url(#girih)" opacity=".55"/><path d="M0 ${land ? 36 : 52} H${W} M0 ${land ? H - 40 : 492} H${W}" stroke="#D4B26A" stroke-opacity=".8"/>` + (land ? '' : '<path d="M110 170 V108 A55 55 0 0 1 220 108 V170" fill="none" stroke="#D4B26A" stroke-width="1.5"/>'); break;
      case 'ink':
        top = '<path d="M-10 84 C40 20 120 4 205 30 C250 44 300 46 340 8 V-10 H-10 Z" fill="#141414" fill-opacity=".93"/><path d="M250 56 C270 60 300 70 318 92" fill="none" stroke="#141414" stroke-width="3" stroke-opacity=".8"/>';
        bottom = '<path d="M0 560 C80 540 170 566 250 548 C290 540 320 546 340 552 V590 H0 Z" fill="#141414" fill-opacity=".9"/>';
        over = land ? `<rect x="${W - 62}" y="${H - 76}" width="40" height="40" fill="#B91C1C"/><rect x="${W - 55}" y="${H - 69}" width="26" height="26" fill="none" stroke="#F6F1E7" stroke-width="2"/>` : '<g fill="#141414" fill-opacity=".8"><circle cx="300" cy="104" r="3"/><circle cx="286" cy="116" r="1.8"/></g><rect x="262" y="492" width="44" height="44" fill="#B91C1C"/><rect x="270" y="500" width="28" height="28" fill="none" stroke="#F6F1E7" stroke-width="2"/>'; break;
      case 'topo':
        top = `<g fill="none" stroke="#A3B18A" stroke-opacity=".45" stroke-width="1.2">${range(6).map((i) => `<path d="M${250 - i * 16} -10 C${260 - i * 10} ${40 + i * 14} ${330 - i * 6} ${60 + i * 16} 340 ${30 + i * 22}"/>`).join('')}</g>`;
        bottom = `<g fill="none" stroke="#A3B18A" stroke-opacity=".45" stroke-width="1.2">${range(6).map((i) => `<path d="M-10 ${470 + i * 16} C${60 + i * 12} ${480 + i * 10} ${120 + i * 14} ${560 + i * 4} ${90 + i * 22} 590"/>`).join('')}</g>`; break;
      case 'bauhaus':
        over = land
          ? `<circle cx="${W - 24}" cy="14" r="58" fill="#D62828"/><path d="M0 0 H80 L0 80 Z" fill="#F4A300"/><path d="M0 ${H} V${H - 96} A96 96 0 0 1 96 ${H} Z" fill="#1D3557"/><rect x="${W - 110}" y="${H - 28}" width="110" height="28" fill="#111"/><circle cx="${W - 132}" cy="${H - 16}" r="11" fill="#F4A300"/>`
          : '<circle cx="292" cy="34" r="72" fill="#D62828"/><path d="M0 0 H92 L0 92 Z" fill="#F4A300"/><path d="M0 580 V468 A112 112 0 0 1 112 580 Z" fill="#1D3557"/><rect x="232" y="544" width="98" height="36" fill="#111"/><circle cx="300" cy="520" r="14" fill="#F4A300"/>'; break;
      case 'chrome':
        defs = '<linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F9FAFB"/><stop offset=".35" stop-color="#6B7280"/><stop offset=".5" stop-color="#F3F4F6"/><stop offset=".7" stop-color="#374151"/><stop offset="1" stop-color="#D1D5DB"/></linearGradient>';
        top = '<path d="M180 0 C210 30 250 22 270 54 C286 80 318 70 330 92 V0 Z" fill="url(#chrome)"/>';
        bottom = '<path d="M0 470 C30 478 52 500 60 530 C66 552 92 560 120 566 C140 570 150 580 150 580 H0 Z" fill="url(#chrome)"/>';
        over = land ? `<g fill="url(#chrome)"><circle cx="150" cy="${H - 30}" r="7"/><circle cx="${W - 120}" cy="70" r="5"/></g>` : '<g fill="url(#chrome)"><circle cx="84" cy="498" r="7"/><circle cx="250" cy="70" r="5"/></g>'; break;
      case 'stars': {
        const m = land ? [W - 50, 36] : [270, 40];
        const lines = land ? `M${30 * LX} 30 L${70 * LX} 18 L${120 * LX} 46 M${40 * LX} 95 L${30 * LX} 30 M${22 * LX} 270 L${80 * LX} 298 L${150 * LX} 310 L${230 * LX} 280 L${300 * LX} 306` : 'M30 30 L70 18 L120 46 M40 95 L30 30 M22 520 L80 548 L150 560 L230 530 L300 556';
        over = `<circle cx="${m[0]}" cy="${m[1]}" r="22" fill="#F8E7B5"/><circle cx="${m[0] + 10}" cy="${m[1] - 6}" r="20" fill="${d.bg[0]}"/>${stars(1.6, .85)}<path d="${lines}" fill="none" stroke="#F8E7B5" stroke-opacity=".5" stroke-width=".8"/>`; break;
      }
      case 'paper':
        top = '<path d="M0 0 H330 V60 C270 90 200 40 140 70 C80 100 30 70 0 86 Z" fill="#FDBA9A"/><path d="M0 0 H330 V36 C260 66 210 20 140 44 C80 66 30 44 0 58 Z" fill="#F98B6B"/><path d="M0 0 H330 V14 C250 38 200 6 130 22 C70 36 30 20 0 30 Z" fill="#E4572E"/>';
        bottom = '<path d="M0 580 V520 C60 498 120 540 190 516 C250 496 300 520 330 506 V580 Z" fill="#FDBA9A"/><path d="M0 580 V548 C70 528 130 562 200 542 C260 526 300 548 330 536 V580 Z" fill="#F98B6B"/>'; break;
      case 'dusk':
        defs = '<linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E1A47"/><stop offset=".38" stop-color="#7B2D5B"/><stop offset=".72" stop-color="#E0674A"/><stop offset="1" stop-color="#F7A25C"/></linearGradient>';
        under = `<rect width="${W}" height="${H}" fill="url(#dusk)"/>` + (land ? `<circle cx="${W - 90}" cy="${H - 70}" r="30" fill="#FFD27A" fill-opacity=".95"/>` : '<circle cx="262" cy="512" r="34" fill="#FFD27A" fill-opacity=".95"/>');
        bottom = '<path d="M0 580 V530 C70 508 140 534 210 518 C260 506 300 520 330 512 V580 Z" fill="#5B2A3E"/><path d="M0 580 V552 C80 540 150 560 230 546 C280 538 310 548 330 544 V580 Z" fill="#3A1C2E"/><path d="M30 532 h8 v-26 h6 v26 h10 v-40 h4 v-14 h2 v14 h4 v40 h10 v-22 h8 v22 Z" fill="#3A1C2E"/>'; break;
    }
    const tTop = land ? `transform="scale(${LX},0.62)"` : '';
    const tBot = land ? `transform="translate(0,330) scale(${LX},0.62) translate(0,-580)"` : '';
    return `<svg style="${abs}width:100%;height:100%" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${defs ? `<defs>${defs}</defs>` : ''}${under}${top ? `<g ${tTop}>${top}</g>` : ''}${bottom ? `<g ${tBot}>${bottom}</g>` : ''}${over}</svg>`;
  }

  const companyMark = (color, size) => `<svg viewBox="0 0 40 40" width="${size}" height="${size}" aria-hidden="true"><path d="M20 3 L35 11.5 V28.5 L20 37 L5 28.5 V11.5 Z" fill="none" stroke="${color}" stroke-width="3"/><path d="M13 27 V15 L20 22 L27 15 V27" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round"/></svg>`;

  const ROWKEY = { phone: 'phone', mail: 'email', web: 'web', pin: 'location' };
  const STUDIO_FONTS = {
    modern: "-apple-system, 'Segoe UI', Roboto, sans-serif", light: "'Helvetica Neue', 'Avenir Next', sans-serif-light, sans-serif",
    condensed: "'Avenir Next Condensed', 'Arial Narrow', sans-serif-condensed, sans-serif", classic: "Georgia, 'Times New Roman', serif",
    elegant: "Didot, 'Bodoni 72', 'Playfair Display', serif", script: "'Snell Roundhand', 'Brush Script MT', 'Segoe Script', cursive",
    code: "Menlo, Consolas, monospace", playful: "'Chalkboard SE', 'Comic Sans MS', 'Marker Felt', cursive",
  };

  /* ---------- the card ---------- */
  function renderCard(d, p, opts) {
    const o = opts || {};
    const land = o.orientation === 'landscape';
    const B = land ? BASE.landscape : BASE.portrait;
    const w = B.w, h = B.h;
    const L = d.layout, sz = d.sizes;
    const cu = (d.custom && d.custom[land ? 'landscape' : 'portrait']) || {};
    // every element sits in its own box, so it can be moved, resized, re-fonted and re-coloured on its own
    const W = (k, html) => {
      if (!html) return '';
      const hid = (cu.hidden || {})[k];
      if (hid && !o.editable) return '';
      const off = (cu.offsets || {})[k] || [0, 0], sc = (cu.scales || {})[k] || 1, f = (cu.fonts || {})[k], c = (cu.colors || {})[k];
      const sel = o.selected === k;
      return `<div data-k="${k}" class="ck${f ? ' kf' : ''}${c ? ' kc' : ''}" style="position:relative;min-width:0;max-width:100%;transform:translate(${off[0]}px,${off[1]}px) scale(${sc});${f ? `--kf:${STUDIO_FONTS[f]};` : ''}${c ? `--kc:${c};` : ''}${sel ? 'outline:2px dashed #3B82F6;outline-offset:3px;border-radius:6px;background:rgba(59,130,246,.10);z-index:5;' : ''}${o.editable ? 'cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;' : ''}${hid ? 'opacity:.22;' : ''}">${html}</div>`;
    };
    const metal = d.metal ? METALS[d.metal] : null;
    const font = FONT[d.font || 'sans'];
    const nameColor = metal && d.template === 'lux' && !isLight(d.bg[1]) ? metal.text : d.ink;
    const circleImg = p.circle === 'logo' ? (p.logo || p.photo) : (p.photo || p.logo);
    const logoTop = p.logo && p.circle === 'photo';
    const vcard = o.vcard || '';
    const rows = [
      p.phone && ['phone', p.phone], p.email && ['mail', p.email],
      (p.website || p.linkedin) && ['web', p.website ? p.website.replace(/^https?:\/\/(www\.)?/, '') : 'LinkedIn'],
      p.location && ['pin', p.location],
    ].filter(Boolean);
    const iconBg = d.template === 'lux' && metal ? metal.mid : d.accent;
    const iconFg = isLight(iconBg) ? '#1A1408' : '#FFFFFF';
    const icon = (i) => L.icons === 'circle'
      ? `<span style="width:22px;height:22px;border-radius:11px;background:${iconBg};display:inline-flex;align-items:center;justify-content:center;flex:none">${lineIcon(i, iconFg, 12)}</span>`
      : `<span style="flex:none;display:inline-flex">${lineIcon(i, iconBg, 15)}</span>`;
    const avatar = (size, ring) => W('avatar', `<div class="c-av" style="width:${size}px;height:${size}px;border-radius:50%;padding:3px;background:${ring};flex:none;box-sizing:border-box">${circleImg
      ? `<img src="${esc(circleImg)}" alt="" style="width:100%;height:100%;border-radius:50%;object-fit:${p.circle === 'logo' ? 'contain' : 'cover'};background:${p.circle === 'logo' && !isLight(d.bg[0]) ? 'rgba(255,255,255,.08)' : '#FFF'}">`
      : `<div style="width:100%;height:100%;border-radius:50%;background:${isLight(d.bg[0]) ? '#E5E7EB' : '#1F2937'};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:${size / 3.3}px;color:${isLight(d.bg[0]) ? '#334155' : ring}">${esc(initials(p.name))}</div>`}</div>`);
    const logoEl = (color) => W('logo', logoTop ? `<img src="${esc(p.logo)}" alt="" style="height:${sz.logo}px;max-width:${sz.logo * 3.2}px;object-fit:contain">` : (d.template === 'lux' ? companyMark(color, sz.logo) : ''));
    const qrTile = metal ? metal.tile : '#FFFFFF';
    const qrPx = land ? Math.round(sz.qr * .92) : sz.qr;
    const corners = (c) => ['left:0;top:0;border-left:2.5px solid;border-top:2.5px solid;border-top-left-radius:7px', 'right:0;top:0;border-right:2.5px solid;border-top:2.5px solid;border-top-right-radius:7px', 'left:0;bottom:0;border-left:2.5px solid;border-bottom:2.5px solid;border-bottom-left-radius:7px', 'right:0;bottom:0;border-right:2.5px solid;border-bottom:2.5px solid;border-bottom-right-radius:7px'].map((s) => `<span style="position:absolute;width:16px;height:16px;border-color:${c};${s}"></span>`).join('');
    const pillBg = metal ? metal.mid : d.accent;
    const qrBlock = W('qr', `<div style="display:flex;flex-direction:column;align-items:center">
      <div style="position:relative;padding:${L.qrFrame === 'corners' ? 8 : 0}px">${L.qrFrame === 'corners' ? corners(pillBg) : ''}
        <div class="c-qr" role="button" tabindex="0" aria-label="Show QR code larger" style="border:0;padding:8px;border-radius:12px;background:${qrTile};box-shadow:0 6px 14px -6px rgba(0,0,0,.45);display:block">${vcard ? qrSvg(vcard, qrPx) : `<div style="width:${qrPx}px;height:${qrPx}px"></div>`}</div></div>
      ${L.pill ? `<div style="margin-top:6px;padding:4px 14px;border-radius:99px;background:${pillBg};font-size:11px;font-weight:800;color:${isLight(pillBg) ? '#1A1408' : '#FFF'}">Scan to Connect</div>` : ''}</div>`);
    const details = (tc, weight) => L.details ? `<div style="display:flex;flex-direction:column;gap:7px">${rows.map(([i, t]) => W(ROWKEY[i], `<div style="display:flex;align-items:center;gap:9px;min-width:0">${icon(i)}<span style="color:${tc};font-size:${sz.text}px;font-weight:${weight};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(t)}</span></div>`)).join('')}</div>` : '';

    let body = '';
    if (d.template === 'split') {
      const s = d.split;
      const head = L.header !== 'hidden' ? `<div style="display:flex;align-items:center;gap:10px">${W('logo', logoTop ? `<img src="${esc(p.logo)}" alt="" style="height:${sz.logo}px;max-width:${sz.logo * 3}px;object-fit:contain">` : `<svg viewBox="0 0 48 32" width="${sz.logo * 1.4}" height="${sz.logo}" aria-hidden="true"><path d="M14 2 H34 L46 16 L34 30 H14 L2 16 Z" fill="none" stroke="${s.main}" stroke-width="3.5"/><path d="M20 9 L13 16 L20 23 M28 9 L35 16 L28 23" fill="none" stroke="${s.main}" stroke-width="3.5"/></svg>`)}${W('company', `<span style="font-size:15px;font-weight:800;color:${s.main};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc((p.company || 'Your company').toUpperCase())}</span>`)}</div>` : '';
      const name = `<div style="min-width:0">${W('name', `<div style="color:#FFF;font-size:${sz.name}px;font-weight:900;line-height:1.1">${esc((p.name || 'Your name').toUpperCase())}</div>`)}${W('title', `<div style="color:#FFFFFFE6;font-size:10.5px;font-weight:700;letter-spacing:1.2px;margin-top:5px">${esc((p.title || '').toUpperCase())}</div>`)}</div>`;
      if (land) {
        const cut = w * .5;
        body = splitDecor(d, w, h, true) + `<div style="position:absolute;left:20px;top:20px;width:${cut - 40}px;display:flex;flex-direction:column;gap:16px">${head}${details('#222', 600)}</div>
          <div style="position:absolute;left:${cut + 46}px;right:18px;top:20px;text-align:right">${name}</div>
          <div style="position:absolute;left:${cut + 30}px;right:18px;bottom:16px;display:flex;align-items:flex-end;justify-content:space-between">${avatar(sz.avatar * .85, '#FFF')}${qrBlock}</div>`;
      } else {
        const cut = h * .5;
        body = splitDecor(d, w, h, false) + `<div style="position:relative;padding:22px 22px 0">${head}<div style="margin-top:18px">${details('#222', 600)}</div></div>
          <div style="position:absolute;left:22px;right:22px;top:${cut + 46}px;display:flex;align-items:flex-end;justify-content:space-between;gap:10px">${name}${avatar(sz.avatar, '#FFF')}</div>
          <div style="position:absolute;left:0;right:0;bottom:22px;display:flex;justify-content:center">${qrBlock}</div>`;
      }
    } else {
      const isClean = d.template === 'clean';
      const headColor = isClean && d.clean.head === 'solid' && d.clean.headColor === '#F97316' ? '#FFFFFF' : d.ink;
      const mk = metal ? metal.mid : d.accent;
      const companyText = (big) => logoTop ? '' : W('company', `<span style="color:${big ? (metal ? metal.text : headColor) : headColor};font-size:${big ? 16 : 12.5}px;font-weight:700;letter-spacing:${big ? 1.4 : 0}px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(big ? (p.company || 'Your company').toUpperCase() : p.company)}</span>`);
      const header = L.header === 'hidden' ? '' : `<div style="position:relative;${isClean ? `height:${HEAD}px;` : `padding-top:${land ? 14 : 20}px;`}padding-left:20px;padding-right:20px;display:flex;align-items:center;${isClean ? 'overflow:hidden;' : ''}">
          ${isClean ? cleanHead(d, w) : ''}
          <div style="position:relative;flex:1;display:flex;${L.header === 'center' ? `flex-direction:${land ? 'row' : 'column'};justify-content:center;gap:${land ? 8 : 4}px` : 'justify-content:space-between;gap:8px'};align-items:center;min-width:0">
            ${L.header === 'center' ? logoEl(mk) + companyText(true) : `<div style="display:flex;align-items:center;gap:8px;min-width:0">${logoEl(mk)}${companyText(false)}</div><span class="${o.nfc ? 'pulse' : ''}" style="display:inline-flex">${lineIcon('nfc', headColor === '#FFFFFF' && isClean ? '#FFF' : d.accent, 20)}</span>`}
          </div></div>`;
      const center = L.avatar === 'center' && !land;
      const ident = `<div style="display:flex;${center ? 'flex-direction:column;gap:8px' : 'gap:14px'};align-items:center;margin-top:${L.header === 'hidden' ? (d.template === 'art' && !land ? 56 : 22) : 10}px">
          ${avatar(land ? sz.avatar * .85 : sz.avatar, metal ? metal.mid : d.accent)}
          <div style="${center ? 'text-align:center' : 'flex:1;min-width:0'}">
            ${W('name', `<div style="color:${nameColor};font-size:${sz.name}px;font-weight:800;letter-spacing:-.2px;line-height:1.15">${esc(p.name || 'Your name')}</div>`)}
            ${W('title', p.title ? `<div style="color:${d.sub};font-size:12.5px;margin-top:3px">${esc(p.title)}</div>` : '')}
            ${L.header === 'hidden' || logoTop ? W('company', `<div style="color:${d.accent};font-size:12.5px;font-weight:700;margin-top:2px">${esc(p.company)}</div>`) : ''}
          </div></div>`;
      const divider = W('divider', `<div style="height:1px;margin-top:12px;background:${mk};opacity:.45"></div>`);
      const footH = isClean ? FOOT : (d.template === 'lux' ? 26 : land ? 20 : 40);
      body = (isClean ? cleanFrame(d, w, h) : '') + (d.template === 'lux' ? luxDecor(d, land) : '') + (d.template === 'art' ? artDecor(d, land) : '') + header +
        (land
          ? `<div style="position:relative;flex:1;display:flex;gap:18px;padding:${d.template === 'art' ? 22 : 0}px ${d.template === 'lux' ? 46 : 26}px;min-height:0"><div style="flex:1.35;display:flex;flex-direction:column;justify-content:center;min-width:0">${ident}${divider}<div style="margin-top:10px">${details(d.sub, 400)}</div></div><div style="flex:1;display:flex;align-items:center;justify-content:center">${qrBlock}</div></div>`
          : `<div style="position:relative;padding:0 20px">${ident}${divider}</div><div style="position:relative;padding:10px ${L.icons === 'circle' ? 30 : 22}px 0">${details(d.sub, 400)}</div><div style="position:relative;flex:1;display:flex;align-items:center;justify-content:center">${qrBlock}</div>`) +
        `<div style="position:relative;height:${footH}px;overflow:hidden;flex:none">${isClean ? cleanFoot(d, w) : ''}</div>`;
    }
    const inner = `<div class="c-in" style="position:relative;width:${w}px;height:${h}px;border-radius:${d.template === 'lux' ? 27 : 26}px;overflow:hidden;background:linear-gradient(135deg,${d.bg[0]},${d.bg[1]});font-family:${font};display:flex;flex-direction:column;box-sizing:border-box">${body}<div class="c-shine"></div></div>`;
    const outer = d.template === 'lux' && metal
      ? `<div style="width:${w + 6}px;height:${h + 6}px;border-radius:30px;padding:3px;background:${metalCss(d.metal)};box-sizing:border-box">${inner}</div>`
      : inner;
    return { html: outer, w: d.template === 'lux' ? w + 6 : w, h: d.template === 'lux' ? h + 6 : h };
  }

  window.CardDesigns = { STUDIO_FONTS, BUILTIN, METALS, renderCard, isLight, lum, esc, initials };
})();

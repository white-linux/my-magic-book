/* ==========================================================================
   BRIGHT WORDS — page renderer
   Builds every page of the book as HTML from window.BOOK.
   Used by index.html (3D book) and print.html (PDF).
   ========================================================================== */
(function () {
  const B = window.BOOK;
  const U = B.units;

  /* ---------- helpers ---------- */
  const L = 'abcdefghijklmnop';
  const seedRnd = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const clean = (w) => w.replace(/\s*\(.*?\)/g, '').replace(/^to /, '');
  const ICONS = {
    look: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    vocab: '<path d="M4 19V5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M8 7h6M8 11h4"/>',
    write: '<path d="M14.5 4.5l5 5L9 20H4v-5z"/><path d="M12.5 6.5l5 5"/>',
    read: '<path d="M2 5c3-1 6-1 10 1 4-2 7-2 10-1v14c-3-1-6-1-10 1-4-2-7-2-10-1z"/><path d="M12 6v14"/>',
    speak: '<path d="M4 5h11v8H9l-4 3v-3H4z"/><path d="M15 9h5v7h-1v3l-3-3h-4v-3"/>',
    translate: '<path d="M3 5h8M7 3v2M5 5c0 4 3 7 6 8M9 5c0 3-2 6-5 8"/><path d="M13 21l4-9 4 9M14.5 18h5"/>',
    puzzle: '<path d="M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4z"/>',
    listen: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
    check: '<path d="M4 12.5l5 5L20 6.5"/>'
  };
  const icon = (k) => `<svg viewBox="0 0 24 24">${ICONS[k] || ICONS.vocab}</svg>`;
  const SPK = '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9z"/><path d="M16 8.5a5 5 0 0 1 0 7" stroke="currentColor" fill="none" stroke-width="2"/></svg>';
  let gapNo = 0;
  const gap = (ans, num, cls = '') => `<span class="gap ${cls}">${num ? `<span class="gn">${num}</span>` : ''}<span class="ans">${ans}</span></span>`;
  const gapify = (s, numbered) => s.replace(/\{(.+?)\}/g, (_, a) => gap(a, numbered ? ++gapNo : 0));
  const exHead = (n, e) => `<div class="ex-h"><div class="ex-n">${n}</div><div class="ex-t">${e.title}<span class="ru">${e.ru || ''}</span></div><div class="ex-ic">${icon(e.skill)}</div></div>`;
  const wbox = (arr) => `<div class="wbox">${arr.map((w) => `<span>${w}</span>`).join('')}</div>`;
  const posTag = (p) => B.pos[p].en;

  /* ---------- crossword generator ---------- */
  function crossword(list) {
    const W = list.map(([w, c]) => ({ w: w.toUpperCase().replace(/[^A-Z]/g, ''), c }));
    let best = null;
    for (let at = 0; at < 120; at++) {
      const r = seedRnd(at * 97 + 13);
      const ord = [...W].sort((a, b) => (b.w.length - a.w.length) + (at ? (r() - 0.5) * 6 : 0));
      const res = layout(ord);
      const area = (res.maxX - res.minX + 1) * (res.maxY - res.minY + 1);
      const w = res.maxX - res.minX + 1, h = res.maxY - res.minY + 1;
      const score = res.placed.length * 10000 - area * 2 - Math.abs(w / h - 1.25) * 60 + res.inter * 30;
      if (!best || score > best.score) best = { ...res, score };
    }
    // number cells
    const pl = best.placed.map((p) => ({ ...p, x: p.x - best.minX, y: p.y - best.minY }));
    const starts = {};
    pl.forEach((p) => { starts[p.x + ',' + p.y] = 1; });
    const keys = Object.keys(starts).map((k) => k.split(',').map(Number)).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
    const num = {}; keys.forEach((k, i) => { num[k.join(',')] = i + 1; });
    pl.forEach((p) => { p.num = num[p.x + ',' + p.y]; });
    const grid = {};
    pl.forEach((p) => { for (let k = 0; k < p.w.length; k++) { const x = p.x + (p.dir === 'h' ? k : 0), y = p.y + (p.dir === 'v' ? k : 0); grid[x + ',' + y] = p.w[k]; } });
    return { w: best.maxX - best.minX + 1, h: best.maxY - best.minY + 1, placed: pl, grid, num, missing: W.length - pl.length };
  }
  function layout(ord) {
    const cells = new Map(); const placed = []; let inter = 0;
    let minX = 0, maxX = 0, minY = 0, maxY = 0;
    const put = (e, x, y, dir) => {
      for (let k = 0; k < e.w.length; k++) {
        const cx = x + (dir === 'h' ? k : 0), cy = y + (dir === 'v' ? k : 0), key = cx + ',' + cy;
        const c = cells.get(key) || { ch: e.w[k] }; c[dir] = 1; cells.set(key, c);
        minX = Math.min(minX, cx); maxX = Math.max(maxX, cx); minY = Math.min(minY, cy); maxY = Math.max(maxY, cy);
      }
      placed.push({ ...e, x, y, dir });
    };
    const fits = (w, sx, sy, dir) => {
      const dx = dir === 'h' ? 1 : 0, dy = 1 - dx;
      if (cells.has((sx - dx) + ',' + (sy - dy)) || cells.has((sx + dx * w.length) + ',' + (sy + dy * w.length))) return -1;
      let n = 0;
      for (let k = 0; k < w.length; k++) {
        const x = sx + dx * k, y = sy + dy * k, c = cells.get(x + ',' + y);
        if (c) { if (c.ch !== w[k] || c[dir]) return -1; n++; }
        else if (cells.has((x + dy) + ',' + (y + dx)) || cells.has((x - dy) + ',' + (y - dx))) return -1;
      }
      return n;
    };
    put(ord[0], 0, 0, 'h');
    for (const e of ord.slice(1)) {
      let cand = null;
      for (const p of placed) for (let i = 0; i < p.w.length; i++) for (let j = 0; j < e.w.length; j++) {
        if (p.w[i] !== e.w[j]) continue;
        const dir = p.dir === 'h' ? 'v' : 'h';
        const sx = p.dir === 'h' ? p.x + i : p.x - j, sy = p.dir === 'h' ? p.y - j : p.y + i;
        const n = fits(e.w, sx, sy, dir); if (n < 1) continue;
        const ex2 = dir === 'h' ? sx + e.w.length - 1 : sx, ey2 = dir === 'v' ? sy + e.w.length - 1 : sy;
        const nw = Math.max(maxX, ex2) - Math.min(minX, sx) + 1, nh = Math.max(maxY, ey2) - Math.min(minY, sy) + 1;
        const sc = n * 40 - nw * nh - Math.max(0, nw - 16) * 200 - Math.max(0, nh - 13) * 200;
        if (!cand || sc > cand.sc) cand = { sx, sy, dir, sc, n };
      }
      if (cand) { put(e, cand.sx, cand.sy, cand.dir); inter += cand.n; }
    }
    return { placed, minX, maxX, minY, maxY, inter };
  }

  /* ---------- word search generator ---------- */
  function wordsearch(words, size, seed) {
    for (let s = seed; s < seed + 200; s++) {
      const r = seedRnd(s); const g = Array(size * size).fill(null); const pos = []; let ok = true;
      const dirs = [[1, 0], [0, 1], [1, 1]];
      for (const w0 of [...words].sort((a, b) => b.length - a.length)) {
        const w = w0.toUpperCase(); let done = false;
        for (let t = 0; t < 800 && !done; t++) {
          const d = dirs[(r() * 3) | 0];
          const mx = size - (d[0] ? w.length : 1), my = size - (d[1] ? w.length : 1);
          if (mx < 0 || my < 0) continue;
          const x = (r() * (mx + 1)) | 0, y = (r() * (my + 1)) | 0;
          let fit = true;
          for (let k = 0; k < w.length; k++) { const c = g[(y + d[1] * k) * size + x + d[0] * k]; if (c && c !== w[k]) { fit = false; break; } }
          if (!fit) continue;
          const cells = [];
          for (let k = 0; k < w.length; k++) { const i = (y + d[1] * k) * size + x + d[0] * k; g[i] = w[k]; cells.push(i); }
          pos.push({ w, cells }); done = true;
        }
        if (!done) { ok = false; break; }
      }
      if (!ok) continue;
      const AL = 'AAABCDEEEEFGHIIILMNNOOOPRRSSTTTUWY';
      const hits = new Set(); pos.forEach((p) => p.cells.forEach((c) => hits.add(c)));
      return { size, grid: g.map((c) => c || AL[(r() * AL.length) | 0]), hits, pos };
    }
  }

  /* ---------- exercise renderers ---------- */
  const R = {};
  R.picmatch = (e, n) => {
    const box = [...e.items.map((i) => i[1])].sort();
    return `${exHead(n, e)}${wbox(box)}<div class="picgrid">${e.items.map(([src, a], i) =>
      `<div class="pic"><div class="frame"><img src="${src}" alt=""><span class="pn">${i + 1}</span></div><div class="line"><span class="ans">${a}</span></div></div>`).join('')}</div>`;
  };
  const matchAns = (e) => e.pairs.map((_, i) => L[e.order.indexOf(i)]);
  R.match = (e, n) => {
    const ans = matchAns(e);
    const rows = e.pairs.map((p, i) => `<div class="mw"><span class="k">${i + 1}</span><b>${p[0]}</b><span class="slot"><span class="ans">${ans[i]}</span></span></div><div class="md"><span class="k">${L[i]}</span>${e.pairs[e.order[i]][1]}</div>`).join('');
    return `${exHead(n, e)}<div class="match">${rows}</div>`;
  };
  R.gapfill = (e, n) => `${exHead(n, e)}${wbox(e.box)}<ol class="items">${e.items.map((s) => `<li>${gapify(s)}</li>`).join('')}</ol>`;
  const optHTML = (o, k) => `<span class="opt">${o.map((x, i) => `<i class="${i === k ? 'ok' : ''}">${x}</i>`).join('')}</span>`;
  R.choose = (e, n) => `${exHead(n, e)}<ol class="items">${e.items.map(([a, o, k, b]) => `<li>${a} ${optHTML(o, k)} ${b}</li>`).join('')}</ol>`;
  R.translate = (e, n) => `${exHead(n, e)}<ol class="items tr">${e.items.map(([s, a]) => `<li><span class="src">${s}</span><span class="wl"><span class="ans">${a}</span></span></li>`).join('')}</ol>`;
  R.wordform = (e, n) => {
    const t = `<table class="wf"><tr>${e.head.map((h) => `<th>${h}</th>`).join('')}</tr>${e.rows.map((r) => `<tr>${r.map((c) => `<td>${gapify(c)}</td>`).join('')}</tr>`).join('')}</table>`;
    const s = e.sents && e.sents.length ? `<ol class="items">${e.sents.map((x) => `<li>${gapify(x)}</li>`).join('')}</ol>` : '';
    return `${exHead(n, e)}${t}${s}`;
  };
  R.order = (e, n) => `${exHead(n, e)}<div class="order">${e.items.map(([s, k], i) => `<div class="row"><span class="bx"><span class="ans">${k}</span></span><span class="let">${L[i]}</span><span>${s}</span></div>`).join('')}</div>`;
  R.dialogue = (e, n) => { gapNo = 0; return `${exHead(n, e)}${wbox(e.box)}<div class="dlg">${e.lines.map(([sp, t]) => `<div class="ln"><span class="sp">${sp}:</span><span>${gapify(t, true)}</span></div>`).join('')}</div>`; };
  R.reading = (e, n) => {
    gapNo = 0;
    const paras = (e.text || e.plain).map((p, i) => `<p>${i === 0 && e.img ? `<span class="fig"><img src="${e.img}" alt=""></span>` : ''}${e.text ? gapify(p, true) : p}</p>`).join('');
    let after = '';
    if (e.after && e.after.type === 'tf') after = `<div class="tf">${e.after.items.map(([q, v], i) => `<div class="row"><span class="k" style="font:800 11px/1 var(--f-head);color:var(--cd)">${i + 1}</span><span class="q">${q}</span><span class="tfb"><i class="${v ? 'ok' : ''}">T</i><i class="${v ? '' : 'ok'}">F</i></span></div>`).join('')}</div>`;
    if (e.after && e.after.type === 'questions') after = `${e.after.title ? `<div class="ex-t" style="font-size:13px">${e.after.title}</div>` : ''}<ol class="items qs">${e.after.items.map(([q, a]) => `<li>${q}<div class="wl"><span class="ans">${a}</span></div></li>`).join('')}</ol>`;
    return `${exHead(n, e)}${e.box ? wbox(e.box) : ''}<div class="article"><div class="kick">${e.kicker}</div><h3>${e.heading}</h3>${paras}</div>${after}`;
  };
  R.formfill = (e, n) => `${exHead(n, e)}<div class="form-doc"><div class="fd-h"><div><small>${e.org}</small><b>${e.heading}</b></div><span class="fd-no">Form LC-1</span></div>
      <div class="fd-grid">${e.fields.map(([f, a]) => `<div class="fd-f"><label>${f}</label><span class="fd-l"><span class="ans">${a}</span></span></div>`).join('')}</div>
      <div class="fd-c"><label>Purpose:</label>${e.checks.map((c, i) => `<span><i class="cb">${i === e.checked ? '<span class="ans">✓</span>' : ''}</i>${c}</span>`).join('')}</div>
      <div class="fd-s"><div class="fd-f" style="flex:1.3"><label>Signature</label><span class="fd-l"><span class="ans" style="font-size:22px">${e.sign}</span></span></div><div class="fd-f" style="flex:1"><label>Date</label><span class="fd-l"><span class="ans">${e.date}</span></span></div>
      <div class="fd-off"><label>For official use</label><div class="fd-stamp ans">LIBRARY<br>✓<br>APPROVED</div></div></div></div>`;
  R.crossword = (e, n, maxW = 528, maxH = 400) => {
    const X = e._x || (e._x = crossword(e.words));
    const cs = Math.floor(Math.min(32, maxW / X.w, maxH / X.h));
    let cells = '';
    for (let y = 0; y < X.h; y++) for (let x = 0; x < X.w; x++) {
      const ch = X.grid[x + ',' + y], nm = X.num[x + ',' + y];
      cells += ch ? `<i>${nm ? `<sup>${nm}</sup>` : ''}<span class="ans">${ch}</span></i>` : '<i class="e"></i>';
    }
    const across = X.placed.filter((p) => p.dir === 'h').sort((a, b) => a.num - b.num), down = X.placed.filter((p) => p.dir === 'v').sort((a, b) => a.num - b.num);
    const cl = (arr) => arr.map((p) => `<p><b>${p.num}</b>${p.c}</p>`).join('');
    return `${exHead(n, e)}<div class="xw" style="grid-template-columns:repeat(${X.w},${cs}px);grid-auto-rows:${cs}px;font-size:${Math.round(cs * 0.62)}px">${cells}</div>
      <div class="clues"><div><h4>Across →</h4>${cl(across)}</div><div><h4>Down ↓</h4>${cl(down)}</div></div>`;
  };
  R.wordsearch = (e, n, cs = 32) => {
    const S = e._s || (e._s = wordsearch(e.words, e.size, e.seed));
    const cells = S.grid.map((c, i) => `<i class="${S.hits.has(i) ? 'hit' : ''}">${c}</i>`).join('');
    return `${exHead(n, e)}<div class="ws" style="grid-template-columns:repeat(${S.size},${cs}px);grid-auto-rows:${cs}px">${cells}</div><div class="wslist">${e.words.map((w) => `<span>${w}</span>`).join('')}</div>`;
  };

  /* ---------- answer text for the key ---------- */
  function answers(e) {
    const strip = (s) => (s.match(/\{(.+?)\}/g) || []).map((x) => x.slice(1, -1));
    switch (e.type) {
      case 'picmatch': return e.items.map((x, i) => `${i + 1} ${x[1]}`).join(' · ');
      case 'match': return matchAns(e).map((a, i) => `${i + 1}${a}`).join(' · ');
      case 'gapfill': return e.items.map((s, i) => `${i + 1} ${strip(s)[0]}`).join(' · ');
      case 'choose': return e.items.map((x, i) => `${i + 1} ${x[1][x[2]]}`).join(' · ');
      case 'translate': return e.items.map((x, i) => `${i + 1} ${x[1]}`).join(' ');
      case 'wordform': { const g = e.rows.flatMap((r) => r.flatMap(strip)); const s = (e.sents || []).flatMap(strip); return 'Table: ' + g.join(', ') + (s.length ? '. Sentences: ' + s.map((x, i) => `${i + 1} ${x}`).join(' · ') : ''); }
      case 'order': return e.items.map((x, i) => [x[1], L[i]]).sort((a, b) => a[0] - b[0]).map((x) => `${x[0]} ${x[1]}`).join(' · ');
      case 'dialogue': return e.lines.flatMap((l) => strip(l[1])).map((a, i) => `${i + 1} ${a}`).join(' · ');
      case 'reading': {
        let s = e.text ? e.text.flatMap(strip).map((a, i) => `${i + 1} ${a}`).join(' · ') : '';
        if (e.after && e.after.type === 'tf') s += (s ? '. ' : '') + e.after.items.map((x, i) => `${i + 1} ${x[1] ? 'T' : 'F'}`).join(' · ');
        if (e.after && e.after.type === 'questions') s += (s ? '. <i>Questions:</i> ' : '') + e.after.items.map((x, i) => `${i + 1} ${x[1]}`).join(' ');
        return s;
      }
      case 'crossword': { const X = e._x || (e._x = crossword(e.words)); return 'Across: ' + X.placed.filter((p) => p.dir === 'h').sort((a, b) => a.num - b.num).map((p) => `${p.num} ${p.w.toLowerCase()}`).join(', ') + '. Down: ' + X.placed.filter((p) => p.dir === 'v').sort((a, b) => a.num - b.num).map((p) => `${p.num} ${p.w.toLowerCase()}`).join(', '); }
      case 'wordsearch': return 'See the grid.';
      case 'formfill': return 'Students’ own answers. Sample: ' + e.fields.map((f) => f[1]).join(', ') + '.';
    }
    return '';
  }
  function miniGrid(e) {
    if (e.type === 'crossword') {
      const X = e._x; let c = '';
      for (let y = 0; y < X.h; y++) for (let x = 0; x < X.w; x++) { const ch = X.grid[x + ',' + y]; c += ch ? `<i class="x">${ch}</i>` : '<i></i>'; }
      return `<div class="mini" style="grid-template-columns:repeat(${X.w},12px);grid-auto-rows:12px">${c}</div>`;
    }
    if (e.type === 'wordsearch') {
      const S = e._s || (e._s = wordsearch(e.words, e.size, e.seed));
      return `<div class="mini" style="grid-template-columns:repeat(${S.size},12px);grid-auto-rows:12px">${S.grid.map((c, i) => `<i class="${S.hits.has(i) ? 'f' : ''}">${c}</i>`).join('')}</div>`;
    }
    return '';
  }

  /* ==========================================================================
     PAGE PLAN
     ========================================================================== */
  const pages = []; // {cls, kind, head:[l,r], body, unit, label, nofolio, bleed}
  const add = (p) => { pages.push(p); return pages.length; };
  const UNIT_START = {}; const WB_PAGE = {}; const SEC_PAGE = {};

  // front matter placeholders (filled after plan, they need page numbers)
  const FM = ['half', 'welcome', 'title', 'imprint', 'contents', 'howto', 'ipa'];
  FM.forEach((k) => add({ kind: k, cls: 'fm', label: k }));

  const WB_SPLIT = { 1: [9, 8], 2: [8, 7], 3: [6, 6], 4: [8, 8, 7], 5: [8, 7, 5] };
  const PAGE_NAMES = { A: 'Practice', B: 'Practice', C: 'Practice', R: 'Reading', P: 'Puzzle Time' };

  U.forEach((u) => {
    const cls = 'u' + u.n;
    UNIT_START[u.n] = add({ kind: 'opart', unit: u, cls, label: `Unit ${u.n} opener`, nofolio: true, bleed: true });
    add({ kind: 'opint', unit: u, cls, label: `Unit ${u.n} intro`, type: 'Unit opener' });
    // word bank
    const flat = []; u.sections.forEach((s, si) => s.words.forEach((w, wi) => flat.push({ s, si, wi, w })));
    let k = 0;
    WB_SPLIT[u.n].forEach((cnt, pi, arr) => {
      const chunk = flat.slice(k, k + cnt); k += cnt;
      const p = add({ kind: 'wb', unit: u, cls, chunk, first: pi === 0, last: pi === arr.length - 1, pi, label: 'Word Bank', type: 'Word Bank' });
      chunk.forEach((c) => { WB_PAGE[u.n + ':' + c.w.w] = p; if (!SEC_PAGE[u.n + ':' + c.si]) SEC_PAGE[u.n + ':' + c.si] = p; });
    });
    // exercises
    let no = 0; u.ex.forEach((e) => { e.no = ++no; });
    const order = ['A', 'B', 'R', 'C', 'P'];
    order.forEach((pg) => {
      const list = u.ex.filter((e) => e.page === pg);
      if (list.length) add({ kind: 'ex', unit: u, cls, list, pg, label: PAGE_NAMES[pg], type: PAGE_NAMES[pg] });
    });
    add({ kind: 'progress', unit: u, cls, label: 'Progress Check', type: 'Progress Check' });
  });
  const REVIEW = add({ kind: 'review1', cls: 'urev', label: 'Review Test', type: 'Review Test' }); add({ kind: 'review2', cls: 'urev', label: 'Review Test', type: 'Review Test' });
  const KEY = add({ kind: 'key1', cls: 'urev', label: 'Answer Key', type: 'Answer Key' }); add({ kind: 'key2', cls: 'urev', label: 'Answer Key', type: 'Answer Key' }); const REF = add({ kind: 'key3', cls: 'urev', label: 'Word Families', type: 'Reference' });
  const IDX = add({ kind: 'idx1', cls: 'urev', label: 'Word List A–Z', type: 'Word List' }); add({ kind: 'idx2', cls: 'urev', label: 'Word List A–Z', type: 'Word List' });

  /* ==========================================================================
     PAGE BODIES
     ========================================================================== */
  const totalWords = U.reduce((a, u) => a + u.sections.reduce((b, s) => b + s.words.length, 0), 0);
  const totalEx = U.reduce((a, u) => a + u.ex.length, 0) + 3;
  const logoImg = (s = 90) => `<img src="img/logo.png?v=20261137" alt="ABF" style="width:${s}px;height:${s}px;border-radius:50%;object-fit:cover;box-shadow:0 4px 18px rgba(30,42,71,.15)">`;

  const BODY = {};
  BODY.half = () => `<div class="fm-center"><div class="brand-title">Bright<br>Words</div><div style="margin-top:18px;font:800 13px/1 var(--f-head);letter-spacing:.24em;text-transform:uppercase;color:var(--ink2)">${B.subtitle}</div><div style="width:120px;height:5px;border-radius:3px;background:var(--grad);margin:26px 0"></div>${logoImg(70)}</div>`;
  BODY.welcome = () => `<div class="pg-body" style="justify-content:center;gap:16px">
      <div class="h-page"><small>Welcome</small>Dear student,</div>
      <p style="margin:0;font-size:14px;line-height:1.7">Welcome to <b>Bright Words</b> — a vocabulary book that helps you speak and write about the topics that matter in the modern world: your <b style="color:var(--red)">health</b>, the <b style="color:var(--green)">environment</b>, the <b style="color:var(--blue)">law</b>, <b style="color:var(--purple)">justice</b> and <b style="color:var(--pink)">politics</b>.</p>
      <p style="margin:0;font-size:14px;line-height:1.7">In this book you will meet <b>${totalWords} key words</b>. Each word comes with its transcription, Russian translation, an English definition and a real example. Then you will use the words in <b>${totalEx} exercises</b>: pictures, gap-fills, readings, dialogues, translations and puzzles.</p>
      <p style="margin:0;font-size:14px;line-height:1.7">Our advice is simple: <i>learn words in blocks</i> — every block has its own colour, and colour helps you remember. Come back to the words again and again, and soon they will become <b>your</b> words.</p>
      <p style="margin:0;font-size:14px;line-height:1.7">We wish you a bright future!</p>
      <div style="display:flex;align-items:center;gap:14px;margin-top:8px">${logoImg(56)}<div><div class="hand" style="font-size:26px;color:var(--blue);line-height:1">The ABF team</div><div style="font:700 10.5px/1.3 var(--f-head);letter-spacing:.14em;text-transform:uppercase;color:var(--ink3)">${B.publisher}</div></div></div></div>`;
  BODY.title = () => `<div class="fm-center" style="justify-content:space-between;padding:90px 60px 70px">
      <div>${logoImg(118)}</div>
      <div><div style="font:800 12px/1 var(--f-head);letter-spacing:.3em;text-transform:uppercase;color:var(--ink3);margin-bottom:16px">${B.publisher}</div>
      <div class="brand-title" style="font-size:78px">Bright Words</div>
      <div style="margin-top:14px;font:800 19px/1.2 var(--f-head);color:var(--ink)">${B.subtitle}</div>
      <div style="margin-top:8px;font:600 14px/1.3 var(--f-head);color:var(--ink2);letter-spacing:.06em">${B.topics}</div>
      <div style="display:inline-block;margin-top:18px;font:900 13px/1 var(--f-head);padding:9px 16px;border-radius:30px;background:var(--yellow);color:var(--navy)">Level ${B.level}</div></div>
      <div><div style="font:600 12px/1.4 var(--f-body);color:var(--ink3)">Written by</div><div style="font:800 16px/1.3 var(--f-head)">${B.authors.join(', ')}</div>
      <div style="margin-top:14px;font:700 12px/1.4 var(--f-head);color:var(--ink2);letter-spacing:.1em;text-transform:uppercase">${B.edition} · ${B.year}</div></div></div>`;
  BODY.imprint = () => `<div class="pg-body" style="justify-content:flex-end;font-size:10.8px;line-height:1.55;color:var(--ink2);gap:10px">
      <div style="font:900 18px/1 var(--f-head);color:var(--ink)">Bright Words <span style="color:var(--ink3);font-weight:700">· ${B.topics}</span></div>
      <p style="margin:0">${B.subtitle} · Level ${B.level}<br>${B.edition}, ${B.year}</p>
      <p style="margin:0">© ${B.year} ${B.publisher}. All rights reserved. No part of this publication may be reproduced, stored in a retrieval system or transmitted in any form or by any means without the prior written permission of the publisher.</p>
      <p style="margin:0">The word list is based on the ABF dictionary <i>Health · Ecology · Law · Politics</i> (${totalWords} words in 10 thematic blocks). Definitions, examples, texts and exercises were written for this edition.</p>
      <table style="border-collapse:collapse;font-size:10.5px;width:100%;margin-top:4px">
        ${[['Format', '170 × 240 mm, portrait'], ['Extent', '64 pages + 4-page cover (4 × 16-page signatures)'], ['Text paper', '100 g/m² woodfree offset, bright white'], ['Cover', '300 g/m² coated board, matt lamination, spot UV on title'], ['Colour', '4/4 CMYK throughout'], ['Binding', 'PUR perfect binding, lay-flat'], ['Typefaces', 'Nunito (headings), Noto Sans (text, IPA), Caveat (answers) — SIL Open Font License'], ['Illustrations', 'Original vector artwork created for this edition'], ['ISBN', 'to be assigned on publication']]
          .map(([a, b]) => `<tr><td style="padding:3px 10px 3px 0;font-weight:700;color:var(--ink);white-space:nowrap;border-top:1px solid var(--line)">${a}</td><td style="padding:3px 0;border-top:1px solid var(--line)">${b}</td></tr>`).join('')}
      </table>
      <p style="margin:0;padding:8px 10px;border-radius:8px;background:#FFF6DA;color:#7A5A00;font-weight:600">Design specimen — this edition is a layout template prepared for review and evaluation.</p>
      <div style="display:flex;align-items:center;gap:10px">${logoImg(40)}<b style="font-family:var(--f-head);letter-spacing:.12em;text-transform:uppercase;color:var(--ink)">${B.publisher}</b></div></div>`;
  BODY.contents = () => `<div class="pg-body" style="gap:6px"><div class="h-page" style="margin-bottom:6px"><small>Inside this book</small>Contents</div>
      ${U.map((u) => `<div class="toc-row u${u.n}"><div class="tn">${u.n}</div><div><h3>${u.title}</h3><p>${u.titleRu} · ${u.sections.reduce((a, s) => a + s.words.length, 0)} words · ${u.ex.length} exercises</p><div class="sub">${u.sections.map((s) => `<span>${s.en}</span>`).join('')}</div></div><div class="pg">${UNIT_START[u.n]}</div></div>`).join('')}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 24px;margin-top:10px;font:700 12.5px/1.3 var(--f-head)">
      ${[['How to use this book', 6], ['Pronunciation & abbreviations', 7], ['Review Test · Units 1–5', REVIEW], ['Answer Key', KEY], ['Word families & irregular verbs', REF], ['Word List A–Z', IDX]].map(([a, b]) => `<div style="display:flex;gap:6px;padding:5px 0;border-bottom:1px dotted var(--line)"><span>${a}</span><span style="flex:1"></span><span style="color:var(--blue)">${b}</span></div>`).join('')}</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:auto">${[[totalWords, 'key words', '#EF4A36'], [totalEx, 'exercises', '#22B26A'], ['5', 'reading texts', '#2D6BEF'], ['46', 'illustrations', '#7C4DFF']].map(([a, b, c]) => `<div style="border-radius:14px;padding:12px;background:${c};color:#fff"><b style="font:900 28px/1 var(--f-head);display:block">${a}</b><span style="font:700 11px/1.2 var(--f-head);letter-spacing:.06em;text-transform:uppercase">${b}</span></div>`).join('')}</div></div>`;
  BODY.howto = () => {
    const parts = [['1–2', 'Unit opener', 'Big picture, goals and warm-up questions.', 'look'], ['3–4', 'Word Bank', 'Words in colour blocks: transcription, translation, example.', 'vocab'], ['5–6', 'Practice', 'Pictures, matching, gap-fills, word families.', 'write'], ['7', 'Reading', 'An article, story or explainer using the new words.', 'read'], ['8–9', 'Practice & Puzzle', 'Translation, crossword or word search.', 'puzzle'], ['10', 'Progress Check', 'Quiz, speaking and “I can…” self-assessment.', 'check']];
    return `<div class="pg-body u3" style="gap:12px"><div class="h-page"><small>Getting started</small>How to use this book</div>
      <p class="lead">Every unit has the same <b>10-page structure</b>, so you always know where you are.</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${parts.map(([p, t, d, ic], i) => `<div class="u${(i % 5) + 1}" style="display:flex;gap:10px;padding:10px;border-radius:12px;background:var(--cp)"><div class="ex-ic" style="background:#fff">${icon(ic)}</div><div><div style="font:900 13px/1.2 var(--f-head)">${t} <span style="color:var(--c);font-size:10.5px">p. ${p}</span></div><div style="font-size:11.5px;color:var(--ink2);line-height:1.4">${d}</div></div></div>`).join('')}</div>
      <div style="font:900 14px/1 var(--f-head);margin-top:4px">Exercise icons</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${[['look', 'Look'], ['vocab', 'Vocabulary'], ['write', 'Write'], ['read', 'Read'], ['speak', 'Speak'], ['translate', 'Translate'], ['puzzle', 'Puzzle'], ['listen', 'Listen online']].map(([k, t]) => `<div style="display:flex;gap:7px;align-items:center;font:700 11.5px/1 var(--f-head)"><span class="ex-ic">${icon(k)}</span>${t}</div>`).join('')}</div>
      <div class="box" style="background:linear-gradient(135deg,#E4EDFF,#FFE6F1)"><h4>Study tip: spaced repetition</h4><p>Review new words on these days — it moves them into long-term memory.</p>
      <div style="display:flex;justify-content:space-between;margin-top:10px;position:relative">${['Day 1', 'Day 2', 'Day 4', 'Day 7', 'Day 14', 'Day 30'].map((d, i) => `<div style="text-align:center;z-index:1"><div style="width:30px;height:30px;margin:0 auto 4px;border-radius:50%;background:${['#EF4A36', '#FF9F43', '#22B26A', '#2D6BEF', '#7C4DFF', '#E2408A'][i]};color:#fff;font:900 12px/30px var(--f-head)">${i + 1}</div><div style="font:700 10.5px/1 var(--f-head)">${d}</div></div>`).join('')}<div style="position:absolute;left:20px;right:20px;top:15px;height:2px;background:var(--line)"></div></div></div>
      <div class="box outline"><h4 style="color:var(--ink)">Learn words in blocks — colour helps you remember</h4><p>Cover the Russian translation with a card and try to remember it. Then cover the English word and say it from the translation.</p></div></div>`;
  };
  BODY.ipa = () => {
    const V = [['iː', 'ecology'], ['ɪ', 'vitamin'], ['e', 'energy'], ['æ', 'active'], ['ɑː', 'harm'], ['ɒ', 'policy'], ['ɔː', 'law'], ['ʊ', 'put on'], ['uː', 'prove'], ['ʌ', 'judge'], ['ɜː', 'surface'], ['ə', 'avoid'], ['eɪ', 'weight'], ['aɪ', 'diet'], ['ɔɪ', 'avoid'], ['aʊ', 'power'], ['əʊ', 'vote'], ['ɪə', 'real'], ['ʊə', 'insure']];
    const C = [['θ', 'death'], ['ð', 'the law'], ['ʃ', 'nutrition'], ['tʃ', 'signature'], ['dʒ', 'judge'], ['ŋ', 'blank'], ['j', 'nutrient'], ['w', 'waste'], ['s', 'stress'], ['z', 'lose'], ['k', 'crime'], ['ɡ', 'government']];
    const cell = ([s, w]) => `<div><b>${s}</b><em>${w}</em></div>`;
    return `<div class="pg-body" style="gap:9px"><div class="h-page"><small>Sounds &amp; symbols</small>Pronunciation key</div>
      <p class="lead">Transcriptions in this book use the International Phonetic Alphabet (British English).</p>
      <div style="font:900 13px/1 var(--f-head);color:var(--blue)">Vowels &amp; diphthongs</div><div class="ipa-tab">${V.map(cell).join('')}</div>
      <div style="font:900 13px/1 var(--f-head);color:var(--blue)">Consonants</div><div class="ipa-tab">${C.map(cell).join('')}</div>
      <div class="box u3"><h4>Stress</h4><p><b>ˈ</b> main stress, <b>ˌ</b> secondary stress: <i>environment</i> [ɪnˈvaɪərənmənt], <i>investigation</i> [ɪnˌvestɪˈɡeɪʃ(ə)n]. Sounds in brackets ( ) may be dropped: [ˈhɑːmf(ə)l].</p></div>
      <div style="font:900 13px/1 var(--f-head);color:var(--blue)">Abbreviations · Сокращения</div>
      <table class="wf"><tr><th>Book</th><th>English</th><th>Русский</th></tr>${Object.values(B.pos).map((p) => `<tr><td><b>${p.en}</b></td><td>${p.full}</td><td>${p.ru} — ${p.fullRu}</td></tr>`).join('')}</table></div>`;
  };

  BODY.opart = (p) => { const u = p.unit; const nw = u.sections.reduce((a, s) => a + s.words.length, 0);
    return `<div class="op-art"><div class="op-pat"></div><div class="bignum">${String(u.n).padStart(2, '0')}</div>
      <div class="ttl"><span class="un">Unit ${u.n}</span><h1>${u.title}</h1><p>${u.titleRu}</p></div>
      <div class="op-img"><img src="${u.opener}" alt=""></div>
      <div class="op-foot">${[[nw, 'words'], [u.ex.length, 'exercises'], [u.sections.length, 'word blocks']].map(([a, b]) => `<div><b>${a}</b>${b}</div>`).join('')}<div class="q">${u.sections.map((s) => s.en).join(' · ')}</div></div></div>`; };
  BODY.opint = (p) => {
    const u = p.unit;
    return `<div class="pg-body op-int" style="gap:16px"><div class="h-page" style="font-size:34px"><small>Unit ${u.n} · ${u.titleRu}</small>${u.title}</div>
      <div class="quote">“${u.quote.text}”<span>— ${u.quote.by}</span></div>
      <div><div style="font:900 14px/1 var(--f-head);margin-bottom:10px">In this unit you will…</div><ul class="goals">${u.goals.map((g) => `<li><span>${g}</span></li>`).join('')}</ul></div>
      <div><div style="font:900 14px/1 var(--f-head);margin-bottom:10px">Word blocks</div><div class="secchips">${u.sections.map((s, i) => `<div><b>${s.words.length}</b><span>${s.en}</span><i>${s.ru} · p. ${SEC_PAGE[u.n + ':' + i]}</i></div>`).join('')}</div></div>
      <div class="ex"><div class="ex-h"><div class="ex-n" style="width:auto;padding:0 10px;border-radius:14px;font-size:11px;letter-spacing:.1em">WARM-UP</div><div class="ex-t">Work in pairs. Discuss the questions.<span class="ru">Обсудите вопросы в парах.</span></div><div class="ex-ic">${icon('speak')}</div></div>
      <ol class="items">${u.warmup.map((q) => `<li>${q}</li>`).join('')}</ol></div>
      <div class="cloud">${(() => { const r = seedRnd(u.n * 31); const ws = u.sections.flatMap((s) => s.words.map((w) => clean(w.w))); for (let i = ws.length - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; [ws[i], ws[j]] = [ws[j], ws[i]]; } return ws.map((w) => { const t = r(); return `<span style="font-size:${(13 + t * 13).toFixed(1)}px;opacity:${(0.55 + t * 0.45).toFixed(2)};${t > 0.6 ? 'color:var(--c);' : ''}${t > 0.82 ? 'font-weight:900;' : ''}">${w}</span>`; }).join(''); })()}</div>
      <div><div class="umap">${U.map((x) => `<div class="u${x.n}" style="${x.n === u.n ? 'background:var(--c);border-color:var(--c);color:#fff' : ''}"><b style="${x.n === u.n ? 'color:#fff' : ''}">${x.n}</b>${x.title}</div>`).join('')}</div></div></div>`;
  };
  const entry = (u, c) => {
    const w = c.w; const pic = w.img;
    return `<div class="we${pic ? ' has-img' : ''}" data-say="${clean(w.w)}"><div class="wl1"><span class="w">${w.w}</span><span class="ipa">[${w.ipa}]</span><span class="speak" title="Listen">${SPK}</span></div><span class="pos">${posTag(w.pos)}</span>${pic ? `<span class="wimg"><img src="${pic}" alt=""></span>` : ''}<div class="tr2">${w.ru}</div><div class="exs">${w.ex}</div></div>`;
  };
  BODY.wb = (p) => {
    const u = p.unit; let html = '';
    if (p.first) html += `<div style="display:flex;justify-content:space-between;align-items:flex-end"><div class="h-page"><small>Unit ${u.n} · Learn the words</small>Word Bank</div><div style="font:700 10.5px/1.35 var(--f-head);color:var(--ink3);text-align:right;max-width:210px">Cover the translation and test yourself.<br>Tap 🔊 online to hear each word.</div></div>`;
    // group by section
    const groups = []; p.chunk.forEach((c) => { const g = groups[groups.length - 1]; if (g && g.si === c.si) g.items.push(c); else groups.push({ si: c.si, s: c.s, items: [c], cont: c.wi > 0 }); });
    html += groups.map((g) => `<div><div class="wb-sec"><span>${g.s.ru}${g.cont ? ' <span class="ru2">(continued)</span>' : ''}</span><small>${g.s.en}</small></div><div class="wb-list">${g.items.map((c) => entry(u, c)).join('')}</div></div>`).join('');
    const last = WB_SPLIT[u.n].length - 1, on = (k) => (u[k] ?? last) === p.pi;
    if (on('focusPage')) html += `<div class="box"><h4>💡 ${u.focus.title}</h4><p>${u.focus.body}</p></div>`;
    if (u.focus2 && on('focus2Page')) html += `<div class="box outline"><h4>🔗 ${u.focus2.title}</h4><p>${u.focus2.body}</p></div>`;
    if (u.wbPictures.length && on('picsPage')) html += `<div class="wb-pics">${u.wbPictures.map(([s, c]) => `<figure><img src="${s}" alt=""><figcaption>${c}</figcaption></figure>`).join('')}</div>`;
    html += extras(u, 'wb' + p.pi);
    return `<div class="pg-body" style="gap:10px">${html}</div>`;
  };
  const extras = (u, on) => (u.extra || []).filter((x) => x.on === on).map((x) => `<div class="box ${x.cls}"><h4${x.cls === 'outline' ? ' style="color:var(--ink)"' : ''}>${x.title}</h4><p>${x.body}</p></div>`).join('');
  BODY.ex = (p) => {
    const u = p.unit;
    let html = '';
    if (p.pg === 'A') html += `<div class="h-page"><small>Unit ${u.n} · Use the words</small>Practice</div>`;
    if (p.pg === 'R') html += `<div class="h-page"><small>Unit ${u.n} · Words in context</small>Reading</div>`;
    if (p.pg === 'P') html += `<div class="h-page"><small>Unit ${u.n} · Have fun with words</small>Puzzle Time</div>`;
    html += p.list.map((e) => `<div class="ex">${R[e.type](e, e.no)}</div>`).join('');
 html += extras(u, p.pg);
    if (p.pg === 'P') html += `<div class="box fact" style="margin-top:auto"><img src="${u.fact.img}" alt=""><div><h4>★ ${u.fact.title}</h4><p>${u.fact.text}</p></div></div>`;
    return `<div class="pg-body">${html}</div>`;
  };
  const FACES = ['<circle cx="12" cy="12" r="9"/><path d="M8 15c2.4 2 5.6 2 8 0"/><path d="M9 10h.01M15 10h.01"/>', '<circle cx="12" cy="12" r="9"/><path d="M8.5 15h7"/><path d="M9 10h.01M15 10h.01"/>', '<circle cx="12" cy="12" r="9"/><path d="M8 16c2.4-2 5.6-2 8 0"/><path d="M9 10h.01M15 10h.01"/>'];
  BODY.progress = (p) => {
    const u = p.unit;
    const exScore = u.ex.filter((e) => ['picmatch', 'match', 'gapfill', 'choose', 'reading'].includes(e.type)).slice(0, 4);
    const cnt = (e) => e.items ? (e.after && e.type === 'reading' ? (e.text ? e.text.join('').match(/\{/g).length : 0) + e.after.items.length : e.items.length) : e.pairs ? e.pairs.length : (e.text ? e.text.join('').match(/\{/g).length : 0) + (e.after ? e.after.items.length : 0);
    return `<div class="pg-body" style="gap:13px"><div class="h-page"><small>Unit ${u.n} · Check yourself</small>Progress Check</div>
      <div class="ex">${exHead('A', { title: u.quiz.title, ru: 'Найди лишнее слово.', skill: 'vocab' })}<div class="oddq">${u.quiz.items.map(([ws, k], i) => `<div><span class="n">${i + 1}</span>${ws.map((w, j) => `<em class="${j === k ? 'ok' : ''}">${w}</em>`).join('')}</div>`).join('')}</div></div>
      <div class="ex">${exHead('B', { title: 'Speak up! Discuss in pairs or small groups.', ru: 'Обсудите в парах или группах.', skill: 'speak' })}<ol class="items">${u.speak.map((q) => `<li>${q}</li>`).join('')}</ol></div>
      <div class="ex">${exHead('C', { title: 'How well can you do these things now?', ru: 'Оцени себя.', skill: 'check' })}<div class="cans">${u.can.map((c) => `<div class="row"><span>I can ${c}.</span><div class="faces">${FACES.map((f) => `<i><svg viewBox="0 0 24 24">${f}</svg></i>`).join('')}</div></div>`).join('')}</div></div>
      <div><div style="font:900 13px/1 var(--f-head);margin-bottom:8px">My scores</div><div class="score">${exScore.map((e) => `<div>Exercise ${e.no}<b>___ / ${cnt(e)}</b></div>`).join('')}</div></div>
      <div style="margin-top:auto"><div style="font:900 13px/1 var(--f-head);margin-bottom:2px">Words I want to remember</div><div class="lines"><div></div><div></div><div></div></div></div></div>`;
  };
  BODY.review1 = () => {
    const r = B.review; gapNo = 0;
    return `<div class="pg-body"><div class="h-page"><small>Units 1–5 · Revision</small>Review Test</div><p class="lead">Check what you remember from all five units. Each correct answer = 1 point.</p>
      <div class="ex">${exHead(1, { title: r.a.title, ru: 'Обведи правильный ответ.', skill: 'vocab' })}<ol class="items">${r.a.items.map(([a, o, k, b]) => `<li>${a} ${optHTML(o, k)} ${b}</li>`).join('')}</ol></div>
      <div class="ex">${exHead(2, { title: r.b.title, ru: 'Образуй правильную форму слова в скобках.', skill: 'write' })}<ol class="items">${r.b.items.map(([s, w]) => `<li>${gapify(s)} <b style="color:var(--ink3);font-family:var(--f-head)">(${w.toUpperCase()})</b></li>`).join('')}</ol></div></div>`;
  };
  BODY.review2 = () => {
    const r = B.review; gapNo = 0;
    return `<div class="pg-body"><div class="ex">${exHead(3, { title: r.c.title, ru: 'Дополни новость словами из рамки.', skill: 'read' })}${wbox(r.c.box)}<div class="article" style="border-top-color:var(--navy)"><div class="kick" style="color:var(--navy)">World News · Environment</div><h3>Country Says “No” to Plastic Bags</h3><p>${gapify(r.c.text, true)}</p></div></div>
      <div class="box outline" style="display:flex;gap:16px;align-items:center"><div style="flex:1"><h4 style="color:var(--ink);font-size:15px">Your score</h4><p>Add up your points from exercises 1–3.</p>
      <div style="display:flex;gap:8px;margin-top:10px">${[['21–24', 'Excellent!', '#22B26A'], ['15–20', 'Good job!', '#2D6BEF'], ['0–14', 'Review the units again', '#EF4A36']].map(([a, b, c]) => `<div style="flex:1;border-radius:10px;padding:8px;background:${c};color:#fff"><b style="font:900 16px/1 var(--f-head);display:block">${a}</b><span style="font:700 10.5px/1.2 var(--f-head)">${b}</span></div>`).join('')}</div></div>
      <div style="width:110px;height:110px;border-radius:50%;border:6px solid var(--yellow);display:grid;place-items:center;text-align:center;font:900 28px/1 var(--f-head)">___<small style="display:block;font-size:13px;color:var(--ink3)">/ 24</small></div></div>
      <div class="box" style="background:var(--navy);color:#fff;text-align:center;padding:16px 22px;margin-top:auto"><div style="font:900 11px/1 var(--f-head);letter-spacing:.24em;color:var(--yellow)">CERTIFICATE OF COMPLETION</div><div style="font:900 24px/1.2 var(--f-head);margin:10px 0 4px">Bright Words · ${B.topics}</div><p style="color:rgba(255,255,255,.75)">This is to certify that</p><div style="border-bottom:1.5px solid rgba(255,255,255,.5);height:24px;margin:4px 60px 10px"></div><p style="color:rgba(255,255,255,.75)">has successfully completed all five units.</p>
      <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:14px"><div style="text-align:left;font-size:10px;color:rgba(255,255,255,.7)">Date<div style="border-bottom:1px solid rgba(255,255,255,.5);width:120px;height:18px"></div></div><img src="img/logo.png?v=20261137" style="width:56px;height:56px;border-radius:50%"><div style="text-align:right;font-size:10px;color:rgba(255,255,255,.7)">Teacher’s signature<div style="border-bottom:1px solid rgba(255,255,255,.5);width:120px;height:18px"></div></div></div></div></div>`;
  };
  const keyUnit = (u) => `<div class="ku u${u.n}"><h3>Unit ${u.n} · ${u.title}</h3>${u.ex.map((e) => `<p><b>${e.no}</b> ${answers(e)}</p>${miniGrid(e)}`).join('')}</div>`;
  const keyReview = () => { const r = B.review; const strip = (s) => (s.match(/\{(.+?)\}/g) || []).map((x) => x.slice(1, -1)); return `<div class="ku" style="--c:var(--navy);--cd:var(--navy)"><h3>Review Test</h3><p><b>1</b> ${r.a.items.map((x, i) => `${i + 1} ${x[1][x[2]]}`).join(' · ')}</p><p><b>2</b> ${r.b.items.map((x, i) => `${i + 1} ${strip(x[0])[0]}`).join(' · ')}</p><p><b>3</b> ${strip(r.c.text).map((x, i) => `${i + 1} ${x}`).join(' · ')}</p><p><b>Progress checks</b> (odd one out): ${U.map((u) => `U${u.n}: ${u.quiz.items.map((q) => q[0][q[1]]).join(', ')}`).join('; ')}</p></div>`; };
  // the answer key flows through 4 columns spread over two pages (same HTML, shifted on the 2nd page)
  const keyFlow = (shift) => `<div class="pg-body" style="overflow:hidden"><div class="keyflow" style="transform:translateX(${shift ? 'calc(-1 * (var(--kw) + 26px))' : '0'})"><div class="key"><div class="h-page" style="margin-bottom:10px"><small>For students and teachers</small>Answer Key</div>${U.map(keyUnit).join('')}${keyReview()}</div></div></div>`;
  BODY.key1 = () => keyFlow(0);
  BODY.key2 = () => keyFlow(1);
  const FAM = [['pollute', 'pollution', '—', 'polluted'], ['recycle', 'recycling', '—', 'recycled'], ['emit', 'emission', '—', '—'], ['investigate', 'investigation', 'investigator', '—'],
    ['prove', 'proof', '—', 'proven'], ['sign', 'signature', '—', 'signed'], ['apply', 'application', 'applicant', '—'], ['insure', 'insurance', '—', 'insured'],
    ['elect', 'election', '—', 'elected'], ['govern', 'government', 'governor', '—'], ['vote', 'vote', 'voter', '—'], ['protect', 'protection', '—', 'protective'],
    ['punish', 'punishment', '—', '—'], ['abolish', 'abolition', '—', '—'], ['kidnap', 'kidnapping', 'kidnapper', '—'], ['murder', 'murder', 'murderer', '—'],
    ['harm', 'harm', '—', 'harmful / harmless'], ['relieve', 'relief', '—', 'relieved'], ['stress', 'stress', '—', 'stressful'], ['—', 'hazard', '—', 'hazardous'],
    ['—', 'crime', 'criminal', 'criminal'], ['—', 'politics', 'politician', 'political'], ['—', 'democracy', 'democrat', 'democratic'], ['—', 'president', 'president', 'presidential'], ['—', 'fact', '—', 'factual'], ['—', 'power', '—', 'powerful']];
  const IRR = [['break', 'broke', 'broken', 'нарушать (закон)'], ['lead', 'led', 'led', 'вести, приводить'], ['lose', 'lost', 'lost', 'терять; худеть'], ['put', 'put', 'put', 'класть; put on weight'], ['find', 'found', 'found', 'находить (proof)'], ['keep', 'kept', 'kept', 'хранить (copies)'], ['pay', 'paid', 'paid', 'платить (a fine)'], ['choose', 'chose', 'chosen', 'выбирать (leaders)']];
  BODY.key3 = () => `<div class="pg-body"><div class="h-page"><small>Reference</small>Word families &amp; irregular verbs</div>
    <p class="lead">Learn words in families: one root gives you a verb, a noun, a person and an adjective.</p>
    <div style="column-count:2;column-gap:20px;font-size:11.4px;line-height:1.75">${FAM.map((r) => `<div style="break-inside:avoid;border-bottom:1px dotted var(--line)">${r.filter((c) => c !== '—').map((c, i) => i === 0 ? `<b style="font-family:var(--f-head)">${c}</b>` : c).join(' <span style="color:var(--blue)">→</span> ')}</div>`).join('')}</div>
    <table class="wf" style="font-size:11px"><tr><th>Infinitive</th><th>Past simple</th><th>Past participle</th><th>Перевод</th></tr>${IRR.map((r) => `<tr>${r.map((c, i) => `<td style="height:auto;padding:3px 10px${i < 3 ? ';font-weight:700' : ';color:var(--ink2)'}">${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const idxEntries = () => {
    const all = []; U.forEach((u) => u.sections.forEach((s) => s.words.forEach((w) => all.push({ w: w.w, k: clean(w.w).toLowerCase(), ru: w.ru.replace(/\(.*?\)/g, '').split(/[;,]/)[0].replace(/^1\)\s*/, '').trim(), p: WB_PAGE[u.n + ':' + w.w], u }))));
    return all.sort((a, b) => a.k.localeCompare(b.k));
  };
  const idxHTML = (list) => { let last = ''; return list.map((e) => { const l = e.k[0].toUpperCase(); const h = l !== last ? `<div class="L">${l}</div>` : ''; last = l; return `${h}<p><span class="c" style="background:${e.u.color}"></span><b>${e.w.replace(/\s*\(.*?\)/, '')}</b><span class="dots"></span><span class="pgn">${e.p}</span></p>`; }).join(''); };
  BODY.idx1 = () => { const a = idxEntries(); return `<div class="pg-body"><div class="h-page"><small>All ${a.length} words</small>Word List A–Z</div><p class="lead" style="font-size:11.5px">The number shows the Word Bank page. The colour shows the unit: ${U.map((u) => `<span style="color:${u.color};font-weight:800">● ${u.n}</span>`).join(' ')}</p><div class="idx">${idxHTML(a.slice(0, 60))}</div></div>`; };
  BODY.idx2 = () => { const a = idxEntries(); return `<div class="pg-body"><div class="idx">${idxHTML(a.slice(60))}</div><div style="margin-top:auto"><div style="font:900 15px/1 var(--f-head);margin-bottom:4px">My notes</div><div class="lines">${'<div></div>'.repeat(9)}</div></div></div>`; };

  /* ==========================================================================
     COVERS (My Magic Book (1) wizard cover; old photo-C kept in img/cover-photo-C.png)
     ========================================================================== */
  const COVER = {};
  COVER.front = () => `<div class="cover cover-front cover-kids-front"><img class="art" src="img/cover-magic-wizard.jpg?v=20261178" alt="My Magic Book (1) · Alphabet"></div>`;
  // night sky shared by back cover, spine and endpapers (matches the wizard front cover)
  const nightSky = (w, h, seed, opt = {}) => {
    const r = seedRnd(seed); let st = '';
    const cols = ['#FFFFFF', '#FFF1A8', '#FFD1EC', '#BFE3FF'];
    const n = Math.round(w * h / (opt.dense || 2600));
    for (let i = 0; i < n; i++) {
      const x = r() * w, y = r() * h * (opt.top || 1), c = cols[(r() * 4) | 0], o = (.35 + r() * .6).toFixed(2);
      if (r() < .78) st += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.8 + r() * 1.6).toFixed(1)}" fill="${c}" opacity="${o}"/>`;
      else { const k = 4 + r() * 7; st += `<path d="M${x.toFixed(1)} ${(y - k).toFixed(1)}Q${x.toFixed(1)} ${y.toFixed(1)} ${(x + k).toFixed(1)} ${y.toFixed(1)}Q${x.toFixed(1)} ${y.toFixed(1)} ${x.toFixed(1)} ${(y + k).toFixed(1)}Q${x.toFixed(1)} ${y.toFixed(1)} ${(x - k).toFixed(1)} ${y.toFixed(1)}Q${x.toFixed(1)} ${y.toFixed(1)} ${x.toFixed(1)} ${(y - k).toFixed(1)}Z" fill="${c}" opacity="${o}"/>`; }
    }
    return `<svg class="night-sky" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><defs><radialGradient id="mglow"><stop offset="0" stop-color="#FFE885" stop-opacity=".45"/><stop offset=".55" stop-color="#FFE885" stop-opacity=".12"/><stop offset="1" stop-color="#FFE885" stop-opacity="0"/></radialGradient><linearGradient id="ns${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141C52"/><stop offset=".38" stop-color="#27388F"/><stop offset=".72" stop-color="#4A55BF"/><stop offset="1" stop-color="#251F62"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#ns${seed})"/>${opt.extra || ''}${st}</svg>`;
  };
  const MOON = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="64" fill="url(#mglow)"/><path d="M12 -28 A30 30 0 1 0 12 28 A22 22 0 1 1 12 -28 Z" fill="#FFE98A"/></g>`;
  const HILLS = `<path d="M-20 790 C 120 730, 260 760, 360 790 C 470 820, 560 760, 660 770 L 660 904 L -20 904 Z" fill="#4E3B9E" opacity=".9"/><path d="M-20 840 C 140 800, 300 830, 420 850 C 520 866, 600 830, 660 836 L 660 904 L -20 904 Z" fill="#2A1F6B"/>`;
  const MAGIC_TITLE = `<span style="color:#FF9F43">My</span> <span style="color:#22B26A">Ma</span><span style="color:#2FA0F0">g</span><span style="color:#7C4DFF">i</span><span style="color:#E2408A">c</span> <span style="color:#EF4A36">B</span><span style="color:#FFC93C">o</span><span style="color:#2D6BEF">o</span><span style="color:#22B26A">k</span> <span style="color:#B39DFF">(1)</span>`;
  COVER.back = () => `<div class="cover cover-back kids night-back">
    ${nightSky(640, 904, 11, { extra: MOON(548, 560, 1) + HILLS })}
    <div class="nb-card">
      <div class="sb-top"><span class="sb-blk" style="background:#EF4A36">A</span><span class="sb-blk" style="background:#22B26A">B</span><span class="sb-blk" style="background:#2D6BEF">C</span><span class="sb-kick">MY MAGIC BOOK 1 · ALPHABET</span></div>
      <h2>Learn English with me!</h2>
      <p><b style="color:var(--navy)">My Magic Book (1) · Alphabet</b> is a first English book for pre-school children and first-graders. Little learners meet all 26 letters, learn simple everyday words and play picture games on every page.</p>
      <p>Every four letters end with a fun picture review: match, circle, write and play. English from scratch — no previous knowledge needed.</p>
      <ul>${[['26', 'letters with bright pictures', 'u1'], ['A–Z', 'simple first words for kids', 'u2'], ['Trace', 'writing practice for little hands', 'u3'], ['7 Reviews', 'fun picture games every 4 letters', 'u4']].map(([a, b, c]) => `<li class="${c}"><b>${a}</b>${b}</li>`).join('')}</ul>
    </div>
    <img class="nb-racc" src="img/cover-raccoon.png?v=20261176" alt="">
    <div class="bl"><img src="img/logo.png?v=20261137" alt=""><div>ACADEMY OF<br>BRIGHT FUTURE</div></div>
    <div class="barcode"><svg width="150" height="46" viewBox="0 0 150 46">${(() => { let x = 4, s = ''; const r = seedRnd(5); while (x < 146) { const w = 1 + ((r() * 3) | 0); s += `<rect x="${x}" y="0" width="${w}" height="46" fill="#3A4A73"/>`; x += w + 1 + ((r() * 3) | 0); } return s; })()}</svg><div>SPECIMEN · ISBN to be assigned</div></div></div>`;
  COVER.spine = () => `<div class="spine-in night-spine">${nightSky(40, 904, 21, { dense: 900 })}<img src="img/logo.png?v=20261137" alt=""><span class="st">${MAGIC_TITLE}</span><span class="sl">ALPHABET</span><svg class="sm" viewBox="-30 -30 60 60" width="22" height="22"><path d="M12 -28 A30 30 0 1 0 12 28 A22 22 0 1 1 12 -28 Z" fill="#FFE98A"/></svg></div>`;
  const endpaper = (inside) => {
    const r = seedRnd(inside ? 3 : 9); let s = '';
    const cols = ['#FF8A73', '#7EDB8F', '#6FA0FF', '#B39DFF', '#FF85B8', '#FFC93C'];
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let y = 30; y < 904; y += 64) for (let x = 24 + ((y / 64) % 2) * 32; x < 640; x += 64) {
      const c = cols[(r() * 6) | 0], t = r();
      if (t < 0.45) s += `<text x="${x}" y="${y}" font-family="Fredoka" font-weight="700" font-size="26" fill="${c}" opacity=".30" transform="rotate(${(r() * 40 - 20) | 0} ${x} ${y})">${letters[(r() * 26) | 0]}</text>`;
      else if (t < 0.7) s += `<circle cx="${x}" cy="${y}" r="4" fill="${c}" opacity=".32"/>`;
      else s += `<path d="M${x} ${y - 9}Q${x} ${y} ${x + 9} ${y}Q${x} ${y} ${x} ${y + 9}Q${x} ${y} ${x - 9} ${y}Q${x} ${y} ${x} ${y - 9}Z" fill="#FFF1A8" opacity=".45"/>`;
    }
    // inside front cover: copyright notice from the teacher's sketch (30 Dec)
    const plate = inside ? '' : `<div class="ep-plate ep-copy"><div class="cp-h"><img src="img/logo.png?v=20261137" alt=""><span>Academy of Bright Future</span></div><p>This publication is in copyright.<br>No reproduction of any part of the book is allowed.</p><div class="cp-ed">First Edition 2027</div></div><img class="ep-wiz" src="img/cover-wizard.png?v=20261176" alt="">`;
    const back = inside ? `<div class="ep-plate" style="top:300px"><div style="font:700 30px/1.1 Fredoka,var(--f-head);color:#3A4A73">Bye-bye, ABC!</div><div style="font:700 15px/1.4 Fredoka,var(--f-head);color:#64739A;margin-top:10px">See you in My Magic Book (2)!</div><img src="img/logo.png?v=20261137" style="width:56px;height:56px;border-radius:50%;margin-top:16px"></div><img class="ep-racc" src="img/cover-raccoon.png?v=20261176" alt="">` : '';
    return `<div class="endpaper night-ep">${nightSky(640, 904, inside ? 31 : 41, { extra: MOON(inside ? 90 : 556, 90, .9) })}<svg viewBox="0 0 640 904" style="z-index:1">${s}</svg>${plate}${back}</div>`;
  };
  COVER.ifc = () => endpaper(false);
  COVER.ibc = () => endpaper(true);

  /* ==========================================================================
     ASSEMBLE
     ========================================================================== */
  function chrome(p, n) {
    const side = n % 2 ? 'right' : 'left';
    const u = p.unit;
    if (!BODY[p.kind]) return '';
    let inner = BODY[p.kind](p);
    let head = '', folio = '', thumb = '';
    const isFM = p.cls === 'fm';
    if (!p.bleed && !['half', 'title'].includes(p.kind)) {
      const leftTxt = u ? `<span><b>Unit ${u.n}</b> · ${u.title}</span>` : `<span><b>Bright Words</b> · ${p.label === 'welcome' ? 'Welcome' : p.type || ''}</span>`;
      if (!isFM || ['contents', 'howto', 'ipa'].includes(p.kind)) head = `<header class="run-head">${leftTxt}<span>${p.type || (isFM ? B.subtitle : '')}</span></header>`;
      if (!['imprint'].includes(p.kind)) folio = `<footer class="folio"><span class="num">${n}</span><span class="ft">${side === 'left' ? 'Bright Words' : u ? u.title : B.topics}</span></footer>`;
    }
    if (u) thumb = `<div class="thumb"><span>UNIT ${u.n}</span></div>`;
    if (p.cls === 'urev') thumb = `<div class="thumb"><span>${p.type === 'Word List' ? 'A–Z' : p.type === 'Answer Key' ? 'KEY' : 'TEST'}</span></div>`;
    const guides = p.bleed ? '' : `<span class="guide-lbl" style="top:${side === 'left' ? 4 : 4}px;left:50%;transform:translateX(-50%)">top 16 mm</span><span class="guide-lbl" style="bottom:4px;left:50%;transform:translateX(-50%)">bottom 17.5 mm</span><span class="guide-lbl" style="top:50%;${side === 'left' ? 'right' : 'left'}:6px">gutter 16.5</span><span class="guide-lbl" style="top:50%;${side === 'left' ? 'left' : 'right'}:6px">outer 12</span>`;
    return `<div class="page ${side} ${p.cls}${p.bleed ? ' nogutter-soft' : ''}" data-n="${n}">${head}${inner}${folio}${thumb}${guides}</div>`;
  }

  window.buildBook = function () {
    const out = pages.map((p, i) => ({ n: i + 1, label: p.label, unit: p.unit ? p.unit.n : 0, html: chrome(p, i + 1) }));
    return {
      pages: out,
      cover: { front: COVER.front(), back: COVER.back(), spine: COVER.spine(), ifc: COVER.ifc(), ibc: COVER.ibc() },
      toc: [{ t: 'Cover', p: 0 }, { t: 'Contents', p: 5 }, { t: 'How to use this book', p: 6 }, ...U.map((u) => ({ t: `Unit ${u.n} · ${u.title}`, p: UNIT_START[u.n], c: u.color })), { t: 'Review Test', p: REVIEW }, { t: 'Answer Key', p: KEY }, { t: 'Word List A–Z', p: IDX }],
      stats: { words: totalWords, exercises: totalEx, pages: out.length }
    };
  };
})();

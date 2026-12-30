/* ==========================================================================
   THE ALPHABET — page builder (kids edition v2)
   Structure: title · how to use · picture alphabet (one page) ·
   26 letter spreads with 2-page picture reviews after every 4 letters
   (A–D, E–H, I–L, M–P, Q–T, U–X, plus Y–Z & A–Z final review) · certificate.
   Overrides window.buildBook from pages.js (keeps its covers).
   ========================================================================== */
(function () {
  const coverSrc = window.buildBook;                   // old builder: we only reuse its covers
  const CUR = window.ABC_CURSIVE, PRT = window.ABC_PRINT, MONO = window.ABC_MONO, CADV = window.ABC_CADV, WORDS = window.ABC_WORDS;
  const LET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const GROUPS = [['A', 'E'], ['F', 'J'], ['K', 'O'], ['P', 'T'], ['U', 'Z']];
  const unitOf = (L) => GROUPS.findIndex(([a, b]) => L >= a && L <= b) + 1;
  const COL = { 1: '#EF4A36', 2: '#22B26A', 3: '#2D6BEF', 4: '#7C4DFF', 5: '#E2408A' };
  const RAIN = ['#EF4A36', '#FF9F43', '#F5B700', '#22B26A', '#1FA7E0', '#2D6BEF', '#7C4DFF', '#E2408A'];
  const seedRnd = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const slug = (w) => w.replace(/ /g, '-');
  const pic = (w) => `img/abc-svg/${slug(w)}.svg?v=20261293`;
  const ALLW = LET.flatMap((L) => WORDS[L].map((w) => ({ w, L })));

  // Short, concrete, kindergarten & 1st-grade words (ages 5–7) for Task 3 ("Find and circle")
  const EXTRA = {
    A: ['cat', 'bag', 'hat', 'map', 'ant', 'apple'],
    B: ['bus', 'bed', 'bag', 'book', 'ball', 'bear'],
    C: ['cup', 'cow', 'cake', 'cap', 'cat', 'car'],
    D: ['dad', 'bed', 'red', 'doll', 'dog', 'duck'],
    E: ['bed', 'red', 'pen', 'ten', 'egg', 'hen'],
    F: ['fox', 'fan', 'five', 'leaf', 'fish', 'frog'],
    G: ['bag', 'pig', 'dog', 'egg', 'goat', 'girl'],
    H: ['hen', 'hand', 'hot', 'hop', 'hat', 'house'],
    I: ['pig', 'six', 'milk', 'fish', 'ink', 'igloo'],
    J: ['jug', 'jet', 'jar', 'jump', 'jam', 'juice'],
    K: ['kid', 'book', 'milk', 'duck', 'key', 'kite'],
    L: ['leg', 'ball', 'doll', 'leaf', 'lion', 'lemon'],
    M: ['mum', 'map', 'milk', 'man', 'moon', 'monkey'],
    N: ['nose', 'net', 'sun', 'pen', 'nut', 'nest'],
    O: ['dog', 'box', 'fox', 'frog', 'owl', 'orange'],
    P: ['pen', 'cup', 'map', 'apple', 'pig', 'pear'],
    Q: ['quack', 'quick', 'quiet', 'quiz', 'queen', 'quilt'],
    R: ['red', 'car', 'run', 'ring', 'rain', 'rabbit'],
    S: ['six', 'bus', 'star', 'sock', 'sun', 'snake'],
    T: ['ten', 'cat', 'hat', 'toy', 'tree', 'tiger'],
    U: ['bus', 'sun', 'cup', 'nut', 'up', 'umbrella'],
    V: ['vet', 'five', 'vest', 'wave', 'van', 'vase'],
    W: ['cow', 'owl', 'wolf', 'swim', 'web', 'whale'],
    X: ['six', 'mix', 'wax', 'taxi', 'fox', 'box'],
    Y: ['yes', 'boy', 'toy', 'baby', 'yak', 'yo-yo'],
    Z: ['zoo', 'zero', 'pizza', 'buzz', 'zip', 'zebra']
  };

  // Task 5 (starting from C): 3-letter words built strictly from already-covered letters A..L
  const W3 = {
    C: ['cab', 'baa'], D: ['dad', 'bad'], E: ['bed', 'bee'], F: ['fed', 'bed'],
    G: ['bag', 'egg'], H: ['had', 'bag'], I: ['big', 'dig'], J: ['jig', 'fig'],
    K: ['kid', 'dig'], L: ['leg', 'lid'], M: ['jam', 'ham'], N: ['hen', 'can'],
    O: ['dog', 'mom'], P: ['pig', 'map'], Q: ['cap', 'hop'], R: ['car', 'red'],
    S: ['sea', 'sad'], T: ['cat', 'hat'], U: ['sun', 'bus'], V: ['van', 'vet'],
    W: ['web', 'cow'], X: ['fox', 'box'], Y: ['boy', 'toy'], Z: ['zoo', 'zip']
  };

  /* ---------- letter drawing helpers ---------- */
  const curPath = (L, kind, attrs, strokeOnly) => `<path d="${strokeOnly && CUR[L][kind].s ? CUR[L][kind].s : CUR[L][kind].d}" ${attrs}/>`;
  const curW = (L, kind) => CUR[L][kind].bb[2];

  const PSIZE = 50;                       // Fredoka: cap 0.70, ascender 0.72, x 0.50, descender 0.225 em
  const CXH = 19, CS = CXH / 17.5;        // cursive x-height in px, scale from photo units
  const FDESC = 'gjpqy';
  const itemExt = (it) => {               // [ascent, descent] in px above/below the baseline
    if (it.t === 'print') return [PSIZE * (/[A-Z]/.test(it.ch) ? .70 : 'bdfhklt'.includes(it.ch) ? .72 : it.ch === 'i' || it.ch === 'j' ? .72 : .5), FDESC.includes(it.ch) ? PSIZE * .225 : 0];
    const b = CUR[it.ch.toUpperCase()][it.kind].bb; return [-b[1] * CS, Math.max(0, b[3]) * CS];
  };
  const itemAdv = (it) => it.t === 'print' ? window.ABC_FADV[it.ch] * PSIZE + 16 : curW(it.ch.toUpperCase(), it.kind) * CS + 18;
  function writeRow(items, color, opts = {}) {
    const cur = items.length > 0 && items.every((it) => it.t === 'cur');
    const W = opts.w || 520, pad = 3, sz = opts.psize || PSIZE;
    const ascStd = cur ? CXH * 1.8 : sz * .72, descStd = cur ? CXH * .62 : sz * .225, xh = cur ? CXH : sz * .5;
    let asc = ascStd, dsc = descStd;
    for (const it of items) {
      const [a, d] = it.t === 'print'
        ? [sz * (/[A-Z]/.test(it.ch) ? .70 : 'bdfhkltij'.includes(it.ch) ? .72 : .5), FDESC.includes(it.ch) ? sz * .225 : 0]
        : itemExt(it);
      asc = Math.max(asc, a + 1); dsc = Math.max(dsc, d + 1);
    }
    const top = pad, base = top + asc, mid = base - xh, desc = base + dsc, H = desc + pad;
    let x = opts.x0 ?? 14, g = '';
    for (const it of items) {
      const tr = it.trace, ansCls = it.ans ? ' class="rv-ans"' : '';
      if (it.t === 'print') {
        const pr = PRT && PRT[it.ch], mono = tr && MONO && MONO[it.ch];
        if (mono) {                                        // traced print letters: one dotted line, not an outline
          const s = sz / 100, dx = x - Math.min(0, pr.bb[0] * s);
          g += `<g${ansCls} transform="translate(${dx.toFixed(1)} ${base.toFixed(1)}) scale(${s.toFixed(4)})"><path d="${mono.d}" fill="none" stroke="${color}" stroke-width="${(1.95 / s).toFixed(2)}" stroke-dasharray="${(1.5 / s).toFixed(2)} ${(3.6 / s).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>${mono.dot ? `<circle cx="${mono.dot[0]}" cy="${mono.dot[1]}" r="${(1.6 / s).toFixed(2)}" fill="${color}"/>` : ''}</g>`;
        } else if (pr) {
          const s = sz / 100;
          const st = tr ? `fill="none" stroke="${color}" stroke-width="${(1.5 / s).toFixed(2)}" stroke-dasharray="${(3 / s).toFixed(2)} ${(2.6 / s).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"` : `fill="${color}"`;
          const dx = x - Math.min(0, pr.bb[0] * s);
          g += `<g${ansCls} transform="translate(${dx.toFixed(1)} ${base.toFixed(1)}) scale(${s.toFixed(4)})"><path d="${pr.d}" ${st}/></g>`;
        } else {
          const st = tr ? `fill="none" stroke="${color}" stroke-width="1.5" stroke-dasharray="3 2.6" stroke-linecap="round"` : `fill="${color}"`;
          g += `<text${ansCls} x="${x.toFixed(1)}" y="${base.toFixed(1)}" font-family="Fredoka" font-weight="${tr ? 500 : 600}" font-size="${sz}" ${st}>${it.ch}</text>`;
        }
        x += window.ABC_FADV[it.ch] * sz + (opts.gap ?? 16);
      } else {
        g += `<g${ansCls} transform="translate(${x.toFixed(1)} ${base.toFixed(1)}) scale(${CS.toFixed(4)})">${curPath(it.ch.toUpperCase(), it.kind, tr ? `fill="none" stroke="${color}" stroke-width="${(1.85 / CS).toFixed(2)}" stroke-dasharray="${(1.5 / CS).toFixed(2)} ${(3.4 / CS).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"` : `fill="${color}"`, !!tr)}</g>`;
        x += curW(it.ch.toUpperCase(), it.kind) * CS + 18;
      }
    }
    const f = (v) => v.toFixed(1);
    return `<svg class="wrow" viewBox="0 0 ${W} ${f(H)}" width="${W}" height="${f(H)}">
      <line x1="0" x2="${W}" y1="${f(top)}" y2="${f(top)}" class="l1"/><line x1="0" x2="${W}" y1="${f(mid)}" y2="${f(mid)}" class="l2"/>
      <line x1="0" x2="${W}" y1="${f(base)}" y2="${f(base)}" class="l3"/><line x1="0" x2="${W}" y1="${f(desc)}" y2="${f(desc)}" class="l1"/>${g}</svg>`;
  }

  // 4-line handwriting row for 1 or 2 cursive words, fully dotted (single-line strokes) for tracing,
  // with free space after each word so the child can write it on their own.
  function writeCurWordRow(words, color, opts = {}) {
    const list = Array.isArray(words) ? words : [words];
    const W = opts.w || 520, pad = 3, gap = opts.gap ?? 30, leftPad = 14, rightPad = 10;
    const low = (ch) => CUR[ch.toUpperCase()].low;
    let asc = CXH * 1.8, dsc = CXH * .62;
    const built = list.map((word) => {
      let pen = 0, x0 = 0, x1 = 0;
      const pos = [...word].map((ch, i) => {
        const bb = low(ch).bb, x = pen + CADV[ch][0];
        asc = Math.max(asc, -bb[1] * CS + 1); dsc = Math.max(dsc, bb[3] * CS + 1);
        pen += CADV[ch][1] + 0.6;
        x0 = i ? Math.min(x0, x) : x; x1 = Math.max(x1, x + bb[2]);
        return x;
      });
      const svg = [...word].map((ch, i) => `<g transform="translate(${(pos[i] - x0).toFixed(2)} 0)"><path d="${low(ch).s}" fill="none" stroke="${color}" stroke-width="${(1.9 / CS).toFixed(2)}" stroke-dasharray="${(1.5 / CS).toFixed(2)} ${(3.3 / CS).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('');
      return { wpx: (x1 - x0) * CS, svg };
    });
    const top = pad, base = top + asc, mid = base - CXH, desc = base + dsc, H = desc + pad, f = (v) => v.toFixed(1);
    const usable = W - leftPad - rightPad;
    let g = '';
    if (built.length === 1) {
      const b = built[0], n = Math.max(3, Math.min(4, Math.floor((330 + gap) / (b.wpx + gap))));
      g = Array.from({ length: n }, (_, i) => `<g transform="translate(${f(leftPad + i * (b.wpx + gap))} ${f(base)}) scale(${CS.toFixed(4)})">${b.svg}</g>`).join('');
    } else {
      const [b1, b2] = built;
      const sumW = b1.wpx + b2.wpx, free = Math.max(40, usable - sumW);
      const z1 = b1.wpx + free * (b1.wpx / sumW);
      const x1 = leftPad, x2 = leftPad + z1;
      const n1 = (2 * b1.wpx + 22 <= z1 * 0.62) ? 2 : 1;
      const z2 = usable - z1;
      const n2 = (2 * b2.wpx + 22 <= z2 * 0.62) ? 2 : 1;
      for (let i = 0; i < n1; i++) g += `<g transform="translate(${f(x1 + i * (b1.wpx + 22))} ${f(base)}) scale(${CS.toFixed(4)})">${b1.svg}</g>`;
      for (let i = 0; i < n2; i++) g += `<g transform="translate(${f(x2 + i * (b2.wpx + 22))} ${f(base)}) scale(${CS.toFixed(4)})">${b2.svg}</g>`;
    }
    return `<svg class="wrow" viewBox="0 0 ${W} ${f(H)}" width="${W}" height="${f(H)}">
      <line x1="0" x2="${W}" y1="${f(top)}" y2="${f(top)}" class="l1"/><line x1="0" x2="${W}" y1="${f(mid)}" y2="${f(mid)}" class="l2"/>
      <line x1="0" x2="${W}" y1="${f(base)}" y2="${f(base)}" class="l3"/><line x1="0" x2="${W}" y1="${f(desc)}" y2="${f(desc)}" class="l1"/>${g}</svg>`;
  }

  function fill(it) {
    const n = Math.max(3, Math.min(9, Math.floor((520 - 14 - 10) / itemAdv(it))));
    return [it, ...Array(n - 1).fill({ ...it, trace: 1 })];
  }
  const hl = (ch) => `<b class="hl">${ch}</b>`;
  const exH = (n, en) => `<div class="ex-h"><div class="ex-n">${n}</div><div class="ex-t">${en}</div></div>`;
  const wordHTML = (w, L) => [...w].map((c) => c.toUpperCase() === L ? `<b>${c}</b>` : c).join('');
  const shuf = (arr, r) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- review exercise builders (original ABF house style) ---------- */
  const rvBanner = (num, letters, sub) => `<div class="rv-ban"><span class="rv-tag">Review ${num}</span>
    <div class="rv-lets">${letters.map((L, i) => `<span style="background:${COL[unitOf(L)] || RAIN[i % 8]}">${L}${L.toLowerCase()}</span>`).join('')}</div>
    ${sub ? `<span class="rv-sub">${sub}</span>` : ''}</div>`;

  // Type B: Look at the picture & circle the right big and small letter (4 cards in 2x2)
  function rvCircle(num, letters, r, wordIdx = 0) {
    const cards = letters.map((L) => {
      const w = WORDS[L][wordIdx % WORDS[L].length];
      const others = shuf(letters.filter((x) => x !== L), r).slice(0, 2);
      const caps = shuf([L, ...others], r);
      const lows = shuf([L, ...others], r).map((x) => x.toLowerCase());
      return `<div class="rvc"><img src="${pic(w)}" alt=""><div class="rvc-rows">
        <div class="rvc-r">${caps.map((ch) => `<span class="${ch === L ? 'ok' : ''}">${ch}</span>`).join('')}</div>
        <div class="rvc-r">${lows.map((ch) => `<span class="${ch === L.toLowerCase() ? 'ok' : ''}">${ch}</span>`).join('')}</div>
      </div></div>`;
    }).join('');
    const note = letters.includes('X') ? 'Look at the picture. Circle the right letters.' : 'Look at the picture. Circle the big and small letter.';
    return `<section class="rv-sec">${exH(num, note)}<div class="rv-circ">${cards}</div></section>`;
  }

  // Type G: 2×2 picture grid with missing target letters & central overlapping 2×2 letter box
  function rvGapBox(num, letters, items) {
    const posCls = ['tl', 'tr', 'bl', 'br'];
    const cards = items.map((it, i) => {
      const [w, tgt] = Array.isArray(it) ? it : [it, it[0]];
      const pos = w.toLowerCase().indexOf(tgt.toLowerCase());
      const p = pos >= 0 ? pos : 0;
      const before = [...w.slice(0, p)].map((c) => `<span>${c}</span>`).join('');
      const after = [...w.slice(p + 1)].map((c) => `<span>${c}</span>`).join('');
      const sz = w.length >= 7 ? ' rvg-w-sm' : '';
      return `<div class="rvg-cell ${posCls[i]}"><img src="${pic(w)}" alt=""><div class="rvg-w${sz}">${before}<span class="rvg-gap"><b>${w[p]}</b></span>${after}</div></div>`;
    }).join('');
    const mid = `<div class="rvg-mid">${letters.map((L) => `<span>${L.toLowerCase()}</span>`).join('')}</div>`;
    const lList = letters.map((L) => hl(L.toLowerCase())).join(', ');
    return `<section class="rv-sec">${exH(num, `Fill in the gaps with ${lList}.`)}<div class="rv-gaps">${cards}${mid}</div></section>`;
  }

  // Type H: 2×2 picture grid with missing already-studied letters (no hint letters in center box)
  function rvMissingBox(num, items) {
    const posCls = ['tl', 'tr', 'bl', 'br'];
    const cards = items.map(([w, gaps], i) => {
      const gapSet = new Set(Array.isArray(gaps) ? gaps : [gaps]);
      const lettersHTML = [...w].map((c, ci) =>
        gapSet.has(ci) ? `<span class="rvg-gap"><b>${c}</b></span>` : `<span>${c}</span>`
      ).join('');
      const sz = w.length >= 7 ? ' rvg-w-sm' : '';
      return `<div class="rvg-cell ${posCls[i]}"><img src="${pic(w)}" alt=""><div class="rvg-w${sz}">${lettersHTML}</div></div>`;
    }).join('');
    const mid = `<div class="rvg-mid rvg-mid-blank" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M20.5 6.5l5 5L12 25l-6 1 1-6L20.5 6.5z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M17.5 9.5l5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></div>`;
    return `<section class="rv-sec">${exH(num, 'Fill in the missing letters.')}<div class="rv-gaps">${cards}${mid}</div></section>`;
  }

  // Type J: 2×2 picture cards with scrambled letter tiles + 4-line handwriting space ("Put the letters in order and write the words.")
  function rvUnscramble(num, items, col) {
    const cards = items.map(([w, scr]) => `<div class="rvu-card"><img src="${pic(w)}" alt="">
      <div class="rvu-tiles">${[...scr].map((ch) => `<span>${ch}</span>`).join('')}</div>
      <svg class="rvww-svg" viewBox="0 0 226 44">
        <line x1="2" y1="8" x2="224" y2="8" stroke="#B9C3D8" stroke-width="1.1"/>
        <line x1="2" y1="16" x2="224" y2="16" stroke="#C7D0E2" stroke-width="1.1" stroke-dasharray="4 3.5"/>
        <line x1="2" y1="30" x2="224" y2="30" stroke="#EF8A7C" stroke-width="1.5"/>
        <line x1="2" y1="39.5" x2="224" y2="39.5" stroke="#B9C3D8" stroke-width="1.1"/>
        <text class="rv-ans" x="113" y="30" text-anchor="middle" font-family="'Fredoka',sans-serif" font-weight="600" font-size="27" fill="${col}">${w}</text>
      </svg></div>`).join('');
    return `<section class="rv-sec rv-sec-u">${exH(num, 'Put the letters in order and write the words.')}<div class="rv-unscr">${cards}</div></section>`;
  }

  // Type I: 2×2 picture cards with 4-line handwriting space underneath ("Write the words.")
  function rvWriteWords(num, items, col) {
    const cards = items.map((w) => `<div class="rvww-card"><img src="${pic(w)}" alt=""><svg class="rvww-svg" viewBox="0 0 226 44">
      <line x1="2" y1="8" x2="224" y2="8" stroke="#B9C3D8" stroke-width="1.1"/>
      <line x1="2" y1="16" x2="224" y2="16" stroke="#C7D0E2" stroke-width="1.1" stroke-dasharray="4 3.5"/>
      <line x1="2" y1="30" x2="224" y2="30" stroke="#EF8A7C" stroke-width="1.5"/>
      <line x1="2" y1="39.5" x2="224" y2="39.5" stroke="#B9C3D8" stroke-width="1.1"/>
      <text class="rv-ans" x="113" y="30" text-anchor="middle" font-family="'Fredoka',sans-serif" font-weight="600" font-size="27" fill="${col}">${w}</text>
    </svg></div>`).join('');
    return `<section class="rv-sec rv-sec-w">${exH(num, 'Write the words.')}<div class="rv-ww">${cards}</div></section>`;
  }

  // Type D: Look at the picture & write the big and small letter on wide 4-line ruling (4 full-width rows)
  function rvWrite(num, letters, col, wordIdx = 1) {
    const cards = letters.map((L) => {
      const w = WORDS[L][wordIdx % WORDS[L].length];
      const row = writeRow([{ t: 'print', ch: L, ans: 1 }, { t: 'print', ch: L.toLowerCase(), ans: 1 }], col, { w: 390, psize: 46, x0: 22, gap: 16 });
      return `<div class="rvw"><img src="${pic(w)}" alt=""><div class="rvw-line">${row}</div></div>`;
    }).join('');
    return `<section class="rv-sec">${exH(num, 'Look at the picture. Write the big and small letter.')}<div class="rv-write">${cards}</div></section>`;
  }

  // Type A: Match the big letter, the picture, and the small letter (3 columns with responsive SVG answer paths)
  function rvMatch(num, letters, r, wordIdx = 0) {
    const caps = shuf(letters, r);
    const pics = shuf(letters, r);
    const lows = shuf(letters, r);
    const rowY = [125, 375, 625, 875];
    const lineCols = ['#EF4A36', '#22B26A', '#2D6BEF', '#7C4DFF'];
    const lines = letters.map((L, idx) => {
      const y1 = rowY[caps.indexOf(L)], y2 = rowY[pics.indexOf(L)], y3 = rowY[lows.indexOf(L)];
      const lc = lineCols[idx % 4];
      return `<path vector-effect="non-scaling-stroke" d="M 96 ${y1} C 148 ${y1}, 152 ${y2}, 199 ${y2} M 333 ${y2} C 380 ${y2}, 384 ${y3}, 436 ${y3}" stroke="${lc}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    }).join('');
    return `<section class="rv-sec">${exH(num, 'Match the big letter, the picture, and the small letter.')}
      <div class="rv-match">
        <div class="rvm-col rvm-l">${caps.map((L) => `<div class="rvm-pill"><span>${L}</span><i></i></div>`).join('')}</div>
        <div class="rvm-col rvm-m">${pics.map((L) => `<div class="rvm-pic"><i></i><img src="${pic(WORDS[L][wordIdx % WORDS[L].length])}" alt=""><i></i></div>`).join('')}</div>
        <div class="rvm-col rvm-r">${lows.map((L) => `<div class="rvm-pill"><i></i><span>${L.toLowerCase()}</span></div>`).join('')}</div>
        <svg class="rvm-svg" viewBox="0 0 532 1000" preserveAspectRatio="none">${lines}</svg>
      </div></section>`;
  }

  // Type C: Which two pictures begin with the same letter? Circle them! (2 boxes of 4 pictures each)
  function rvSame(num, letters, r, pairIdx = [0, 1]) {
    const boxes = pairIdx.map((pi, bi) => {
      const target = letters[pi % letters.length];
      const dLetters = shuf(letters.filter((x) => x !== target), r).slice(0, 2);
      const items = shuf([
        { w: WORDS[target][0], ok: 1 },
        { w: WORDS[target][1], ok: 1 },
        { w: WORDS[dLetters[0]][0], ok: 0 },
        { w: WORDS[dLetters[1]][1], ok: 0 }
      ], r);
      return `<div class="rvs-box"><span class="rvs-no">Set ${bi + 1}</span><div class="rvs-grid">${items.map((it) => `<div class="rvs-it${it.ok ? ' ok' : ''}"><img src="${pic(it.w)}" alt=""></div>`).join('')}</div></div>`;
    }).join('');
    return `<section class="rv-sec">${exH(num, 'Which two pictures begin with the same letter? Circle them.')}<div class="rv-same">${boxes}</div></section>`;
  }

  // Type E: Odd one out! Cross X the picture that does not match the letter (4 rows)
  function rvOdd(num, letters, r) {
    const rows = letters.map((L) => {
      const others = letters.filter((x) => x !== L);
      const intrL = others[(r() * others.length) | 0];
      const intrW = WORDS[intrL][(r() * WORDS[intrL].length) | 0];
      const items = shuf([
        { w: WORDS[L][0], odd: 0 },
        { w: WORDS[L][1], odd: 0 },
        { w: intrW, odd: 1 }
      ], r);
      return `<div class="rvo-row"><div class="rvo-let" style="background:${COL[unitOf(L)]}">${L}${L.toLowerCase()}</div>
        ${items.map((it) => `<div class="rvo-card${it.odd ? ' odd' : ''}"><img src="${pic(it.w)}" alt=""><span class="rvo-bx"></span></div>`).join('')}</div>`;
    }).join('');
    return `<section class="rv-sec">${exH(num, 'Odd one out! Cross ✗ the picture that does not match.')}<div class="rv-odd">${rows}</div></section>`;
  }

  // Type F: Same first letter? Draw happy or sad face (4 pairs in 2x2)
  function rvFace(num, letters, r) {
    const flags = shuf([1, 1, 0, 0], r);
    const cards = letters.map((L, idx) => {
      const same = flags[idx];
      const w1 = WORDS[L][0];
      let w2;
      if (same) { w2 = WORDS[L][1]; }
      else {
        const other = letters.filter((x) => x !== L)[(r() * (letters.length - 1)) | 0];
        w2 = WORDS[other][idx % WORDS[other].length];
      }
      const smile = `<svg class="rvf-ans happy" viewBox="0 0 36 36"><circle cx="13" cy="14" r="2.2" fill="#22B26A"/><circle cx="23" cy="14" r="2.2" fill="#22B26A"/><path d="M11 21 C 14 26, 22 26, 25 21" fill="none" stroke="#22B26A" stroke-width="2.6" stroke-linecap="round"/></svg>`;
      const sad = `<svg class="rvf-ans sad" viewBox="0 0 36 36"><circle cx="13" cy="14" r="2.2" fill="#EF4A36"/><circle cx="23" cy="14" r="2.2" fill="#EF4A36"/><path d="M11 25 C 14 20, 22 20, 25 25" fill="none" stroke="#EF4A36" stroke-width="2.6" stroke-linecap="round"/></svg>`;
      return `<div class="rvf-card"><div class="rvf-pics"><img src="${pic(w1)}" alt=""><img src="${pic(w2)}" alt=""></div><div class="rvf-cir">${same ? smile : sad}</div></div>`;
    }).join('');
    const icH = `<svg class="ic-face" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#E3F7EA" stroke="#22B26A" stroke-width="2"/><circle cx="8.5" cy="9.5" r="1.4" fill="#22B26A"/><circle cx="15.5" cy="9.5" r="1.4" fill="#22B26A"/><path d="M8 14.5 C 9.8 17.5, 14.2 17.5, 16 14.5" fill="none" stroke="#22B26A" stroke-width="2" stroke-linecap="round"/></svg>`;
    const icS = `<svg class="ic-face" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#FFE9E5" stroke="#EF4A36" stroke-width="2"/><circle cx="8.5" cy="9.5" r="1.4" fill="#EF4A36"/><circle cx="15.5" cy="9.5" r="1.4" fill="#EF4A36"/><path d="M8 16.5 C 9.8 13.8, 14.2 13.8, 16 16.5" fill="none" stroke="#EF4A36" stroke-width="2" stroke-linecap="round"/></svg>`;
    return `<section class="rv-sec">${exH(num, `Do they begin with the same letter? Draw ${icH} or ${icS}.`)}<div class="rv-face">${cards}</div></section>`;
  }

  // Final Review Task: Write the missing letters A–Z
  function rvMissingAZ(num) {
    const missing = new Set(['C', 'F', 'I', 'L', 'O', 'R', 'U', 'Y']);
    return `<section class="rv-sec">${exH(num, 'Write the missing letters from A to Z.')}
      <div class="rv-az">${LET.map((L, i) => {
        const miss = missing.has(L);
        return `<div class="rvaz-c${miss ? ' miss' : ''}" style="--k:${COL[unitOf(L)] || RAIN[i % 8]}"><span>${L}</span></div>`;
      }).join('')}</div></section>`;
  }

  // Final Review Right Page: Picture Path Board Game (Start -> Finish!)
  function rvBoardGame(num) {
    const cells = [
      { t: 'start' },
      { L: 'A', w: 'apple' }, { L: 'B', w: 'ball' }, { L: 'C', w: 'cat' },
      { L: 'D', w: 'dog' }, { L: 'F', w: 'fish' }, { L: 'G', w: 'goat' }, { L: 'H', w: 'hat' },
      { L: 'J', w: 'jam' }, { L: 'K', w: 'kite' }, { L: 'L', w: 'lion' }, { L: 'M', w: 'moon' },
      { L: 'O', w: 'owl' }, { L: 'P', w: 'pig' }, { L: 'S', w: 'sun' }, { L: 'T', w: 'tree' },
      { L: 'W', w: 'whale' }, { L: 'X', w: 'fox' }, { L: 'Z', w: 'zebra' },
      { t: 'end' }
    ];
    const rows = [];
    for (let r = 0; r < 5; r++) {
      const slice = cells.slice(r * 4, r * 4 + 4);
      const rev = r % 2 === 1;
      const ordered = rev ? [...slice].reverse() : slice;
      rows.push(`<div class="rvb-row${rev ? ' rev' : ''}">${ordered.map((c, ci) => {
        if (c.t === 'start') return `<div class="rvb-cell start"><b>START</b><span>→</span><i class="rvb-arr right">→</i></div>`;
        if (c.t === 'end') return `<div class="rvb-cell end"><b>FINISH</b><span>★</span></div>`;
        const col = COL[unitOf(c.L)];
        const isTurn = (!rev && ci === 3) || (rev && ci === 0);
        const arrow = (r === 4 && ci === 3) ? '' : isTurn ? '↓' : (rev ? '←' : '→');
        return `<div class="rvb-cell" style="--k:${col}"><img src="${pic(c.w)}" alt=""><b class="rvb-ans">${c.L}${c.L.toLowerCase()}</b>${arrow ? `<i class="rvb-arr ${isTurn ? 'down' : rev ? 'left' : 'right'}">${arrow}</i>` : ''}</div>`;
      }).join('')}</div>`);
    }
    return `<section class="rv-sec">${exH(num, 'Play the game! Say the letter and the word from Start to Finish.')}
      <div class="rv-board">${rows.join('')}</div></section>`;
  }

  /* ---------- pages ---------- */
  const P = [];
  const add = (label, html, o = {}) => P.push({ label, html, ...o });

  // 1 · title page
  add('title', `<div class="abc-title t2">
    <div class="ttl">${[...'Alphabet'].map((c, i) => `<span style="color:${RAIN[i]}">${c}</span>`).join('')}</div>
    <div class="sub2">A book for preschoolers<br>learning the English alphabet</div>
    <div class="sub">English from scratch</div>
    <div class="slg"><i style="background:#EF4A36">A</i><i style="background:#22B26A">B</i><i style="background:#2D6BEF">C</i><span>Learn English with me!</span></div>
    <div class="cred"><div class="ed">First Edition 2027</div>
      <p><small>Author</small>Valeh Balabekov</p><p><small>Designer</small>Abdullah Ibrahim</p></div>
    <div class="copy"><div class="pubr"><img src="img/logo.png?v=20261137" alt=""><span>Academy of Bright Future</span></div>
      <p>This publication is in copyright. No reproduction of any part of the book is allowed.</p></div></div>`, { bare: true });

  // 2 · how to use this book
  add('howto', `<div class="pg-body"><div class="h-page"><small>Hello!</small>How to use this book</div>
    <p class="lead">Every letter has two pages: meet the letter on the left, play with it on the right. Every four letters end with a fun picture review!</p>
    <div class="how">${[
      ['Aa', 'Look and say', 'Meet the letter: print and cursive, big and small.'],
      ['✎', 'Trace and write', 'Trace the dotted letters, then write them yourself.'],
      ['🖍', 'Find and colour', 'Find the letter among other letters and colour it.'],
      ['◯', 'Find and circle', 'Find the letter in simple words and circle it.'],
      ['★', 'Play and review', 'Tick the right pictures and enjoy fun picture reviews!']
    ].map(([i, t, d], k) => `<div class="hw" style="--k:${RAIN[[0, 3, 5, 6, 7][k]]}"><span class="hi">${i}</span><div><b>${t}</b><p>${d}</p></div></div>`).join('')}</div>
  </div>`, { head: 'How to use this book' });

  // 3 · my alphabet map (facing How to use on p.2, preserving 2-page spread parity!)
  const PALE_U = { 1: '#FFF0EE', 2: '#E9FAF0', 3: '#EDF3FF', 4: '#F3EEFF', 5: '#FDECF5' };
  const UNITS_META = [
    { u: 1, title: 'Unit 1 · Letters A–E', tag: 'A, B, C, D, E', list: ['A', 'B', 'C', 'D', 'E'] },
    { u: 2, title: 'Unit 2 · Letters F–J', tag: 'F, G, H, I, J', list: ['F', 'G', 'H', 'I', 'J'] },
    { u: 3, title: 'Unit 3 · Letters K–O', tag: 'K, L, M, N, O', list: ['K', 'L', 'M', 'N', 'O'] },
    { u: 4, title: 'Unit 4 · Letters P–T', tag: 'P, Q, R, S, T', list: ['P', 'Q', 'R', 'S', 'T'] },
    { u: 5, title: 'Unit 5 · Letters U–Z', tag: 'U, V, W, X, Y, Z', list: ['U', 'V', 'W', 'X', 'Y', 'Z'] }
  ];
  add('map', `<div class="pg-body"><div class="h-page"><small>Book 1 · Overview</small>My Alphabet Map</div>
    <p class="amap-intro">The English alphabet has <b>26 letters</b>. Every four letters end with a fun picture review!</p>
    <div class="amap-stats">
      <div class="amap-st" style="--k:#EF4A36"><b>26</b><span>Letters A–Z</span></div>
      <div class="amap-st" style="--k:#22B26A"><b>5</b><span>Colour Units</span></div>
      <div class="amap-st" style="--k:#2D6BEF"><b>7</b><span>Fun Reviews</span></div>
    </div>
    <div class="amap-list">${UNITS_META.map((um) => `
      <div class="amap-card" style="--k:${COL[um.u]};--kp:${PALE_U[um.u]}">
        <div class="amap-top"><b>${um.title}</b><small>${um.list.length} letters</small></div>
        <div class="amap-pills">${um.list.map((L) => `<span>${L}${L.toLowerCase()}</span>`).join('')}</div>
      </div>`).join('')}
    </div>
  </div>`, { head: 'My Alphabet Map' });

  // 4 · picture alphabet on one page (left page of A–Z overview spread)
  const ROWS = [5, 4, 5, 4, 5, 3];
  let k = 0;
  const bubble = (L) => `<div class="bb u${unitOf(L)}"><span class="bl">${L}${L.toLowerCase()}</span><img src="${pic(WORDS[L][0])}" alt=""><span class="bw">${wordHTML(WORDS[L][0], L)}</span></div>`;
  add('pictures', `<div class="pg-body"><div class="h-page"><small>Look and say</small>My Picture Alphabet</div>
    <div class="honey">${ROWS.map((n) => `<div class="hr">${LET.slice(k, (k += n)).map(bubble).join('')}</div>`).join('')}</div></div>`, { head: 'My Picture Alphabet' });

  // 5 · The Alphabet Chart (Variant 2: animals holding Alphabet pencil + circled numbers 1–26 + segmented boxes, right before Letter A!)
  const IPA_MAP = {
    A: 'eɪ', B: 'biː', C: 'siː', D: 'diː', E: 'iː', F: 'ef', G: 'dʒiː', H: 'eɪtʃ', I: 'aɪ',
    J: 'dʒeɪ', K: 'keɪ', L: 'el', M: 'em', N: 'en', O: 'əʊ', P: 'piː', Q: 'kjuː', R: 'ɑː',
    S: 'es', T: 'tiː', U: 'juː', V: 'viː', W: 'dʌbljuː', X: 'eks', Y: 'waɪ', Z: 'zed'
  };
  const apCurPair = (L) => {
    const cb = CUR[L].cap.bb, lb = CUR[L].low.bb, gap = 3.6;
    const cw = (cb[2] - cb[0]) + gap + (lb[2] - lb[0]);
    const yMin = Math.min(cb[1], lb[1]) - 2, yMax = Math.max(cb[3], lb[3]) + 2;
    const vbW = cw + 4, vbH = yMax - yMin;
    const sc = Math.min(62 / vbW, 28 / vbH);
    return `<svg viewBox="${(cb[0] - 2).toFixed(1)} ${yMin.toFixed(1)} ${vbW.toFixed(1)} ${vbH.toFixed(1)}" style="width:${(vbW * sc).toFixed(1)}px;height:${(vbH * sc).toFixed(1)}px">
      ${curPath(L, 'cap', 'fill="currentColor"')}
      <g transform="translate(${(cb[2] - cb[0] + gap - lb[0]).toFixed(1)} 0)">${curPath(L, 'low', 'fill="currentColor"')}</g>
    </svg>`;
  };
  const apRow = (L, idx) => {
    const u = unitOf(L), tr = `[${IPA_MAP[L]}]`, longCls = IPA_MAP[L].length >= 6 ? ' long' : '';
    return `<div class="ap-row" style="--ac:${COL[u]};--acp:${PALE_U[u]}">
      <span class="ap-num">${idx + 1}</span>
      <div class="ap-seg">
        <div class="ap-pr">${L}${L.toLowerCase()}</div>
        <div class="ap-cu">${apCurPair(L)}</div>
        <div class="ap-ipa${longCls}">${tr}</div>
      </div>
    </div>`;
  };
  add('alphabet-chart', `<div class="pg-body ap-body">
    <div class="ap-ban"><img src="img/alphabet-pencil-banner.svg?v=20261206" alt="Alphabet"></div>
    <div class="ap-cols">
      <div class="ap-col left">${LET.slice(0, 13).map((L, i) => apRow(L, i)).join('')}</div>
      <div class="ap-col right">${LET.slice(13, 26).map((L, i) => apRow(L, 13 + i)).join('')}</div>
    </div>
  </div>`, { head: 'The Alphabet · A–Z' });

  // Review schedule: after every 4 letters (D, H, L, P, T, X) + Final Review after Z
  const REVIEWS = {
    D: { num: 1, letters: ['A', 'B', 'C', 'D'], unit: 1, build: (r, col) => [
      `<div class="pg-body">${rvBanner(1, ['A', 'B', 'C', 'D'], 'Picture review')}${rvGapBox(1, ['A', 'B', 'C', 'D'], ['dog', 'cat', 'ant', 'ball'])}${rvMissingBox(2, [['door', [0]], ['bag', [1]], ['cock', [2]], ['comb', [3]]])}</div>`,
      `<div class="pg-body">${rvUnscramble(3, [['axe', 'exa'], ['boy', 'ybo'], ['car', 'rac'], ['drum', 'umdr']], col)}${rvWriteWords(4, ['arm', 'bus', 'cup', 'doll'], col)}</div>`
    ] },
    H: { num: 2, letters: ['E', 'F', 'G', 'H'], unit: 2, build: (r, col) => [
      `<div class="pg-body">${rvBanner(2, ['E', 'F', 'G', 'H'], 'Picture review')}${rvGapBox(1, ['E', 'F', 'G', 'H'], ['hat', 'goat', 'egg', 'fish'])}${rvMissingBox(2, [['fork', [0]], ['hen', [1]], ['eagle', [2]], ['earth', [4]]])}</div>`,
      `<div class="pg-body">${rvUnscramble(3, [['ear', 'rae'], ['foot', 'tofo'], ['gift', 'tfgi'], ['head', 'dahe']], col)}${rvWriteWords(4, ['eye', 'fox', 'girl', 'hand'], col)}</div>`
    ] },
    L: { num: 3, letters: ['I', 'J', 'K', 'L'], unit: 3, build: (r, col) => [
      `<div class="pg-body">${rvBanner(3, ['I', 'J', 'K', 'L'], 'Picture review')}${rvGapBox(1, ['I', 'J', 'K', 'L'], ['lion', 'kite', 'igloo', 'jam'])}${rvMissingBox(2, [['jug', [0]], ['kid', [1]], ['island', [2]], ['ink', [2]]])}</div>`,
      `<div class="pg-body">${rvUnscramble(3, [['iron', 'nori'], ['jet', 'tej'], ['king', 'gnik'], ['leaf', 'fale']], col)}${rvWriteWords(4, ['ice', 'jar', 'key', 'leg'], col)}</div>`
    ] },
    P: { num: 4, letters: ['M', 'N', 'O', 'P'], unit: 4, build: (r, col) => [
      `<div class="pg-body">${rvBanner(4, ['M', 'N', 'O', 'P'], 'Picture review')}${rvGapBox(1, ['M', 'N', 'O', 'P'], ['pig', 'owl', 'moon', 'nest'])}${rvMissingBox(2, [['mouse', [0]], ['nose', [1]], ['pink', [2]], ['map', [2]]])}</div>`,
      `<div class="pg-body">${rvUnscramble(3, [['mop', 'pom'], ['nail', 'lian'], ['one', 'eno'], ['pan', 'apn']], col)}${rvWriteWords(4, ['man', 'nine', 'ox', 'pen'], col)}</div>`
    ] },
    T: { num: 5, letters: ['Q', 'R', 'S', 'T'], unit: 4, build: (r, col) => [
      `<div class="pg-body">${rvBanner(5, ['Q', 'R', 'S', 'T'], 'Picture review')}${rvGapBox(1, ['Q', 'R', 'S', 'T'], ['tree', 'sun', 'queen', 'ring'])}${rvMissingBox(2, [['quiz', [0]], ['train', [1]], ['desk', [2]], ['gift', [3]]])}</div>`,
      `<div class="pg-body">${rvUnscramble(3, [['quiet', 'tiqeu'], ['rain', 'nair'], ['six', 'xsi'], ['two', 'owt']], col)}${rvWriteWords(4, ['quilt', 'red', 'star', 'ten'], col)}</div>`
    ] },
    X: { num: 6, letters: ['U', 'V', 'W', 'X'], unit: 5, build: (r, col) => [
      `<div class="pg-body">${rvBanner(6, ['U', 'V', 'W', 'X'], 'Picture review')}${rvGapBox(1, ['U', 'V', 'W', 'X'], [['fox', 'x'], 'web', 'umbrella', 'van'])}${rvMissingBox(2, [['wind', [0]], ['cup', [1]], ['five', [2]], ['mix', [2]]])}</div>`,
      `<div class="pg-body">${rvUnscramble(3, [['urn', 'nru'], ['vest', 'tsev'], ['wave', 'vawe'], ['fix', 'xif']], col)}${rvWriteWords(4, ['up', 'vase', 'wall', 'box'], col)}</div>`
    ] },
    Z: { num: 7, letters: ['Y', 'Z'], unit: 5, title: 'Final review · Y–Z & A–Z', build: (r) => [
      `<div class="pg-body">${rvBanner(7, ['Y', 'Z'], 'A–Z review')}${rvGapBox(1, ['Y', 'Z', 'A', 'S'], ['sun', 'apple', 'zebra', 'yak'])}${rvMissingAZ(2)}</div>`,
      `<div class="pg-body">${rvBoardGame(3)}</div>`
    ] }
  };

  // Helper: mathematically center a Fredoka vector glyph inside a 36×36 circle
  const circleGlyph = (ch) => {
    const pr = PRT && PRT[ch];
    if (!pr) return ch;
    const s = 0.21;
    const cx = (pr.bb[0] + pr.bb[2]) / 2, cy = (pr.bb[1] + pr.bb[3]) / 2;
    const tx = 18 - cx * s, ty = 18 - cy * s;
    return `<svg class="cw-svg" viewBox="0 0 36 36" aria-label="${ch}"><g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${s})"><path d="${pr.d}" fill="currentColor"/></g></svg>`;
  };
  const fillHalf = (it) => {
    const n = Math.max(4, Math.min(7, Math.floor(315 / itemAdv(it))));
    return [it, ...Array(n - 1).fill({ ...it, trace: 1 })];
  };

  // Task 2 row 5 (C–Z): teacher's cumulative-letter cursive words to trace by dots
  const T2_WORD = {
    C: ['cab'], D: ['bad'], E: ['bed'], F: ['face', 'fade'], G: ['bag', 'age'],
    H: ['head', 'beach'], I: ['hide', 'idea'], J: ['jab'], K: ['cake', 'bike'],
    L: ['child', 'like'], M: ['make', 'game'], N: ['name', 'nine'], O: ['old', 'dog'],
    P: ['page', 'gap'], Q: ['quick', 'queen'], R: ['bird', 'bread'], S: ['soap', 'kiss'],
    T: ['team', 'train'], U: ['cup', 'umbrella'], V: ['vase', 'live'], W: ['wolf', 'now'],
    X: ['fox', 'box'], Y: ['boy', 'yellow'], Z: ['lazy', 'zoo']
  };

  // Filled Task 1 (pictures) & Task 4 (circle words) data; letters not listed render empty templates
  const T1_DATA = {
    A: [
      { n: 1, w: 'animal', ok: 1 }, { n: 2, w: 'axe', ok: 1 }, { n: 3, w: 'arm', ok: 1 },
      { n: 4, w: 'angel', ok: 1 }, { center: 1 }, { n: 5, w: 'ant', ok: 1 },
      { n: 6, w: 'apricot', ok: 1 }, { n: 7, w: 'afraid', ok: 1 }, { n: 8, w: 'angry', ok: 1 }
    ],
    B: [
      { n: 1, w: 'black', ok: 1 }, { n: 2, w: 'brown', ok: 1 }, { n: 3, w: 'blue', ok: 1 },
      { n: 4, w: 'boy', ok: 1 }, { center: 1 }, { n: 5, w: 'brow', ok: 1 },
      { n: 6, w: 'bag', ok: 1 }, { n: 7, w: 'book', ok: 1 }, { n: 8, w: 'bus', ok: 1 }
    ],
    C: [
      { n: 1, w: 'cat', ok: 1 }, { n: 2, w: 'cow', ok: 1 }, { n: 3, w: 'cock', ok: 1 },
      { n: 4, w: 'cup', ok: 1 }, { center: 1 }, { n: 5, w: 'comb', ok: 1 },
      { n: 6, w: 'cheek', ok: 1 }, { n: 7, w: 'colour', ok: 1 }, { n: 8, w: 'car', ok: 1 }
    ],
    D: [
      { n: 1, w: 'doctor', ok: 1 }, { n: 2, w: 'driver', ok: 1 }, { n: 3, w: 'dress', ok: 1 },
      { n: 4, w: 'doll', ok: 1 }, { center: 1 }, { n: 5, w: 'dog', ok: 1 },
      { n: 6, w: 'door', ok: 1 }, { n: 7, w: 'desk', ok: 1 }, { n: 8, w: 'drum', ok: 1 }
    ],
    E: [
      { n: 1, w: 'eye', ok: 1 }, { n: 2, w: 'ear', ok: 1 }, { n: 3, w: 'egg', ok: 1 },
      { n: 4, w: 'eight', ok: 1 }, { center: 1 }, { n: 5, w: 'elephant', ok: 1 },
      { n: 6, w: 'eagle', ok: 1 }, { n: 7, w: 'earth', ok: 1 }, { n: 8, w: 'eraser', ok: 1 }
    ],
    F: [
      { n: 1, w: 'four', ok: 1 }, { n: 2, w: 'five', ok: 1 }, { n: 3, w: 'family', ok: 1 },
      { n: 4, w: 'finger', ok: 1 }, { center: 1 }, { n: 5, w: 'foot', ok: 1 },
      { n: 6, w: 'fox', ok: 1 }, { n: 7, w: 'fork', ok: 1 }, { n: 8, w: 'fireworks', ok: 1 }
    ],
    G: [
      { n: 1, w: 'girl', ok: 1 }, { n: 2, w: 'grey', ok: 1 }, { n: 3, w: 'green', ok: 1 },
      { n: 4, w: 'giraffe', ok: 1 }, { center: 1 }, { n: 5, w: 'garden', ok: 1 },
      { n: 6, w: 'guitar', ok: 1 }, { n: 7, w: 'glass', ok: 1 }, { n: 8, w: 'gift', ok: 1 }
    ],
    H: [
      { n: 1, w: 'head', ok: 1 }, { n: 2, w: 'hair', ok: 1, q: 4 }, { n: 3, w: 'hand', ok: 1 },
      { n: 4, w: 'horse', ok: 1 }, { center: 1 }, { n: 5, w: 'hen', ok: 1 },
      { n: 6, w: 'harbour', ok: 1 }, { n: 7, w: 'holiday', ok: 1 }, { n: 8, w: 'hammer', ok: 1 }
    ],
    I: [
      { n: 1, w: 'ink', ok: 1 }, { n: 2, w: 'injection', ok: 1 }, { n: 3, w: 'iron', ok: 1 },
      { n: 4, w: 'island', ok: 1 }, { center: 1 }, { n: 5, w: 'ice cream', ok: 1 },
      { n: 6, w: 'ice', ok: 1 }, { n: 7, w: 'infant', ok: 1 }, { n: 8, w: 'insect', ok: 1 }
    ],
    J: [
      { n: 1, w: 'jeans', ok: 1 }, { n: 2, w: 'jacket', ok: 1 }, { n: 3, w: 'jet', ok: 1 },
      { n: 4, w: 'jug', ok: 1 }, { center: 1 }, { n: 5, w: 'jar', ok: 1 },
      { n: 6, w: 'juice', ok: 1 }, { n: 7, w: 'jam', ok: 1 }, { n: 8, w: 'joker', ok: 1 }
    ],
    K: [
      { n: 1, w: 'kid', ok: 1 }, { n: 2, w: 'king', ok: 1 }, { n: 3, w: 'kitten', ok: 1 },
      { n: 4, w: 'kite', ok: 1 }, { center: 1 }, { n: 5, w: 'key', ok: 1 },
      { n: 6, w: 'knife', ok: 1 }, { n: 7, w: 'kettle', ok: 1 }, { n: 8, w: 'knee', ok: 1 }
    ],
    L: [
      { n: 1, w: 'lash', ok: 1 }, { n: 2, w: 'lip', ok: 1 }, { n: 3, w: 'leg', ok: 1 },
      { n: 4, w: 'lamp', ok: 1 }, { center: 1 }, { n: 5, w: 'ladder', ok: 1 },
      { n: 6, w: 'leaf', ok: 1 }, { n: 7, w: 'lemon', ok: 1 }, { n: 8, w: 'lion', ok: 1 }
    ],
    M: [
      { n: 1, w: 'man', ok: 1 }, { n: 2, w: 'mouth', ok: 1 }, { n: 3, w: 'mouse', ok: 1 },
      { n: 4, w: 'mop', ok: 1 }, { center: 1 }, { n: 5, w: 'mirror', ok: 1 },
      { n: 6, w: 'moon', ok: 1 }, { n: 7, w: 'map', ok: 1 }, { n: 8, w: 'money', ok: 1 }
    ],
    N: [
      { n: 1, w: 'neck', ok: 1 }, { n: 2, w: 'nose', ok: 1 }, { n: 3, w: 'nail', ok: 1 },
      { n: 4, w: 'nest', ok: 1 }, { center: 1 }, { n: 5, w: 'nature', ok: 1 },
      { n: 6, w: 'nine', ok: 1 }, { n: 7, w: 'needle', ok: 1 }, { n: 8, w: 'nurse', ok: 1 }
    ],
    O: [
      { n: 1, w: 'one', ok: 1 }, { n: 2, w: 'orange-colour', ok: 1 }, { n: 3, w: 'orange', ok: 1 },
      { n: 4, w: 'oil', ok: 1 }, { center: 1 }, { n: 5, w: 'oven', ok: 1 },
      { n: 6, w: 'omelette', ok: 1 }, { n: 7, w: 'onion', ok: 1 }, { n: 8, w: 'ox', ok: 1 }
    ],
    P: [
      { n: 1, w: 'purple', ok: 1 }, { n: 2, w: 'pink', ok: 1 }, { n: 3, w: 'picture', ok: 1 },
      { n: 4, w: 'pan', ok: 1 }, { center: 1 }, { n: 5, w: 'plate', ok: 1 },
      { n: 6, w: 'pen', ok: 1 }, { n: 7, w: 'piano', ok: 1 }, { n: 8, w: 'pillow', ok: 1 }
    ],
    Q: [
      { n: 1, w: 'queen', ok: 1 }, { n: 2, w: 'queue', ok: 1 }, { n: 3, w: 'question', ok: 1 },
      { n: 4, w: 'quiz', ok: 1 }, { center: 1 }, { n: 5, w: 'quilt', ok: 1 },
      { n: 6, w: 'quince', ok: 1 }, { n: 7, w: 'quick', ok: 1 }, { n: 8, w: 'quiet', ok: 1 }
    ],
    R: [
      { n: 1, w: 'rain', ok: 1 }, { n: 2, w: 'rainbow', ok: 1 }, { n: 3, w: 'river', ok: 1 },
      { n: 4, w: 'rubber', ok: 1 }, { center: 1 }, { n: 5, w: 'ruler', ok: 1 },
      { n: 6, w: 'red', ok: 1 }, { n: 7, w: 'road', ok: 1 }, { n: 8, w: 'ring', ok: 1 }
    ],
    S: [
      { n: 1, w: 'six', ok: 1 }, { n: 2, w: 'seven', ok: 1 }, { n: 3, w: 'sky', ok: 1 },
      { n: 4, w: 'sun', ok: 1 }, { center: 1 }, { n: 5, w: 'star', ok: 1 },
      { n: 6, w: 'snow', ok: 1 }, { n: 7, w: 'soap', ok: 1 }, { n: 8, w: 'sofa', ok: 1 }
    ],
    T: [
      { n: 1, w: 'two', ok: 1 }, { n: 2, w: 'three', ok: 1 }, { n: 3, w: 'ten', ok: 1 },
      { n: 4, w: 'tooth', ok: 1 }, { center: 1 }, { n: 5, w: 'tongue', ok: 1 },
      { n: 6, w: 'tiger', ok: 1 }, { n: 7, w: 'towel', ok: 1 }, { n: 8, w: 'train', ok: 1 }
    ],
    U: [
      { n: 1, w: 'uniform', ok: 1 }, { n: 2, w: 'university', ok: 1 }, { n: 3, w: 'umbrella', ok: 1 },
      { n: 4, w: 'ugly', ok: 1 }, { center: 1 }, { n: 5, w: 'under', ok: 1 },
      { n: 6, w: 'utensils', ok: 1 }, { n: 7, w: 'up', ok: 1 }, { n: 8, w: 'urn', ok: 1 }
    ],
    V: [
      { n: 1, w: 'violin', ok: 1 }, { n: 2, w: 'vase', ok: 1 }, { n: 3, w: 'vest', ok: 1 },
      { n: 4, w: 'vegetable', ok: 1 }, { center: 1 }, { n: 5, w: 'van', ok: 1 },
      { n: 6, w: 'violet', ok: 1 }, { n: 7, w: 'village', ok: 1 }, { n: 8, w: 'volcano', ok: 1 }
    ],
    W: [
      { n: 1, w: 'wind', ok: 1 }, { n: 2, w: 'water', ok: 1 }, { n: 3, w: 'wave', ok: 1 },
      { n: 4, w: 'window', ok: 1 }, { center: 1 }, { n: 5, w: 'wall', ok: 1 },
      { n: 6, w: 'woman', ok: 1 }, { n: 7, w: 'white', ok: 1 }, { n: 8, w: 'watch', ok: 1 }
    ],
    X: [
      { n: 1, w: 'mix', ok: 1 }, { n: 2, w: 'x-ray', ok: 1 }, { n: 3, w: 'fox', ok: 1 },
      { n: 4, w: 'box', ok: 1 }, { center: 1 }, { n: 5, w: 'axe', ok: 1 },
      { n: 6, w: 'six', ok: 1 }, { n: 7, w: 'xylophone', ok: 1 }, { n: 8, w: 'fix', ok: 1 }
    ],
    Y: [
      { n: 1, w: 'yacht', ok: 1 }, { n: 2, w: 'yard', ok: 1 }, { n: 3, w: 'yellow', ok: 1 },
      { n: 4, w: 'year', ok: 1 }, { center: 1 }, { n: 5, w: 'yawn', ok: 1 },
      { n: 6, w: 'yolk', ok: 1 }, { n: 7, w: 'yarn', ok: 1 }, { n: 8, w: 'yummy', ok: 1 }
    ],
    Z: [
      { n: 1, w: 'zoo', ok: 1 }, { n: 2, w: 'zebra', ok: 1 }, { n: 3, w: 'zero', ok: 1 },
      { n: 4, w: 'zipper', ok: 1 }, { center: 1 }, { n: 5, w: 'zodiac', ok: 1 },
      { n: 6, w: 'zany', ok: 1 }, { n: 7, w: 'zigzag', ok: 1 }, { n: 8, w: 'zeppelin', ok: 1 }
    ]
  };
  const T4_DATA = {
    A: ['age', 'August', 'April', 'name', 'face', 'tea', 'sea', 'banana'],
    B: ['baby', 'Baku', 'brother', 'hobby', 'rabbit', 'table', 'comb', 'thumb'],
    C: ['can', 'child', 'cloud', 'bicycle', 'clock', 'music', 'magic', 'topic'],
    D: ['December', 'day', 'daughter', 'soldier', 'study', 'world', 'friend', 'old'],
    E: ['Evening', 'engineer', 'enjoy', 'dream', 'feel', 'clever', 'care', 'cake'],
    F: ['February', 'Friday', 'father', 'before', 'after', 'leaf', 'scarf', 'wolf'],
    G: ['goodbye', 'grow', 'grade', 'language', 'night', 'morning', 'spring', 'fog'],
    H: ['Hello', 'have', 'hate', 'chess', 'chicken', 'weather', 'month', 'wash'],
    I: ['ill', 'idea', 'invite', 'milk', 'paint', 'city', 'ski', 'taxi'],
    J: ['January', 'June', 'July', 'job', 'joy', 'joke', 'pyjamas', 'subject'],
    K: ['keep', 'know', 'skill', 'take', 'like', 'drink', 'speak', 'bark'],
    L: ['live', 'love', 'learn', 'class', 'play', 'balloon', 'call', 'pencil'],
    M: ['March', 'Monday', 'May', 'mother', 'summer', 'autumn', 'swim', 'team'],
    N: ['name', 'night', 'nine', 'November', 'next', 'noon', 'nature'],
    O: ['October', 'form', 'frost', 'good', 'soon', 'too', 'school', 'food'],
    P: ['parent', 'pet', 'person', 'happy', 'sport', 'jump', 'sleep', 'cap'],
    Q: ['queen', 'quick', 'quiet', 'square', 'squeeze', 'liquid', 'squash', 'squad'],
    R: ['rest', 'relax', 'remember', 'army', 'art', 'draw', 'drive', 'water'],
    S: ['Saturday', 'Sunday', 'September', 'son', 'sister', 'season', 'kiss', 'miss'],
    T: ['Tuesday', 'Thursday', 'teacher', 'letter', 'let', 'habit', 'winter', 'meet'],
    U: ['uncle', 'aunt', 'unique', 'fun', 'luck', 'hug', 'flu', 'you'],
    V: ['vacation', 'village', 'movie', 'give', 'oven', 'cave', 'wave', 'stove'],
    W: ['Wednesday', 'work', 'week', 'want', 'blow', 'new', 'tower', 'awake'],
    X: ['mix', 'fix', 'next', 'text', 'exit', 'box', 'ox', 'xerox'],
    Y: ['year', 'young', 'yawn', 'yesterday', 'gym', 'style', 'fly', 'cry'],
    Z: ['freeze', 'lazy', 'puzzle', 'prize', 'crazy', 'cozy', 'lizard', 'pizza']
  };

  // letter spreads + interleaved reviews
  LET.forEach((L, li) => {
    const u = unitOf(L), c = COL[u], l = L.toLowerCase();
    const r = seedRnd(li * 131 + 7);
    const main = WORDS[L][0];
    const wide = (L === 'M' || L === 'W');

    // Cursive pair SVG (cap + low on shared baseline, fitted cleanly inside 130×82 box)
    const cb = CUR[L].cap.bb, lb = CUR[L].low.bb, gapC = 4.5;
    const cwTot = (cb[2] - cb[0]) + gapC + (lb[2] - lb[0]);
    const yMin = Math.min(cb[1], lb[1]) - 2, yMax = Math.max(cb[3], lb[3]) + 2;
    const vbW = cwTot + 4, vbH = yMax - yMin;
    const curScale = Math.min(130 / vbW, 82 / vbH);
    const curPairSVG = `<svg class="la-cur-svg" viewBox="${(cb[0] - 2).toFixed(1)} ${yMin.toFixed(1)} ${vbW.toFixed(1)} ${vbH.toFixed(1)}" style="width:${(vbW * curScale).toFixed(1)}px;height:${(vbH * curScale).toFixed(1)}px">
      ${curPath(L, 'cap', 'fill="currentColor"')}
      <g transform="translate(${(cb[2] - cb[0] + gapC - lb[0]).toFixed(1)} 0)">${curPath(L, 'low', 'fill="currentColor"')}</g>
    </svg>`;

    // ---- Page 1 (left): Header (Print + Cursive + Main picture) + Task 1 (3×3 picture cards with gap word; template-only if not in T1_DATA)
    const gapWordHTML = (w) => {
      const label = w === 'orange-colour' ? 'orange' : w;
      const idx = label.toLowerCase().indexOf(l);
      const pos = idx >= 0 ? idx : 0;
      const cls = label.length >= 10 ? ' la-w-xs' : label.length >= 8 ? ' la-w-sm' : '';
      return `<div class="la-w${cls}">${label.slice(0, pos)}<span class="la-gap"><b>${label[pos]}</b></span>${label.slice(pos + 1)}</div>`;
    };
    const gridItems = T1_DATA[L] || [
      { n: 1 }, { n: 2 }, { n: 3 },
      { n: 4 }, { center: 1 }, { n: 5 },
      { n: 6 }, { n: 7 }, { n: 8 }
    ];
    const gridHTML = gridItems.map((it) => {
      if (it.center) return `<div class="la-cell la-mid${wide ? ' wide' : ''}"><span>${L}${l}</span></div>`;
      if (it.w) return `<div class="la-cell${it.ok ? ' ok' : ''}"><span class="la-cir">${it.n}</span><img src="${pic(it.w)}${it.q ? '&q=' + it.q : ''}" alt="">${gapWordHTML(it.w)}</div>`;
      return `<div class="la-cell la-empty"><span class="la-cir">${it.n}</span></div>`;
    }).join('');

    const left = `<div class="pg-body la-p1">
      <div class="la-head">
        <div class="la-print${wide ? ' wide' : ''}"><div class="la-let"><span>${L}</span><span>${l}</span></div><small>Print</small></div>
        <div class="la-cur">${curPairSVG}<small>Cursive</small></div>
        <div class="la-pic"><img src="${pic(main)}" alt=""><div class="lb-w">${wordHTML(main, L)}</div></div>
      </div>
      ${exH(1, `Fill in the gap with "${hl(l)}".`)}
      <div class="la-grid">${gridHTML}</div>
    </div>`;

    // ---- Page 2 (right): Task 2 (writing block + cursive word) + Task 3 (3×8 tumbled toy blocks: find & colour, 9 non-adjacent targets) + Task 4 (circle words; template-only if not in T4_DATA)
    const pool = LET.filter((x) => x !== L);
    const colsA = 8, rowsA = 3, totalA = colsA * rowsA, nTgtA = 9;
    const targetPos = new Set();
    for (let tries = 0; tries < 200 && targetPos.size < nTgtA; tries++) {
      targetPos.clear();
      const order = shuf([...Array(totalA).keys()], r);
      for (const idx of order) {
        if (targetPos.size >= nTgtA) break;
        const rr = Math.floor(idx / colsA), cc = idx % colsA;
        const adj = [
          cc > 0 ? idx - 1 : -1, cc < colsA - 1 ? idx + 1 : -1,
          rr > 0 ? idx - colsA : -1, rr < rowsA - 1 ? idx + colsA : -1
        ];
        if (!adj.some((n) => targetPos.has(n))) targetPos.add(idx);
      }
    }
    const tgtChars = shuf([L, L, L, L, L, l, l, l, l], r);
    let ti = 0;
    const cellsA = [...Array(totalA).keys()].map((idx) => {
      if (targetPos.has(idx)) return { ch: tgtChars[ti++], t: 1 };
      const x = pool[(r() * pool.length) | 0];
      return { ch: r() < .5 ? x : x.toLowerCase(), t: 0 };
    });
    const t2Word = T2_WORD[L];
    const cwMany = (T4_DATA[L] || []).length > 10;
    // soft toy blocks, tumbled in different directions with free space around: coloured frame, pale face, white outlined letter to colour
    const nT4 = (T4_DATA[L] || []).length;
    const cubeA = nT4 > 18 ? 36 : cwMany ? 39 : 41, rowStepA = nT4 > 18 ? 51 : cwMany ? 56 : 60, scatHA = rowsA * rowStepA + 8, cwA = 504 / colsA;
    const scatA = cellsA.map((it, i) => {
      const row = Math.floor(i / colsA), col = i % colsA, q = cubeA, h = q / 2, pr = PRT[it.ch], s = q * .0083, f = (v) => v.toFixed(1);
      const cx = 8 + (col + .5) * cwA + (r() - .5) * 8, cy = 3 + (row + .5) * rowStepA + (r() - .5) * (nT4 > 18 ? 3 : 6);
      const rot = ((r() < .5 ? -1 : 1) * (5 + r() * 14)).toFixed(1), k = RAIN[(i * 3 + row * 2) % 8];
      const tx = -(pr.bb[0] + pr.bb[2]) / 2 * s, ty = -(pr.bb[1] + pr.bb[3]) / 2 * s;
      return `<g class="cube" style="--k:${k}" transform="translate(${f(cx)} ${f(cy)}) rotate(${rot})">
        <rect class="cb-low" x="${-h}" y="${-h + 3.2}" width="${q}" height="${q}" rx="10"/><rect class="cb-box" x="${-h}" y="${-h}" width="${q}" height="${q}" rx="10"/>
        <rect class="cb-face" x="${-h + 4}" y="${-h + 4}" width="${q - 8}" height="${q - 8}" rx="7"/><path class="cb-shine" d="M${-h + 8} ${-h + 2.1} H${h - 14}"/>
        <path class="sc${it.t ? ' tg' : ''}" transform="translate(${f(tx)} ${f(ty)}) scale(${s.toFixed(4)})" style="stroke-width:${(1.3 / s).toFixed(2)}" d="${pr.d}"/></g>`;
    }).join('');

    const circleWords = T4_DATA[L] || [];
    const cwCount = circleWords.length;
    const cwGridCls = cwCount > 18 ? ' cw-c3 cw-r8' : cwCount > 10 ? ' cw-c3' : cwCount > 8 ? ' cw-r5' : cwCount > 6 ? ' cw-r4' : '';
    const cwordsHTML = cwCount > 0
      ? circleWords.map((w) => {
          const szCls = w.length >= 9 ? ' cw-xxs' : w.length >= 8 ? ' cw-xs' : w.length >= 7 ? ' cw-sm' : '';
          return `<div class="cw-card${szCls}">${[...w].map((ch) =>
            `<span class="cw-cir${ch.toUpperCase() === L ? ' tg' : ''}">${circleGlyph(ch)}</span>`
          ).join('')}</div>`;
        }).join('')
      : Array.from({ length: 6 }, () => `<div class="cw-card cw-empty">${'<span class="cw-cir"></span>'.repeat(4)}</div>`).join('');

    const rowOpts = t2Word ? { psize: 44 } : {};
    const wordRowHTML = t2Word ? writeCurWordRow(t2Word, c) : '';
    const right = `<div class="pg-body la-p2${t2Word ? ' has-w5' : ''}">
      ${exH(2, `Trace and write ${hl(L)} and ${hl(l)}.`)}
      <div class="wr-card wr-single">
        ${writeRow(fillHalf({ t: 'print', ch: L }), c, rowOpts)}
        ${writeRow(fillHalf({ t: 'print', ch: l }), c, rowOpts)}
        ${writeRow(fillHalf({ t: 'cur', ch: L, kind: 'cap' }), c)}
        ${writeRow(fillHalf({ t: 'cur', ch: l, kind: 'low' }), c)}
        ${wordRowHTML}
      </div>
      ${exH(3, `Find and colour the letters ${hl(L)} and ${hl(l)}.`)}
      <svg class="scatter scatter-a" viewBox="0 0 520 ${scatHA}">${scatA}</svg>
      ${exH(4, `Find and colour the circles with ${hl(L)} and ${hl(l)}.`)}
      <div class="cwords${cwGridCls}">${cwordsHTML}</div>
    </div>`;

    add('L' + L, left, { unit: u, head: `Letter ${L} ${l}`, letter: L });
    add('L' + L + '2', right, { unit: u, head: `Letter ${L} ${l}`, letter: L });

    // Insert 2-page Review spread after every 4 letters (and Final Review after Z)
    if (REVIEWS[L]) {
      const rv = REVIEWS[L];
      const rr = seedRnd(rv.num * 997 + 23);
      const [rvL, rvR] = rv.build(rr, COL[rv.unit]);
      const head = rv.title || `Review ${rv.num} · ${rv.letters[0]}–${rv.letters[rv.letters.length - 1]}`;
      add('R' + rv.num, rvL, { unit: rv.unit, head, review: rv.num });
      add('R' + rv.num + '2', rvR, { unit: rv.unit, head, review: rv.num });
    }
  });

  // Body parts spread (teacher Valeh, 24 Dec; the look-and-say page was removed on request): left = his "eye" task (_ee _ook _atch _ry), right = task 2
  // task 2 from the teacher's second sketch: two letters swapped, children write the word correctly (his spellings kept)
  const MIXW = [['ear', [['hera', 'hear'], ['lisnet', 'listen']]], ['nose', [['sllem', 'smell'], ['breahte', 'breathe']]]];
  const EYE = ['see', 'look', 'watch', 'cry'], EYE_MIX = [2, 0, 3, 1], EYE_BALL = ['#EF4A36', '#22B26A', '#2D6BEF', '#F5A300'];
  // task 2 (Valeh, 24 Dec 18:27 sketch + voice note): draw an arrow from the body part to the word; right column in his order
  const MATCH_L = ['eye', 'ear', 'mouth', 'lip'], MATCH_R = ['hear', 'kiss', 'see', 'eat'], MATCH_OK = { eye: 'see', ear: 'hear', mouth: 'eat', lip: 'kiss' };
  add('body', `<div class="pg-body">${exH(1, 'Find the missing letter in the circle. Write it. Colour the star.')}
    <div class="mb-eye"><div class="mb-bp"><div class="mb-h"><span class="pic"><img src="${pic('eye')}" alt=""></span><b>eye</b></div>
      <div class="mb-x">${EYE.map((w) => `<div class="q"><span class="slot"><span class="ans">${w[0]}</span></span>${w.slice(1)}</div>`).join('')}
        <div class="mb-c">${EYE_MIX.map((j, k) => `<span style="background:${EYE_BALL[k]}">${EYE[j][0]}</span>`).join('')}</div></div>
      <svg class="mb-star" viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z"/></svg></div></div>
    ${exH(2, 'Draw an arrow from the body part to the word.')}
    <div class="mb-match"><div class="mm-col">${MATCH_L.map((w) => `<div class="mm-l"><img src="${pic(w)}" alt=""><b>${w}</b><i></i></div>`).join('')}</div>
      <svg class="mm-ans" viewBox="0 0 100 232" preserveAspectRatio="none">${MATCH_L.map((w, i) => { const j = MATCH_R.indexOf(MATCH_OK[w]); return `<line x1="2" y1="${26 + 60 * i}" x2="98" y2="${26 + 60 * j}"/>`; }).join('')}</svg>
      <div class="mm-col">${MATCH_R.map((w) => `<div class="mm-r"><i></i>${w}</div>`).join('')}</div></div></div>`,
    { head: 'Body parts' });
  // task 4 (Valeh, 24 Dec 18:58 sketch + voice note): hand or leg? small action picture in each row, children write the word from the bank
  const HL = [['hand', ['take', 'put', 'hold']], ['leg', ['go', 'run', 'stand']]], HL_BANK = ['take', 'go', 'put', 'run', 'hold', 'stand'];
  add('body2', `<div class="pg-body">
    ${exH(3, 'Two letters are mixed up. Write the words correctly.')}
    <div class="mb-mix">${MIXW.map(([part, rows], i) => `<div class="mb-mr" style="--k:${['#22B26A', '#2D6BEF'][i]};--kp:${['#E3F7EA', '#E4EDFF'][i]}">
      <div class="mb-part"><img src="${pic(part)}" alt=""><b>${part}</b></div>
      <div class="mb-lines">${rows.map(([mx, ok]) => `<div class="mb-l"><span class="mx">${mx}</span><span class="ar">→</span><span class="wl"><span class="ans">${ok}</span></span></div>`).join('')}</div></div>`).join('')}</div>

    ${exH(4, 'Hand or leg? Look at the picture. Write the word.')}
    <div class="mb-hl"><div class="hl-t">${HL.map(([part, ws], i) => `<div class="hl-g" style="--k:${['#2D6BEF', '#EF4A36'][i]};--kp:${['#E4EDFF', '#FFE9E5'][i]}">
      <div class="hl-p"><img src="${pic(part)}" alt=""><b>${part}</b></div>
      <div class="hl-rows">${ws.map((w) => `<div class="hl-r"><img src="${pic(w)}" alt=""><span class="wl"><span class="ans">${w}</span></span></div>`).join('')}</div></div>`).join('')}</div>
      <div class="hl-bank">${HL_BANK.map((w) => `<span>${w}</span>`).join('')}</div></div>
  </div>`,
    { head: 'Body parts' });

  // Let's meet (teacher's 2-page sketch, 25 Dec): short A/B dialogues; children tick an answer or write their own in the empty box
  const LM_L = [
    [['A', 'Hello! Let’s meet. I am ___.', ['John', 'Ted', '']], ['A', 'What is your name?'], ['B', 'Hello! My name is ___.', ['John', 'Ted', '']], ['A', 'Nice to meet you!'], ['B', 'Nice to meet you too!']],
    [['A', 'How old are you?'], ['B', 'I am ___.', ['four', 'five', 'six']]],
    [['A', 'Where are you from?'], ['B', 'I am from ___.', ['England', 'Azerbaijan', 'America']]],
    [['A', 'Where do you live?'], ['B', 'I live in ___.', ['London', 'Baku', 'Washington']]]];
  const LM_R = [
    [['A', 'What do you do?'], ['B', 'I am a ___.', ['student', 'preschooler', 'pupil']]],
    [['A', 'Where do you study?'], ['B', 'I study at ___.', ['college', 'school', 'university']]],
    [['A', 'What do you want to be?'], ['B', 'When I grow up, I want to be a ___.', ['pilot', 'policeman', 'doctor', 'teacher', 'engineer', '']]],
    [['A', 'What is your favourite colour?'], ['B', 'My favourite colour is ___.', ['red', 'blue', 'green', 'yellow', 'pink', '']]],
    [['A', 'What is your hobby?'], ['B', 'I like ___.', ['painting', 'dancing', 'singing']]]];
  const LM_COL = { red: '#EF4A36', blue: '#2D6BEF', green: '#22B26A', yellow: '#F5B700', pink: '#E2408A' };
  const LM_NAMES = ['John', 'Ted'];   // names stay tick boxes; every other option is a dotted word to trace
  // dotted single-line word (same MONO strokes as the trace rows), stroke = currentColor
  const dotWord = (w, sz = 22) => {
    const s = sz / 100, asc = sz * .74, H = asc + sz * .25 + 2; let x = 1, g = '';
    for (const ch of w) {
      const mono = MONO[ch], pr = PRT[ch];
      if (mono && pr) g += `<g transform="translate(${(x - Math.min(0, pr.bb[0] * s)).toFixed(1)} ${asc.toFixed(1)}) scale(${s.toFixed(4)})"><path d="${mono.d}" fill="none" stroke="currentColor" stroke-width="${(1.7 / s).toFixed(2)}" stroke-dasharray="${(1.1 / s).toFixed(2)} ${(2.7 / s).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>${mono.dot ? `<circle cx="${mono.dot[0]}" cy="${mono.dot[1]}" r="${(1.5 / s).toFixed(2)}" fill="currentColor"/>` : ''}</g>`;
      x += ch === ' ' ? sz * .32 : (window.ABC_FADV[ch] || .5) * sz + sz * .07;
    }
    return `<svg class="dw" width="${(x + 1).toFixed(0)}" height="${H.toFixed(0)}" viewBox="0 0 ${(x + 1).toFixed(1)} ${H.toFixed(1)}"><line x1="0" x2="${x.toFixed(1)}" y1="${asc.toFixed(1)}" y2="${asc.toFixed(1)}" class="bl"/>${g}</svg>`;
  };
  const lmCard = (lines, n, sz) => `<div class="lm-card" style="--k:${RAIN[(n * 3) % 8]}"><span class="lm-n">${n}</span>${lines.map(([who, tx, opts], i) => `
    <div class="lm-ln ${who === 'A' ? 'a' : 'b'}${i && lines[i - 1][0] === who ? ' same' : ''}"><span class="av"><img src="${pic(who === 'A' ? 'girl' : 'boy')}" alt=""><i>${who}</i></span><span class="tx">${tx.replace('___', '<span class="bl"></span>')}</span></div>${opts ? `
    <div class="lm-ch">${opts.map((o) => !o ? '<span class="c e"><i></i><u></u></span>' : LM_NAMES.includes(o) ? `<span class="c"><i></i>${o}</span>` : `<span class="c d">${LM_COL[o] ? `<b style="background:${LM_COL[o]}"></b>` : ''}${dotWord(o, sz)}</span>`).join('')}</div>` : ''}`).join('')}</div>`;
  add('meet', `<div class="pg-body">${exH(1, 'Let’s meet! Read with a friend. Choose your answer and trace it.')}
    <div class="lm-list">${LM_L.map((d, i) => lmCard(d, i + 1, 31)).join('')}</div></div>`, { head: 'Let’s meet' });
  add('meet2', `<div class="pg-body">${exH(2, 'Talk with a friend. Trace your answer or write your own.')}
    <div class="lm-list">${LM_R.map((d, i) => lmCard(d, i + 5, 24)).join('')}</div></div>`, { head: 'Let’s meet' });

  // Last tasks from the teacher (28 Dec sketches): more dialogues, my family, tall/short + opposites, feelings
  const LM_3 = [
    [['A', 'What do you like?'], ['B', 'I like ___.', ['toys', 'sweets', 'flowers', 'dolls', '']]],
    [['A', 'What can you do?'], ['B', 'I can ___.', ['dance to music', 'sing a song', 'ride a bike', 'paint pictures', 'play chess', '']]],
    [['A', 'What bad habits do you have?'], ['B', 'I ___.', ['bite my nails', 'smoke', 'tell lies', '']]]];   // teacher wrote "speak a lie" -> "tell lies"
  add('meet3', `<div class="pg-body">${exH(3, 'Talk with a friend. Trace your answer or write your own.')}
    <div class="lm-list lm-3">${LM_3.map((d, i) => lmCard(d, i + 10, 28)).join('')}</div></div>`, { head: 'Let’s meet' });

  const FAM = [['father', ['strong', 'weak']], ['mother', ['kind', 'rude']], ['brother', ['lazy', 'diligent']], ['sister', ['neat', 'untidy']]];   // teacher wrote "sloven" -> "untidy"
  const FAM_K = ['#2D6BEF', '#E2408A', '#22B26A', '#FF9F43'];
  const famChip = (w, num) => `<span class="c d">${num ? '<u class="nb"></u>' : ''}${dotWord(w, 28)}${num ? '<em>(s)</em>' : ''}</span>`;
  add('family', `<div class="pg-body">${exH(4, 'My family. Trace your answer or write your own.')}
    <div class="fm"><div class="lm-card fm-top" style="--k:#7C4DFF"><img src="${pic('family')}" alt="">
      <div><div class="fm-s">We are a family of <span class="nbx"></span>!</div>
      <div class="lm-ch">${famChip('father')}${famChip('mother')}${famChip('brother', 1)}${famChip('sister', 1)}</div></div></div>
      ${FAM.map(([who, ws], i) => `<div class="lm-card fm-r" style="--k:${FAM_K[i]}"><div class="fm-s">My ${who} is <span class="bl"></span>.</div>
        <div class="lm-ch">${ws.map((w) => `<span class="c d">${dotWord(w, 28)}</span>`).join('')}<span class="c e"><i></i><u></u></span></div></div>`).join('')}</div></div>`, { head: 'My family' });

  const OPP_L = ['fat', 'pretty', 'kind', 'strong'], OPP_R = ['rude', 'weak', 'ugly', 'thin / slim'], OPP_OK = { fat: 'thin / slim', pretty: 'ugly', kind: 'rude', strong: 'weak' };
  const wbox = (w) => `<span class="wb"><span class="ans">${w}</span></span>`;
  add('adj', `<div class="pg-body">${exH(5, 'Look at the pictures. Write <b>tall</b> or <b>short</b>.')}
    <div class="dp-row">${['tall', 'short'].map((w, i) => `<div class="dp-card" style="--k:${['#22B26A', '#E2408A'][i]}"><img src="${pic(w)}" alt="">${wbox(w)}</div>`).join('')}
      <div class="hl-bank dp-bank"><span>tall</span><span>short</span></div></div>
    ${exH(6, 'Find the opposite. Draw a line.')}
    <div class="mb-match op-match"><div class="mm-col">${OPP_L.map((w) => `<div class="mm-l"><b>${w}</b><i></i></div>`).join('')}</div>
      <svg class="mm-ans" viewBox="0 0 100 232" preserveAspectRatio="none">${OPP_L.map((w, i) => `<line x1="2" y1="${26 + 60 * i}" x2="98" y2="${26 + 60 * OPP_R.indexOf(OPP_OK[w])}"/>`).join('')}</svg>
      <div class="mm-col">${OPP_R.map((w) => `<div class="mm-r"><i></i>${w}</div>`).join('')}</div></div></div>`, { head: 'Describing words' });

  const FEEL = [['happy', 'happy'], ['sad', 'sad'], ['angry-face', 'angry'], ['surprised', 'surprised']], FEEL_K = ['#F5A300', '#2D6BEF', '#EF4A36', '#7C4DFF'];
  add('feel', `<div class="pg-body">${exH(7, 'How do they feel? Write the word.')}
    <div class="fe-bank">${['happy', 'sad', 'angry', 'surprised'].map((w) => `<span>${w}</span>`).join('')}</div>
    <div class="fe-grid">${FEEL.map(([img, w], i) => `<div class="dp-card" style="--k:${FEEL_K[i]}"><img src="${pic(img)}" alt="">${wbox(w)}</div>`).join('')}</div></div>`, { head: 'Feelings' });

  // Word list (teacher, 30 Dec): every word used in each letter lesson, also the words without pictures
  const lessonWords = (L) => {
    const seen = new Set(), out = [];
    const keepCap = /^(January|February|March|April|May|June|July|August|September|October|November|December|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|Baku|I)$/;
    const push = (w) => { if (!w) return; w = w === 'orange-colour' ? 'orange' : w; if (!keepCap.test(w)) w = w.toLowerCase(); const k = w.toLowerCase(); if (!seen.has(k)) { seen.add(k); out.push(w); } };
    push(WORDS[L][0]); (T1_DATA[L] || []).forEach((c) => push(c.w)); (T2_WORD[L] || []).forEach(push); (T4_DATA[L] || []).forEach(push);
    return out;
  };

  // Word list & Dictionary (30 Dec): words grouped by lesson (A–Z, then the other sections); each word = picture + EN + AZ + RU
  {
    const DICT = new Map((window.ABC_DICT || []).map((r) => [r[0].toLowerCase(), r]));
    const used = new Set(), groups = [];
    const take = (list) => { const out = []; list.forEach((w) => { const r = DICT.get(String(w).toLowerCase()); if (r && !used.has(r[0])) { used.add(r[0]); out.push(r); } }); return out; };
    const byAbc = (a, b) => a[0].toLowerCase().localeCompare(b[0].toLowerCase());
    LET.forEach((L) => { const ws = lessonWords(L), first = take([ws[0]]), rest = take(ws.slice(1)).sort(byAbc); groups.push({ badge: L + L.toLowerCase(), title: `Lesson ${L}`, k: COL[unitOf(L)], rows: [...first, ...rest] }); });
    const SECT = [
      ['Body parts', '#EF4A36', ['eye', 'ear', 'nose', 'mouth', 'lip', 'hand', 'leg', ...EYE, ...MIXW.flatMap(([, r]) => r.map((x) => x[1])), ...MATCH_R, ...HL_BANK, 'smell']],
      ['Let’s meet', '#2D6BEF', ['hello', 'meet', 'name', 'old', 'live', 'favourite', 'hobby', 'like', 'can', 'grow up', 'bad habit', ...[...LM_L, ...LM_R, ...LM_3].flatMap((d) => d.flatMap((l) => l[2] || [])).filter(Boolean), 'America', 'England', 'Azerbaijan', 'London', 'Washington', 'Baku', 'doll', 'flower', 'toy']],
      ['My family', '#7C4DFF', ['family', ...FAM.flatMap(([w, a]) => [w, ...a])]],
      ['Describing words', '#22B26A', ['tall', 'short', ...OPP_L, 'thin', 'slim', 'ugly', 'rude', 'weak']],
      ['Feelings', '#F5A300', ['happy', 'sad', 'angry', 'surprised', 'afraid']]];
    SECT.forEach(([title, k, ws]) => { const rows = take(ws).sort(byAbc); if (rows.length) groups.push({ badge: '★', title, k, rows }); });
    // words used only in reviews go to the lesson of their first letter
    [...DICT.values()].filter((r) => !used.has(r[0])).forEach((r) => { const g = groups[LET.indexOf(r[0][0].toUpperCase())]; used.add(r[0]); g.rows.push(r); g.rows = [g.rows[0], ...g.rows.slice(1).sort(byAbc)]; });

    // fixed-size layout so pages can be cut in JS: band 40px, card row 58px (52 + 6 gap)
    const H1 = 690, H = 772, BAND = 44, ROW = 58, card = (r, k) => { const [en, az, ru, img] = r;
      return `<div class="dx-c" style="--k:${k}"><span class="dx-p">${img ? `<img src="${pic(img)}" alt="">` : `<b>${en[0]}</b>`}</span>
        <div class="dx-t"><b>${en}</b><span class="${az.length > 17 ? 'sm' : ''}">${az}</span><span class="${ru.length > 17 ? 'sm' : ''}">${ru}</span></div></div>`; };
    const pages = [[]]; let left = H1;
    groups.forEach((g) => {
      const rows = []; for (let i = 0; i < g.rows.length; i += 3) rows.push(g.rows.slice(i, i + 3));
      rows.forEach((row, ri) => {
        const need = ROW + (ri === 0 ? BAND : 0);
        if (need > left) { pages.push([]); left = H; }
        const cur = pages[pages.length - 1];
        if (ri === 0) cur.push(`<div class="dx-band" style="--k:${g.k}"><span>${g.badge}</span><b>${g.title}</b><em>${g.rows.length} words</em><i></i></div>`);
        else if (!cur.length) cur.push(`<div class="dx-band dx-cont" style="--k:${g.k}"><span>${g.badge}</span><b>${g.title}</b><em>continued</em><i></i></div>`), left -= BAND;
        cur.push(`<div class="dx-row">${row.map((r) => card(r, g.k)).join('')}</div>`);
        left -= need;
      });
    });
    while (pages.length % 4) pages.push(['<div class="dx-notes"><b>My new words</b>' + '<i></i>'.repeat(14) + '</div>']);   // keep whole 4-page sheets
    pages.forEach((html, pg) => add('dict' + (pg + 1), `<div class="pg-body dx">${pg ? '' : '<div class="h-page dx-h"><small>English · Azərbaycan · Русский</small>Word list &amp; Dictionary</div>'}${html.join('')}</div>`, { head: 'Word list & Dictionary' }));
  }

  // certificate (even left page facing IBC)
  add('cert', `<div class="abc-cert"><div class="cbox"><img src="img/logo.png?v=20261137" alt=""><small>Certificate</small><h1>Well done!</h1>
    <p>I know the English alphabet from <b style="color:#EF4A36">A</b> to <b style="color:#2D6BEF">Z</b>!</p>
    <div class="cl">${LET.map((L, i) => `<span style="color:${RAIN[i % 8]}">${L}</span>`).join('')}</div>
    <div class="nm"><div></div><small>Name</small></div><div class="nm"><div></div><small>Date</small></div></div></div>`, { bare: true });

  /* ---------- chrome ---------- */
  function chrome(p, n) {
    const side = n % 2 ? 'right' : 'left';
    const ucls = p.unit ? ' u' + p.unit : '';
    let head = '', folio = '', thumb = '';
    if (!p.bare) {
      head = `<header class="run-head"><span class="abf"><img src="img/logo.png?v=20261137" alt=""><b>Academy of Bright Future</b></span><span>${p.head || ''}</span></header>`;
      folio = `<footer class="folio"><span class="num">${n}</span><span class="ft">${side === 'left' ? 'The Alphabet' : 'English from scratch'}</span></footer>`;
    }
    if (p.unit) thumb = `<div class="thumb"><span>${GROUPS[p.unit - 1].join('–')}</span></div>`;
    return `<div class="page abc ${side}${ucls}" data-n="${n}">${head}${p.html}${folio}${thumb}</div>`;
  }

  window.buildBook = function () {
    const old = coverSrc();
    const pages = P.map((p, i) => ({ n: i + 1, label: p.label, unit: p.unit || 0, html: chrome(p, i + 1) }));
    const first = (lbl) => P.findIndex((p) => p.label === lbl) + 1;
    const toc = [
      { t: 'Cover', p: 0 },
      { t: 'How to use this book', p: first('howto') },
      { t: 'My Alphabet Map', p: first('map') },
      { t: 'My Picture Alphabet', p: first('pictures') },
      { t: 'The Alphabet · A–Z', p: first('alphabet-chart'), c: '#EF4A36' }
    ];
    LET.forEach((L) => {
      toc.push({ t: `Letter ${L} ${L.toLowerCase()} — ${WORDS[L][0]}`, p: first('L' + L), c: COL[unitOf(L)] });
      if (REVIEWS[L]) {
        const rv = REVIEWS[L];
        const ttl = rv.title || `Review ${rv.num} (${rv.letters[0]}–${rv.letters[rv.letters.length - 1]})`;
        toc.push({ t: `★ ${ttl}`, p: first('R' + rv.num), c: '#FF9F43' });
      }
    });
    toc.push({ t: 'Body parts', p: first('body'), c: '#EF4A36' });
    toc.push({ t: 'Let’s meet', p: first('meet'), c: '#2D6BEF' });
    toc.push({ t: 'My family', p: first('family'), c: '#7C4DFF' });
    toc.push({ t: 'Describing words', p: first('adj'), c: '#22B26A' });
    toc.push({ t: 'Feelings', p: first('feel'), c: '#F5A300' });
    toc.push({ t: 'Word list & Dictionary', p: first('dict1'), c: '#7C4DFF' });
    toc.push({ t: 'Certificate', p: P.length });
    return {
      pages, cover: old.cover, toc,
      stats: { words: ALLW.length, exercises: 2 * 4 + 24 * 5 + 37, pages: pages.length }
    };
  };
})();

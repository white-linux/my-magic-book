/* ==========================================================================
   BRIGHT WORDS — interactive 3D book (CSS 3D, no libraries)
   ========================================================================== */
(function () {
  const W = 640, H = 904, D = 1.15;               // page size (px) and leaf thickness
  const BK = buildBook();
  const PAGES = BK.pages;                          // 64 inner pages
  const N = PAGES.length / 2 + 2;                  // leaves incl. covers
  const $ = (s) => document.querySelector(s);
  const stage = $('#stage'), world = $('#world'), bookPos = $('#bookPos'), book = $('#book'), floor = $('#floor');
  const body = document.body;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const COARSE = matchMedia('(pointer:coarse)').matches;
  const ease = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  /* ---------- leaf model ---------- */
  // leaf 0: cover/IFC · leaf i (1..32): page 2i-1 / page 2i · leaf N-1: IBC/back cover
  const faceHTML = (i, side) => {
    if (i === 0) return side ? BK.cover.ifc : BK.cover.front;
    if (i === N - 1) return side ? BK.cover.back : BK.cover.ibc;
    return PAGES[(i - 1) * 2 + side].html;
  };
  const leaves = [];
  for (let i = 0; i < N; i++) {
    const el = document.createElement('div'); el.className = 'leaf' + (i === 0 || i === N - 1 ? ' lcov' : '');
    const f = document.createElement('div'); f.className = 'face front';
    const b = document.createElement('div'); b.className = 'face back' + (i === N - 1 ? ' bc' : '');
    [f, b].forEach((x) => { x.innerHTML = '<div class="ct"></div><div class="shade"></div><div class="light"></div>'; });
    if (i === 0) f.insertAdjacentHTML('beforeend', '<div class="gloss"></div>');
    if (i === N - 1) b.insertAdjacentHTML('beforeend', '<div class="gloss"></div>');
    el.append(f, b); book.appendChild(el);
    leaves.push({ el, f, b, sf: f.querySelector('.shade'), sb: b.querySelector('.shade'), angle: 0, z: 0, loaded: [false, false], anim: false });
  }
  const GL = [leaves[0].f.querySelector('.gloss'), leaves[N - 1].b.querySelector('.gloss')];
  const zUnflippedClosed = (i) => (N - 1 - i) * D + 1;
  const zFlippedClosed = (i) => i * D + 1;
  // When open, both visible pages (fl - 1 on left, fl on right) share z = 0
  // so 3D perspective scales them identically and top/bottom edges align cleanly.
  const zUnflippedOpen = (i, fl = S.flipped) => -(i - fl) * D;
  const zFlippedOpen = (i, fl = S.flipped) => -(fl - 1 - i) * D;
  const zUnflipped = (i) => S.open ? zUnflippedOpen(i) : zUnflippedClosed(i);
  const zFlipped = (i) => S.open ? zFlippedOpen(i) : zFlippedClosed(i);
  const T = (N - 1) * D + 2;                       // total thickness
  let K = 1;                                       // raster scale: book DOM is built at K × design px, so GPU layers match on-screen size
  const px = (v) => (v * K).toFixed(2) + 'px';
  book.style.setProperty('--tw', T);

  // edges
  const mkEdge = (cls) => { const e = document.createElement('div'); e.className = 'edge ' + cls; e.innerHTML = '<div class="mks"></div><div class="el"></div>'; book.appendChild(e); return e; };
  const E = { rFore: mkEdge('fore'), rTop: mkEdge('tb'), rBot: mkEdge('tb'), lFore: mkEdge('fore'), lTop: mkEdge('tb'), lBot: mkEdge('tb'), spine: mkEdge('spine') };
  E.spine.innerHTML = BK.cover.spine + '<div class="el"></div>';
  // thumb-tab marks on the fore-edge (unit colours visible on the closed book!)
  const UNIT_TOP = { 1: 150, 2: 236, 3: 322, 4: 408, 5: 494, 6: 580 };
  const COLORS = { 1: '#EF4A36', 2: '#22B26A', 3: '#2D6BEF', 4: '#7C4DFF', 5: '#E2408A', 6: '#16213F' };
  const leafUnit = (i) => { if (i < 1 || i > N - 2) return 0; const p = PAGES[(i - 1) * 2]; const u = p.unit || (p.html.includes('urev') ? 6 : 0); return u; };
  function edgeMarks(el, from, to, zOf, total, flip) {
    let h = '';
    for (let i = from; i <= to; i++) { const u = leafUnit(i); if (!u) continue; const z = zOf(i); const x = flip ? z - D : total - z; h += `<i class="mk" style="left:${px(x)};width:${px(D + .3)};top:${px(UNIT_TOP[u])};height:${px(74)};background:${COLORS[u]}"></i>`; }
    const m = el.querySelector('.mks'); if (m.__h !== h) { m.innerHTML = h; m.__h = h; }
  }

  /* ---------- state ---------- */
  const S = {
    open: false, flipped: 0, busy: false,
    rx: -14, ry: -28, vx: 0, vy: 0, spin: true, lastInput: 0,
    scale: 1, zoom: 1, panX: 0, panY: 0, camX: 0, focus: 'R', single: false, forceMode: null,
    openT: 0, // 0 closed .. 1 open (book translation)
    bob: 0
  };
  let raf = 0;

  /* ---------- content virtualisation ---------- */
  function ensure(i, side) {
    const L = leaves[i]; if (!L || L.loaded[side]) return;
    (side ? L.b : L.f).querySelector('.ct').innerHTML = faceHTML(i, side); L.loaded[side] = true;
  }
  function unload(i) { const L = leaves[i]; [0, 1].forEach((s) => { if (L.loaded[s] && !(i === 0 && s === 0) && !(i === N - 1 && s === 1)) { (s ? L.b : L.f).querySelector('.ct').innerHTML = ''; L.loaded[s] = false; } }); }
  function updateVisibility() {
    const vis = new Set();
    if (!S.open) { vis.add(0); vis.add(N - 1); }
    else { for (let i = S.flipped - 2; i <= S.flipped + 1; i++) if (i >= 0 && i < N) vis.add(i); }
    leaves.forEach((L, i) => { if (L.anim) vis.add(i); });
    leaves.forEach((L, i) => {
      const v = vis.has(i); L.el.classList.toggle('hide', !v);
      if (v) { ensure(i, 0); ensure(i, 1); } else if (Math.abs(i - S.flipped) > 4) unload(i);
    });
    // preload neighbours
    [S.flipped + 2, S.flipped - 3].forEach((i) => { if (i > 0 && i < N - 1) { ensure(i, 0); ensure(i, 1); } });
  }

  /* ---------- layout ---------- */
  function placeLeaf(i) {
    const L = leaves[i];
    L.el.style.transform = `translateZ(${px(L.z)}) rotateY(${L.angle.toFixed(2)}deg)`;
    const a = -L.angle; // 0..180
    const o = a > 0 && a < 180 ? (Math.sin(a * Math.PI / 180) * 0.9).toFixed(3) : '0';
    if (L.so !== o) { L.sf.style.opacity = o; L.sb.style.opacity = o; L.so = o; }
  }
  function placeEdges() {
    const fl = S.flipped;
    const tR = S.open || fl >= N ? 0 : zUnflippedClosed(Math.min(fl, N - 1)) + D;
    const tL = S.open || fl <= 0 ? 0 : zFlippedClosed(fl - 1) + D;
    const set = (el, css) => Object.assign(el.style, css);
    set(E.rFore, { left: px(W), width: px(tR), transformOrigin: '0 50%', transform: `translateZ(${px(tR)}) rotateY(90deg)`, display: tR ? '' : 'none' });
    set(E.rTop, { left: '0px', top: '0px', width: px(W), height: px(tR), transformOrigin: '50% 0', transform: 'rotateX(90deg)', display: tR ? '' : 'none' });
    set(E.rBot, { left: '0px', top: px(H), width: px(W), height: px(tR), transformOrigin: '50% 0', transform: `translateZ(${px(tR)}) rotateX(-90deg)`, display: tR ? '' : 'none' });
    set(E.lFore, { left: px(-W - tL), width: px(tL), transformOrigin: '100% 50%', transform: `translateZ(${px(tL)}) rotateY(-90deg)`, display: tL ? '' : 'none' });
    set(E.lTop, { left: px(-W), top: '0px', width: px(W), height: px(tL), transformOrigin: '50% 0', transform: 'rotateX(90deg)', display: tL ? '' : 'none' });
    set(E.lBot, { left: px(-W), top: px(H), width: px(W), height: px(tL), transformOrigin: '50% 0', transform: `translateZ(${px(tL)}) rotateX(-90deg)`, display: tL ? '' : 'none' });
    set(E.spine, { left: px(-T), width: px(T), transformOrigin: '100% 50%', transform: `translateZ(${px(T)}) rotateY(-90deg)`, opacity: S.open ? 0 : 1 });
    if (tR) edgeMarks(E.rFore, Math.max(fl, 1), N - 2, zUnflippedClosed, tR, false);
    if (tL) edgeMarks(E.lFore, 1, Math.min(fl - 1, N - 2), zFlippedClosed, tL, true);
  }
  function layoutAll() { leaves.forEach((L, i) => { if (!L.anim) { const f = i < S.flipped; L.angle = f ? -180 : 0; L.z = f ? zFlipped(i) : zUnflipped(i); } placeLeaf(i); }); placeEdges(); updateVisibility(); }

  /* ---------- camera ---------- */
  const railMQ = matchMedia('(max-height:500px) and (orientation:landscape)');   // phone landscape → side rails
  const isRail = () => railMQ.matches;
  const cssNum = (n, d) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(n)) || d;
  function computeScale() {
    const vw = innerWidth, vh = innerHeight, phone = Math.min(vw, vh) < 600;
    const top = cssNum('--bar', 56), botClosed = isRail() ? 64 : 120, pad = phone ? 4 : 30;
    const closed = Math.min((vw - pad * 2) * 0.62 / W, (vh - top - botClosed - 16) * 0.8 / H);
    let avW, avH, cy;
    if (isRail()) { const rail = cssNum('--rail', 58); avW = vw - rail * 2 - 8; avH = vh - 10; cy = 0; }
    else { const bot = cssNum('--tool', 64) + (phone ? 14 : 20); avW = vw - pad * 2; avH = vh - top - bot - (phone ? 8 : 16); cy = (top - bot) / 2; }
    const spread = Math.min(avW / (2 * W), avH / H);
    const single = Math.min(avW / W, avH / H);
    S.single = S.forceMode === 'single';            // two pages side by side by default — on phones too
    return { closed, open: S.single ? single : spread, cy: S.open ? cy : (top - botClosed) / 2 };
  }
  // raster scale follows the on-screen size (re-rasterise once when zoom/resize settles, never per frame)
  function targetK() { return Math.max(SC.closed, SC.open) * (S.open ? S.zoom : 1); }
  function setK(k) {
    k = Math.round(clamp(k, 0.1, 2.6) * 100) / 100; if (k === K) return;
    K = k; book.style.setProperty('--k', K); book.style.setProperty('--lw', px(W)); book.style.setProperty('--lh', px(H));
    layoutAll(); render();
  }
  let kT = 0; const scheduleK = (ms = 220) => { clearTimeout(kT); kT = setTimeout(() => { if (!S.busy && !gesture) setK(targetK()); else scheduleK(ms); }, ms); };
  let SC = computeScale();
  function render() {
    const k = S.openT; // 0..1
    const s = (SC.closed + (SC.open - SC.closed) * ease(k)) * S.zoom;
    // book offset: closed -> centred on its own middle; open -> spine in centre (or focused page in single mode)
    const bx = -W / 2 * (1 - k) + (S.single ? (S.focus === 'R' ? -W / 2 : W / 2) * k : 0);
    S.camX += (bx - S.camX) * (S.busyCam ? 1 : 1);
    const bob = S.open ? 0 : Math.sin(S.bob) * 6;
    world.style.transform = `translate3d(${S.panX.toFixed(1)}px, ${(SC.cy + S.panY + bob).toFixed(1)}px, 0) scale(${(s / K).toFixed(4)}) rotateX(${S.rx.toFixed(2)}deg) rotateY(${S.ry.toFixed(2)}deg)`;
    bookPos.style.transform = `translate3d(${px(S.camX)}, ${px(-H / 2)}, ${px(-T / 2 * (1 - k))})`;
    // floor shadow
    const fw = (S.open ? 2 * W : W * 1.1) * s, tiltK = Math.abs(Math.cos(S.rx * Math.PI / 180));
    floor.style.transform = `translate(-50%,-50%) translate(${S.panX.toFixed(1)}px, ${(SC.cy + S.panY + H / 2 * s * tiltK + 18).toFixed(1)}px) scale(${(fw / 600).toFixed(4)}, ${(fw * 0.16 / 120).toFixed(4)})`;
    floor.style.opacity = S.open ? 0.35 : 0.55 + bob / 30;
    lighting();
  }
  // simple directional light on faces (closed book)
  const LIGHT = norm([-0.35, -0.55, 0.75]);
  function norm(v) { const l = Math.hypot(...v); return v.map((x) => x / l); }
  function rot(v) { // apply rotateX(rx) rotateY(ry) to normal v (CSS order: X then Y applied to element => Y first)
    const ry = S.ry * Math.PI / 180, rx = S.rx * Math.PI / 180;
    let [x, y, z] = v;
    [x, z] = [x * Math.cos(ry) + z * Math.sin(ry), -x * Math.sin(ry) + z * Math.cos(ry)];
    [y, z] = [y * Math.cos(rx) - z * Math.sin(rx), y * Math.sin(rx) + z * Math.cos(rx)];
    return [x, y, z];
  }
  function shadeEl(el, n) { const d = rot(n); const l = Math.max(0, d[0] * LIGHT[0] + d[1] * LIGHT[1] + d[2] * LIGHT[2]); el.style.opacity = ((1 - l) * 0.55).toFixed(3); }
  function lighting() {
    if (S.open && S.openT >= 1) { [leaves[0].f, leaves[N - 1].b].forEach((f) => { f.querySelector('.light').style.opacity = 0; }); return; }
    shadeEl(leaves[0].f.querySelector('.light'), [0, 0, 1]);
    shadeEl(leaves[N - 1].b.querySelector('.light'), [0, 0, -1]);
    shadeEl(E.spine.querySelector('.el'), [-1, 0, 0]);
    shadeEl(E.rFore.querySelector('.el'), [1, 0, 0]);
    shadeEl(E.rTop.querySelector('.el'), [0, -1, 0]);
    shadeEl(E.rBot.querySelector('.el'), [0, 1, 0]);
    GL[0].style.transform = `translateX(${(-(50 + S.ry * 0.5 + S.rx * 0.3) / 1.5).toFixed(1)}%)`;
    GL[1].style.transform = `translateX(${(-(50 - S.ry * 0.5) / 1.5).toFixed(1)}%)`;
  }

  /* ---------- main loop (closed-book physics) ---------- */
  let lastT = performance.now();
  function loop(t) {
    const dt = Math.min(50, t - lastT) / 16.67; lastT = t;
    if (!S.open && !S.busy) {
      if (!S.dragging) {
        S.ry += S.vy * dt; S.rx += S.vx * dt; S.vy *= Math.pow(0.94, dt); S.vx *= Math.pow(0.94, dt);
        const idle = t - S.lastInput > 2500;
        if (S.spin && idle && Math.abs(S.vy) < 0.4) { S.ry += 0.22 * dt; S.rx += ((-12) - S.rx) * 0.01 * dt; }
      }
      S.bob += 0.02 * dt;
      render();
    }
    raf = requestAnimationFrame(loop);
  }

  /* ---------- tween helper ---------- */
  function tween(dur, fn, ez = ease) { return new Promise((res) => { const t0 = performance.now(); const step = (t) => { const k = clamp((t - t0) / dur, 0, 1); fn(ez(k), k); if (k < 1) requestAnimationFrame(step); else res(); }; requestAnimationFrame(step); }); }

  /* ---------- flip a single leaf ---------- */
  function flipLeaf(i, dir, dur = 900, fromAngle) {
    const L = leaves[i]; L.anim = true; updateVisibility();
    const a0 = fromAngle ?? (dir > 0 ? 0 : -180), a1 = dir > 0 ? -180 : 0;
    const z0 = dir > 0 ? zUnflipped(i) : zFlipped(i), z1 = dir > 0 ? zFlipped(i) : zUnflipped(i);
    const startK = Math.abs(a0 - (dir > 0 ? 0 : -180)) / 180;
    return tween(dur * (1 - startK * 0.8), (e) => {
      const k = startK + (1 - startK) * e;
      L.angle = a0 + (a1 - a0) * e; L.z = z0 + (z1 - z0) * k + Math.sin(k * Math.PI) * 26; placeLeaf(i);
    }, (t) => 1 - Math.pow(1 - t, 2.2)).then(() => { L.anim = false; L.angle = a1; L.z = z1; placeLeaf(i); });
  }

  /* ---------- navigation ---------- */
  const spreadPages = () => { const f = S.flipped; const l = f >= 1 ? (f - 1) * 2 : null, r = f <= N - 1 ? f * 2 - 1 : null; return { l, r }; }; // page numbers (0 = IFC, PAGES.length+1 = IBC)
  function pageLabel() {
    const ibc = PAGES.length + 1;
    const { l, r } = spreadPages(); const name = (p) => p === 0 ? 'Inside cover' : p === ibc ? 'Inside back cover' : p;
    if (isRail() || innerWidth < 420) { const sh = (p) => p === 0 ? 'IFC' : p === ibc ? 'IBC' : p; return S.single ? `${sh(S.focus === 'L' ? l : r)}` : `${sh(l)}–${sh(r)}`; }
    if (S.single) return `Page ${name(S.focus === 'L' ? l : r)} / ${PAGES.length}`;
    return `Pages ${name(l)}–${name(r)} / ${PAGES.length}`;
  }
  function updateUI() {
    $('#pageLbl').textContent = pageLabel();
    const sl = $('#slider'); sl.max = N - 1; sl.min = 1; sl.value = S.flipped;
    $('#btnPrev').disabled = S.flipped <= 1 && (!S.single || S.focus === 'L' || S.flipped === 0);
    $('#btnNext').disabled = false;
    const { l, r } = spreadPages(); const cur = S.single ? (S.focus === 'L' ? l : r) : r;
    if (S.open && cur != null) history.replaceState(null, '', '#p' + cur);
    [...document.querySelectorAll('#tocList button')].forEach((b) => b.classList.toggle('cur', +b.dataset.f === S.flipped));
  }
  async function next() {
    if (S.busy || !S.open) return;
    if (S.single && S.focus === 'L') { S.busy = true; SFX.tick(); await panFocus('R'); S.busy = false; return; }
    if (S.flipped >= N - 1) { closeBook('back'); return; }
    S.busy = true; SFX.flip(); const i = S.flipped;
    const p = flipLeaf(i, 1);
    if (S.single) { S.focus = 'L'; panTo(700); }
    await p; S.flipped++; layoutAll(); updateUI(); S.busy = false;
  }
  async function prev() {
    if (S.busy || !S.open) return;
    if (S.single && S.focus === 'R' && S.flipped >= 1) { if (S.flipped === 1) { closeBook(); return; } S.busy = true; SFX.tick(); await panFocus('L'); S.busy = false; return; }
    if (S.flipped <= 1) { closeBook(); return; }
    S.busy = true; SFX.flip(); const i = S.flipped - 1;
    const p = flipLeaf(i, -1);
    if (S.single) { S.focus = 'R'; panTo(700); }
    await p; S.flipped--; layoutAll(); updateUI(); S.busy = false;
  }
  function panTo(dur) { const from = S.camX; const to = S.single ? (S.focus === 'R' ? -W / 2 : W / 2) : 0; return tween(dur, (e) => { S.camX = from + (to - from) * e; render(); }); }
  async function panFocus(f) { S.focus = f; resetZoom(true); await panTo(450); updateUI(); }
  async function goTo(target, focus) {          // target = flipped count
    target = clamp(target, 1, N - 1);
    if (!S.open) { await openBook(); }
    if (S.busy || target === S.flipped) { if (focus && S.single) { S.focus = focus; panTo(400); updateUI(); } return; }
    S.busy = true; resetZoom(true);
    const dir = target > S.flipped ? 1 : -1, list = [];
    for (let i = S.flipped; i !== target; i += dir) list.push(dir > 0 ? i : i - 1);
    const animN = Math.min(list.length, COARSE ? 6 : 10), skip = list.length - animN;
    // jump the bulk instantly, animate the last few
    S.flipped += dir * skip; layoutAll();
    SFX.riffle(animN);
    const ps = [];
    list.slice(skip).forEach((i, k) => { ps.push(new Promise((r) => setTimeout(() => flipLeaf(i, dir, 520).then(r), k * 70))); });
    if (S.single) { S.focus = focus || (dir > 0 ? 'R' : 'L'); panTo(600); }
    await Promise.all(ps); S.flipped = target; layoutAll(); updateUI(); S.busy = false;
  }

  /* ---------- open / close ---------- */
  async function openBook() {
    if (S.open || S.busy) return;
    S.busy = true; S.lastInput = performance.now(); SFX.init(); SFX.open();
    body.classList.add('opening');
    // rotate to face the reader
    let ry0 = ((S.ry % 360) + 540) % 360 - 180, rx0 = ((S.rx % 360) + 540) % 360 - 180;
    S.ry = ry0; S.rx = rx0; S.vx = S.vy = 0;
    await tween(650, (e) => { S.ry = ry0 * (1 - e); S.rx = rx0 * (1 - e); render(); });
    S.open = true; body.classList.add('open'); SC = computeScale(); S.focus = 'R'; S.camX = -W / 2;
    leaves[0].anim = true; updateVisibility(); placeEdges();
    const L = leaves[0];
    const z0 = zUnflippedClosed(0);
    await tween(1250, (e) => {
      S.openT = e; L.angle = -180 * e; L.z = z0 * (1 - e) + Math.sin(e * Math.PI) * 40; placeLeaf(0);
      for (let j = 1; j <= 2 && j < N; j++) { leaves[j].z = zUnflippedClosed(j) * (1 - e) + zUnflippedOpen(j, 1) * e; placeLeaf(j); }
      render();
    });
    L.anim = false; S.flipped = 1; S.openT = 1; layoutAll(); render(); updateUI();
    body.classList.remove('opening'); S.busy = false; scheduleK(50);
    toast(COARSE ? 'Swipe to turn · double-tap to zoom' : S.single ? 'Swipe or tap the arrows to turn pages' : 'Drag a page corner, use ← → or the arrows');
  }
  async function closeBook(side) {
    if (!S.open || S.busy) return;
    S.busy = true; resetZoom(true); hidePanels();
    if (S.flipped > 1) { SFX.riffle(Math.min(S.flipped - 1, 10)); S.flipped = 1; layoutAll(); }
    if (S.single) { S.focus = 'R'; }
    SFX.close();
    const L = leaves[0]; L.anim = true; updateVisibility();
    S.open = false; const scOpen = SC.open; SC = computeScale(); SC.open = scOpen;
    const z1 = zUnflippedClosed(0);
    await tween(1100, (e) => {
      S.openT = 1 - e; L.angle = -180 * (1 - e); L.z = z1 * e + Math.sin(e * Math.PI) * 30;
      placeLeaf(0);
      for (let j = 1; j <= 2 && j < N; j++) { leaves[j].z = zUnflippedOpen(j, 1) * (1 - e) + zUnflippedClosed(j) * e; placeLeaf(j); }
      render();
    });
    L.anim = false; body.classList.remove('open'); SC = computeScale();
    S.flipped = 0; S.openT = 0; layoutAll(); render(); scheduleK(50);
    history.replaceState(null, '', location.pathname);
    if (side === 'back') { S.spin = false; $('#btnSpin').classList.remove('on'); await tween(1200, (e) => { S.ry = 180 * e; S.rx = -8 * e; render(); }); }
    S.lastInput = performance.now(); S.busy = false;
  }

  /* ---------- zoom ---------- */
  function setZoom(z, cx, cy) {
    const old = S.zoom; z = clamp(z, 1, 3.2);
    if (cx != null) { const ox = cx - innerWidth / 2 - S.panX, oy = cy - innerHeight / 2 - SC.cy - S.panY; S.panX -= ox * (z / old - 1); S.panY -= oy * (z / old - 1); }
    S.zoom = z; if (z === 1) { S.panX = 0; S.panY = 0; }
    clampPan(); $('#btnZoom').classList.toggle('on', z > 1); render(); scheduleK();
  }
  function clampPan() { const s = SC.open * S.zoom; const mx = Math.max(0, ((S.single ? W : 2 * W) * s - innerWidth) / 2 + 40), my = Math.max(0, (H * s - innerHeight) / 2 + 80); S.panX = clamp(S.panX, -mx, mx); S.panY = clamp(S.panY, -my, my); }
  function resetZoom(silent) { if (S.zoom !== 1) { if (silent) { S.zoom = 1; S.panX = S.panY = 0; $('#btnZoom').classList.remove('on'); render(); scheduleK(); } else tween(300, (e) => { setZoom(S.zoom + (1 - S.zoom) * e); }); } }

  /* ---------- pointer input ---------- */
  const ptrs = new Map(); let gesture = null;
  stage.addEventListener('pointerdown', (e) => {
    SFX.init(); S.lastInput = performance.now();
    if (e.target.closest('.we')) return;           // word pronunciation handled on click
    stage.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; gesture = { type: 'pinch', d0: Math.hypot(a.x - b.x, a.y - b.y), z0: S.zoom, cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 }; return; }
    gesture = { type: 'pending', x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t0: performance.now(), lx: e.clientX, ly: e.clientY, lt: performance.now() };
  });
  stage.addEventListener('pointermove', (e) => {
    if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (!gesture) return; S.lastInput = performance.now();
    if (gesture.type === 'pinch' && ptrs.size === 2) { const [a, b] = [...ptrs.values()]; if (S.open) setZoom(gesture.z0 * Math.hypot(a.x - b.x, a.y - b.y) / gesture.d0, gesture.cx, gesture.cy); else { SC.closed = clamp(SC.closed * (Math.hypot(a.x - b.x, a.y - b.y) / gesture.d0) ** 0.05, 0.1, 3); render(); } return; }
    const dx = e.clientX - gesture.x0, dy = e.clientY - gesture.y0;
    if (gesture.type === 'pending' && Math.hypot(dx, dy) > 7) {
      if (!S.open) gesture.type = 'rotate';
      else if (S.zoom > 1) gesture.type = 'pan';
      else if (!S.busy && Math.abs(dx) > Math.abs(dy)) {
        if (S.single) gesture.type = 'swipe';
        else if (dx < 0 && S.flipped < N - 1) { gesture.type = 'drag'; gesture.dir = 1; gesture.leaf = S.flipped; S.busy = true; leaves[gesture.leaf].anim = true; updateVisibility(); SFX.flip(1.4); }
        else if (dx > 0 && S.flipped > 1) { gesture.type = 'drag'; gesture.dir = -1; gesture.leaf = S.flipped - 1; S.busy = true; leaves[gesture.leaf].anim = true; updateVisibility(); SFX.flip(1.4); }
        else gesture.type = 'none';
      } else gesture.type = 'none';
      stage.classList.toggle('dragging', gesture.type === 'rotate' || gesture.type === 'pan');
    }
    const now = performance.now(), mdx = e.clientX - gesture.lx, mdy = e.clientY - gesture.ly, mdt = Math.max(1, now - gesture.lt);
    if (gesture.type === 'rotate') { S.ry += mdx * 0.45; S.rx -= mdy * 0.45; S.vy = mdx / mdt * 7; S.vx = -mdy / mdt * 7; S.dragging = true; S.spin = false; $('#btnSpin').classList.remove('on'); render(); }
    if (gesture.type === 'pan') { S.panX += mdx; S.panY += mdy; clampPan(); render(); }
    if (gesture.type === 'drag') {
      const L = leaves[gesture.leaf], s = SC.open; const k = clamp((gesture.dir > 0 ? -dx : dx) / (W * s * 1.2), 0, 1);
      L.angle = gesture.dir > 0 ? -180 * k : -180 * (1 - k);
      const z0 = gesture.dir > 0 ? zUnflipped(gesture.leaf) : zFlipped(gesture.leaf), z1 = gesture.dir > 0 ? zFlipped(gesture.leaf) : zUnflipped(gesture.leaf);
      L.z = z0 + (z1 - z0) * k + Math.sin(k * Math.PI) * 26; placeLeaf(gesture.leaf); gesture.k = k; gesture.v = (gesture.dir > 0 ? -mdx : mdx) / mdt;
    }
    gesture.lx = e.clientX; gesture.ly = e.clientY; gesture.lt = now;
  });
  const endPtr = async (e) => {
    if (!ptrs.has(e.pointerId)) return; ptrs.delete(e.pointerId);
    if (ptrs.size) return; const g = gesture; gesture = null; S.dragging = false; stage.classList.remove('dragging');
    if (!g) return;
    if (g.type === 'rotate' && Math.hypot(S.vx, S.vy) > 2) SFX.whoosh(Math.min(1, Math.hypot(S.vx, S.vy) / 12));
    if (g.type === 'pending' && performance.now() - g.t0 < 400) tap(e.clientX, e.clientY);
    if (g.type === 'swipe') { const dx = e.clientX - g.x0; if (Math.abs(dx) > 40) dx < 0 ? next() : prev(); }
    if (g.type === 'drag') {
      const i = g.leaf, L = leaves[i], done = (g.k || 0) > 0.35 || (g.v || 0) > 0.5;
      if (done) {
        await flipLeaf(i, g.dir, 700, L.angle); S.flipped += g.dir;
      } else {
        await flipLeaf(i, -g.dir, 500, L.angle);
      }
      layoutAll(); updateUI(); S.busy = false;
    }
  };
  stage.addEventListener('pointerup', endPtr); stage.addEventListener('pointercancel', endPtr);
  let lastTap = 0;
  function tap(x, y) {
    const t = performance.now();
    if (!S.open) { openBook(); return; }
    if (t - lastTap < 320) { lastTap = 0; setZoom(S.zoom > 1 ? 1 : 2.2, x, y); return; }   // double tap → zoom
    lastTap = t;
    if (S.zoom > 1) return;
    setTimeout(() => {
      if (lastTap !== t) return;
      const rel = x / innerWidth;
      if (rel > 0.8) next(); else if (rel < 0.2) prev();
    }, 330);
  }
  stage.addEventListener('wheel', (e) => {
    e.preventDefault(); S.lastInput = performance.now();
    if (S.open) setZoom(S.zoom * Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY);
    else { SC.closed = clamp(SC.closed * Math.exp(-e.deltaY * 0.001), 0.12, 2.5); render(); scheduleK(); }
  }, { passive: false });

  // word pronunciation
  let voice = null;
  const pickVoice = () => { const v = speechSynthesis.getVoices(); voice = v.find((x) => /en-GB/i.test(x.lang)) || v.find((x) => /^en/i.test(x.lang)) || null; };
  if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  book.addEventListener('click', (e) => {
    const we = e.target.closest('.we'); if (!we || !S.open) return;
    e.stopPropagation();
    if (!('speechSynthesis' in window)) { toast('Speech is not supported in this browser'); return; }
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(we.dataset.say); u.lang = 'en-GB'; if (voice) u.voice = voice; u.rate = 0.85;
    we.classList.add('saying'); u.onend = () => we.classList.remove('saying'); setTimeout(() => we.classList.remove('saying'), 2500);
    speechSynthesis.speak(u);
  });

  /* ---------- buttons & keys ---------- */
  const views = { front: [-8, 0], back: [-8, 180], spine: [-6, 72], edge: [-30, -62] };
  document.querySelectorAll('.views [data-view]').forEach((b) => b.addEventListener('click', () => {
    SFX.init(); SFX.tick(); const v = b.dataset.view; S.lastInput = performance.now();
    if (v === 'spin') { S.spin = !S.spin; b.classList.toggle('on', S.spin); if (S.spin) S.lastInput = 0; return; }
    S.spin = false; $('#btnSpin').classList.remove('on');
    const [tx, ty] = views[v]; const rx0 = S.rx, ry0 = S.ry; let d = ((ty - ry0) % 360 + 540) % 360 - 180; S.busy = true;
    tween(900, (e) => { S.rx = rx0 + (tx - rx0) * e; S.ry = ry0 + d * e; render(); }).then(() => { S.busy = false; S.vx = S.vy = 0; });
  }));
  $('#btnSpin').classList.add('on');
  $('#btnOpen').addEventListener('click', () => { SFX.init(); openBook(); });
  $('#btnNext').addEventListener('click', next); $('#btnPrev').addEventListener('click', prev);
  $('#btnClose').addEventListener('click', () => closeBook());
  $('#btnZoom').addEventListener('click', () => { SFX.tick(); setZoom(S.zoom > 1 ? 1 : 2); });
  $('#btnMode').addEventListener('click', () => { SFX.tick(); S.forceMode = S.single ? 'spread' : 'single'; onResize(); toast(S.single ? 'One-page view' : 'Two-page view'); });
  $('#slider').addEventListener('input', (e) => { goTo(+e.target.value); });
  const toggleBody = (cls, btn, msg) => { const on = body.classList.toggle(cls); $(btn).setAttribute('aria-pressed', on); SFX.init(); SFX.pop(); toast(on ? msg[0] : msg[1]); };
  $('#btnAnswers').addEventListener('click', () => toggleBody('show-answers', '#btnAnswers', ['Answers shown in the exercises', 'Answers hidden']));
  $('#btnGuides').addEventListener('click', () => toggleBody('show-guides', '#btnGuides', ['Showing type area & margins', 'Margins hidden']));
  $('#btnSound').addEventListener('click', () => { SFX.init(); SFX.setMuted(!SFX.muted); body.classList.toggle('muted', SFX.muted); toast(SFX.muted ? 'Sound off' : 'Sound on'); SFX.pop(); });
  body.classList.toggle('muted', SFX.muted);
  $('#btnFull').addEventListener('click', () => { const d = document; if (!d.fullscreenElement) (d.documentElement.requestFullscreen || d.documentElement.webkitRequestFullscreen || (() => {})).call(d.documentElement); else d.exitFullscreen(); });
  $('#brandBtn').addEventListener('click', (e) => { e.preventDefault(); if (S.open) closeBook(); });
  const panels = ['#toc', '#info'];
  function hidePanels() { panels.forEach((p) => { $(p).classList.remove('show'); $(p).setAttribute('aria-hidden', 'true'); }); }
  function togglePanel(p) { const on = !$(p).classList.contains('show'); hidePanels(); if (on) { $(p).classList.add('show'); $(p).setAttribute('aria-hidden', 'false'); } SFX.init(); SFX.tick(); }
  $('#btnToc').addEventListener('click', () => togglePanel('#toc'));
  $('#btnInfo').addEventListener('click', () => togglePanel('#info'));
  document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', hidePanels));
  // contents list
  const flippedFor = (page) => page <= 0 ? 1 : Math.floor((page + 1) / 2) + (page % 2 === 0 ? 1 : 0) - (page % 2 === 0 ? 0 : 0);
  const leafOf = (page) => page % 2 ? (page + 1) / 2 : page / 2 + 1; // flipped count that shows the page
  $('#tocList').innerHTML = BK.toc.map((t) => { const f = t.p === 0 ? 0 : leafOf(t.p); return `<button data-f="${f}" data-p="${t.p}"><span class="dot" style="background:${t.c || '#8590AA'}"></span>${t.t}<span class="pg">${t.p ? 'p. ' + t.p : ''}</span></button>`; }).join('');
  $('#tocList').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; hidePanels(); const p = +b.dataset.p; if (p === 0) { closeBook(); return; } goTo(+b.dataset.f, p % 2 ? 'R' : 'L'); });
  // spec panel
  $('#infoBody').innerHTML = `
    <p><b>The Alphabet</b> is an English starter workbook by the <b>Academy of Bright Future</b> for pre-school children and first-graders (ages 5–7), learning English from scratch.</p>
    <h3>FORMAT &amp; GRID</h3><table>
    <tr><td>Trim size</td><td>170 × 240 mm, portrait · ${BK.stats.pages} pages + cover</td></tr>
    <tr><td>Margins</td><td>top 16 mm · bottom 17.5 mm · gutter (inner) 16.5 mm · outer 12 mm</td></tr>
    <tr><td>Running head</td><td>normal case ("The Alphabet" · "Letter A a"), hairline rule</td></tr>
    <tr><td>Folio</td><td>bottom outer corner, 7.5 mm circle in unit colour</td></tr>
    <tr><td>Thumb index</td><td>colour tab on the outer edge (A–E, F–J, K–O, P–T, U–Z)</td></tr>
    <tr><td>Letter spreads</td><td>2 pages per letter: big letter &amp; picture · cursive forms · trace &amp; write | find &amp; colour · find in words · choose pictures · write covered letters &amp; 3-letter words (from C)</td></tr>
    <tr><td>Reviews</td><td>7 two-page picture reviews (after every 4 letters + final A–Z board game)</td></tr></table>
    <h3>TYPOGRAPHY</h3><table>
    <tr><td>Display &amp; tasks</td><td>Fredoka — soft, rounded child-friendly typeface (soft navy #3A4A73)</td></tr>
    <tr><td>Cursive forms</td><td>Exact 6-Airmail script outlines (Noto Sans Math + Z003)</td></tr>
    <tr><td>Labels &amp; UI</td><td>Nunito &amp; Noto Sans</td></tr></table>
    <h3>COLOUR CODING</h3><div class="swatches">${[['#EF4A36', 'Unit 1 · A–E'], ['#22B26A', 'Unit 2 · F–J'], ['#2D6BEF', 'Unit 3 · K–O'], ['#7C4DFF', 'Unit 4 · P–T'], ['#E2408A', 'Unit 5 · U–Z']].map(([c, t]) => `<div><i style="background:${c}"></i><span>${t}<br>${c}</span></div>`).join('')}</div>
    <h3>CONTENT</h3><table><tr><td>Picture words</td><td>${BK.stats.words} age-appropriate words (ages 5–7)</td></tr><tr><td>Exercises</td><td>${BK.stats.exercises} across letter spreads &amp; 7 picture reviews</td></tr><tr><td>Illustrations</td><td>52 original hand-written SVGs in ABF house style</td></tr></table>
    <h3>CONTROLS</h3><p><span class="kbd">Drag</span> rotate the closed book · <span class="kbd">Tap</span> open · <span class="kbd">← →</span> turn pages · drag a page to flip it · <span class="kbd">double-tap</span> / pinch / wheel to zoom · <span class="kbd">A</span> answers · <span class="kbd">G</span> margins · <span class="kbd">C</span> contents · <span class="kbd">Esc</span> close.</p>`;
  addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' && e.key !== 'Escape') return;
    const k = e.key; S.lastInput = performance.now(); SFX.init();
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ') { e.preventDefault(); S.open ? next() : openBook(); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); prev(); }
    else if (k === 'Enter' && !S.open && document.activeElement === body) openBook();
    else if (k === 'Escape') { if ($('.panel.show')) hidePanels(); else if (S.zoom > 1) resetZoom(); else closeBook(); }
    else if (k === 'Home') goTo(1); else if (k === 'End') goTo(N - 1);
    else if (k === '+' || k === '=') setZoom(S.zoom * 1.25); else if (k === '-') setZoom(S.zoom / 1.25);
    else if (k === 'a' || k === 'A') $('#btnAnswers').click(); else if (k === 'g' || k === 'G') $('#btnGuides').click();
    else if (k === 'c' || k === 'C') togglePanel('#toc'); else if (k === 'i' || k === 'I') togglePanel('#info');
    else if (k === 's' || k === 'S') $('#btnSound').click(); else if (k === 'f' || k === 'F') $('#btnFull').click();
    else if (k === 'm' || k === 'M') $('#btnMode').click();
    else if (!S.open && k === 'ArrowUp') { S.vx += 3; } else if (!S.open && k === 'ArrowDown') { S.vx -= 3; }
  });

  let toastT = 0;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200); }

  function onResize() { SC = computeScale(); if (S.open) { S.camX = S.single ? (S.focus === 'R' ? -W / 2 : W / 2) : 0; } clampPan(); render(); updateUI(); stage.style.perspective = Math.max(innerWidth, innerHeight) * 2 + 'px'; scheduleK(120); }
  addEventListener('resize', onResize); addEventListener('orientationchange', () => setTimeout(onResize, 200));

  /* ---------- boot ---------- */
  S.camX = -W / 2; SC = computeScale(); setK(targetK()); layoutAll(); onResize();
  const imgs = ['img/cover-magic-wizard.jpg?v=20261178', 'img/logo.png?v=20261137'];
  let loaded = 0; const bar = $('.ld-bar i');
  const done = () => { bar.style.width = '100%'; setTimeout(() => $('#loader').classList.add('done'), 250); };
  Promise.all([document.fonts.ready.then(() => { bar.style.width = '50%'; }), ...imgs.map((s) => new Promise((r) => { const i = new Image(); i.onload = i.onerror = () => { loaded++; bar.style.width = (50 + loaded * 20) + '%'; r(); }; i.src = s; }))]).then(() => {
    done();
    // deep link: #p12
    const m = location.hash.match(/^#p(\d+)/); if (m) { const p = clamp(+m[1], 1, PAGES.length); setTimeout(() => goTo(leafOf(p), p % 2 ? 'R' : 'L'), 600); }
  });
  setTimeout(done, 6000);
  raf = requestAnimationFrame(loop);
  window.__book = { S, next, prev, goTo, openBook, closeBook };
})();

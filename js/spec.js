/* Design-specification sheet for the PDF template (2 pages) */
window.SPEC_PAGES = function (bk) {
  const sample = bk.pages[9].html;   // page 10 (Word Bank, left page)
  const sample2 = bk.pages[11].html; // page 12 (Practice, left)
  const pageA = `<div class="page right" style="background:#fff"><div class="pg-body" style="left:46px;right:46px;gap:10px">
    <div class="h-page"><small>Template · ${BOOK.publisher}</small>Design specification</div>
    <p class="lead">This PDF is a <b>viewing specimen</b> of the book design: cover, page grid, typography, colour coding, exercises and illustrations. All content is final, not placeholder.</p>
    <div style="display:flex;gap:16px;align-items:flex-start">
      <div class="show-guides" style="width:260px;height:367px;flex:none;position:relative;border-radius:4px;overflow:hidden;box-shadow:0 4px 18px rgba(30,42,71,.18)"><div style="transform:scale(.40625);transform-origin:0 0;width:640px;height:904px">${sample}</div></div>
      <div style="font-size:11.5px;line-height:1.5;display:flex;flex-direction:column;gap:8px">
        ${[['Trim', '170 × 240 mm portrait'], ['Type area', '141.5 × 206.5 mm'], ['Top margin', '16 mm (running head at 6.5 mm)'], ['Bottom margin', '17.5 mm (folio at 6 mm)'], ['Gutter / inner', '16.5 mm — larger for binding'], ['Outer', '12 mm + 6 mm thumb tab'], ['Bleed (print)', '3 mm on all outer edges'], ['Extent', '64 pp + 4 pp cover']].map(([a, b]) => `<div><b style="font-family:var(--f-head);display:block;color:#2D6BEF;font-size:10px;letter-spacing:.12em;text-transform:uppercase">${a}</b>${b}</div>`).join('')}
      </div></div>
    <div style="font:900 14px/1 var(--f-head);margin-top:4px">Page furniture</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 14px;font-size:11.5px">
      ${[['Running head', 'unit number & title on the outer side, page type on the inner side; 9.5 px caps, hairline rule'], ['Folio', 'unit-coloured circle in the outer bottom corner + book/unit title'], ['Thumb index', 'coloured tab, a different height per unit: finds a unit from the fore-edge'], ['Gutter shading', 'soft shadow near the spine on screen; omitted in print'], ['Exercise header', 'numbered circle · instruction (EN) · translation (RU) · skill icon'], ['Answer lines', 'gaps with numbers; answers in Caveat appear in the answer key & online']].map(([a, b]) => `<div><b style="font-family:var(--f-head)">${a}</b> — ${b}</div>`).join('')}
    </div></div></div>`;
  const sw = [['Red · Unit 1', '#EF4A36', 'C0 M85 Y80 K0'], ['Green · Unit 2', '#22B26A', 'C78 M0 Y76 K0'], ['Blue · Unit 3', '#2D6BEF', 'C80 M55 Y0 K0'], ['Purple · Unit 4', '#7C4DFF', 'C65 M72 Y0 K0'], ['Pink · Unit 5', '#E2408A', 'C5 M85 Y10 K0'], ['Navy · cover text', '#16213F', 'C95 M85 Y40 K45']];
  const pageB = `<div class="page left" style="background:#fff"><div class="pg-body" style="left:46px;right:46px;gap:12px">
    <div style="font:900 14px/1 var(--f-head)">Colour system — from the ABF logo</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${sw.map(([n, h, c]) => `<div style="border-radius:10px;overflow:hidden;border:1px solid var(--line)"><div style="height:46px;background:${h}"></div><div style="padding:6px 8px;font-size:10.5px;line-height:1.35"><b style="font-family:var(--f-head)">${n}</b><br>${h} · ${c}</div></div>`).join('')}</div>
    <div style="height:10px;border-radius:5px;background:var(--grad)"></div>
    <div style="font:900 14px/1 var(--f-head)">Typography</div>
    <div style="display:flex;flex-direction:column;gap:8px;border:1px solid var(--line);border-radius:12px;padding:12px 14px">
      <div><span style="font:900 30px/1 var(--f-head)">Nunito Black</span> <span style="font-size:11px;color:var(--ink3)">— titles, headings, numbers (rounded, like the logo)</span></div>
      <div><span style="font:800 15px/1 var(--f-head)">Nunito ExtraBold 14 px — exercise instructions</span></div>
      <div style="font-size:13.4px">Noto Sans 13.4 / 19.4 px — body text. Кириллица: <i>питательное вещество</i>. IPA: [ɪnˈvaɪərənmənt]</div>
      <div><span style="font:600 22px/1 var(--f-hand);color:#EF4A36">Caveat — handwritten answers</span></div>
    </div>
    <div style="font:900 14px/1 var(--f-head)">Exercise types used (12)</div>
    <div class="wslist">${['Picture matching', 'Definitions', 'Gap-fill with box', 'Multiple choice', 'Word families', 'Collocations', 'Sentence halves', 'Reading + T/F', 'Reading + questions', 'Dialogue', 'Ordering', 'Translation RU→EN', 'Real-life form', 'Crossword', 'Word search', 'Odd one out', 'Speaking', 'Self-assessment'].map((t) => `<span style="text-transform:none;letter-spacing:0">${t}</span>`).join('')}</div>
    <div style="font:900 14px/1 var(--f-head)">Unit structure (10 pages, always the same)</div>
    <div style="display:grid;grid-template-columns:repeat(10,1fr);gap:4px">${['Opener art', 'Unit intro', 'Word Bank', 'Word Bank', 'Practice', 'Practice', 'Reading', 'Practice', 'Puzzle', 'Progress'].map((t, i) => `<div style="aspect-ratio:.71;border-radius:4px;background:${['#EF4A36', '#FFE9E5', '#FFE9E5', '#FFE9E5', '#fff', '#fff', '#F6F4EE', '#fff', '#fff', '#FFE9E5'][i]};border:1px solid var(--line);font:800 7.5px/1.1 var(--f-head);display:flex;align-items:flex-end;padding:3px;color:${i ? '#1E2A47' : '#fff'}">${t}</div>`).join('')}</div>
    <p style="margin:0;font-size:11px;color:var(--ink2)">Interactive version: rotate the 3D book, turn pages with sound, tap words to hear them, toggle answers and margins. The following pages show the full book: cover, 64 inner pages and back cover.</p>
    </div></div>`;
  return [pageA, pageB];
};

// CSS 겹침 지도 (ROADMAP 0-21): app.css의 선택자를 부품별로 나누고, 화면 스위치 세 개가 붙은 선택자를 센다.
// Node 기능을 쓰지 않는 순수 코드다. 글을 받아 결과를 돌려주므로 브라우저에서도 그대로 불러 돌릴 수 있다.
//
// 선택자: `a, b { }`는 2개로 센다. @media · @supports 안도 센다. @keyframes 안(from · 50% 등)은 선택자가 아니라 세지 않는다.
// 스위치: 디자인 `[data-design="a|b|c"]`, 아이패드 `.touch`, 좁은 화면 `.narrow`. `:not(…)` 안에 있으면 "빼고"로 따로 센다.
// 부품: 선택자의 클래스를 왼쪽부터 보고, 아래 이름표(PARTS)에 처음 걸리는 부품으로 정한다(`.ctrl .btn` → 컨트롤 바).
//   공통 부품(단추 · 숫자칸 등)은 다른 부품이 하나도 없을 때만. 이름표에 없는 클래스는 app.css에서 처음 나온 큰 제목
//   (`/* ===== 제목 ===== */`)의 부품으로 본다(SECTIONS). 그래도 모르면 '부품 모름'.

export const COMMON = '공통 부품 (단추 · 숫자칸 · 메뉴 등)';
export const WHOLE = '화면 전체 (클래스 없음)';
export const UNKNOWN = '부품 모름';

// 부품 이름표. 끝이 *이면 그렇게 시작하는 클래스 모두. 위에서부터 보고 먼저 맞는 줄이 이긴다.
export const PARTS = [
  ['화면 틀 (칸 나누기, B · C의 머리 · 단계 · 트랙 목록)', 'app main views view side split-h split-i panes pane-b shell-* sh-* wh-* rl-* tc-*'],
  ['컨트롤 바', 'ctrl cb-* logo* tap lpos bpm sig swing quant keybtn metrobtn map'],
  ['상태 줄', 'status st-l st-r st-proj st-save st-file st-fn st-fs st-midi st-audio st-mode st-kb st-sr st-views st-design st-redo st-vi st-vb st-vd'],
  ['장치 칸 · 소리 고르기', 'inst-b insts insts-* vis-insts amp-models snd-* src-seg in-ver in-ver-l dev dev-* chain chain-* shp-* shape mine pads pads-wrap pad pad-* pe-* smp-* lpc lpc-* eq-* vis comp-vis algo-vis gr gr-bar ds-*'],
  ['브라우저', 'browser br-* bi-* src-*'],
  ['설명 칸', 'infoview iv-*'],
  ['고른 트랙 칸 (A의 오른쪽)', 'insp in-*'],
  ['믹서', 'sess-mix mix-row strip sends knob-gap panrow vol dbbox sbtns act solo arm mixv mxv-*'],
  ['세션 뷰', 'v-session'],
  ['어레인지먼트 뷰', 'v-arrange'],
  ['패드 화면', 'v-pads pv-keys pv-* pe2* lp'],
  ['내보내기', 'xpv* xp xp-*'],
  ['창 (새 프로젝트 · 디자인 고르기 등)', 'dlg* dz-* os os-* np-* sg-*'],
  ['간편 기능 (빠른 실행 · 카운트인)', 'qk qk-* undone countin ci-*'],
  ['오디오 편집', 'ae ae-*'],
  ['클립 편집 (피아노 롤 · 스텝 · 코드)', 'clipview cv-* cvp-* pr-* chd-* st-main st-inner st-labels st-grid view-seg wave-* tool-grid fld-row fl fv fld-sec swatches sw ops tk-ctype'],
  ['아래 칸 (틀 · 제목 줄)', 'detail dt dt-* empty-detail ed-t ed-d tabs'],
];
// 이름표에 없는 클래스가 처음 나온 큰 제목 → 부품. 여기 없는 제목(좁은 화면 · 터치 화면 · 화면 디자인)에서 처음 나오면 '부품 모름'
export const SECTIONS = [
  ['바탕', COMMON], ['공통 조절기', COMMON], ['컨트롤 바', '컨트롤 바'], ['브라우저', '브라우저'], ['세션 뷰', '세션 뷰'],
  ['어레인지먼트 뷰', '어레인지먼트 뷰'], ['아래 칸', '장치 칸 · 소리 고르기'], ['패드 화면', '패드 화면'], ['상태 줄', '상태 줄'],
  ['터치 건반', '터치 건반'], ['MIDI 장치 창', 'MIDI 장치 창'], ['악기별 연주 화면', '악기별 연주 화면'],
  ['간편 기능', '간편 기능 (빠른 실행 · 카운트인)'],
];
// 부품이 아니라 화면 상태를 나타내는 클래스(html · body에 붙거나, MIDI 매핑처럼 아무 부품에나 붙는다)
const STATE = new Set(['touch', 'narrow', 'ios', 'no-browser', 'no-insp', 'no-detail', 'map-mode', 'map-target']);

// 주석은 같은 길이의 빈칸으로 바꾸고(자리 유지), 문자열 안의 { } ; , 도 가린다
function blank(css) {
  return css.replace(/\/\*[\s\S]*?\*\/|"(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[\s\S]|[^'\\\n])*'/g, m =>
    m[0] === '/' ? ' '.repeat(m.length) : m.replace(/[{};,()]/g, '_'));
}

function splitList(text) {
  const out = [];
  let depth = 0, cur = '';
  for (const c of text) {
    if (c === '(' || c === '[') depth++;
    else if (c === ')' || c === ']') depth--;
    if (c === ',' && depth === 0) { out.push(cur); cur = ''; } else cur += c;
  }
  out.push(cur);
  return out.map(s => s.trim().replace(/\s+/g, ' ')).filter(Boolean);
}

// app.css 글 → 선택자 목록 [{ sel, section }]
export function selectors(css) {
  const heads = [...css.matchAll(/\/\*\s*={5,}\s*(.+?)\s*={5,}/g)].map(m => ({ at: m.index, name: m[1] }));
  const text = blank(css), out = [];
  const walk = (from, to) => {
    let start = from;
    for (let i = from; i < to; i++) {
      if (text[i] === ';') { start = i + 1; continue; }
      if (text[i] === '}') throw new Error(`짝이 없는 } (${css.slice(0, i).split('\n').length}번째 줄)`);
      if (text[i] !== '{') continue;
      let depth = 1, end = i + 1;
      while (end < to && depth) { if (text[end] === '{') depth++; else if (text[end] === '}') depth--; end++; }
      if (depth) throw new Error(`닫히지 않은 { (${css.slice(0, i).split('\n').length}번째 줄)`);
      const head = text.slice(start, i).trim();
      if (/^@(media|supports|layer|container)\b/.test(head)) walk(i + 1, end - 1);
      else if (!head.startsWith('@')) {
        let section = '';
        for (const h of heads) if (h.at <= i) section = h.name;
        for (const sel of splitList(head)) out.push({ sel, section });
      }
      start = end; i = end - 1;
    }
  };
  walk(0, text.length);
  return out;
}

// 선택자를 :not(…) 밖과 안으로 가른다
function cutNot(sel) {
  let yes = '', no = '';
  for (let i = 0; i < sel.length; i++) {
    if (!sel.startsWith(':not(', i)) { yes += sel[i]; continue; }
    let depth = 0, k = i + 4;
    do { if (sel[k] === '(') depth++; else if (sel[k] === ')') depth--; k++; } while (depth && k < sel.length);
    no += sel.slice(i + 5, k - 1) + ' ';
    i = k - 1;
  }
  return { yes, no };
}
const classes = s => [...s.replace(/\[[^\]]*\]/g, '').matchAll(/\.(-?[A-Za-z_][\w-]*)/g)].map(m => m[1]);

const TABLE = PARTS.flatMap(([part, words]) => words.split(' ').map(w => ({ part, w: w.replace(/\*$/, ''), open: w.endsWith('*') })));
const inTable = c => (TABLE.find(t => t.open ? c.startsWith(t.w) : c === t.w) || {}).part;

const zero = part => ({ part, all: 0, any: 0, a: 0, b: 0, c: 0, design: 0, designNot: 0, touch: 0, touchNot: 0, narrow: 0, narrowNot: 0, multi: 0, keys: new Map() });

export function buildMap(css) {
  const list = selectors(css);
  // 클래스가 처음 나온 큰 제목(고쳐 쓰는 절인 좁은 화면 · 터치 · 디자인은 뒤로 미룬다)
  const sectionPart = name => (SECTIONS.find(([s]) => name.startsWith(s)) || [])[1];
  const home = new Map();
  for (const r of list) if (sectionPart(r.section)) for (const c of classes(r.sel)) if (!home.has(c)) home.set(c, sectionPart(r.section));

  const parts = new Map();
  const total = zero('합계');
  const unknown = new Set();
  for (const { sel } of list) {
    const { yes, no } = cutNot(sel);
    let part = '', common = false, key = '';
    const own = classes(yes).filter(c => !STATE.has(c));
    for (const c of own) {
      const p = inTable(c) || home.get(c);
      if (p === COMMON) { common = true; key ||= c; } else if (p) { part = p; key = c; break; }
    }
    if (!part) part = common ? COMMON : own.length ? UNKNOWN : WHOLE;
    if (part === UNKNOWN) { unknown.add(own[0]); key = own[0]; }
    if (!parts.has(part)) parts.set(part, zero(part));
    const has = {};
    const d = [...yes.matchAll(/\[data-design\s*=\s*["']?([abc])/g)].map(m => m[1]);
    for (const x of 'abc') has[x] = d.includes(x);
    has.design = /\[data-design/.test(yes);
    has.designNot = /\[data-design/.test(no);
    has.touch = /\.touch(?![\w-])/.test(yes);
    has.touchNot = /\.touch(?![\w-])/.test(no);
    has.narrow = /\.narrow(?![\w-])/.test(yes);
    has.narrowNot = /\.narrow(?![\w-])/.test(no);
    const n = (has.design || has.designNot) + (has.touch || has.touchNot) + (has.narrow || has.narrowNot);
    has.all = true; has.any = n > 0; has.multi = n > 1;
    const row = parts.get(part);
    for (const k of Object.keys(has)) if (has[k]) { row[k]++; total[k]++; }
    if (n) row.keys.set(key, (row.keys.get(key) || 0) + 1);
  }
  const rows = [...parts.values()].sort((x, y) => y.any - x.any || y.multi - x.multi || (x.part < y.part ? -1 : 1));
  return { rows, total, unknown: [...unknown].sort(), top: rows.filter(r => r.any && r.part !== UNKNOWN).slice(0, 3) };
}

// 지도 → docs/CSS-MAP.md 글. 날짜 · 커밋 · 줄 번호를 넣지 않는다(CSS가 같으면 글도 같아야 점검이 비교할 수 있다)
export function renderMap(map, { tool, check }) {
  const n = v => v ? String(v) : '·';
  const t = map.total, L = [];
  const abc = r => `${r.design}${r.design ? ` (${r.a} / ${r.b} / ${r.c})` : ''}`;
  L.push('# CSS 겹침 지도', '');
  L.push(`> 도구가 만든 파일이다. 손으로 고치지 않는다. 만드는 도구: \`${tool}\`, 점검 \`${check}\` (ROADMAP 0-21).`);
  L.push("> `app.css`와 다르면 '점검'이 빨강이 되고, 그 실행의 Artifacts `deps-커밋-시도`에 새 파일이 올라간다. 받아서 이 파일에 덮어쓰고 커밋한다.", '');
  L.push('## 가장 많이 겹친 부품 3개', '');
  map.top.forEach((r, i) => L.push(`${i + 1}. **${r.part}** — 스위치가 붙은 선택자 ${r.any}개 (디자인 ${r.design + r.designNot} · 아이패드 ${r.touch + r.touchNot} · 좁은 화면 ${r.narrow + r.narrowNot}, 둘 이상 함께 ${r.multi})`));
  L.push('', '## 부품별 표', '');
  L.push(`\`app.css\` 선택자 ${t.all}개 중 ${t.any}개에 화면 스위치가 붙어 있다. '스위치 붙음'이 많은 순서다.`, '');
  L.push('| 부품 | 선택자 | 스위치 붙음 | 디자인 (A / B / C) | 아이패드만 | 아이패드 빼고 | 좁은 화면만 | 좁은 화면 빼고 | 둘 이상 함께 |');
  L.push('|---|--:|--:|--:|--:|--:|--:|--:|--:|');
  for (const r of [...map.rows, t]) {
    const c = [r.part, n(r.all), n(r.any), r.design ? abc(r) : '·', n(r.touch), n(r.touchNot), n(r.narrow), n(r.narrowNot), n(r.multi)];
    L.push(`| ${(r === t ? c.map(x => `**${x}**`) : c).join(' | ')} |`);
  }
  L.push('', '## 읽는 법', '');
  L.push('- **선택자**: CSS가 꾸밀 대상을 고르는 말. `a, b { … }`는 2개로 센다. `@media` 안도 세고 `@keyframes` 안은 세지 않는다.');
  L.push('- **스위치**: 디자인 `body[data-design="a|b|c"]`, 아이패드 버전 `html.touch`, 좁은 화면 `body.narrow`. 화면 폭(`@media`)은 스위치로 세지 않는다.');
  L.push('- **빼고**: `:not(.touch)` · `:not(.narrow)`처럼 그 화면에서는 걸리지 않게 막은 것. 디자인 규칙 대부분이 "좁은 화면 빼고"다.' + (t.designNot ? ` 디자인을 빼고 거는 것은 ${t.designNot}개다(표에는 '스위치 붙음'에만 들어간다).` : ''));
  L.push('- 한 선택자가 스위치를 둘 이상 쓰면 칸마다 한 번씩 센다. 그래서 칸을 더한 값이 \'스위치 붙음\'보다 클 수 있다.');
  L.push(`- **부품**: 클래스를 왼쪽부터 보고 처음 아는 부품으로 정한다(\`.ctrl .btn\`은 컨트롤 바). 이름표는 \`${tool}\` 맨 위 \`PARTS\`에 있다.`);
  L.push(`- **${UNKNOWN}**: 이름표에 없는 클래스 ${map.unknown.length}개${map.unknown.length ? ': ' + map.unknown.map(c => `\`.${c}\``).join(' · ') + '. 이름표에 더하면 제자리로 간다.' : '.'}`);
  L.push('- 선택자가 실제 화면에 걸리는지는 보지 않는다. 글만 읽어서 센 것이다.');
  L.push('', '## 스위치가 붙은 클래스', '', '부품을 정한 클래스마다 스위치 붙은 선택자 수.', '');
  L.push('| 부품 | 클래스 (수) |', '|---|---|');
  for (const r of map.rows.filter(x => x.any)) {
    const keys = [...r.keys].sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1));
    L.push(`| ${r.part} | ${keys.map(([k, v]) => `${k ? `\`.${k}\`` : '`html` · `body`'} ${v}`).join(' · ')} |`);
  }
  L.push('');
  return L.join('\n');
}

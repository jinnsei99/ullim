// 점검 0-21: CSS 겹침 지도(docs/CSS-MAP.md)가 최신인지.
// app.css를 읽어 부품마다 화면 스위치(디자인 · 아이패드 · 좁은 화면)가 붙은 선택자를 세고(lib/cssmap.mjs),
// 저장소의 docs/CSS-MAP.md와 글자까지 대 본다. 다르거나 없으면 빨강이다. 이때 새 파일을 19-deps.mjs와 같은 DEPS_OUT 폴더
// (기본: Actions의 $RUNNER_TEMP/deps)에 써 두고, check.yml이 그것을 Artifacts `deps-커밋-시도`로 올린다.
// 고치는 법: 그 Artifacts의 CSS-MAP.md를 받아 docs/CSS-MAP.md에 덮어쓰고 커밋한다. Node가 있으면 `node .github/check/21-css-map.mjs --write`.
// 겹침이 많다고 빨강이 되지는 않는다. 값(색 · 크기)만 바꾸면 지도는 그대로다. 선택자를 더하거나 뺄 때만 바뀐다.
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildMap, renderMap } from './lib/cssmap.mjs';

const DOC = 'docs/CSS-MAP.md';
const TITLE = '점검 0-21 CSS 겹침 지도';
const write = process.argv.includes('--write');
const problems = [];
let text = '', map = null, diff = [], where = '';

try {
  map = buildMap(readFileSync('app.css', 'utf8').replace(/\r\n/g, '\n'));
  if (!map.total.any) throw new Error('화면 스위치가 붙은 선택자를 하나도 찾지 못했다(찾는 규칙이 고장 났을 수 있다)');
  text = renderMap(map, { tool: '.github/check/lib/cssmap.mjs', check: '.github/check/21-css-map.mjs' });
} catch (err) {
  problems.push(`지도를 만들지 못했다: ${err.message}`);
}

if (text && write) writeFileSync(DOC, text);
else if (text) {
  const old = existsSync(DOC) ? readFileSync(DOC, 'utf8').replace(/\r\n/g, '\n') : null;
  if (old === null) problems.push(`${DOC}가 없다`);
  else if (old !== text) {
    const a = old.split('\n'), b = text.split('\n');
    diff = [...a.filter(l => !b.includes(l)).map(l => `- ${l}`), ...b.filter(l => !a.includes(l)).map(l => `+ ${l}`)];
    problems.push(`${DOC}가 app.css와 다르다${diff.length ? '' : ' (줄 순서 · 빈 줄만 다름)'}`);
  }
  if (problems.length) {
    const dir = process.env.DEPS_OUT || join(process.env.RUNNER_TEMP || tmpdir(), 'deps');
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'CSS-MAP.md'), text);
    where = `  새로 만든 지도: ${join(dir, 'CSS-MAP.md')}${process.env.GITHUB_ACTIONS ? ` (이 실행의 Artifacts 'deps-커밋-시도'). 받아서 ${DOC}에 덮어쓰고 커밋한다` : ''}`;
  }
}

// 결과: 로그 · Annotations(::notice / ::error) · Summary
const SHOW = 30;
const stats = map ? `선택자 ${map.total.all}개 중 스위치 붙음 ${map.total.any}개 · 가장 많이 겹친 부품: ${map.top.map(r => `${r.part.replace(/ \(.*/, '')} ${r.any}`).join(' · ')} · 부품 모름 ${map.unknown.length}` : '';
const lines = problems.length
  ? [`CSS 겹침 지도: 문제 ${problems.length}개${stats ? ` · ${stats}` : ''}`, ...problems.map(p => `  - ${p}`), ...(where ? [where] : []),
     ...(diff.length ? ['  달라진 줄:', ...diff.slice(0, SHOW).map(l => `    ${l}`), ...(diff.length > SHOW ? [`    … 그 밖에 ${diff.length - SHOW}줄`] : [])] : [])]
  : [`CSS 겹침 지도: ${DOC}${write ? '를 새로 씀' : ' 최신'} · ${stats}`];
(problems.length ? console.error : console.log)(lines.join('\n'));
if (process.env.GITHUB_ACTIONS) {
  const data = s => s.replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');
  const prop = s => data(s).replace(/:/g, '%3A').replace(/,/g, '%2C');
  console.log(problems.length ? `::error title=${prop(TITLE)}::${data(lines.join('\n'))}` : `::notice title=${prop(TITLE)}::${data(lines[0])}`);
}
if (process.env.GITHUB_STEP_SUMMARY) {
  const body = lines.slice(1).join('\n');
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${problems.length ? '❌' : '✅'} ${lines[0]}\n${body ? '```\n' + body + '\n```\n' : ''}\n`);
}
if (problems.length) process.exit(1);

# 울림 스튜디오 — 지난 기록

[PROGRESS](PROGRESS.md)의 '날짜별 기록'에서 일주일이 넘은 것을 옮겨 둔다. 새것이 위에 오고, 옮길 때 글은 고치지 않는다.
옮기는 때: PROGRESS를 고칠 때마다 그날보다 일주일 넘게 지난 기록(제목의 날짜 기준)을 이 파일 맨 위로 옮긴다.

(2026-11-12 처음 만듦. 2026-12-24에 11-10 ~ 11-17 기록 25개를 처음 옮겼다. 그래서 기록 안의 "위 알려진 문제" · "다음 할 일"은 그때의 [PROGRESS](PROGRESS.md)를 가리킨다.)

## 날짜별 기록

### 2026-11-17 — 점검 6 순서 어김 (0-20, PR #21)
- 한 일: `main`(7d51c24)에서 `ci/check-order` 브랜치를 만들어 PR [#21](https://github.com/jinnsei99/ullim/pull/21)을 열었다. `.github/check/lib/unames.mjs`에 `whenRead`(낱말마다 읽는 순간인가) · `findOrder`(순서 어김 세기)를 더하고 `scanSource`의 만듦 · 씀마다 `now`를 붙였다. `.github/check/20-order.mjs`(새 점검), 점검 README 한 줄, `19-deps.mjs` 주석 한 줄, CLAUDE.md 함정 2 한 줄, ARCHITECTURE 점검 절, ROADMAP, IDEAS를 고쳤다. 앱 파일은 빨강 시험 커밋과 그 되돌림 말고는 고치지 않았다. HISTORY로 옮긴 기록은 0개다(가장 오래된 기록이 11-10로 딱 일주일이라 아직 넘지 않음).
- 결정(제품 책임자 승인): "읽는 순간" = 함수 몸통 밖 + 바로 부르는 함수 · 배열 함수(`forEach` · `map` 등 14개)에 넘긴 함수 · 같은 파일에서 읽는 순간 부르는 이름 붙은 함수의 안. 만드는 쪽도 읽는 순간 만드는 것만 "앞에 있다"로 센다(함수 안에서만 만드는 이름을 맨 위에서 꺼내면 빨강). 빨강 까닭은 셋(뒤 파일이 만듦 · 함수 안에서만 만듦 · 만드는 곳 없음). 지금 코드에서 어긋난 곳은 0곳이라 고칠지 물을 목록이 없었다.
- 확인:
  - 이 컴퓨터: `python -m http.server`로 띄우고 앱 안 브라우저에서 고친 `unames.mjs`를 불러 js 43개에 돌렸다. 어긋난 곳 0, 읽는 순간 읽는 자리 269곳(이름 57개 · 파일 32개), 0.2초. `DEPS.md`는 새로 만든 글과 바이트까지 같았다(0-19 그대로). 시험 글 하나에 39가지 자리(그중 3가지는 문자열 · 주석 · 정규식 안이라 세지 않아야 하는 것. 맨 위 꺼내기 · 별명 꺼내기 · 객체 안 · if 블록 · `extends` · 메서드 · getter · `function` · `() => 값` · `() => { }` · `setTimeout` · `addEventListener` · `forEach` · `map(function …)` · 바로 부르는 함수 세 모양 · 맨 위에서 부르는 함수와 그 함수가 부르는 함수 · 안 부르는 함수 · 템플릿 `${ }` · 문자열 · 주석 · 정규식 · 생성기 · `async` · `for` 블록 · `조건 ? () => 값 : U.이름` 등)를 넣어 모두 맞게 갈렸다. 처음 판은 `조건 ? () => 값 : U.이름`의 `:` 뒤를 함수 안으로 잘못 봐서 고쳤다. 세 까닭(뒤 · 함수 안에서만 · 없음)도 작은 세 파일로 하나씩 나오는 것을 봤다.
  - 초록([44071832267](https://github.com/jinnsei99/ullim/actions/runs/44071832267), 7d53122): `순서 어김: 0곳 · 읽는 순간 읽는 자리 269곳 (이름 57개 · 파일 32개) 모두 앞 파일이 만든 뒤`. 다른 검사 6개도 전과 같은 숫자로 초록.
  - 빨강 시험: `index.html`에서 `js/dsp.js` · `js/instruments.js` 두 줄을 맞바꾼 커밋([44072184203](https://github.com/jinnsei99/ullim/actions/runs/44072184203), 4a4f3bf): 빨강, `순서 어김: 7곳 · 읽는 순간 읽는 자리 269곳 (이름 57개 · 파일 32개)` 아래 `instruments.js 4줄: U.envOn · U.envOff · U.envEnd · U.stopAt · U.smooth · U.velGain · U.gainNode (맨 위에서 꺼냄) — 만드는 파일 dsp.js(5번째)가 이 파일(4번째)보다 뒤에 있다`. 같은 줄에서 꺼내는 `mtof` · `dbToGain` · `clamp`는 앞의 `util.js`가 만들어서 뜨지 않았다(맞음). 이 컴퓨터 브라우저에서 같은 순서로 돌린 결과와 같았다. 다른 검사: 0-13 앱 열기는 화면 8개 모두 `js/instruments.js 50번째 줄: TypeError: gainNode is not a function`과 '20초 안에 안 열림', 0-14 · 0-15도 '앱이 20초 안에 열리지 않았다', 0-19는 지도의 쓰는 파일 순서가 바뀌어 3줄 다름. 0-11 · 0-12는 초록(순서는 보지 않음). 실행은 3분 35초(앱이 안 열려 기다림).
  - 되돌림: `git revert`로 되돌린 커밋([44072791126](https://github.com/jinnsei99/ullim/actions/runs/44072791126), 8848fbc): 초록, 검사 7개 모두 첫 초록과 같은 숫자(`순서 어김: 0곳 · …`, `U 이름 지도: docs/DEPS.md 최신 · …`, 앱 열기 `화면 8개 콘솔 오류 0 · … 재생 8/8` 등). PR 전체로 보면 `index.html`은 바뀌지 않았다(PR 파일 목록에 없음).
  - 앱 열기(이 컴퓨터): 되돌린 뒤 앱 안 브라우저에서 열어 script 순서가 원래대로(`devices` → `dsp` → `instruments` → `effects`)이고 데모 곡 '새벽 네 시' 트랙 7개가 불러와졌다. 콘솔 오류는 서비스 워커를 받지 못함 한 종류뿐(앱 안 브라우저의 알려진 한계). 앱 파일은 이 PR 전체로 보면 바뀌지 않았다.
  - 화면 촬영: 첫 커밋(7d53122)의 실행([44071832332](https://github.com/jinnsei99/ullim/actions/runs/44071832332))은 `전후 비교: 14장 중 달라진 그림 0장 (전 7d51c24 → 후 7d53122)`를 낸 뒤 다음 커밋 푸시로 취소됐다. Actions 크롬이 157.0.8103.50으로 올라 있었다(전에는 156.0.8078.79).
- 확인하지 못한 것: 이 컴퓨터에 Node가 없어서 `20-order.mjs` 자체는 Actions에서만 돌았다(브라우저에서는 같은 `findOrder`만). "함수 안에서만 만듦" · "만드는 곳 없음" 빨강은 시험 글로만 봤고 Actions에서 실제로 띄우지는 않았다. 위 알려진 문제의 못 잡는 경우.
- 인수인계: 다음 세션은 '다음 할 일' 1(PR #21 머지 확인) 뒤 0-21이다. 0-20이 빨강이면 결과 줄의 파일 · 줄로 가서, 만드는 파일을 `index.html`에서 앞으로 옮기거나 꺼내는 것을 함수 안으로 옮긴다(script 순서를 바꾸면 0-19 지도도 바뀌니 빨간 실행의 Artifacts `deps-…`를 받아 같은 PR에 커밋). 잘못 빨강(함수 안인데 읽는 순간으로 봄)이면 `unames.mjs`의 `whenRead`를 고치고, 이 컴퓨터에서 `python -m http.server` → 앱 안 브라우저에서 `import('/.github/check/lib/unames.mjs')` → `findOrder`로 먼저 본다. 배열 함수 목록은 `RUNS_NOW`, 블록으로 보는 낱말은 `CONTROL`.

### 2026-11-12 — PR #20 머지
- 제품 책임자가 PR #20(0-19)을 머지 커밋으로 합쳤다(7d51c24, 2026-11-12 06:31 UTC). 머지 뒤 `main` 푸시의 '점검'([43168780002](https://github.com/jinnsei99/ullim/actions/runs/43168780002), 검사 6개) · '사이트 배포'([43168780019](https://github.com/jinnsei99/ullim/actions/runs/43168780019))가 초록이었다(2026-11-17에 Claude가 확인). `deps/u-names` 브랜치는 남아 있다.

### 2026-11-12 — U 이름 지도 자동 생성 (0-19, PR #20)
- 한 일: `main`(8d56812)에서 `deps/u-names` 브랜치를 만들어 PR [#20](https://github.com/jinnsei99/ullim/pull/20)을 열었다. 첫 커밋은 정리 세 가지(위 PR #17 · #18 머지 기록, `main` 보호 규칙 한 줄, `docs/HISTORY.md` 틀 — 일주일 넘은 기록이 없어 옮긴 것 0). 그다음 `.github/check/lib/unames.mjs`(새, 이름 찾기 · 지도 글 만들기), `.github/check/19-deps.mjs`(새, 점검), `check.yml`(빨강일 때 새 지도를 Artifacts로), `docs/DEPS.md`(도구가 만든 것)를 더했다. 앱 파일 · `sw.js`는 고치지 않았다.
- 결정(제품 책임자 승인): 낡은 지도는 점검 빨강(경고만이 아니라). 보호 규칙이 '점검' 초록을 요구하므로 낡은 지도는 `main`에 못 들어간다. Actions가 직접 커밋하게는 하지 않았다(봇 커밋에는 점검이 다시 돌지 않아 머지 단추가 막힌다). 이 컴퓨터에 Node가 없으니 새 파일은 빨간 실행의 Artifacts에서 받는다. 이름 찾는 도구는 Node 기능을 쓰지 않아 브라우저에서도 돌고, 0-20이 그대로 쓴다.
- 확인:
  - 이 컴퓨터: `python -m http.server`로 띄우고 Claude 앱 안 브라우저에서 `unames.mjs`를 불러 js 43개에 돌렸다. 이름 312개. grep으로 찾은 `U.이름` 이름 283개가 모두 들어 있고, 나머지 29개는 `Object.assign(U, { … })`로만 붙인 이름이었다. 파일마다 (파일, 이름) 짝도 grep과 대 봤다(위 알려진 문제). 주석 · 문자열 · 정규식 · 템플릿을 섞은 시험 글에서 세면 안 되는 것 6개를 모두 건너뛰었다.
  - 빨강 시험 1 — 지도 없음([43078735413](https://github.com/jinnsei99/ullim/actions/runs/43078735413), 2ff94a2): `docs/DEPS.md가 없다`, 실패는 `19-deps.mjs` 하나, Artifacts `deps-2ff94a2-1`(5,783바이트 zip). 받은 DEPS.md가 브라우저에서 만든 글과 바이트까지 같았다(sha256 앞 bdc00264f58c57bb).
  - 받은 파일을 커밋([43079107015](https://github.com/jinnsei99/ullim/actions/runs/43079107015), 51b017d): 초록, `U 이름 지도: docs/DEPS.md 최신 · 이름 312개 · 파일 43개 (따로 볼 이름: 만드는 곳 2곳 이상 2 · 없음 0 · 아무도 안 씀 34)`. 다른 검사 5개도 전과 같은 숫자로 초록.
  - 빨강 시험 2 — 손으로 고침([43079450080](https://github.com/jinnsei99/ullim/actions/runs/43079450080), 2ff726f): `U.shell` 줄에서 `ui-start.js`를 지우자 빨강, `저장소 쪽에만 있는 줄 1개 · 새로 만든 쪽에만 있는 줄 1개`와 두 줄(`-` · `+`)이 그대로 떴다. 되돌림은 안내문대로 그 실행의 Artifacts `deps-2ff726f-1`을 받아 덮어써서 했다([43079752634](https://github.com/jinnsei99/ullim/actions/runs/43079752634), eeaf4c2, 초록, 받은 파일이 처음 것과 같음).
  - 5분 확인: GitHub에서 브랜치의 `docs/DEPS.md`를 열어 `U.shell`을 찾으면 `U.shell | ui-shell.js | quick.js · ui-start.js · main.js (3)`. grep으로도 `U.shell`이 있는 파일은 이 넷뿐이다.
- 확인하지 못한 것: 코드를 바꿔서(이름을 새로 쓰게 해서) 빨강이 되는 것은 시험하지 않았다(앱 파일을 건드리지 않으려고 지도 쪽을 고쳐 시험함. 비교는 같은 길이다). 두 PR을 합쳐 `main` 지도가 낡는 경우. `main` 푸시에서의 0-19(머지 뒤에 본다). 이 PR의 '화면 촬영'은 커밋을 올릴 때마다 앞 실행이 취소돼서, 마지막 커밋의 결과만 본다(PR 본문).
- 인수인계: 다음 세션은 '다음 할 일' 1(PR #20 머지 확인) 뒤 0-20이다. 지도를 고쳐야 하면 빨간 점검 실행 번호로 `gh run download <번호> -n deps-<커밋 7자>-<시도>` → `docs/DEPS.md`에 복사 → 커밋. 급하면 이 컴퓨터에서 `python -m http.server`로 띄우고 앱 안 브라우저에서 `import('/.github/check/lib/unames.mjs')` → `appFiles` · `buildMap` · `renderDeps`로 같은 글을 만들 수 있다(오늘 바이트까지 같음을 확인). 찾는 모양을 바꾸려면 `unames.mjs`의 `scanSource`, 지도 모양은 `renderDeps`(바꾸면 DEPS.md 전체가 바뀌니 같은 PR에 새 파일을 넣는다).

### 2026-11-12 — PR #17 · #18 머지
- 한 일: 제품 책임자 요청으로 Claude가 PR #17(0-17)을 먼저, PR #18(0-18)을 그다음에 머지 커밋으로 합쳤다(d60260c · 8d56812, 2026-11-11 18:12 · 18:13 UTC). 브랜치는 지우지 않았다.
- 확인: 8d56812의 `main` 푸시 '점검'([43075625633](https://github.com/jinnsei99/ullim/actions/runs/43075625633)) · '사이트 배포'([43075625575](https://github.com/jinnsei99/ullim/actions/runs/43075625575))가 초록이다. d60260c는 '사이트 배포'만 초록이고 '점검'([43075550487](https://github.com/jinnsei99/ullim/actions/runs/43075550487))은 취소됐다. 30초 뒤 8d56812 푸시가 들어오자 같은 브랜치의 앞 실행을 끄는 설정(`check.yml`의 `cancel-in-progress`)이 끈 것이다. 그래서 `main`의 점검 초록은 8d56812 기준이다.
- 그 뒤 `main` 보호 규칙이 켜졌다(위 현재 상태). GitHub API로 필수 점검 '점검' 하나 · 관리자 포함 · 강제 푸시 · 삭제 불가 · strict 꺼짐을 확인했다.
- 확인하지 못한 것: `main`에서 '화면 촬영' 손 실행(다음 할 일 2).

### 2026-11-12 — 화면 전후 비교 (0-18, PR #18)
- 한 일: `ci/screenshots-light`(PR #17, 아직 머지 전) 위에 `ci/screens-compare` 브랜치를 만들어 PR [#18](https://github.com/jinnsei99/ullim/pull/18)(대상 `main`)을 열었다. `.github/shots/compare.mjs`(새로, 전후 비교)와 `.github/shots/png.mjs`(새로, PNG 풀기 · 만들기. 풀기는 `shoot.mjs`에서 옮김)를 더하고, `shoot.mjs`는 저장 폴더(`SHOT_OUT`) · 결과 제목 표시(`SHOT_LABEL`)를 밖에서 정하게만 고쳤다(찍는 법은 그대로). `shots.yml`은 후 찍기 → 전 정하기 → 전 찍기 → 비교로 나눴다. 앱 파일 · `sw.js` · 점검 · `lib/browser.mjs`는 고치지 않았다(시험 커밋과 그 되돌림 말고는).
- 결정: IDEAS의 "같은 실행에서 전후를 둘 다 찍기"를 택했다. 전 = main과 갈라진 지점(merge-base)의 앱 파일을 이 PR의 촬영 코드 · 같은 크롬으로 찍는다. 이유: 크롬 판 · 글꼴 파일이 바뀌어도 코드 탓으로 잘못 뜨지 않고, main에 아직 14장 촬영이 없어도 비교된다. 대신 실행이 약 2분 30초 길어진다(약 5분 30초). 달라져도 빨강으로 만들지 않는다(목록만).
- 확인:
  - 첫 실행([43063344434](https://github.com/jinnsei99/ullim/actions/runs/43063344434), c75f895)은 전 촬영이 건너뛰어졌다. 그 단계의 `if`가 단계 안에서 다시 정한 `SHOT_SHA`(= 전 커밋)와 비교해 늘 "같은 커밋"이 됐다. 전 정하기 단계가 `shoot=yes`를 내게 고쳤다(96d87f3).
  - 고친 뒤([43063893990](https://github.com/jinnsei99/ullim/actions/runs/43063893990), 96d87f3): `전후 비교: 14장 중 달라진 그림 0장 (전 f4a2070 → 후 96d87f3)`. main(f4a2070)은 7장 촬영 코드뿐이지만 PR의 촬영 코드로 14장을 찍었다.
  - CSS 시험([43064846678](https://github.com/jinnsei99/ullim/actions/runs/43064846678), a101afa): 디자인 B 재생 단추 한 줄(`app.css` 1374줄, `var(--accent)` → `var(--fg)`)을 바꾸자 `14장 중 달라진 그림 4장`. `02-B-computer` 어두움 · 밝음은 점 2,431개(0.19%) · 영역 1곳 (234,798)–(291,849) 58×52, `05-B-ipad` 어두움 · 밝음은 점 2,431개(0.25%) · 영역 1곳 (218,722)–(275,773) 58×52. 색 차이 최대는 어두움 160 · 밝음 180. B가 아닌 10장은 같음. zip(약 4.2MB)을 받아 `compare/02-B-computer-1440x900-dark.png`를 Claude가 눈으로 봤다: 왼쪽 주황 재생 단추, 가운데 흰 재생 단추, 오른쪽 흐린 회색 위에 단추 자리만 빨강 · 파란 상자.
  - 되돌림([43065904562](https://github.com/jinnsei99/ullim/actions/runs/43065904562), 2468a21, `git revert`): `14장 중 달라진 그림 0장`. 전 · 후 지문 14개가 0-17 기록과 모두 같았다(다른 실행 · 다른 폴더에서 찍어도 같은 그림).
  - 문서만 바꾼 PR: 이 브랜치 위에 `docs/IDEAS.md` 한 줄만 바꾼 초안 PR [#19](https://github.com/jinnsei99/ullim/pull/19)(대상 `ci/screens-compare`)를 열었다. '화면 촬영'([43066880112](https://github.com/jinnsei99/ullim/actions/runs/43066880112), 43a2dd1): `14장 중 달라진 그림 0장 (전 2468a21 → 후 43a2dd1)`. 머지하지 않고 닫고 브랜치를 지웠다.
  - '점검'은 이 브랜치의 모든 커밋에서 초록이었다.
- 확인하지 못한 것: 위 알려진 문제의 "크기 다름 · 새 그림 · 없어짐 · 전 촬영 실패". 손으로 실행(`workflow_dispatch`)할 때의 전 정하기(`origin/main`과 갈라진 지점)는 PR로만 돌려 봐서 실제로 보지 않았다. 제품 책임자가 zip을 받아 세 칸 그림을 넘겨 본 것.
- 인수인계: 다음 세션은 '다음 할 일' 1(PR #17 → #18 머지 확인) 뒤 0-19다. 비교 방식을 바꾸려면 `compare.mjs` 맨 위 상수(`CELL` 영역 칸 크기 · `MAX_AREAS` 적는 영역 수 · 색)를 고친다. 1-4(색 토큰 정리)의 완료 기준 "0-18 비교에서 바뀐 그림 0장"은 이 비교로 본다.

### 2026-11-12 — 밝은 화면도 촬영 (0-17, PR #17)
- 한 일: `main`(f4a2070)에서 `ci/screenshots-light` 브랜치를 만들고 `.github/shots/shoot.mjs`를 고쳤다(PR [#17](https://github.com/jinnsei99/ullim/pull/17)). 화면 7개(`SCREENS`) × 밝기 2개(`SCHEMES`, 어두움 먼저)로 14장을 찍는다. 파일 이름 끝에 `-dark` · `-light`를 붙였다. 열린 화면의 `color-scheme`이 바란 밝기인지도 본다(아니면 "바라던 화면이 아님"으로 빨강). `shots.yml`은 설명 줄과 단계 이름만 고쳤다. 앱 파일 · `sw.js` · 점검 · `lib/`는 고치지 않았다. ROADMAP · ARCHITECTURE도 고쳤다.
- 결정: 밝은 화면은 시스템 설정(`prefers-color-scheme: light`)을 흉내 내서 고른다. 앱 설정 '화면 밝기'는 기본값('시스템 설정 따르기')으로 둔다. 이유: 어두운 화면과 같은 방법이어야 어두운 쪽에서 크롬에 보내는 명령이 0-16과 똑같이 남는다. 또 앱을 처음 받은 사람이 보는 길이기도 하다.
- 확인:
  - 기준: 같은 시각 `main` 손 실행([43058352046](https://github.com/jinnsei99/ullim/actions/runs/43058352046), 크롬 156.0.8078.79)의 지문 7개가 0-16 기록과 같았다.
  - 브랜치 손 실행([43058638472](https://github.com/jinnsei99/ullim/actions/runs/43058638472), 693d22b): 초록, `화면 촬영: 14장 (어두움 7 · 밝음 7) · 화면마다 두 번 찍어 모두 같음 · 글꼴 4종 불러옴 · 크롬 156.0.8078.79`. 어두운 7장의 지문은 기준과 같았다(`01` 9a8844919f11 · `02` 2e6b3d395cf3 · `03` bf67f56cb84b · `04` cd6535f569ba · `05` 202c07aa0b26 · `06` 81ff786e4ce2 · `07` d06786fd3f68). 밝은 7장: `01` 5829da46f281 · `02` 2cb0e36b8da5 · `03` 651f7a82da55 · `04` 32020e445127 · `05` 00c719d4521c · `06` c8bf01ccb0c3 · `07` d94e363f42a7.
  - PR 실행 결과: PR #17 '화면 촬영'([43059880966](https://github.com/jinnsei99/ullim/actions/runs/43059880966), 같은 커밋 693d22b, 따로 돈 실행) · '점검'([43059881156](https://github.com/jinnsei99/ullim/actions/runs/43059881156))이 초록이다. 지문 14개가 브랜치 손 실행과 모두 같다. 같은 그림이 두 실행(각 실행 안에서 화면마다 두 번)에서 나왔다.
  - 밝은 그림 7장을 받아 Claude가 눈으로 봤다. 7장 모두 바탕 · 칸 · 단추 · 캔버스(파형 · 노브)가 밝은 색이고, 디자인 · 버전 · 좁은 화면이 이름과 맞다.
- 밝은 화면 훑기(Claude 앱 안 브라우저, 이 컴퓨터의 `python -m http.server`, 밝은 시스템 설정을 흉내 냄): 화면에 보이는 칸마다 바탕 · 그라데이션 · 글자색 · 캔버스 밝기를 '화면 밝기' 어둡게 · 밝게에서 재서 대 봤다. "밝기를 바꿔도 그대로 어두운 바탕 · 그대로 밝은 글자"를 찾았다(일부러 어두운 색을 박아 넣으면 잡히는 것을 먼저 확인함).
  - 찍는 7개 화면: 그대로인 곳 0.
  - 그 밖의 화면: A의 곡 · 패드, B의 2 소리 · 3 곡 짜기 · 4 믹스 · 5 내보내기, C의 소리 · 편집 · 믹스 · 내보내기 탭과 타임라인(모두 컴퓨터 버전)에서도 0.
  - 결론: 밝은 화면이 없거나 일부만 밝아지는 디자인 · 화면은 찾지 못했다(고친 것 없음).
  - 참고(문제 아님): 디자인 B의 '다음 · 소리' 단추와 '손가락으로 치기'(고른 쪽)는 밝은 화면에서 검은 단추다. 글자색 토큰(`--fg`)을 바탕으로 쓴 뒤집힌 단추라서, 어두운 화면에서는 밝은 단추가 된다. 트랙 색(클립 · 트랙 머리)은 프로젝트에 들어 있는 색이라 두 밝기에서 같다.
  - 훑는 도중 앱 안 브라우저(창이 가려진 상태)에서 B '소리' · '믹스'가 통째로 어둡게 찍힌 적이 두 번 있었다. 검사를 돌리지 않고 다시 찍자 밝았고, 그때 값도 밝은 토큰이었다. 검사가 밝기를 잠깐 바꾼 순간의 화면이 늦게 찍힌 것으로 본다. Actions 촬영은 밝기를 바꾸지 않아서 상관없다.
  - 콘솔 오류는 "서비스 워커를 받지 못함" 한 종류뿐이었다(다시 불러올 때마다 하나, 앱 안 브라우저의 알려진 한계).
- 확인하지 못한 것: 밝기 확인으로 빨강이 되는 것(코드만 읽어 확인했고 일부러 틀리게 한 시험은 하지 않음). 앱 설정 '밝게'로 고른 화면. 메뉴 · 창 · 편집기 화면의 밝은 화면(위 알려진 문제). 제품 책임자가 직접 받아 넘겨 본 것.
- 인수인계: 다음 세션은 '다음 할 일' 1(PR #17 머지 확인) 뒤 0-18이다. 밝기를 더하려면 `shoot.mjs`의 `SCHEMES`에 한 줄을 더한다. 화면을 더하려면 `SCREENS`에 한 줄을 더한다(밝기마다 한 장씩 늘어난다).

### 2026-11-12 — PR #15 머지
- 한 일: 제품 책임자 요청으로 Claude가 PR #15(0-16)를 머지 커밋으로 합쳤다(5ca6a93). 머지 전 PR의 마지막 커밋(3cfca10, 문서만 바뀜)에서 '점검' · '화면 촬영'이 초록이었고, 촬영 지문 7개가 13c6528과 같았다. `ci/screenshots` 브랜치는 지우지 않았다.
- 확인: 머지 뒤 `main` 푸시의 '점검'([실행](https://github.com/jinnsei99/ullim/actions/runs/43055680972)) · '사이트 배포'([실행](https://github.com/jinnsei99/ullim/actions/runs/43055680851))가 초록이었다(점검 Annotations는 전과 같은 숫자). `main`에서 '화면 촬영'을 손으로 실행([실행](https://github.com/jinnsei99/ullim/actions/runs/43055700937), `gh workflow run`으로. Actions 탭의 Run workflow 단추와 같은 길)해 초록, 지문 7개가 PR 때와 같았고 Artifacts에 `screens-5ca6a93-1`(약 800KB)이 올라갔다. 이로써 같은 그림이 네 번 따로 돈 실행(PR 시도 1 · 2, 문서 커밋, `main` 손 실행)에서 나왔다. 실제 사이트에서 `/ullim/` · `index.html`은 200, `.github/shots/shoot.mjs` · `.github/workflows/shots.yml`은 404였다.
- 확인하지 못한 것: Actions 탭의 Run workflow 단추를 화면에서 직접 누르지는 않았다(같은 API로 실행함). 제품 책임자가 그림을 받아 넘겨 보는 것.

### 2026-11-12 — 화면 조합 자동 촬영 (0-16, PR #15)
- 한 일: `main`(0587b5d)에서 `ci/screenshots` 브랜치를 만들고 `.github/shots/shoot.mjs`(224줄)와 워크플로 `.github/workflows/shots.yml`('화면 촬영', PR마다 · 손으로 실행)을 더했다(PR [#15](https://github.com/jinnsei99/ullim/pull/15)). `lib/browser.mjs`는 `launchChrome(옵션)`이 크롬 옵션을 더 받게만 고쳤다(점검 13~15는 넘기지 않아 그대로). 앱 파일 · `sw.js` · 점검 · 배포 워크플로 · `run.mjs`는 고치지 않았다. ROADMAP · ARCHITECTURE · IDEAS(네 줄)를 고쳤다.
  - 화면 7장: 디자인 A·B·C × 컴퓨터(1440×900) · 아이패드 버전(1180×820), 좁은 화면(390×844, 디자인 A · 아이패드 버전 — 0-13과 같음). 모두 데모 곡 '새벽 네 시', 시작 창 · 디자인 안내는 설정으로 건너뛰고 창 · 알림이 없는지 확인한다.
  - 매번 같게: 어두운 화면 고정 · 움직임 줄이기 · 재생 안 함 · 오디오 켜진 뒤 · 글꼴 4종과 쓰인 조각을 다 받은 뒤 · 다시 불러온 화면 · 매 프레임 그리기 멈춤 · 포커스 · 커서 없앰 · 크롬 그리기 옵션. 화면마다 빈 저장 공간에서 두 번 찍어 PNG가 바이트까지 같아야 초록.
- 결정: 촬영은 점검과 따로 둔다(번호 없는 파일 · 따로 워크플로). 이유: 통과 · 실패를 보는 검사가 아니라 그림을 남기는 일이고, 점검 시간을 늘리지 않는다. PR마다 도는 것은 제품 책임자가 골랐다(0-18 전후 비교에 바로 쓰려고).
- 결정: 앱을 다시 그리게 하지 않고 "한 번 열어 글꼴을 받은 뒤 다시 불러온 화면"을 찍는다. 이유: 처음 판은 `U.inval('all')` + resize 사건으로 다시 그렸는데, 그러면 디자인 B · C의 연주 칸이 로봇 보컬 패드에서 드럼 킷으로 바뀌었다(앱 상태가 바뀜, 알려진 문제의 앱 문제 2).
- 확인:
  - 첫 판 [실행](https://github.com/jinnsei99/ullim/actions/runs/43052420803)은 빨강이었다. 7장 중 3장이 두 번 찍은 그림끼리 달랐다. 그림을 받아 점마다 비교해 보니 C 컴퓨터 · C 아이패드는 패드 편집기 파형 눈금 숫자의 글꼴(681점), B 아이패드는 패드 둥근 모서리 69점의 색이 1씩 달랐다. 이 뒤로 두 그림이 다르면 결과에 점 수 · 색 차이 · 영역이 나오게 했다.
  - 둘째 판(다시 그리기 + 크롬 옵션) [실행](https://github.com/jinnsei99/ullim/actions/runs/43053307944)은 초록이었다. 다시 실행한 시도 2도 지문 7개가 같았다. 하지만 위 결정 이유(연주 칸이 바뀜) 때문에 버렸다.
  - 마지막 판(13c6528) [실행](https://github.com/jinnsei99/ullim/actions/runs/43054325040): 시도 1 · 시도 2 모두 초록이고 지문 7개가 시도끼리 같다: `01` 9a8844919f11 · `02` 2e6b3d395cf3 · `03` bf67f56cb84b · `04` cd6535f569ba · `05` 202c07aa0b26 · `06` 81ff786e4ce2 · `07` d06786fd3f68. `03` · `06`은 첫 판에서 두 번 찍은 그림 중 하나와 같은 지문이라, 글꼴만 맞추고 화면 내용은 그대로임을 확인했다. 같은 커밋의 '점검'도 초록이었다(`lib` 고친 뒤 13~15 그대로).
  - 그림 7장을 받아 Claude가 눈으로 봤다. 7장 모두 데모 곡(트랙 7개)이 열린 어두운 화면이고, 창 · 알림이 없고, 재생 위치 `1. 1. 1`이며, 한국어 글꼴이 IBM Plex Sans KR로 보인다. 디자인 · 버전 · 좁은 화면이 이름과 맞다.
- 확인하지 못한 것: 제품 책임자가 직접 받아 넘겨 본 것. '손으로 실행'은 워크플로가 `main`에 들어간 뒤에만 Actions 탭에 단추가 생겨서 머지 전에는 시험하지 못했다(→ 위 머지 기록에서 확인함). 두 그림이 달라 빨강이 되는 것은 첫 판 실행으로 봤지만, 글꼴을 못 받거나 창이 남아 빨강이 되는 것은 보지 못했다(코드만 읽어 확인). 네모(□)로 찍히는 글자가 무엇인지.
- 인수인계: 아래 'PR #15 머지' 기록 뒤로 다음 세션은 '다음 할 일' 1(0-17)이다. 화면을 더하려면 `shoot.mjs` 맨 위 `SHOTS`에 한 줄을 더한다. 그림이 두 번 다르게 찍히면 결과의 "영역"을 보고 그 자리에서 움직이는 것을 찾는다(이번에는 글꼴 · 그래픽 처리였다).

### 2026-11-12 — PR #13 머지 · 배포 확인
- 한 일: 제품 책임자 승인으로 Claude가 PR #13을 머지 커밋으로 합쳤다(047e5a5). PR의 '점검'([실행](https://github.com/jinnsei99/ullim/actions/runs/43050687017))은 초록이었다. `ci/pages-node24` 브랜치는 지우지 않았다.
- 확인: 머지 뒤 '사이트 배포'([실행](https://github.com/jinnsei99/ullim/actions/runs/43050946337)) · '점검'([실행](https://github.com/jinnsei99/ullim/actions/runs/43050945709))이 초록이었다.
  - 배포 로그에서 `checkout@v7` · `configure-pages@v6` · `upload-pages-artifact@v5` · `deploy-pages@v5` · `upload-artifact`(v7.0.0 고정 SHA)를 받았고, 올릴 파일은 265개로 전과 같았다.
  - 배포 Annotations에 Node.js 20 경고가 없어졌다. 남은 것은 "ubuntu-latest가 Ubuntu 26으로 옮겨 간다"는 안내(notice) 하나로, 점검 실행에도 원래 있던 것이다.
  - 점검 Annotations 다섯 줄은 PR #11 머지 뒤 `main` 실행과 같은 숫자였다.
  - 실제 사이트에서 `/ullim/` · `index.html` · `js/main.js` · `sw.js`는 200, `.github/workflows/pages.yml` · `.github/check/run.mjs`는 404였다. Claude 앱 안 브라우저로 새 주소를 열자 데모 곡 '새벽 네 시'(트랙 7개)가 불러와지고 콘솔 오류는 0이었다.
- 확인하지 못한 것: 사이트에서 재생 소리 · 서비스 워커 · 오프라인은 보지 않았다(앱 파일은 바뀌지 않았고, Claude 앱 안 브라우저는 서비스 워커를 등록하지 못한다).

### 2026-11-12 — 배포 워크플로 액션을 Node 24용으로 (PR #13)
- 한 일: `main`(c73442e)에서 `ci/pages-node24` 브랜치를 만들고 `.github/workflows/pages.yml`의 액션 네 개를 올렸다: `checkout` v4 → v7(점검 워크플로와 같은 판), `configure-pages` v5 → v6, `upload-pages-artifact` v3 → v5(안에서 `upload-artifact` v7을 부른다), `deploy-pages` v4 → v5(PR [#13](https://github.com/jinnsei99/ullim/pull/13)). 네 판 모두 `action.yml`이 `node24`인 것을 직접 열어 확인했다(2026-11-12 기준 최신 큰 판). 올릴 파일을 모으는 단계 · 권한 · 나머지는 그대로다.
- 판단: `upload-pages-artifact` v4부터 점(.)으로 시작하는 파일을 올리지 않는다. 저장소에서 그런 파일은 `.git` · `.github`뿐이고 원래 빼고 올리므로 영향이 없다(`git ls-files`로 확인).
- 확인: 배포는 `main`에서만 돌아서 PR에서는 '점검'만 돈다. 배포 결과는 머지 뒤 기록에 적는다. 바꾸기 전 배포([실행](https://github.com/jinnsei99/ullim/actions/runs/43037175487))는 올릴 파일 265개였고 Annotations에 "Node.js 20 is deprecated … `checkout@v4`, `configure-pages@v5`, `deploy-pages@v4`, `upload-artifact@v4`" 경고가 있었다.

### 2026-11-11 — PR #11 머지
- 한 일: 제품 책임자 요청으로 Claude가 PR #11(0-15)을 머지 커밋으로 합쳤다(fd48eab, 빨강 시험 · 되돌린 커밋 기록이 남도록). `ci/check-genre-templates` 브랜치는 지우지 않았다.
- 확인: 머지 뒤 `main` 푸시의 '점검'([실행](https://github.com/jinnsei99/ullim/actions/runs/43041435169)) · '사이트 배포'([실행](https://github.com/jinnsei99/ullim/actions/runs/43041435176))가 초록이었다. 점검 Annotations에 다섯 줄이 떴고, 0-15 줄(장르별 10줄 포함)은 PR의 마지막 초록 실행([43039460079](https://github.com/jinnsei99/ullim/actions/runs/43039460079))과 글자 그대로 같았다. 실제 사이트에서 `/ullim/` · `index.html` · `js/templates.js`는 200, `.github/check/15-genre-templates.mjs`는 404였다. `.github/check/README.md`는 배포 직후 503이 한 번 나온 뒤 404였고, 내용이 나온 적은 없다.
- 확인하지 못한 것: 앱은 사이트에서 직접 열어 재생해 보지 않았다(앱 파일은 바뀌지 않았고, `main` 점검이 헤드리스 크롬으로 열고 재생 · 렌더했다).

### 2026-11-11 — 점검 5 장르 템플릿 (0-15, PR #11)
- 한 일: `main`(202eb89)에서 `ci/check-genre-templates` 브랜치를 만들고 `.github/check/15-genre-templates.mjs`(136줄)를 더했다(PR [#11](https://github.com/jinnsei99/ullim/pull/11), 받는 쪽은 `main`).
  - `lib/browser.mjs`로 앱을 헤드리스 크롬에서 한 번 연다(14와 같은 모양). 장르(`U.GENRES`)마다 페이지 안에서 `U.genreProject(id)` → 클립이 가장 많은 씬 → `U.renderOffline(p, {from: 0, to: 4마디, scene, sampleRate: 44100, tail: 2})`(내보내기 창 '세션 씬 하나 · 4마디'와 같은 길) → 4마디 RMS와 끝 여운까지의 피크를 잰다.
  - 빨강: 무음(RMS -60 dB 아래) · 넘침(피크 0 dBFS 위) · NaN · 무한대 · 클립 있는 씬 없음 · 렌더 오류 · 렌더 중 콘솔 오류 · 장르 목록 없음 · 크롬 없음 · 240초 초과. 경고만: RMS가 파일 맨 위 기준표 `REF_RMS`에서 ±3 dB 넘게 벗어남 · 기준표에 없는 장르 · 기준표에만 있는 장르.
  - `.github/check/README.md` 검사 목록, ARCHITECTURE 점검 절, IDEAS(어레인지먼트 전체 렌더)에 한 줄씩 더했다. 앱 파일 · 워크플로 · `run.mjs` · `lib/`는 고치지 않았다.
- 결정: 렌더할 4마디는 템플릿에서 가장 꽉 찬 씬(하우스 · 테크노 · 트랩 · 드럼 앤 베이스 · 퓨처 베이스는 '드롭', 로파이 · 재즈 힙합은 '메인', 록 '기타 솔로', 팝 밴드 '프리코러스', 샘플 플립 '훅')으로 했다(제품 책임자 승인). 이유: 어레인지먼트 처음 4마디(인트로)는 일부러 조용한 장르가 많아(드럼 앤 베이스 -26 dB, 재즈 힙합 -25 dB) 무음 기준을 세우기 애매하다.
- 결정: 지금 값에서 벗어난 것은 빨강이 아니라 경고(±3 dB)로만 띄운다(제품 책임자 승인). 이유: 3 dB는 귀로 확실히 들리는 차이이고, 렌더는 두 번 돌려도 0.1 dB까지 같아 잘못 울릴 걱정이 적다. 소리를 일부러 바꾼 경우가 있으니 막지는 않는다. 기준표는 이 컴퓨터(Claude 앱 안 브라우저)에서 잰 값으로 넣었고, Actions 헤드리스 크롬이 잰 값과 10종 모두 0.1 dB까지 같았다.
- 지금 값(RMS / 피크 dB): 하우스 -11.1 / -0.7 · 테크노 -10.9 / -0.6 · 트랩 -14.9 / -0.8 · 드럼 앤 베이스 -13.1 / -0.4 · 로파이 힙합 -15.0 / -0.8 · 재즈 힙합 -15.3 / -0.7 · 록 밴드 -10.5 / -0.5 · 팝 밴드 -12.8 / -0.5 · 퓨처 베이스 -10.9 / -0.6 · 샘플 플립 -10.7 / -0.6.
- 확인 (Annotations는 `gh api …/check-runs/…/annotations`로 받았고, 실행 화면은 로그인하지 않은 브라우저(Claude 앱 안 브라우저, "Sign in to view logs"가 뜨는 상태)로 열어 요약이 보이는 것을 확인했다):
  - 초록: [실행](https://github.com/jinnsei99/ullim/actions/runs/43038806939). `장르 템플릿: 10종 모두 소리 남 · 넘침 0 (가장 꽉 찬 씬 4마디)` 아래 장르마다 한 줄. 11~14의 Annotations는 `main`과 같다. 경고 0.
  - 빨강: `js/templates.js` `genreProject()`에 `if (g.id === 'lofi') t.on = false;` 한 줄(로파이 템플릿의 트랙을 모두 끔)을 넣은 시험 커밋 [실행](https://github.com/jinnsei99/ullim/actions/runs/43039160086). `장르 템플릿: 문제 1개 (10종 중 통과 9종)` · `로파이 힙합 (메인): 무음 (RMS -∞ dB, 기준 -60 dB 아래)`. 나머지 9종과 11~14는 초록이었다(14의 로파이 견본은 얼려 둔 파일이라 그대로).
  - 되돌림: `git revert`("This reverts commit …" 줄 남김) 뒤 다시 초록 [실행](https://github.com/jinnsei99/ullim/actions/runs/43039460079). `git diff origin/main -- js/`가 비어 있다.
- 앱에서 찾은 문제: 없다. 10종 모두 소리가 나고, 넘침 · NaN 0, 렌더 중 콘솔 오류 0이었다.
- 확인하지 못한 것: 넘침 · NaN · 콘솔 오류로 빨강이 되는 것과 ±3 dB 경고가 뜨는 것(위 알려진 문제). Summary 칸의 표는 로그인해야 보여서 보지 못했다(Annotations · 로그의 장르별 줄로 대신 확인). `main` 푸시 점검(→ 위 머지 기록에서 확인함). 이 컴퓨터에는 Node가 없어 검사는 Actions에서만 돌렸다(페이지 안에서 도는 `probe` 함수는 앱 안 브라우저에서 파일 글자 그대로 먼저 시험했다). 렌더한 소리를 귀로 듣지는 않았다.
- 인수인계: 다음 세션은 '다음 할 일' 1(0-16)이다(PR #11은 위 기록대로 머지함). 템플릿 소리를 일부러 바꾸면 점검이 노란 경고를 띄운다. 들어 보고 괜찮으면 `15-genre-templates.mjs` 맨 위 `REF_RMS`를 결과에 나온 새 값으로 고친다. 새 장르를 더하면 기준표에 한 줄을 더한다(안 더하면 경고). 0-D 촬영도 `lib/browser.mjs`의 `newPage` · `openApp`으로 화면을 열 수 있다(스크린샷은 CDP `Page.captureScreenshot`).

### 2026-11-11 — PR #9 머지
- 한 일: 제품 책임자 요청으로 Claude가 PR #9(0-15 준비)를 머지 커밋으로 합쳤다(9f33134, 빨강 시험 · 되돌린 커밋 기록이 남도록). `ci/check-lib` 브랜치는 지우지 않았다.
- 확인: 머지 뒤 `main` 푸시의 '점검'([실행](https://github.com/jinnsei99/ullim/actions/runs/43035583442)) · '사이트 배포'([실행](https://github.com/jinnsei99/ullim/actions/runs/43035583460))가 초록이었다. 점검 Annotations는 머지 전 `main` 실행([43026910062](https://github.com/jinnsei99/ullim/actions/runs/43026910062))과 글자 그대로 같았다. 실제 사이트에서 `/ullim/` · `index.html` · `sw.js`는 200, `.github/check/lib/browser.mjs` · `13-app-open.mjs` · `README.md`는 404였다.
- 확인하지 못한 것: 앱은 사이트에서 직접 열어 재생해 보지 않았다(앱 파일은 바뀌지 않았고, `main` 점검이 헤드리스 크롬으로 열고 재생했다).

### 2026-11-11 — 점검 13 · 14의 크롬 부분 모으기 (0-15 준비, PR #9)
- 한 일: `main`(594e99c)에서 `ci/check-lib` 브랜치를 만들었다. 13 · 14에 똑같이 들어 있던 웹 서버 · 크롬 켜기 · CDP · 앱 열기 · 끝 정리를 `.github/check/lib/browser.mjs`(181줄) 하나로 옮기고, 두 검사는 그것을 가져다 쓰게 고쳤다(두 파일에서 298줄을 지우고 31줄을 더했다. 각각 약 130줄 줄었다). 화면 목록 · 재생 시험 · 견본 셈 · 결과 출력은 각 검사에 그대로 두었다. 오류 문구 · 시간 제한 · 크롬 옵션은 한 글자도 바꾸지 않았다.
  - 다른 점 하나를 풀었다: 13은 오류를 화면마다, 14는 "지금 여는 견본"에 모은다. 그래서 `newPage`가 기록을 받거나 기록을 돌려주는 함수를 받는다(14는 `() => current`). 워커의 사건은 부모 페이지와 같은 기록에 간다(전과 같음).
  - `.github/check/README.md` '검사 더하기'에 한 줄, ARCHITECTURE 점검 절에 한 줄을 더했다. IDEAS의 "크롬 부분 모으기" 줄을 지우고 "결과 출력 부분도 모으기"를 더했다. 앱 파일 · 워크플로 · `run.mjs`는 고치지 않았다.
- 결정: `lib/`는 한 파일로 했다. 결과 출력(Annotations · Summary)은 11 · 12에도 있어서 이번 범위 밖으로 두었다(IDEAS).
- 확인 (Annotations는 `gh api …/check-runs/…/annotations`로 받아 글자 그대로 비교했다):
  - 초록: [실행](https://github.com/jinnsei99/ullim/actions/runs/43031804609). Annotations 네 줄과 견본 11줄이 바로 전 `main` 실행([43026910062](https://github.com/jinnsei99/ullim/actions/runs/43026910062))과 똑같다. 로그의 화면 8줄(`재생 3.9박` 등)도 같다.
  - 13 빨강: 0-13 때의 시험 커밋(`js/ui-shell.js` 314번째 줄 `U.trackLabl` 오타)을 그대로 다시 얹은 [실행](https://github.com/jinnsei99/ullim/actions/runs/43032070592). 디자인 C 컴퓨터 · 아이패드 두 화면만 `콘솔 오류 · js/ui-shell.js 314번째 줄: render shell TypeError: U.trackLabl is not a function`. 0-13 Annotations는 예전 빨강([43010239972](https://github.com/jinnsei99/ullim/actions/runs/43010239972))과 똑같고, 14는 초록이었다(디자인 A로 열기 때문).
  - 14 빨강: 0-14 때의 시험 커밋(`duck` → `pump`)을 다시 얹은 [실행](https://github.com/jinnsei99/ullim/actions/runs/43032321203). `예전 프로젝트: 문제 10개 (견본 11개 중 그대로 6개)`(견본 5개가 normalize 뒤 · 파일로 연 뒤 빨강)이고, Annotations 전체가 예전 빨강([43024786337](https://github.com/jinnsei99/ullim/actions/runs/43024786337))과 똑같다. 13은 초록이었다.
  - 되돌림: 두 시험 모두 `git revert`("This reverts commit …" 줄 남김) 뒤 다시 초록 [실행](https://github.com/jinnsei99/ullim/actions/runs/43032640026). Annotations가 `main`과 똑같고 `git diff origin/main -- js/`가 비어 있다.
- 확인하지 못한 것: 14의 "견본을 연 뒤 콘솔 오류" 길(기록을 돌려주는 함수로 사건을 받는 곳)은 빨강 시험이 지나가지 않았다(`duck` 시험은 수만 바뀐다). 같은 사건 처리 코드는 13 빨강으로 확인됐다. 바깥 파일 경고(`::warning`)는 이번에 한 번도 나오지 않아 보지 못했다. `main` 푸시 점검(머지 뒤). 이 컴퓨터에는 Node가 없어 Actions에서만 돌렸다. 앱 파일이 바뀌지 않아 앱은 직접 열지 않았다(점검이 헤드리스 크롬으로 8화면을 열고 재생했다).
- 인수인계: 다음 세션은 '다음 할 일' 1(0-15)이다(PR #9는 위 기록대로 머지함). 0-15 검사는 `lib/browser.mjs` 맨 위의 "쓰는 순서"를 따른다. 앱을 한 번 열어 여러 번 계산하는 모양은 14의 `run()`이 본보기이고, 오프라인 렌더는 `page.evaluate`로 페이지 안에서 돌린다(14의 `probe`처럼 함수를 글자로 보내면 된다). 결과 출력은 14 끝부분을 따라 쓴다.

### 2026-11-11 — PR #7 머지
- 한 일: 제품 책임자 요청으로 Claude가 PR #7(0-14)을 머지 커밋으로 합쳤다(빨강 시험 · 되돌린 커밋 기록이 남도록). `ci/check-old-projects` 브랜치는 지우지 않았다.
- 확인: 머지 뒤 `main` 푸시의 '점검'([실행](https://github.com/jinnsei99/ullim/actions/runs/43025924586)) · '사이트 배포'([실행](https://github.com/jinnsei99/ullim/actions/runs/43025924559))가 초록이었다. 점검 Annotations에 네 줄(… · `예전 프로젝트: 견본 11개 모두 그대로 (트랙 · 장치 · 클립 수 바뀐 것 0 · 오류 0)`)이 떴다. 실제 사이트에서 `/ullim/` · `index.html` · `sw.js`는 200, `.github/check/14-old-projects.mjs` · `projects/README.md`는 404였다. 견본 `projects/2026-11-11/demo.ullim.json`은 배포 직후 503이 몇 번 나온 뒤 404였고, 내용이 나온 적은 없다.
- 확인하지 못한 것: 앱은 사이트에서 직접 열어 재생해 보지 않았다(앱 파일은 바뀌지 않았고, `main` 점검이 헤드리스 크롬으로 열고 재생했다).

### 2026-11-11 — 점검 4 예전 프로젝트 열기 (0-14, PR #7)
- 한 일: `main`(2e4be66)에서 `ci/check-old-projects` 브랜치를 만들었다. `.github/check/14-old-projects.mjs`(점검), 견본 11개 `.github/check/projects/2026-11-11/*.ullim.json`, 견본 규칙 · 만드는 법 `.github/check/projects/README.md`를 더했다(PR #7, 받는 쪽은 `main`).
  - 견본: 데모 곡 '새벽 네 시'(`demo`)와 장르 템플릿 10종(`genre-house` … `genre-flip`). 이 컴퓨터에서 앱을 띄우고 Claude 앱 안 브라우저에서 `U.files.build(U.normalize(U.demoProject() / U.genreProject(id)))`로 만들었다. 앱의 '파일로 저장'과 같은 함수라 사람이 저장한 파일과 같다. 개인 프로젝트는 넣지 않았다. 모두 `media`가 비어 있고(`user:` 소리 없음), 합쳐 약 750KB다. `.github` 안이라 사이트에 올라가지 않는다.
  - 검사: 0-13과 같은 방식(웹 서버 · 헤드리스 크롬 · CDP, 그 부분은 13에서 복사)으로 앱을 한 번 연다(시작 창 건너뜀). 견본마다 파일에 적힌 트랙 · 리턴 · 장치(모든 트랙 · 리턴 · 마스터) · 클립(세션 칸 + 어레인지먼트) 수를 세고, `U.normalize()`를 지난 뒤와 앱의 '파일 열기'(`U.files.openFile`)로 실제로 연 뒤에 다시 센다. 오류 · 콘솔 오류 · 수가 달라짐(사라진 장치 종류 이름까지) · 곡 이름이 다름 · 견본 없음이면 빨강이다.
  - `.github/check/README.md` 검사 목록에 한 줄, `CLAUDE.md` 함정 3에 "형식을 바꾸기 전에 새 날짜 견본을 만든다"는 줄, IDEAS에 두 줄(크롬 부분 모으기 · 견본 재생 시험)을 더했다. 앱 파일 · 워크플로 · `run.mjs` · `13-app-open.mjs`는 고치지 않았다.
- 결정: 견본은 한 번 넣으면 고치지 않고, 형식이 바뀌면 새 날짜 폴더를 더한다. 이유: 그날 형식으로 저장된 "예전 파일"이라서 의미가 있다.
- 결정: 크롬 부분은 13을 고치지 않으려고 복사했다(제품 책임자 승인). 0-15에서 셋째로 쓰기 전에 한 파일로 모으는 것을 IDEAS에 적었다.
- 확인:
  - 초록: [실행](https://github.com/jinnsei99/ullim/actions/runs/43024481817). `예전 프로젝트: 견본 11개 모두 그대로 (트랙 · 장치 · 클립 수 바뀐 것 0 · 오류 0)` 아래 견본마다 한 줄(`2026-11-11/demo '새벽 네 시': 트랙 7 · 장치 18 · 클립 37 그대로` 등).
  - 빨강: 장치 종류 `duck`(사이드체인 펌핑)의 이름을 앱 코드 전체(5개 파일 7줄)에서 `pump`로 바꾼 시험 커밋 [실행](https://github.com/jinnsei99/ullim/actions/runs/43024786337). 파일 목록 · JS 문법 · 앱 열기(새로 만드는 데모 곡은 새 이름을 씀)는 초록이고, 0-14만 빨강이었다. `duck`을 쓰는 견본 5개(demo · dnb · future · house · techno)가 `장치 18 → 17 · 사라진 장치 종류 'duck' 1개`처럼 normalize 뒤 · 파일로 연 뒤 모두 빨강, 나머지 6개는 그대로였다. CLAUDE.md 함정 3("장치 종류 이름을 바꾸면 예전 프로젝트에서 그 장치가 조용히 사라진다") 그대로다.
  - 되돌림: `git revert`(이번에도 "This reverts commit …" 줄을 남겼다) 뒤 다시 초록 [실행](https://github.com/jinnsei99/ullim/actions/runs/43025018857). `git diff origin/main -- js/`가 비어 있음을 확인했다.
  - 초록 · 빨강 실행 화면 Annotations 칸의 요약은 로그인하지 않은 브라우저(Claude 앱 안 브라우저, "Sign in to view logs"가 뜨는 상태)로 확인했다.
- 앱에서 찾은 문제: 없다. 견본 11개가 모두 오류 없이 열리고 수가 그대로였다.
- 확인하지 못한 것: `main` 푸시로 도는 점검(→ 위 머지 기록에서 확인함). 사용자 오디오가 담긴 파일 열기(위 알려진 문제). 이 컴퓨터에는 Node가 없어 검사는 Actions에서만 돌렸다(검사 안에서 쓰는 셈 코드는 앱 안 브라우저에서 먼저 시험했다).
- 인수인계: 다음 세션은 '다음 할 일' 1(0-15)이다. 견본을 더하는 법은 `.github/check/projects/README.md`(콘솔에 붙여 넣는 코드가 있다). 검사에 견본 폴더를 따로 적을 필요는 없다(`projects/` 아래 날짜 폴더를 모두 읽는다).

### 2026-11-11 — PR #4 · #5 머지
- 한 일: 제품 책임자 요청으로 Claude가 PR #4(0-12) → PR #5(0-13) 순서로 머지 커밋으로 합쳤다(빨강 시험 · 되돌린 커밋 기록이 남도록). `ci/check-js-syntax` · `ci/check-app-open` 브랜치는 지우지 않았다.
- 확인:
  - #4 머지 뒤 `main` 푸시의 '점검' · '사이트 배포'가 초록이었다.
  - #5 머지 뒤에도 둘 다 초록이었다(점검 [실행](https://github.com/jinnsei99/ullim/actions/runs/43019063113), 배포 [실행](https://github.com/jinnsei99/ullim/actions/runs/43019063127)). 점검 Annotations에 세 줄(`파일 목록: js 43개 일치 (…)` · `JS 문법: 44개 파일 오류 0 (…)` · `앱 열기: 화면 8개 콘솔 오류 0 · 데모 곡 '새벽 네 시' 트랙 7개 불러옴 · 재생 8/8`)이 떴다.
  - 실제 사이트에서 `/ullim/` · `index.html`은 200이었다. `.github/check/13-app-open.mjs` · `run.mjs`는 404여서 점검 파일이 올라가지 않았다. 배포 직후 몇 번은 503이 섞였지만 다시 열면 404였고, 내용이 나온 적은 없다.
- 참고: #4를 머지한 뒤 GitHub의 #5 '바뀐 파일' 목록에 `12-js-syntax.mjs`가 한동안 남아 보였다. `git diff origin/main origin/ci/check-app-open`로 보면 실제 차이는 4개 파일뿐이었다(화면 갱신이 늦었을 뿐).
- 확인하지 못한 것: 앱은 사이트에서 직접 열어 재생해 보지 않았다(머지 뒤 `main` 점검이 헤드리스 크롬으로 8화면을 열고 재생했다).

### 2026-11-11 — 점검 3 앱 열기 (0-13, PR #5)
- 한 일: PR #4가 머지 전이라 `ci/check-js-syntax` 위에 `ci/check-app-open` 브랜치를 만들고 `.github/check/13-app-open.mjs`를 더했다(PR #5, 받는 쪽은 `main`).
  - 저장소를 Node 웹 서버로 `/ullim/` 아래에 띄운다(`.git` · `.github`는 사이트처럼 404).
  - Actions 이미지(Ubuntu 26.04)에 깔린 구글 크롬(이미지 안내 문서에서 156 확인)을 헤드리스로 켠다. 크롬은 CDP로 직접 움직인다(Node 24 기본 `WebSocket`).
  - 화면 8가지를 빈 저장 공간(브라우저 컨텍스트)에서 하나씩 연다: 처음 온 사람(설정 없음) · 디자인 A·B·C × 컴퓨터(1440×900) · 아이패드(1180×820) · 좁은 화면(390×844, 아이패드 버전). 디자인 · 버전은 앱이 읽기 전에 `ullim:prefs:v1`에 넣는다.
  - 화면마다 바라던 디자인 · 버전 · 좁은 화면으로 열렸는지, 데모 곡(이름 · 트랙 수가 `U.demoProject()`와 같은지)을 본다. 재생 단추를 실제로 눌러 2초 뒤 소리 시계(`heardBeat`)와 스케줄러(`schedB`)가 1박 넘게 갔는지도 본다. 처음 온 사람은 시작 창이 떴는지 적고 Escape로 닫은 뒤 재생한다.
  - `.github/check/README.md` 검사 목록에 한 줄 더했다. 앱 파일 · 워크플로 · `run.mjs`는 고치지 않았다.
- 결정: Playwright 대신 CDP로 직접(제품 책임자 승인). 이유: 설치할 것(npm · `package.json` · 브라우저 내려받기)이 없고 워크플로를 고치지 않는다. 대신 검사 파일이 약 260줄로 길다.
- 결정: 바깥 사이트(구글 글꼴)를 못 불러온 것은 빨강이 아니라 경고(`::warning`)로만 남긴다. 이유: 앱 잘못이 아니라 인터넷 사정일 수 있다.
- 결정: 처음 만든 판은 설정이 안 먹어 모두 A로 열려도 초록이 될 수 있었다. 그래서 "바라던 화면으로 열렸는지"를 빨강 조건에 더했다(두 번째 커밋).
- 확인:
  - 초록: 첫 판 [실행](https://github.com/jinnsei99/ullim/actions/runs/43009798911), 화면 확인을 더한 판 [실행](https://github.com/jinnsei99/ullim/actions/runs/43010047279). 요약은 `앱 열기: 화면 8개 콘솔 오류 0 · 데모 곡 '새벽 네 시' 트랙 7개 불러옴 · 재생 8/8`이고, 화면마다 `재생 3.9박`, 처음 온 사람은 `시작 창 뜸`이었다.
  - 빨강: `js/ui-shell.js` 314번째 줄(디자인 C 작업대 탭 줄)의 `U.trackLabel`을 `U.trackLabl`로 틀린 시험 커밋 [실행](https://github.com/jinnsei99/ullim/actions/runs/43010239972). `디자인 C · 컴퓨터 버전`과 `디자인 C · 아이패드 버전` 두 화면만 `콘솔 오류 · js/ui-shell.js 314번째 줄: render shell TypeError: U.trackLabl is not a function`로 빨강이었다. 다른 6화면과 파일 목록 · JS 문법은 초록이었다.
  - 되돌림: `git revert`(이번에는 "This reverts commit …" 줄을 남겼다) 뒤 다시 초록 [실행](https://github.com/jinnsei99/ullim/actions/runs/43010419226). `git diff origin/main -- js/`가 비어 있음을 확인했다.
  - 빨강 · 초록 실행 화면 Annotations 칸의 요약은 로그인하지 않은 브라우저(Claude 앱 안 브라우저, "Sign in to view logs"가 뜨는 상태)로 확인했다.
- 앱에서 찾은 문제: 없다. 8화면 모두 콘솔 오류 0, 앱 파일 404 0, 바깥 파일 경고도 0이었다.
- 확인하지 못한 것: `main` 푸시로 도는 점검(머지 뒤 처음 돈다). 워커 안 오류가 빨강이 되는지(위 알려진 문제). 사파리 · 실제 아이패드. 이 컴퓨터에는 Node가 없어 Actions에서만 돌렸다.
- 인수인계: 다음 세션은 '다음 할 일' 1(#4 → #5 머지 확인) → 2(0-14)다. 크롬이 필요한 검사는 `13-app-open.mjs`의 1~3절(웹 서버 · 크롬 켜기 · CDP)을 가져다 쓴다. 5절(결과 출력)은 11 · 12와 같은 방식이다. 화면을 더 넣으려면 맨 위 `SCREENS`에 한 줄을 더한다.

### 2026-11-10 — 점검 2 JS 문법 (0-12, PR #4)
- 한 일: `main`에서 `ci/check-js-syntax` 브랜치를 만들고 `.github/check/12-js-syntax.mjs`를 더했다. 저장소의 모든 `.js` 파일(`.git` · `.github` · `node_modules` 빼고, 지금 `js/` 43개 + `sw.js` 1개)과 `index.html` 안에 직접 쓴 `<script>`(지금은 없음)를 Node `vm.Script`로 보통 스크립트처럼 읽어만 본다(실행하지 않음). 하나라도 끝까지 읽을 수 없으면 빨강이고 결과에 파일 · 줄 번호 · 오류 내용이 나온다. 검사할 파일을 못 찾아도 빨강. `.github/check/README.md` 검사 목록에 한 줄 더했다. 앱 파일 · 워크플로 · `run.mjs`는 고치지 않았다.
- 결정: 빨강 시험은 기존 파일 `js/model.js` 8번째 줄의 닫는 괄호 하나를 지운 시험 커밋으로 했다(제품 책임자 선택). 이유: "고치다가 괄호를 빠뜨린" 실수 그대로이고, 0-11은 초록인 채 0-12만 빨강이 되는 것을 보여 준다. 바로 `git revert`로 되돌려서 `js/`는 `main`과 같다(`git diff origin/main -- js/`가 비어 있음을 확인).
- 확인: 초록([실행](https://github.com/jinnsei99/ullim/actions/runs/42665363648), `JS 문법: 44개 파일 오류 0 (js/ 43 · sw.js 1)`) → 괄호를 지워 빨강([실행](https://github.com/jinnsei99/ullim/actions/runs/42665507918), `JS 문법: 오류 1개 … js/model.js 8번째 줄: SyntaxError: missing ) after argument list`, 같은 실행에서 파일 목록은 초록) → 되돌려 다시 초록([실행](https://github.com/jinnsei99/ullim/actions/runs/42665592062)). 빨강 · 초록 실행 화면 Annotations 칸에 요약이 보이는 것을 로그인하지 않은 브라우저(Claude 앱 안 브라우저, "Sign in to view logs"가 뜨는 상태)로 확인했다.
- 앱에서 찾은 문제: 없다. 44개 파일이 모두 문법 오류 없이 읽힌다.
- 확인하지 못한 것: `main` 푸시로 도는 점검(머지 뒤 처음 돈다). 앱은 열어 보지 않았다(앱 파일이 최종적으로 바뀌지 않음).
- 참고: 실행 화면 Annotations에 "ubuntu-latest가 Ubuntu 26으로 옮겨 간다"는 GitHub 안내가 함께 뜬다. 점검은 이미 Ubuntu 26.04에서 돌고 있어 영향은 없다.
- 인수인계: 다음 세션은 '다음 할 일' 1(PR #4 머지 확인) → 2(0-13). 새 검사는 `12-js-syntax.mjs` 끝부분(Annotations · Summary 출력)을 그대로 따라 쓰면 된다. 이번 되돌리기 커밋은 메시지에서 "This reverts commit …" 줄이 빠졌다(제목으로 어떤 커밋인지는 알 수 있다). 다음에는 그 줄을 지우지 말고 꼬리말만 덧붙인다.

### 2026-11-10 — PR #1 · #2 머지
- 한 일: 제품 책임자 요청으로 Claude가 PR #1(0-10) → PR #2(0-11) 순서로 머지 커밋으로 합쳤다(빨강 시험 · 되돌린 커밋 기록이 남도록). #1 머지 뒤 #2에 0-11 변경 4개 파일만 남은 것을 보고 #2를 머지했다. `ci/check-frame` · `ci/check-file-list` 브랜치는 지우지 않았다.
- 확인: `main` 푸시 두 번 모두 '점검'과 '사이트 배포'가 초록(마지막 점검 [실행](https://github.com/jinnsei99/ullim/actions/runs/42664094911), Annotations에 `파일 목록: js 43개 일치 (…)`). 실제 사이트에서 `/ullim/` · `index.html` · `sw.js`는 200, `.github/check/run.mjs` · `11-file-list.mjs`는 404 — 점검 파일이 사이트에 안 올라가는 것을 실제 배포로 확인했다.
- 확인하지 못한 것: 앱은 열어 재생해 보지 않았다(앱 파일이 바뀌지 않음).

### 2026-11-10 — 점검 1 파일 목록 맞추기 (0-11, PR #2)
- 한 일: `ci/check-frame` 위에 `ci/check-file-list` 브랜치를 만들고 `.github/check/11-file-list.mjs`를 더했다. `index.html`의 `<script src>` · `sw.js` `CORE`의 js · 실제 `js/` 폴더(하위 폴더 포함)를 서로 대 보고, 한쪽에만 있는 파일 · 없는 파일을 가리키는 줄 · 한 목록에 두 번 있는 줄 · 목록을 못 찾음이면 빨강이다. 순서와 js 아닌 파일은 보지 않는다. `.github/check/README.md`에 검사 목록과 요약 남기는 법을 적었다. 앱 파일 · `sw.js` · 워크플로 · `run.mjs`는 고치지 않았다.
- 결정: 요약 한 줄을 실행 화면 **Annotations** 칸(`::notice` / `::error`)에 남긴다. 이유: 처음에 넣은 Summary 칸(`GITHUB_STEP_SUMMARY`)과 로그는 로그인하지 않으면 안 보였다(로그인 안 한 브라우저로 확인). Annotations는 로그인 없이 보이고 PR 화면에도 뜬다. Summary 칸에도 그대로 남긴다.
- 결정: 빨강 시험은 기존 앱 파일을 고치지 않고, 어느 목록에도 없는 빈 파일 `js/zz-test.js`를 더해서 했다("파일을 더하고 목록을 안 고친" 실수 그대로).
- 확인: 초록([실행](https://github.com/jinnsei99/ullim/actions/runs/42663184800), `파일 목록: js 43개 일치 (index.html · sw.js CORE · js/ 폴더)`) → `js/zz-test.js`를 더해 빨강([실행](https://github.com/jinnsei99/ullim/actions/runs/42663267807), `문제 2개 … index.html에 없음: js/zz-test.js · sw.js CORE에 없음: js/zz-test.js`) → `git revert`로 되돌려 다시 초록([실행](https://github.com/jinnsei99/ullim/actions/runs/42663324385)). 두 실행 화면의 Annotations 칸에 요약이 보이는 것을 로그인하지 않은 브라우저로 확인했다. Annotations를 더하기 전에도 같은 시험을 한 번 했다(빨강 [실행](https://github.com/jinnsei99/ullim/actions/runs/42662910959)).
- 앱에서 찾은 문제: 없다. 지금 세 목록은 43개씩 정확히 일치한다.
- 확인하지 못한 것: `main` 푸시로 도는 점검(→ 위 머지 기록에서 확인함). Summary 칸은 로그인해야 보여서 직접 보지 못했다. 앱은 열어 보지 않았다(앱 파일이 바뀌지 않음).
- 인수인계: 다음 세션은 '다음 할 일' 1(0-12)부터 한다. `main`에서 브랜치를 만든다. 새 검사는 `11-file-list.mjs`의 결과 출력 부분(Annotations · Summary)을 그대로 따라 쓰면 된다.

### 2026-11-10 — 점검 틀 (0-10, PR #1)
- 한 일: `ci/check-frame` 브랜치에서 '점검' 워크플로(`.github/workflows/check.yml`)와 검사를 모두 차례로 돌리는 `.github/check/run.mjs`, 검사 더하는 법(`.github/check/README.md`)을 만들었다. 앱 파일 · `sw.js` · 배포 워크플로는 건드리지 않았다.
- 결정: 점검 파일은 `scripts/check/`가 아니라 `.github/check/`에 둔다(제품 책임자 승인). 이유: 배포가 원래 `.github`를 빼고 올리므로, 배포 워크플로를 고치지 않고도 점검 파일이 사이트에 나가지 않는다.
- 결정: 점검은 `main` 푸시 · PR · 손으로 실행할 때 돈다. 이유: 모든 브랜치 푸시에도 돌리면 PR 커밋 하나에 점검이 두 번 돌고 PR 화면에 두 줄씩 뜬다. PR 브랜치에 푸시하면 PR 쪽 점검이 돈다.
- 결정: 이 컴퓨터에 Node를 설치하지 않고 Actions(Node 24)에서만 돌린다.
- 확인: PR #1에서 초록([실행](https://github.com/jinnsei99/ullim/actions/runs/42658852606), 출력 `점검 틀이 돌았다`) → 실패하는 검사 `99-fail.mjs`를 넣어 빨강([실행](https://github.com/jinnsei99/ullim/actions/runs/42658972917), 출력 `점검 실패 1개: 99-fail.mjs`) → `git revert`로 되돌려 다시 초록([실행](https://github.com/jinnsei99/ullim/actions/runs/42659125194)). PR 화면 아래에 '점검'이 뜨는 것을 `gh pr checks`로 확인했다. 점검 실행에 Node 20 지원 끝 경고는 없었다. 제품 책임자가 PR 화면의 점검 표시와 빨강 실행을 보고 "된다"고 확인했다.
- 확인하지 못한 것: `main` 푸시로 도는 점검(머지 뒤 처음 돈다). 점검 파일이 사이트에 안 올라가는지는 배포 워크플로의 `--exclude '.github'`를 읽어서 확인했고, 실제 배포로는 보지 못했다(배포는 `main`에서만 돈다). 앱은 열어 보지 않았다(앱 파일이 바뀌지 않음).
- 인수인계: 다음 세션은 위 '다음 할 일' 1 → 2 순서로 한다. 검사를 더할 때는 `.github/check/README.md`만 따르면 되고, 워크플로나 `run.mjs`는 고치지 않아도 된다. 실패를 시험할 때는 커밋을 따로 만들고 `git revert`로 되돌려 기록을 남긴다(`git revert`는 `-q`를 받지 않는다).

### 2026-11-10 — 새 저장소로 이사 (0-2 ~ 0-9)
- 한 일: `git subtree split`으로 `ullim/`의 커밋 46개를 `jinnsei99/ullim` 맨 위로 옮기고, 문서 · 주소를 고치고, Pages 배포 워크플로를 만들었다. 옛 저장소는 PR #42로 `ullim/`을 이사 안내 두 파일(`index.html` 새 주소로 넘기기 · `sw.js` 옛 서비스 워커 정리)로 바꿨다. 가계부 파일과 워크플로 복사 단계는 그대로다.
- 결정: `sw.js` `CACHE`를 v33으로 올렸다. 이유: 옛 주소와 새 주소는 같은 사이트라 캐시 저장소를 함께 쓰므로, 이름이 같으면 옛 주소 정리가 새 앱 캐시까지 지울 수 있다. 정리 코드도 "옛 주소 파일만 담긴 `ullim-` 캐시"만 지운다.
- 결정: 프로젝트(IndexedDB) · 설정(localStorage)은 정리하지 않는다. 이유: 같은 사이트라 새 주소에서 그대로 쓰인다. 아이패드 홈 화면 앱만 저장 공간이 따로라 백업(0-3) 뒤에 옛 주소를 바꿨다.
- 확인: 흉내 사이트(헤드리스 크롬)에서 옛 앱 설치 → 안내 파일로 교체 → 옛 주소가 `?…#…`째 새 주소로 넘어가고 옛 등록 · 캐시만 사라지고 프로젝트가 보임. 실제 주소에서 두 저장소 배포 초록, 새 주소 데모 곡 재생 · 서비스 워커 등록 · 오류 0, 가계부 그대로. 제품 책임자가 컴퓨터 · 아이패드 체크리스트를 "된다"고 확인했다.
- 확인하지 못한 것: 옛 홈 화면 아이콘이 새 주소를 앱 안에서 여는지 사파리로 넘기는지는 따로 듣지 못했다. 백업 파일 수도 보지 못했다.

### 2026-11-10 — 문서를 저장소에 올림 (PR #41)
- 한 일: 바탕화면 `jinnsei`에 저장소를 클론하고 `docs/work-foundation` 브랜치에 문서 7개를 커밋·푸시해 PR #41을 만들었다. 앞으로 작업은 이 클론 폴더에서 한다.
- 확인: 문서를 쓸 때 본 사본과 저장소는 PR #40의 네 파일만 달랐다. README에서 빠진 63줄(빈 줄 제외)은 ARCHITECTURE와 한 줄씩 대조해 사라진 내용이 없음을 확인했다. `campus-gagyebu/` · `src/` · `server.ts`가 있는 것은 이름만 보고 확인했다(내용은 읽지 않음).
- 고친 것: PR #40에 맞춰 ARCHITECTURE(캐시 `ullim-v32`, 드럼 패드 기다리기 · 킷 제자리 바꾸기, 실제 줄 수)를 고쳤다. `CLAUDE.md` 함정 1은 금방 낡는 버전 숫자 대신 `sw.js`를 보게 바꿨고, 커밋 메시지가 영어 `feat:`/`fix:`인 것을 확인해 적었다.
- 결정: 커밋 이메일을 이 클론에만 `jinnsei9@gmail.com`으로 설정했다(제품 책임자 선택). 이유: 전체 설정의 이메일은 예전 커밋과 달라 GitHub 계정에 연결되지 않는다.
- 확인하지 못한 것: 앱은 열어 보지 않았다(문서만 바뀜).

### 2026-11-10 — 작업 기반 문서 (11-09 밤에 쓰고 오늘 마무리)
- 한 일: `ullim/` 사본을 읽고 CLAUDE.md 2개와 docs 4개를 만들었다. README의 개발 내용 68줄은 ARCHITECTURE로 옮겼고, 코드와 다른 설명("엔벌로프는 `setTargetAtTime`만")은 바로잡았다. 앱 코드는 고치지 않았다.
- 결정: 울림을 별도 저장소로 분리한다(제품 책임자 선택). 다른 앱을 건드릴 일이 없어지고 배포가 울림만의 것이 되는 대신, 주소가 바뀌어 홈 화면 앱을 다시 설치하고 프로젝트를 파일로 옮겨야 한다. 그래서 백업(0-3)을 옛 주소 정리(0-8)보다 앞에 뒀다.
- 결정: 디자인 규칙은 단계적으로 엄격하게 한다. 이유: 간격·글자 크기 토큰이 아직 없어서, "토큰만 쓴다"를 바로 걸면 화면을 고칠 수 없다.
- 결정: 단계 0에서 저장소 분리(0-B)를 자동 점검(0-C)보다 먼저 한다. 이유: 점검은 GitHub Actions에서 도니, 새 저장소에 한 번만 만든다.
- 확인하지 못한 것: 앱을 열어 보지 않았다(문서만 만듦). 진짜 저장소를 보지 못해 다른 앱 폴더·아이콘 파일·커밋 메시지 습관은 확인하지 못했다(→ 위 기록에서 확인함).

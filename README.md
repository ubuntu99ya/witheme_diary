# 위드미일기장 — 위드미(WithMe) 일기장 PWA v1.3.14 + `.mdw` 변환기

옛날 윈도우용 **위드미(WithMe)** 일기장을 그대로 되살려, **윈도우(Chrome·Edge)와 안드로이드(Chrome)** 에서 함께 쓰는 일기 앱입니다.
- **v1.3.14** — 달력 · 에디터 · 홈 대개편: **월간 달력 꽉 채우기 + 날짜 바텀시트(안에 `+ 이 날 쓰기`)** · **상단 쓰기 버튼 삭제, 우하단 `+`는 항상 새 일기** · **주간 달력 150/135px + 글 많은 날 동적 높이 + 좌우 스와이프 수정(`touch-action: pan-y`)** · **하루 여러 편 공평 분할(1~2줄) + `+N건`** · **헤더 46px 슬림** · **작은 달력 스와이프 + 일요일·공휴일 빨간 날** · **달력·목록 `‹ ›` 화살표(달력 버튼 오른쪽) · 목록 좌우 스와이프 · 상단 기간 표시 · 날짜 선택 자동 스크롤·강조** · **자동 임시저장 + `이어서 쓰기` 배너/버리기** · **보기 본문 더블탭 → 수정** · **사진 길게 눌러 드래그 이동** · **네이버 블로그풍 인용구 블록** · **코드/들여쓰기/내어쓰기 삭제 · 글자색 A밑줄·형광펜 아이콘** · **전환형 한 줄 툴바(기본/서식/편집) + 편집 보조 도구(A·X·C·V·▲▼◀▶·최상단/최하단)** · **최근 본 기록 🕘 빠른 전환** · **홈 `다시 꺼낸 하루` + `오늘의 명언` + 자유 카드 2개 + `홈 화면 구성`(순서·표시·카드 관리)** · **사진 전체 사진/연도별** · **검색 태그·기분 칩 + 사진/녹음/위치/종류/연도 필터** · **하단 탭 다시 누르기 내부 전환** · **뒤로가기 홈 2초 쿨타임 + 더블백(토스트 위쪽)** · **스크롤 위치 복원 + ↑ 맨 위로 버튼** · **설정 목록형 하위 화면 개편**
  - **달력**: 월간 달력이 하단 탭바까지 꽉 찹니다(칸 95~115px · 2~3줄 미리보기). 날짜를 누르면 오버레이 바텀시트(`#cal-day-sheet`)가 열려 그 날의 일기·일정 목록과 `+ 이 날 쓰기` 버튼을 보여 주고, 빈 곳·✕·아래로 내리기로 닫힙니다. 주간 달력은 `월 150px · 화~일 135px` 기본에 그 날 일기 개수·길이에 비례한 동적 높이(`calWeekCellHeight`)를 더합니다. 한 날짜에 여러 편이면 1~2줄씩 공평하게 나누고 `+N건` 배지를 붙입니다. 주간 스와이프가 실기기에서 안 되던 원인은 `touch-action` 규칙 누락이었어서, 주간 캐러셀 `overflow-x: hidden` + `touch-action: pan-y` + 비수동 `touchmove`(`preventDefault`)로 고쳤습니다.
  - **목록·날짜팝업**: 작은 달력(`.dp-card`)은 좌우 스와이프로 달을 넘기고 일요일·공휴일은 `.is-red`/`.is-holiday`로 빨간 날 표시. 달력·목록 상단은 `[연도][월][📅][‹][›]` 순서이고 목록은 `diaryListShift`로 월/연도를 넘기며 `diaryListPeriodLabel`(예: `2027년 1월`)을 크게 보여 줍니다. 날짜를 고르면 `scrollDiaryListToDate`가 그 날짜 글로 부드럽게 스크롤하고 `.is-flash`로 강조합니다.
  - **에디터**: 툴바는 `rtTbMode`(basic → format → edit) 전환형 한 줄이고 편집 모드에 `A`(모두 선택)·`X`(잘라내기)·`C`(복사)·`V`(붙여넣기)·`▲▼◀▶`·`최상단`·`최하단`이 있습니다. 클립보드는 `navigator.clipboard`를 쓰고 권한이 거부되면 토스트로 안내합니다. 인용구 블록(`.rt-quote-card` · `.rt-qmark` · `.rt-quote-p`)은 가운데 정렬 `“ 내용을 입력하세요. ”`이고 sanitize 화이트리스트로 저장·백업에도 보존됩니다. 보기 화면 `.read-content` 더블탭 → 수정(사진·버튼·링크 제외), 사진은 길게 누르거나 `⋮⋮` 손잡이를 끌어 문단 사이로 옮깁니다(세로 스크롤 유지). 하단 바 아이콘은 16px·40px로 되돌리고 오른쪽 여백을 줄여 글창을 넓혔습니다.
  - **임시저장**: 쓰기·수정 중 뒤로가기·앱 숨김·페이지 이탈 시 `localStorage['withme.pendingDraft.v1']`에 초안을 보관하고, 홈·일기 상단 `#draft-banner`의 `이어서 쓰기`/`버리기`로 복구·삭제합니다.
  - **홈**: 카드 순서 `오늘의 명언 → 자유 카드 1·2 → 다시 꺼낸 하루 → 디데이(내 디데이 / 일정·기념일·공휴일 분리) → 오늘의 일정·기념일·공휴일 → 이번 달 계획·진행 중 목표`. `설정 › 홈 화면 구성`에서 ▲▼ 순서·표시(숨김)를 바꾸고 `명언·자유 카드 관리`로 들어가며, 각 카드 오른쪽 위 ✎로도 바로 편집합니다. 기본 명언 16개가 내장되고 `quotes`·`freeCards`는 `withme-data` 백업에 함께 저장됩니다. `다시 꺼낸 하루`에서 연 일기는 뒤로가기 → 홈.
  - **검색·사진·내비**: 검색 필터 칩(태그·기분 개수순)과 사진/녹음/위치/종류/연도 필터. 사진 탭에 `전체 사진`·`연도별`(접기 아코디언, `loading="lazy"`). 하단 탭 다시 누르기(홈 맨 위·일기 목록↔사진·달력 월간↔주간·일정 분류 순환·메모 폴더 순환). 뒤로가기는 어느 탭에서든 홈으로 가고, 홈 도착 2초 쿨타임 뒤 `한 번 더` 안내(위쪽 토스트) → 2초 안 한 번 더 → 종료. 스크롤 위치는 `state.ui.scrollPos`에 기억해 복원하며, 길게 스크롤하면 `#scroll-top-btn`(↑)이 나타납니다. 설정은 모든 옵션이 목록 행 → 하위 화면(`SETTINGS_SECTIONS`) 구조입니다.
- **v1.3.13** — UX 8종 개편: **글씨체 4종 실제 이름 + 일기·글 본문에만 적용** · **설정 순서 재배치 + 데이터 메뉴(목록형)** · **업데이트 내역·앱 설치 안내 한 줄 요약** · **주간 달력 실시간 스와이프 + 다중 일기 줄 수 자동 조절** · **월간 달력 하단 본문 미리보기 + 2편 이상 개수 배지 + 제목 글자수 확대** · **뒤로가기 가드 보강(사용자 제스처 pushState)** · **토스트 위쪽 표시 + 하단 툴바 아이콘 7개(글씨 크기 A-/A+ 복원)** · **글 안 사진 커서 위치 직접 삽입(execCommand 대신 Range)**
  - **글씨체 4종**: `gothic` 노토 산스 (기본 고딕) = `Noto Sans KR` · `dodum` 고운돋움 = `Gowun Dodum` · `myeongjo` 나눔명조 = `Nanum Myeongjo` · `gaegu` 개구체 = `Gaegu`. 앱 UI(`--font-body`/`--font-ui`)는 기본 고딕 고정이고, 고른 글씨체는 `--font-content`로 일기·수필·메모·편지의 제목·본문(읽기 `.read-title`/`.read-content`, 쓰기 제목·`.rt-editor`, 목록 제목·미리보기 등)에만 적용됩니다. 옛 설정값 `serif`→`myeongjo`, `hand`→`gaegu`, `round`→`dodum` 자동 마이그레이션.
  - **설정 순서·데이터 메뉴**: ① 시작 화면 → ② 화면 테마 → ③ 글씨체·글씨 크기 → ④ `데이터 · 동기화 · PDF` 목록(데이터 가져오기·내보내기 / Google Drive 동기화 / PDF 내보내기 3줄)을 누르면 해당 화면(`state.ui.settingsSection`)으로 들어가고 `← 설정`으로 돌아옵니다.
  - **주간 달력 스와이프**: `touchmove`에서 손가락 dx를 3장 슬라이드 `translate3d(dx,0,0)`에 즉시 반영하고, 손을 떼면 폭 18%·50px 이상 또는 빠른 플릭(|dx|/dt ≥ 0.45px/ms)이면 `transition: transform 180ms cubic-bezier(0.22,1,0.36,1)`로 화면 밖까지 미끄러뜨린 뒤 `calStep`으로 주를 바꿉니다. 일기 수에 따라 본문 줄 수 자동 조절(1개: 월 4줄·화~일 3줄, 2개: 각 2줄, 3개 이상: 각 1줄).
  - **월간 달력**: 날짜 칸의 일기가 2편 이상이면 개수 배지(`.cal-count-badge`), 제목 글자 수 확대(`padding: 1px 2px`, 10px, `-0.02em`, 1개면 3줄), 하단 목록에 제목 + 본문 미리보기 1줄(`.cal-list-snippet`) + 태그 1개+N + 사진 표시.
  - **뒤로가기 가드**: 사용자 제스처(`pointerdown`/`keydown` → `navArmOnce`)나 `navPush` 때 `pushState`로 사용자 제스처 항목을 올려(가드 포함 최대 3칸) Chrome Back Button Intervention을 피하고, 바닥 popstate는 즉시 토스트 + 재무장. 앱을 열자마자 아무 터치 없이 뒤로가기를 누르는 경우는 Chrome 정책상 막을 수 없습니다.
  - **토스트 위치·하단 툴바**: 편집 중·키보드가 올라왔을 때(`visualViewport.height < innerHeight * 0.82`)·툴바 이름 토스트는 `.toast-root--top`으로 화면 위쪽에 표시. `.rt-bottom-bar`는 글자 라벨 없이 아이콘 7개(카메라·사진·녹음·위치·태그·A-·A+)이고 `aria-label`/`title` 유지, 누르면 이름 토스트.
  - **글 안 사진 삽입**: `rtInsertHtml()`이 `execCommand('insertHTML')` 대신 저장된 커서(`lastRange`)를 찾아 DOM Range로 직접 삽입합니다(문단 속 커서면 문단을 둘로 갈라 `[앞 문단][사진 블록][뒤 문단 또는 빈 문단]`). 안드로이드 Chrome에서 파일 선택창을 다녀오면 선택이 풀려 사진이 들어가지 않던 문제를 고쳤습니다.
- **v1.3.12** — UX 패치: **시작 화면 설정** · **PIN 자동 열림(4~6자리)** · **상위로 바로 올라가는 뒤로가기** · **글씨체 4종 웹폰트** · **알림 상태바 아이콘(badge)** · **기간 지정 PDF** · **헌정 한 줄 삭제** · **모바일 가로 폭 확대** · **툴바 위 공백 0px** · **툴바 재배치 + 버튼 이름 토스트** · **목록 태그(오른쪽 하단·1개 +N)** · **그날의 추억 썸네일** · **Drive 동기화 요약**
  - **시작 화면(첫 화면)**: 설정 › `시작 화면 (첫 화면)`에서 `홈 · 일기 · 달력 · 일정 · 메모` 중 하나를 고릅니다(`withme.settings.v1`의 `startTab`, 기본 `home`). 앱을 처음 열거나 새로고침하면 `bootAfterData()`가 `state.ui.view`를 그 탭으로 맞춰 열어 줍니다.
  - **잠금화면 PIN 자동 열림**: PIN을 정할 때 실제 길이(`lockPinLength`, 4~6)를 함께 저장하고, 잠금 해제 화면에서 그 길이에 도달하는 순간 확인 버튼 없이 바로 검증합니다. 틀리면 오류 문구 + 입력 비움(기존과 동일). 일반 비밀번호(문자)는 기존처럼 확인/엔터로 엽니다. v1.3.12 이전에 정한 PIN(길이 미저장)은 4자리에서 한 번 시도해 맞으면 열리고, 틀리면 6자리까지 더 입력하게 둡니다.
  - **뒤로가기 — 상위 화면으로 한 번에**: 화면을 옮길 때마다 히스토리를 쌓지 않고(항상 가드 1칸 + 현재 항목 1칸), 뒤로가기는 ① 모달 → 작은 달력 → 라이트박스 → 검색을 먼저 닫고 ② 일기·메모·수필·편지·일정 상세/작성/수정은 소속 탭 목록으로 ③ 시작 탭이 아닌 탭·설정·원래 위드미 기록은 시작 화면으로 ④ 시작 화면 바닥은 2초 안 두 번 뒤로가기(토스트)로 종료합니다. '오늘은'의 다른 해 일기는 초안 보호를 위해 직전 화면 스냅숏으로 안전하게 1단계만 돌아옵니다.
  - **글씨체 4종 웹폰트**: `index.html`에 Google Fonts(`Noto Sans KR` · `Gowun Batang` · `Nanum Pen Script` · `Jua`)를 연결하고 `FONT_STACKS` 최우선으로 배치했습니다. 설정의 각 글씨체 버튼 자체가 그 글씨체로 보이고, 오프라인일 때는 기기 글꼴로 폴백합니다.
  - **알림 상태바 아이콘**: `icons/badge-96.png`(96×96, 투명 배경 + 흰색 하트 실루엣 단색 PNG)를 새로 만들고 서비스 워커 캐시 목록과 `showNotification` 옵션(`icon: './icons/icon-192.png'`, `badge: './icons/badge-96.png'`)에 연결했습니다.
  - **PDF 기간 지정**: 범위에 `올해 일기` · `기간 직접 지정`을 추가하고, 시작일·종료일을 공통 날짜 입력(`YYYY-MM-DD` 직접 타이핑 + 작은 달력 팝업)으로 고릅니다. 선택 범위의 일기 편수 미리보기도 보여 줍니다.
  - **헌정 한 줄 삭제**: `index.html`·`manifest.webmanifest`·`app.js`(설정 소개·앱 설치 안내·인쇄 푸터)에서 `엔머니뱅크의 위드미 일기장을 추억하며 만들었습니다.` 문구를 삭제했습니다.
  - **모바일 가로 폭 확대**: 모바일(`max-width: 1023px`) 일기 보기·쓰기 `.editor-body` 좌우 패딩을 왼쪽 11px · 오른쪽 7px로 줄였습니다(오른쪽 26px `.cscroll` 스크롤바와 겹치지 않음). 데스크톱은 기존 폭 그대로입니다.
  - **툴바 위 공백 제거**: 원인은 `.editor-body`의 위쪽 `padding`이었습니다(Chrome은 `position: sticky; top: 0`을 스크롤 상자의 content-box 맨 위에 붙여 그만큼 14px/24px 틈이 생김). `.editor-body`의 위쪽 패딩을 0으로 두고 첫 자식에 `margin-top`을 주어, 스크롤해도 `.editor-head`와 `.rt-toolbar`가 0px 틈 없이 붙습니다. 툴바는 위 모서리를 각지게(`border-radius: 0`) 하고 불투명 배경을 유지합니다.
  - **10) 툴바 재배치 + 버튼 이름 토스트**: 위쪽 `.rt-toolbar` 기본 줄은 `실행취소(↩) · 다시실행(↪) · 진하게(B) · 기울이기(I) · 취소선(S) · 밑줄(U) · 글자색 · 배경색 · ＋(더 보기)` 순서이고, `＋` 더 보기 줄(`#rt-format-row`)에 정렬(좌·중·우) · 번호/점 목록 · 인용 · 코드 · 들여쓰기/내어쓰기 · 링크 · 서식 지우기가 빠짐없이 들어 있습니다. 쓰기 화면 하단 툴바(`.quickbar.edit-quickbar` → `.rt-bottom-bar`)에는 `카메라 · 사진 · 녹음 · 위치 · 태그` 5개를 한 줄로 배치했습니다(360px 폭 대응 flex 1 1 0 · 최소 높이 46px). 각 버튼을 누르면 `rtToolName()`/`data-toast`로 버튼 이름을 `toast(name, 'tool', { duration: 1100 })`로 짧게 보여 주고, 기능이 자기 토스트를 띄우면 `dismissToolToast()`가 이름 토스트를 바로 치웁니다.
  - **목록 태그(오른쪽 하단 · 1개 +N)**: 일기 목록 행(`diaryListInner`)의 태그를 본문 미리보기에서 분리해 `diaryListTagsHtml()`의 `.entry-tags`(오른쪽 하단 `align-self: flex-end; margin-left: auto`)로 옮겼습니다. 태그는 최대 1개만 보여 주고 남는 개수는 `+N`(예: `#7Days +2`)으로 표시하며, 태그 배지가 본문·제목과 겹치지 않습니다(flex 형제 + `max-width: 42%` 줄임표).
  - **그날의 추억 사진 썸네일**: 홈 `'그날의 추억'`의 일기 한 줄(`memory-row`)에 사진(`diaryAllPhotos`)이 있으면 오른쪽에 44px 둥근 정사각 썸네일(`.entry-thumb img { object-fit: cover }`)을 붙입니다. 사진이 없으면 기존과 동일합니다.
  - **Google Drive 동기화 요약**: 업로드·가져오기·동기화 성공 시 `localStorage['withme.driveSync.v1']`에 `lastSyncAt`·`driveDiaryCount`·`localDiaryCount`를 기록(`recordDriveSync`)하고, 설정 › Google Drive 카드의 `#drive-sync-summary`에 `마지막 동기화 시각 · 로컬 일기 N편 / 드라이브 일기 M편`을 보여 줍니다(동기화 전에는 `로컬 일기 N편 · 동기화 기록 없음`). 연결 해제 시 기록을 지웁니다.
  - **업데이트 내역**: 설정 › 업데이트 내역에 `v1.3.12`를 맨 앞에 추가했습니다(`v1.3.12`~`v1.0.0`, 16개 버전).
- **v1.3.11** — 주간 달력 **좌우 스와이프** (월간 달력처럼 이전 주/다음 주로 넘기기)
  - **원인**: v1.3.10에서 주간 격자(`.cal-grid--week`)가 세로 스크롤 상자(`overflow-y: auto`)가 되면서, 안드로이드 Chrome이 그 위에서 시작한 가로 터치 드래그를 바깥 가로 캐러셀(`.cal-carousel`)로 넘기지 않아 주간 달력만 스와이프가 먹통이었습니다(월간은 격자가 스크롤 상자가 아니라 정상).
  - **수정**: 모바일 주간 보기에서만 캐러셀·격자에 `touch-action: pan-y`를 주어 세로 스크롤은 격자가 그대로 담당하고, 가로 드래그는 앱 터치 핸들러(`calTouchStart`/`calTouchEnd` → `calSwipeCommit`)가 받아 **이전 | 현재 | 다음 주** 슬라이드로 부드럽게 미끄러뜨린 뒤(`scrollTo smooth` → `scrollend`/280ms) 주를 바꿉니다. 연·월 선택과 주 범위 라벨도 함께 바뀌고, v1.3.10의 주간 꽉 채우기·직접 끄는 스크롤바는 그대로입니다.
  - **업데이트 내역**: 설정 › 업데이트 내역에 `v1.3.11`을 맨 앞에 추가했습니다(`v1.3.11`~`v1.0.0`, 15개 버전).
- **v1.3.10** — 주간 달력 **화면 꽉 채우기** · 일기 보기/쓰기 **직접 잡고 끄는 스크롤바**
  - **주간 달력 꽉 채우기**: 모바일에서 주간 보기(`.view-root--cal-week`)일 때 달력 화면이 하단 탭 바 바로 위까지 화면 높이를 꽉 채웁니다(`height: calc(100dvh - var(--header-h))` + flex). 날짜 격자는 `grid-template-rows: minmax(116px, 1.12fr) repeat(3, minmax(104px, 1fr))`로 월요일을 조금 더 크게, 화~일을 같은 크기로 늘려 아래 빈 공간을 없앴습니다. 작은 화면에서는 칸이 더 줄지 않고 달력 격자만 위아래로 스크롤됩니다(스크롤바는 숨김). 날짜 칸이 커진 만큼 본문 미리보기도 월 4줄 · 화~일 3줄까지 보입니다. 주간 달력의 `+` 버튼·`data-action`·좌우 스와이프 캐러셀은 그대로입니다.
  - **직접 잡고 끄는 스크롤바**: 일기 보기(상세)·일기 쓰기/수정 화면 오른쪽에 손가락·마우스로 직접 잡고 위아래로 끌 수 있는 커스텀 스크롤바(`.editor-scroll` + `.cscroll`)를 넣었습니다(메모·편지·일정 에디터에도 같은 방식). 안드로이드 Chrome 기본 스크롤바는 얇아서 손가락으로 잡기 어려워, 폭 **26px 터치 히트영역** 위에 **8px 둥근 썸**(끌 때 12px)을 그립니다. `pointerdown`/`pointermove`/`pointerup`으로 썸을 끌면 `scrollTop`이 비례 이동하고, 트랙을 누르면 그 자리로 썸이 옆니다. `scroll`·입력·리사이즈(`ResizeObserver`)마다 썸 위치·길이를 다시 맞추고, 내용이 한 화면보다 짧으면 썸을 숨깁니다(`hidden`·`.is-idle`). 라이트·다크 테마 대비 보정 포함. 기본 스크롤바는 이 본문에서 숨겨 두 개가 겹치지 않습니다.
  - **업데이트 내역**: 설정 › 업데이트 내역에 `v1.3.10`을 맨 앞에 추가했습니다(`v1.3.10`~`v1.0.0`, 14개 버전).
- **v1.3.9** — 뒤로가기 종료를 **토스트 방식**으로 변경 · 종료 확인 팝업 제거 · 뒤로가기 닫기 순서에 작은 달력 추가
  - **토스트 종료**: 메인 화면에서 뒤로가기를 누르면 `뒤로가기를 한 번 더 누르면 종료됩니다.` 토스트가 뜨고 히스토리 가드를 다시 무장합니다. **2초(2000ms) 안에** 한 번 더 누르면 재무장하지 않고 그대로 종료됩니다. 2초가 지나면 다시 첫 번째 뒤로가기로 취급합니다.
  - **종료 확인 팝업 제거**: `종료하시겠습니까?`(취소/종료) 모달과 `window.close()` 호출을 없앴습니다.
  - **뒤로가기 닫기 순서**: 모달 → 작은 달력 팝업(`state.ui.datePicker`) → 사진 크게 보기(라이트박스) → 검색 → 하위 화면 복원 → 메인 화면 토스트 종료.
  - **Back Button Intervention 대응**: 앱 시작 직후 `navInitHistory()`는 그대로 두고, 첫 사용자 제스처(`pointerdown`/`keydown`) 때 가드 위에 현재 항목이 없으면 `navArmOnce()`로 안전하게 한 번 재무장합니다.
  - **업데이트 내역**: 설정 › 업데이트 내역에 `v1.3.9`를 맨 앞에 추가했습니다(`v1.3.9`~`v1.0.0`, 13개 버전).
- **v1.3.8** — 날짜 입력 한 줄(`YYYY-MM-DD`) + 작은 달력 팝업 통일 · `+ 일정`의 `매년` 문구 삭제 · 설정 › 업데이트 내역
  - **날짜 입력 공통**: 일기·메모·편지·디데이·일정·기념일 날짜와 달력·일기·월계획의 날짜 이동까지, 모든 날짜 선택을 **`YYYY-MM-DD` 한 줄 텍스트 입력 + 옆의 작은 달력 버튼**으로 통일했습니다. 직접 타이핑해도 되고 숫자 8자리(예: `20261231`)를 치면 자동으로 하이픈이 들어가며, 잘못된 날짜는 입력칸을 떠날 때 안내하고 원래 값으로 되돌립니다.
  - **작은 달력 팝업**: 달력 버튼을 누르면 이전/다음 달, 요일, 날짜 탭, `오늘`, `닫기`(ESC로도 닫힘)가 있는 작은 달력이 열립니다. 모바일 360px 폭에서도 화면 밖으로 잘리지 않도록 화면 안에 맞춰 표시합니다.
  - **`+ 일정`**: 추가·수정에서 `매년 (월)`/`매년 (일)` 선택과 `매년` 문구를 없애고 날짜를 년-월-일 한 줄로 바꿨습니다. 저장은 예전처럼 월·일(`MM-DD`)로 하되 화면에 고른 연도(`year`)를 함께 보관해, 옛 `MM-DD` 일정도 그대로 표시·수정·저장되고 매칭(달력·오늘·디데이)이 망가지지 않습니다. 읽기 화면의 `일정 · 매년 12월 25일` 문구도 다음 도래일 `년-월-일`로 바꿨습니다.
  - **기념일**: `매년 반복` 토글(v1.3.7)은 그대로 두고, 켜고 끄는 것과 관계없이 날짜를 **년-월-일 한 줄 + 작은 달력**으로 고릅니다. 켜면 그 날의 월·일을 매년 반복, 끄면 고른 연도의 그 날짜 하루만입니다.
  - **설정 › 업데이트 내역**: 설정 화면에 `업데이트 내역` 항목(현재 버전 `v1.3.8` 표시)을 추가했습니다. 누르면 `v1.3.8`부터 `v1.0.0`까지 버전별 주요 변경 사항을 최신순으로 볼 수 있습니다.
- **v1.3.7** — 주간 달력 세로 높이 반 칸 확대 · 기념일 '매년 반복' 켜고 끄기 · 일정·기념일 화면 군더더기 숨김
  - **주간 달력**: 월요일 116px · 화~일 104px(일요일 포함) · 격자 간격 4px로 세로 높이를 반 칸 늘렸습니다(전체 440px, v1.3.6 392px보다 +48px).
  - **기념일 '매년 반복'**: 기념일 추가·수정에 `매년 반복` 체크를 넣었습니다. 켜면 `월`·`일` 선택으로 매년 같은 날(지나면 다음 해 D-n), 끄면 `날짜`(년-월-일) 입력으로 그 하루만(지난 날은 D+n). 달력·홈 오늘의 일정·이달의 기념일·오늘은·일정·기념일 목록·디데이 모아보기·검색에 모두 반영됩니다.
  - **군더더기 숨김**(데이터 보존): 기념일 추가·수정에서 `기념일/공휴일`·`표시`·`알람`·`기타`·`D-Day`·`(원래 위드미 desc)`를 없애고 **이름·매년 반복·날짜·메모**만, 일정 추가·수정에서 `표시`·`D-Day`를 없애고 **제목·매년 월/일·내용**만 남겼습니다. 읽기 화면의 레거시 칩(`기념일/공휴일`, `표시 N`, `알람 N`, `etc`)도 숨기고 제목·날짜·내용만 보여 줍니다. `holiday`·`flag`·`alarm`·`etc`·`section` 값은 저장·직렬화에서 그대로 보존합니다.
- **v1.3.6** — 주간 달력 세로 컴팩트 · 일정 '휴'/'구분' 숨김 · 메모 폴더 중심 정리
  - **주간 달력**: 월요일 전체 폭(1칸) + 화~일 2×3 이 휴대폰 한 화면에 들어오도록 칸 높이를 줄였습니다(월요일 104px · 나머지 92px · 간격 4px). 날짜+요일은 한 줄, 본문 미리보기는 2줄(월요일 3줄)로 제한하고 `+` 버튼은 칸 오른쪽 위로 옮겨 글과 겹치지 않게 했습니다.
  - **일정·기념일**: 공휴일 줄 앞의 `휴 ` 접두어를 없앴습니다(빨간 제목·날짜·D-Day·법정공휴일 표시 유지). 레거시 `.mdw`의 `구분`(section 1/2)은 목록·읽기·수정 화면에서 숨기고 데이터는 그대로 보존합니다.
  - **메모(손가는 대로)**: 새 글 에디터의 `종류`(수필·메모·편지) 선택 줄을 없앴습니다(폴더로 통합, 편지/수필 폴더면 그 형식으로 시작). 목록 오른쪽 폴더 이름 칩은 `전체` 폴더일 때만 표시합니다.
- **v1.3.5** — 달력-월간 아래 날짜 목록의 일기 쓰기 버튼을 **`+ 쓰기`**로 짧게
  - 선택한 날짜 아래 목록 머리의 `+ 이 날 일기 쓰기` 버튼 글자를 **`+ 쓰기`**로 줄임 (같은 `data-action="diary-write-date"` · `data-date` 동작, `aria-label`·`title`은 `이 날 일기 쓰기` 유지)
- **v1.3.4** — 홈 정리 · 공휴일 '휴' 배지 삭제 · 다크 테마 안 보이던 글자 수정
  - **홈**: '최근 일기'·'지난번에 보던 기록' 카드 삭제 · **'그날의 추억'을 일기 목록의 한 줄 모양**(날짜 블록 + 굵은 제목 + 1~2줄 본문, 누르면 그 일기 바로 열림)으로 정리 · 작은 `↻ 다른 추억` 버튼만 남김
  - **달력**: 공휴일 날짜 칸의 빨간 `휴` 배지와 공휴일 이름 앞 `휴 ` 접두어 삭제(빨간 날짜 숫자·공휴일 이름·기념일 `★`는 그대로)
  - **다크 테마**: 편집 머리글·일기 상단 바·일정/사진 목록 판·'그날의 추억'·설정(글씨체 미리보기/버튼)·알림 상자 굵은 글씨·달력 공휴일 빨간 숫자/요일·주간 칸 호버·기본 버튼 등 안 보이던 글자·배경 전수 수정(대비 4.5:1 이상)
- **v1.3.3** — 메모(손가는 대로) 화면 정리
  - 모바일 **상단 가로 스크롤 폴더 칩**을 그대로 확정 유지
  - 목록 머리의 `+ 수필` · `+ 메모` · `+ 편지` 버튼을 **`+ 글쓰기` 버튼 하나로 통합**(모바일·데스크톱 공통)
  - `+ 글쓰기`를 누르면 새 글 에디터가 바로 열리고, 에디터 맨 위 **‘종류’ 선택(메모 · 수필 · 편지)**으로 형식을 고릅니다. 보고 있는 폴더가 있으면 그 폴더를 미리 고르고(‘전체’·‘미분류’면 미분류), 편지/수필 폴더에서는 그 종류로 시작합니다. 저장된 글은 기존 종류·폴더·내용을 그대로 보존하며 수정 화면에는 종류 선택을 띄우지 않습니다.
- **v1.3.2** — 기능 추가 없이 UI를 정리하고 사용자 요청 8가지를 반영
  - **일기 목록**: 이모티콘(기분) 태그 삭제 · 제목 17px 굵게(2줄까지) · 본문 14px(2줄) · 상자 대신 헤어라인 구분선
  - **일기 쓰기**: 날씨·기상·취침 **한 줄** · **오늘의 기분 접이식**(기본 접힘, 누르면 이모티콘·글 입력 펼침) · 하단 `날씨·오늘기분은 위쪽에서 입력해요` 문구와 부연 `<small>` 삭제
  - **리치 툴바**: 기본 줄에 카메라·사진·녹음·B·I·U·글자색·배경색을 바로 표시, 오른쪽 `＋` 버튼(`#rt-format-toggle`)으로 더 보기 줄(실행취소·다시실행·위치·태그·취소선·정렬·목록·코드·인용·들여쓰기·링크·서식지우기) 펼침
  - **접이식 아래 섹션**: 오늘의 메모 3칸 · 이달의 기념일 · 오늘은을 접힌 머리글(개수 표시)로 시작
  - **달력**: 이전/다음 버튼(`data-action="cal-prev"`/`cal-next`, `diary-prev`/`diary-next` 버튼)과 힌트 삭제 · 주간 달력은 **월요일 전체 폭** + 화~일 2×3 · 일기/일정 체크를 제목/기분·월간/주간 사이 가운데로
  - **메모**: 모바일은 왼쪽 좁은 레일 대신 **상단 가로 스크롤 폴더 칩**(폴더 추가＋·이름 변경✎) + 목록 전체 폭·자연 세로 스크롤(스크롤 버그 수정) · 데스크톱은 3단(레일·목록·에디터) 유지·독립 스크롤
- **v1.3.1** — v1.3.0 기능을 그대로 유지하며 다섯 가지 개선 + 서식 도구 5개 추가
  - 홈: **디데이 박스(카드 그리드)** — 제목 · 날짜 · D-XX를 한눈에
  - 달력: **주간 2열×3행(월~토) + 맨 아래 일요일 전체 폭** · 큰 날짜+요일 · 넉넉한 본문 미리보기 · 칸 우하단 `+`(그날 일기 쓰기) · 칸 안 글 눌러 바로 읽기 · 좌우 스와이프 · **월간 칸 확대**
  - **다크(검정) 테마** — 설정 또는 빠른 토글(🌙/☀️)로 라이트(종이색) ↔ 다크(검정) · 다크에서 쨍한 일정/기념일/공휴일 막대 바
  - **초슬림 1줄 + `Aa` 접이식 서식 툴바** — 닫혀 있을 때 40~44px 이하, `Aa`를 누르면 B/I/U/S·글자색·배경색·정렬·번호·점목록·**코드 블록(`</>`)·인용구(")·들여쓰기·내어쓰기·링크 삽입(🔗 http/https만)**·서식지우기
  - **블로그형 사진 블록** — 사진을 본문 문단 사이에 전체 폭 카드로 넣고 바로 아래에 빈 문단을 만들어 이어 쓰기 · 캡션 입력/표시 · 편집 모드에서만 삭제(×) · 읽기 모드에서는 사진+캡션만
  - 나머지 v1.3.0 기능 유지: 5탭(**홈 · 일기 · 달력 · 일정 · 메모**) + ⚙️ 설정 · 사진 탭(격자↔피드·크기) · 목표·월계획·디데이 · 기분 통계 · PDF 내보내기 · 메모 미분류 폴더
- v1.2 기능 유지: 암호화 백업/복원(PBKDF2-SHA256 210,000회 + AES-256-GCM 256비트) · 2025~2028 최신 공휴일 · 앱 잠금 · 글씨체·크기 · Google Drive 동기화 · 뒤로가기 스택 · 블루투스 키보드 스크롤 · 메모 3칸 이름 변경 · 복원 시 수필/메모/편지 폴더 자동 매핑
- **`.mdw` 백업 변환기**로 예전 일기·일정·수필·편지·설정을 `withme_data.json`으로 복원
- 서버 없이 동작하는 **PWA**(오프라인 캐시 `withme-pwa-v1.3.13`, IndexedDB 자동 저장)

---

## 1. 폴더 구성

```
withme-pwa/
├─ index.html                 앱 화면
├─ styles.css                 스타일(모바일 세로 / 윈도우 데스크톱 반응형)
├─ app.js                     앱 로직 (외부 라이브러리 없음)
├─ manifest.webmanifest       PWA 매니페스트
├─ sw.js                      서비스 워커(오프라인 캐시 + 알림 클릭 처리)
├─ icons/                     아이콘 (SVG, 192/512 PNG, maskable, apple-touch, badge-96 알림 상태바용 흰색 단색 PNG)
├─ sample/
│  └─ withme_data.sample.json 가짜 더미 19건 샘플 (실제 일기 아님 · 수필·메모·편지·폴더·공휴일·목표·월계획·디데이·태그·블로그형 사진 블록 예시 포함)
├─ converter/
│  ├─ withme_mdw_to_json.py   .mdw → withme_data.json 변환기 (파이썬 표준 라이브러리만)
│  └─ convert_withme.bat      윈도우용: .mdw 파일을 끌어다 놓으면 변환
└─ README.md
```

> ⚠️ 배포 폴더에는 **실제 일기 데이터가 들어 있지 않습니다.** 변환 결과(`withme_data.json`)는 사용자 PC의 안전한 곳에 두고, 앱의 “데이터 가져오기”로 불러오세요.

---

## 2. 윈도우에서 `.mdw` → `withme_data.json` 변환

### 방법 A — 끌어다 놓기 (추천)
1. [python.org](https://www.python.org/downloads/) 에서 **Python 3** 설치 (설치 시 *Add python.exe to PATH* 체크)
2. 위드미 백업 파일(`*.mdw`)을 `converter\convert_withme.bat` **위로 끌어다 놓습니다.**
3. 검은 창에 변환 요약이 나오고, `.mdw` 파일과 같은 폴더에 **`<원본이름>_withme_data.json`** 이 만들어집니다.
4. `convert_withme.bat`를 그냥 더블클릭하면 파일 선택 창이 열립니다.

### 방법 B — 명령줄
```bat
py -3 converter\withme_mdw_to_json.py "C:\백업\withme.mdw" -o "C:\백업\withme_data.json"
```
- `--stats-only` : 파일을 쓰지 않고 구조·건수·날짜 범위·인코딩 오류 통계만 확인
- `--pretty` : 사람이 읽기 좋게 들여쓰기된 JSON
- `--include-rtf` : 원본 서식(RTF) 문자열도 `contentRtf`/`essayRtf`에 함께 저장 (용량 큼)

변환기는 콘솔에 **일기 본문·제목·비밀번호 값을 출력하지 않습니다.** 표 별 건수, 날짜 범위, 디코딩 오류(깨짐) 건수, RTF 복원 일치 수 같은 통계만 표시합니다.

### 변환되는 내용 (원본 위드미 표 그대로)
| 원본 표 (TDEF 페이지) | 변환 결과 |
| --- | --- |
| `기분_TBL` (19) · `날씨_TBL` (22) | `moods` / `weathers` 목록 (기분·날씨 선택지) |
| `diary_tbl` (27) | `diaries` — `id, date, title, weather, feel, wakeup, sleep, content1, content, area_c0~2, back, backColor` |
| `diaryday` (36) | `schedules` — 일정 (`id, date(MM-DD), title, flag, section, content`) |
| `memorial_tbl` (374) | `memorials` — 기념일 (`id, title, date(MM-DD), flag, desc, alarm, holiday, section, etc`) |
| `essay_tbl` (351) | `essays` — 수필 (`id, title, date, content1, essay, back, backcolor`) |
| `letter_tbl` (368) | `letters` — 편지 (`id, title, date, to, content1, content, back, backcolor`) |
| `Info_TBL` (365) · `Option_TBL` (448) · `Search_TBL` (451) · `user_tbl` (454) | `legacy`(요약) + `rawTables`(원본 행) — 앱의 **원래 위드미 기록** 화면에서 확인 |
| `MSys*` (2,3,4,5,438,440) | 접근(Access) 시스템 표 — 변환 대상에서 제외, `source.tables`에 구조만 기록 |

- `content`/`essay`/`content1` 의 서식(RTF, `\ansicpg949`)은 **순수 텍스트로 복원**합니다. 변환 검증에서 472개 서식 필드 모두 평문(`content1`)과 일치했습니다.
- `wakeup`/`sleep`의 `__:__` 자리표시자는 빈 값으로 바꿉니다.
- 배경 이미지(`back`, GIF 등)는 `{"mime":"image/gif","data":"<base64>"}` 로 보존합니다.
- **보안을 위해 `user_tbl`의 `Pwd`, `Pwd_q`, `Pwd_a`(옛 위드미 비밀번호·질문/답) 값은 JSON에 넣지 않습니다.**
- CP949(코드페이지 949) 기준으로 디코딩하며, 깨짐(대체문자) 건수를 요약에 표시합니다.

---

## 3. 앱 실행 · 배포(PWA 설치)

PWA 기능(서비스 워커, 알림, Web Crypto 잠금, 설치)은 **HTTPS 또는 `localhost`** 에서만 완전히 동작합니다.

### 로컬에서 바로 열기 (윈도우)
```bat
cd withme-pwa
py -3 -m http.server 8000
```
브라우저에서 `http://localhost:8000` 접속 → 앱이 열립니다.
(윈도우 Chrome·Edge 주소창의 **설치** 아이콘 또는 메뉴 › **앱으로 설치** 를 누르면 바탕화면 앱처럼 설치됩니다.)

### 인터넷에 올려서 쓰기 (권장 · 안드로이드와 같은 데이터)
`withme-pwa` 폴더의 파일을 그대로 정적 호스팅에 올리면 됩니다. (예: **GitHub Pages**, Cloudflare Pages, Netlify)
- GitHub Pages: 새 저장소 → `withme-pwa` 내용물 업로드 → Settings › Pages › Branch `main` → `https://<아이디>.github.io/<저장소>/`
- HTTPS 주소를 안드로이드 Chrome에서 열고 메뉴 ⋮ › **홈 화면에 추가** › **설치**

### 데이터 불러오기
첫 화면의 **[백업 파일 가져오기 (JSON · 암호화)]** 또는 **설정 › 데이터 › 백업 가져오기 (JSON · 암호화)**로 2번에서 만든 파일이나 암호화 백업(`*_encrypted.json`)을 선택합니다.
먼저 둘러보고 싶으면 **[샘플 데이터로 둘러보기]** (가짜 일기 18건 · 수필·메모·편지 예시 · 샘플 사진 5장)를 누르세요.

---

## 4-0. v1.1 업데이트 요약 (2026-12-25)

- **일기 탭**: 모바일 기본 보기를 **목록**으로 (목록 → 달력 순서). 목록에 **연도·월 선택(드롭다운 + 이전/다음 달)**과 **기간 필터 8종**(이번주 / 이번달 / 지난달 / 올해 쓴 일기 / 최근 석달 / 최근 6개월 / 매년 오늘 / 전체 일기) 추가. 검색은 고른 기간·월 안에서 동작합니다.
- **손가는 대로(메모)**: **편지**를 이 안으로 통합하고 **전체 / 수필 / 메모 / 편지**로 구분. 왼쪽에 **접고 펼칠 수 있는 폴더 레일**을 두고 **폴더 추가 · 이름 변경 · 삭제**를 지원합니다. (폴더를 지워도 안의 글은 지워지지 않고 ‘미분류’로 전체에서 보입니다. 사이드바·더보기의 편지함은 ‘편지’ 필터로 바로 이동합니다.)
- **일기 쓰기**: 날씨·**오늘기분(이모티콘 10종 선택 + 텍스트 직접 입력)**을 본문 위에 추가하고 **기상시간·취침시간을 한 줄로 축소**. 본문 아래 **메모 3칸**의 이름을 바꿀 수 있으며 기본값은 **잊지말아요 · 참잘했어요 · 왜그랬을까** (쓰기 화면과 설정에서 변경 가능), 그 아래 **이달의 기념일**과 **오늘은**(일정 + 기념일 + 과거 같은 월·일 일기)을 표시합니다. 배경색·배경이미지는 접고 펼치는 영역으로 유지합니다.
- **달력 강화**: **제목 달력 ↔ 기분 달력**(큰 이모티콘, 옛 일기는 기분 글에서 키워드 자동 매칭, 안 잡히면 ❓), **월간 / 주간(7칸, 제목 길게) / 넓은 달력(가로 스크롤)** 전환. 기본 월간은 모바일에서 셀을 1줄로 압축하고 날짜를 누르면 달력 바로 아래에 **그날 일기 제목 · 기분 · 요약 미리보기 카드**가 크게 나옵니다.
- **대한민국 최신 공휴일 내장(`krHolidays`, 2025~2028)**: 달력(월간·주간·넓은 달력)에 빨간 날짜 + `휴` 배지, **이달의 기념일 · 오늘은**에 공휴일 배지로 표시합니다. 기존 `.mdw` 백업의 개인 기념일·일정은 그대로 보존하며, 같은 날 같은 이름(예: 기독탄신일↔성탄절·크리스마스, 삼일절)은 중복 없이 한 번만 보여 줍니다. 설정에서 **대한민국 최신 공휴일 표시**를 켜고 끌 수 있습니다.
- **설정**: 글씨체·글씨 크기(즉시 적용 + localStorage)와 함께 **일기 메모 3칸 이름**·**공휴일 표시 토글**을 배치했습니다.

### 공휴일 데이터 출처 (확인일 2026-12-25)
- 관공서의 공휴일에 관한 규정(대통령령 제36290호, 2026-04-30 개정 · 2026-05-01 시행): **노동절(5월 1일) 신규 공휴일**, **제헌절(7월 17일) 공휴일 재지정**, 두 날 모두 대체공휴일 대상(2026년부터).
- 한국천문연구원 월력요항(음력 설날·추석·부처님오신날) · 선거일(2025-06-03 대통령선거, 2026-06-03 지방선거, 2028-04-12 국회의원선거) · 임시공휴일(2025-01-27) 포함.
- 연도별 날짜 수(겹치는 날은 하루로 계산): 2025년 19 · 2026년 22 · 2027년 24 · 2028년 18일(19개 명칭 — 10/3 추석·개천절 겹침). 2027·2028년 대체공휴일은 현행 규정과 천문연구원 달력자료 기준이며, 임시공휴일은 새로 지정되면 `app.js`의 `KR_HOLIDAYS` 표만 고치면 됩니다.
- 데이터 형식: 기존 `withme_data.json`과 그대로 호환됩니다. 추가된 필드(`diaries[].feelEmoji`, `essays[].kind`, `essays[].folderId`, `letters[].folderId`, `memoFolders`)는 모두 선택 사항이라 옛 파일을 불러와도 그대로 동작합니다.

---

## 4-0-q. v1.3.14 업데이트 요약 (2027-01-02) — 달력 · 에디터 · 홈 대개편 (바텀시트 · 자동 임시저장 · 명언/자유 카드 · 전환형 툴바 · 홈 화면 구성 · 검색 필터 · 전체/연도별 사진)

- **달력**: 월간 달력 꽉 채우기 + 날짜 오버레이 바텀시트(`#cal-day-sheet`, `+ 이 날 쓰기`), 상단 `쓰기` 삭제·우하단 `+`는 항상 새 일기(`openWriteToday`), 주간 달력 150/135px + 동적 높이(`calWeekCellHeight`), 다중 일기 1~2줄 공평 분할 + `+N건`, 헤더 46px, 주간 좌우 스와이프 수정(`touch-action: pan-y` · 캐러셀 `overflow-x: hidden` · 비수동 `touchmove`), 작은 달력 스와이프·공휴일 빨간 날, `‹ ›` 화살표(달력 버튼 오른쪽), 목록 좌우 스와이프·기간 표시·날짜 선택 자동 스크롤.
- **에디터**: 자동 임시저장 + `이어서 쓰기` 배너/버리기, 보기 본문 더블탭 수정, 사진 길게 눌러 드래그 이동(`⋮⋮`), 네이버 블로그풍 인용구 블록(`.rt-quote-card`), 코드/들여쓰기/내어쓰기 삭제, 글자색 A밑줄·형광펜 아이콘, 전환형 한 줄 툴바(기본/서식/편집), 편집 보조 도구(A·X·C·V·▲▼◀▶·최상단/최하단), 최근 본 기록 🕘 빠른 전환, 하단 바 아이콘 축소·오른쪽 글 폭 확대.
- **홈·검색·사진·내비·설정**: `다시 꺼낸 하루` 이름 변경 + 뒤로가기 홈 복귀, `오늘의 명언`(기본 16개) + 자유 카드 2개, `설정 › 홈 화면 구성`(순서·표시·명언/자유 카드 관리), 디데이 분리, 사진 전체 사진/연도별, 검색 필터 칩, 하단 탭 다시 누르기 내부 전환, 홈 2초 쿨타임 + 더블백(위쪽 토스트), 스크롤 위치 복원 + ↑ 버튼, 설정 목록형 하위 화면.
- **버전·캐시**: 앱 `v1.3.14` · 서비스 워커 캐시 `withme-pwa-v1.3.14`.
- **검증**: `work/verify_withme_v1314.py` · `work/audit_dark_contrast.py`(미달 0건).

## 4-0-p. v1.3.13 업데이트 요약 (2026-12-31) — UX 8종 개편 (글씨체 본문 전용 · 설정 데이터 메뉴 · 주간 스와이프 · 월간 배지·미리보기 · 뒤로가기 가드 · 토스트 위쪽 · 아이콘 툴바 · 글 안 사진 직접 삽입)

- **1) 글씨체 4종 — 실제 이름 + 일기·글 본문에만**: `FONT_STACKS`를 `gothic`(`Noto Sans KR`, 라벨 `노토 산스 (기본 고딕)`) · `dodum`(`Gowun Dodum`, `고운돋움`) · `myeongjo`(`Nanum Myeongjo`, `나눔명조`) · `gaegu`(`Gaegu`, `개구체`)로 교체하고 `index.html` Google Fonts 링크도 이 4종(`Gaegu:wght@400;700`·`Gowun+Dodum`·`Nanum+Myeongjo:wght@400;700;800`·`Noto+Sans+KR:wght@400;500;700`)으로 바꿨습니다. `applyTypography()`는 `--font-body`/`--font-ui`를 기본 고딕으로 고정하고 선택한 글씨체를 `--font-content`에만 넣습니다. `styles.css`는 `.read-title`·`.read-content`·`.rt-editor`·쓰기 제목 입력칸·`.entry-title`/`.entry-snippet`(일기·메모 목록)·`.cal-entry`/`.cal-entry-title`/`.cal-entry-preview`·`.cal-list-title`/`.cal-list-snippet`·`.preview-title`/`.preview-summary`·`.font-preview`에만 `var(--font-content)`를 적용합니다. `normalizeFontFamily()`·`FONT_MIGRATE`로 옛 키(`serif`→`myeongjo`·`hand`→`gaegu`·`round`→`dodum`)를 자동 변환하고 `loadSettings()`에서도 정리합니다.
- **2) 설정 순서 재배치 + 데이터 메뉴 목록**: `renderSettings()`는 ① `#set-start`(시작 화면) → ② `#set-theme`(화면 테마) → ③ `#set-font`(글씨체·글씨 크기) → ④ `#set-data-menu`(목록형: `데이터 가져오기 · 내보내기` / `Google Drive 동기화` / `PDF 내보내기`) → ⑤ 메모 3칸 이름 · 최신 공휴일 · 알림 · 잠금 · 업데이트 내역 · 앱 설치 안내 순서입니다. 목록 행(`data-action="settings-section" data-section="data|drive|pdf"`)을 누르면 `state.ui.settingsSection` 하위 화면(`settingsDataCardHtml`/`settingsDriveCardHtml`/`settingsPdfCardHtml`)으로 들어가고 `← 설정`(`settings-section-back`) 또는 뒤로가기로 돌아옵니다. 기능·버튼·ID(`#set-data`·`#set-drive`·`#set-pdf`·`#drive-sync-summary`·`#print-scope-preview`)는 그대로입니다.
- **3) 업데이트 내역·앱 설치 안내 간략화**: `APP_CHANGELOG` 17개 버전(`v1.3.13`~`v1.0.0`)의 항목을 짧은 한 줄 목록으로 다듬고, `#set-about`의 긴 버전 설명 문단을 `.about-version` 5줄 목록으로 정리했습니다.
- **4) 주간 달력 실시간 스와이프 + 다중 일기 줄 수**: `calTouchStart` → `calTouchMove`(dx를 `.cal-slide` 3장의 `translate3d`에 즉시 반영, 가로/세로 축 판정 `CAL_WEEK_AXIS_MIN=6`) → `calTouchEnd`(폭 18%·50px 이상 또는 플릭 `CAL_WEEK_FLICK_V=0.45` → `calWeekSlideCommit`: `transform 180ms cubic-bezier(0.22,1,0.36,1)`로 ±clientWidth까지 → `transitionend`/타이머 → `calWeekSlideFinish` → `calStep`). 임계값 미만은 같은 이징으로 제자리 복귀. 월간 보기는 기존 네이티브 스크롤 + `calSwipeCommit` 보조 유지. 주간 칸의 `.cal-entries--n1/n2/n3`로 본문 줄 수를 자동 조절합니다(1개: 월 4줄·화~일 3줄, 2개: 각 2줄, 3개 이상: 각 1줄, 넘치면 `+N`).
- **5) 월간 달력 미리보기·개수 배지·제목 확대**: `calDayListHtml()` 행에 `.cal-list-main`(제목 + `.cal-list-snippet` 1줄, 사진 장수·연도 포함) + 태그 1개+N + `읽기 ›`를 출력합니다. 월간 `calCellHtml()`은 일기 2편 이상이면 `.cal-count-badge`(개수)를 날짜 옆에 표시하고, 날짜 칸 제목은 `padding: 1px 2px`·10px(≤380px 9.5px)·`letter-spacing: -0.02em`·`line-height: 1.25`·`word-break: break-all`로 글자 수를 늘렸고 1편일 때 3줄까지 보여 줍니다.
- **6) 뒤로가기 가드(Chrome User-Activation)**: `navPush()`는 가드 위 앱 항목이 `NAV_MAX_APP_ENTRIES=2` 전이면 `history.pushState({..., armed: true})`로 쌓고 넘으면 `replaceState`로만 갱신합니다. `navArmOnce()`는 현재 항목이 가드이거나 `armed !== true`(앱을 열 때 만든 무제스처 항목)면 사용자 제스처 항목을 한 번 올립니다. `handlePopState()`는 `nav.exiting`이면 무시하고, `navLogicalBack(true)` 실패 시 상태값과 무관하게 `navBottomBack()`(토스트 + 재무장, 2초 안 두 번째는 종료)을 부릅니다. 설정 하위 화면(데이터/Drive/PDF)에서 뒤로가기 → 설정 첫 화면.
- **7) 토스트 위쪽 + 하단 툴바 아이콘**: `toastUsesTop()`(tool 토스트 · `#rt-editor`가 있는 편집 중 · `visualViewport.height < innerHeight*0.82`)이면 `.toast-root--top`으로 전환하고 `toastTopPx()`(`.rt-toolbar` 바로 아래, 없으면 78~88px)를 인라인 `top`으로 넣습니다. `richBottomBarHtml()`은 카메라·사진·녹음·위치·태그 + `A-`/`A+`(기존 `font-dec`/`font-inc`, `RT_TOOL_NAMES`에 `글씨 작게`/`글씨 크게` 추가) 7개 아이콘 버튼이며 텍스트 라벨(`<span>`)은 없앴습니다(`aria-label`/`title` 유지).
- **8) 글 안 사진 직접 삽입**: 원인은 `rtInsertHtml()`이 `document.execCommand('insertHTML')`에 의존한 것이었습니다. 안드로이드 Chrome에서는 파일·카메라 선택창을 다녀오면 contenteditable 선택 영역이 풀리고 저장된 `lastRange`도 무효가 되어 `insertHTML`이 빈손으로 돌아오는 일이 있었습니다(반환값이 true여도 DOM에 들어가지 않음). 이제 `rtCaretRangeInEditor()`로 ① 에디터 안의 실제 선택 → ② 편집기 DOM 안에 살아 있는 `lastRange` 순으로 커서 Range를 찾고, `rtInsertAtRange()`가 DOM Range로 직접 노드를 넣습니다. 문단 속 커서면 문단을 커서 뒤에서 둘로 갈라 `[앞 문단][figure.rt-photo-block + 캡션·삭제 ×][뒤 문단 또는 <p><br></p>]`로 blog형 블록을 끼워 넣고 커서를 이어 쓸 문단으로 옮깁니다. 커서가 없으면 맨 끝에 붙습니다. 저장은 기존처럼 `sanitizeRichHtml()`을 거쳐 `contentHtml`에 figure(img+figcaption)로 보존되고 읽기·인쇄·백업·기존 `photos[]`와 호환됩니다. DOM Range를 못 쓰는 환경은 문자열 fallback(`richEditHtml`).
- **버전·문서**: `APP_VERSION = '1.3.13'`, `sw.js` 캐시 `withme-pwa-v1.3.13`, `APP_CHANGELOG` 맨 앞 `v1.3.13`(17개 버전, 최신 펼침), zip 15개 파일.
- **검증**: `work/verify_withme_v1313.py`(v1.3.12 테스트 확장 + AE절) · `work/audit_dark_contrast.py`(미달 0건).

## 4-0-o. v1.3.12 업데이트 요약 (2026-12-31) — UX 9종 패치 (시작 화면 · 자동 PIN · 상위 뒤로가기 · 웹폰트 · badge · 기간 PDF · 헌정 삭제 · 가로 폭 · 툴바 공백)

- **1) 시작 화면(첫 화면) 설정** (`app.js` · `styles.css`): `DEFAULT_SETTINGS.startTab = 'home'`(허용 `home`/`diary`/`calendar`/`schedule`/`essay`, `START_TABS`). `loadSettings()`가 잘못된 값을 `home`으로 정리하고, `bootAfterData()`가 `state.ui.view = startTabValue()`로 시작 탭을 엽니다. 설정 › `#set-start`(시작 화면) 카드의 5개 버튼(`data-action="start-tab-set"`)으로 바꾸며, `.theme-option` 스타일을 재사용(`.start-tab-options` 5열)해 다크 대비 감사를 그대로 통과합니다.
- **2) 잠금화면 PIN 자동 열림** (`app.js` 8절): PIN 설정이 끝날 때 `settings.lockPinLength`(4~6)를 저장하고, 잠금 해제(`flow: 'unlock'`)에서 `lockAutoSubmitReady()`가 저장 길이에 도달하면 `lock-key` 처리 안에서 `submitLock()`을 바로 호출합니다. 검증 중복은 `lock.verifying`으로 막고, 틀리면 기존과 같은 오류 문구 + 입력 비움 + `failed = true`. 길이 미저장(구버전 PIN)은 4자리에서 조용히 한 번 시도(맞으면 열림) 후 6자리까지 계속 입력할 수 있게 했습니다. 일반 비밀번호 모드는 변경 없음.
- **3) 상위로 바로 올라가는 뒤로가기** (`app.js` 22-c절 전면 개편): `navPush`/`navReplace`는 히스토리 항목을 쌓지 않고 현재 항목만 `replaceState`로 갱신하며(가드 1칸 + 현재 항목 1칸 유지), `handlePopState`는 `navLogicalBack(true)`로 논리적 상위 1단계만 이동한 뒤 `navRearm()`으로 현재 항목을 다시 push합니다(`nav.suppress`로 popstate 처리 중 가드 항목을 덮지 않음). 순서: 모달 → 작은 달력 → 라이트박스 → 검색 → 하위 화면(일기/달력 일기 상세·작성·수정 → 목록, 메모·수필·편지 → 목록, 일정·기념일 → 목록) → 시작 탭이 아닌 탭·설정·원래 위드미 기록 → 시작 화면 → 토스트(2초) → 종료. `openDiaryPast()`는 `returnFrom.snap`에 직전 화면 스냅숏을 1단계만 보관(중첩 시 최초 스냅숏 유지)해 초안을 지키고 한 번에 돌아옵니다. 앱 안의 ← 닫기 버튼(`navBack(fallback)`)도 같은 논리적 1단계를 씁니다.
- **4) 글씨체 4종 웹폰트**: `index.html` head에 `preconnect`(fonts.googleapis.com / fonts.gstatic.com) + `https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&family=Jua&family=Nanum+Pen+Script&family=Noto+Sans+KR:wght@400;500;700&display=swap`. `FONT_STACKS`: `gothic` → `Noto Sans KR`, `serif` → `Gowun Batang`, `hand` → `Nanum Pen Script`, `round` → `Jua`(+`Gowun Dodum`, `Nanum Square Round` 등 폴백). 설정 안내 문구를 “웹폰트(온라인에서 1회 캐시) · 오프라인일 때는 기기 글꼴”로 수정하고, 각 옵션 버튼(`style="font-family:…"`)과 그 안의 견본 글씨가 해당 글씨체로 보입니다. `sw.js`는 외부 요청을 가로채지 않으므로 폰트 로드 실패·오프라인에서도 앱은 그대로 동작합니다.
- **5) 알림 badge 아이콘**: `icons/badge-96.png` — Pillow로 만든 96×96 RGBA(투명 배경, RGB 전부 흰색 (255,255,255)인 단색 하트 실루엣, 가장자리만 알파 안티에일리어싱). `sw.js` `APP_SHELL`에 추가, `sendWriteReminder()` 옵션을 `icon: './icons/icon-192.png'`, `badge: './icons/badge-96.png'`로 변경.
- **6) PDF 날짜·기간 지정**: `PRINT_SCOPES`에 `year`(올해 일기) · `range`(기간 직접 지정) 추가. `state.ui.print = { scope, from, to }`, 공통 날짜 입력 `dateInputHtml('print-from'/'print-to', …)`(직접 타이핑 + 작은 달력 `openDatePicker`→`applyDateValue`). `printRangeBounds()`가 없거나 뒤집힌 날짜를 정리하고, `diariesInPrintScope()`·`printPreviewHtml()`로 편수 미리보기(`#print-scope-preview`)를 표시합니다. `buildPrintHtml('year'|'range')`는 해당 기간 일기만 인쇄합니다.
- **7) 헌정 한 줄 삭제**: `index.html` 메타 설명, `manifest.webmanifest` 설명, `app.js` 설정 소개 카드·앱 설치 안내(`#set-about`)·인쇄 푸터에서 `엔머니뱅크의 위드미 일기장을 추억하며 만들었습니다.` 삭제.
- **8) 모바일 가로 폭 확대**: `@media (max-width: 1023px)` `.editor-body` 패딩을 `0 7px 22px 11px`(왼쪽 11px · 오른쪽 7px, 오른쪽 26px `.cscroll` 스크롤바와 별도라 겹치지 않음)로. 데스크톱(`min-width: 1024px`)은 `0 30px 34px` 그대로.
- **9) 툴바 위 공백 제거**: `.editor-body`의 위쪽 padding(모바일 14px · 데스크톱 24px)이 스크롤 시 sticky `.rt-toolbar`(top: 0)와 `.editor-head` 사이 틈의 원인이었습니다(실제 Chrome 1920 뷰포트에서 `rt-toolbar.top - editor-head.bottom = 24px`로 재현 확인). 위쪽 padding을 0으로 옮기고 `.editor-body > :first-child { margin-top }`(모바일 12px · 데스크톱 24px)로 첫 여백을 대신하며, `.rt-toolbar`는 `border-radius: 0` + 불투명 `var(--bg-elev)`(라이트 `#fffaf1`, 다크 `#181c24`)로 틈·비침을 없앴습니다.
- **10) 툴바 재배치·이름 토스트** (`app.js` 리치 툴바 절 · `styles.css`): 위 기본 줄 9개(실행취소·다시실행·vsep·진하게·기울이기·취소선·밑줄·글자색·배경색 + ＋ 더 보기 버튼), ＋ 더 보기 줄 11개(좌/중/우 정렬·번호 목록·점 목록·인용·코드·들여쓰기·내어쓰기·링크·서식지우기). 하단 `.rt-bottom-bar` 5개(카메라·사진·녹음·위치·태그)는 일기·메모/수필·편지 쓰기 화면(`edit-quickbar`) 공통이며 읽기 화면의 글씨 크기 A-/A+(`fontQuickHtml`)는 그대로입니다. 버튼 이름 토스트: `RT_TOOL_NAMES`/`RT_CMD_NAMES`(rt-undo→실행취소, rt-cmd bold→진하게 …)와 label 버튼의 `data-toast`(카메라·사진·글자색·배경색) → `toolNameToast()` → `toast(name, 'tool', { duration: 1100 })`.
- **버전·문서**: `APP_VERSION = '1.3.12'`, `sw.js` 캐시 `withme-pwa-v1.3.12`(badge-96.png 포함 15개 파일), `APP_CHANGELOG` 맨 앞 `v1.3.12`(16개 버전, 최신 펼침), zip 15개 파일.
- **검증**: `work/verify_withme_v1312.py`(v1.3.11 테스트 확장 + AD절) · `work/audit_dark_contrast.py`(미달 0건).

## 4-0-n. v1.3.11 업데이트 요약 (2026-12-31) — 주간 달력 좌우 스와이프

- **원인**: v1.3.10에서 주간 꽉 채우기를 위해 `.cal-grid--week`가 `overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain`인 **세로 스크롤 상자**가 되었습니다. 안드로이드 Chrome은 세로로 스크롤되는 자식 위에서 시작한 가로 터치 드래그를 바깥 가로 캐러셀(`.cal-carousel`)로 넘기지 않아(스크롤 체이닝이 자식에서 멈춤) 주간 달력만 좌우 스와이프가 먹통이 되었습니다. 월간 달력은 격자가 스크롤 상자가 아니라 캐러셀이 터치를 직접 받아 네이티브 스와이프가 됐고, 기존 JS 보조 스와이프(`touchend`)도 “가로 스크롤 폭이 있으면 네이티브가 처리한다”고 보고 빠져 있었습니다.
- **수정 (`styles.css` v1.3.11 절 · `app.js` 달력 캐러셀 절)**:
  - 모바일(`max-width: 1023px`) 주간 보기에서만 `.cal-carousel`과 `.cal-grid--week`에 `touch-action: pan-y`를 주어, 세로 스크롤은 격자가 그대로 담당하고 **가로 제스처는 브라우저 스크롤이 아닌 앱 터치 핸들러가 직접** 받습니다. `overscroll-behavior`도 `-x: auto` · `-y: contain`으로 세로만 잠급니다(가로는 다시 열어 둠).
  - `calTouchStart`/`calTouchEnd`(document `touchstart`·`touchend`·`touchcancel`) → `calSwipeNeedsJs`(주간: 네이티브 스크롤이 움직이지 않았으면 직접 처리 · 월간: 가로 스크롤 폭이 없을 때만 보조) → `calSwipeCommit`: `calSwipeTargetScrollLeft`(이전 슬라이드 0 / 다음 슬라이드 `2 × clientWidth`, 최대치로 제한)로 `scrollTo({ behavior: 'smooth' })`한 뒤 `scrollend`(또는 280ms 타이머) → `calSwipeFinish` → `calStep(dir)`로 주를 바꿉니다. 애니메이션 중에는 `data-cal-swiping`으로 스크롤 핸들러(`handleCalCarouselScroll`·`finishCalCarouselSwipe`)가 끼어들지 않아 두 번 넘어가지 않습니다.
  - 임계값은 월간과 같은 `calSwipeDirection`(|dx| ≥ 54px · |dx| ≥ 1.4|dy|)을 그대로 씁니다. 한 번 살짝 밀면 이전/다음 주가 미끄러지듯 넘어오고, `calStep`이 `weekAnchor`·`month`를 함께 갱신해 위쪽 연·월 선택과 주 범위 라벨(예: `12.28 ~ 01.03`)도 같이 바뀝니다.
  - v1.3.10의 주간 꽉 채우기 규칙(`view-root--cal-week` 높이 · `grid-template-rows` 116/104px · 미리보기 3/4줄 · 작은 화면 격자 세로 스크롤)과 직접 잡고 끄는 스크롤바(`.cscroll`)는 손대지 않았습니다(뒤에 규칙만 추가).
- **버전·문서**: `APP_VERSION = '1.3.11'`, `sw.js` 캐시 `withme-pwa-v1.3.11`, `index.html`·`manifest.webmanifest` 설명, `APP_CHANGELOG` 맨 앞에 `v1.3.11` 추가(설정 › 업데이트 내역 15개 버전, 최신 펼침).
- **검증**: `work/verify_withme_v1311.py`(v1.3.10 테스트 확장 + AC절) · `work/audit_dark_contrast.py`(미달 0건). 캐시 `withme-pwa-v1.3.11`.

## 4-0-m. v1.3.10 업데이트 요약 (2026-12-31) — 주간 달력 꽉 채우기 · 직접 잡고 끄는 스크롤바

- **주간 달력 — 아래 빈 공간까지 날짜칸 확대** (`styles.css` · `app.js` `render`):
  - `render()`가 달력 탭의 주간 보기일 때 `#view-root`에 `view-root--cal-week` 클래스를 붙입니다.
  - 모바일(`max-width: 1023px`)에서 `.view-root--calendar.view-root--cal-week`는 `height: calc(100dvh - var(--header-h))` + `display: flex; flex-direction: column; overflow: hidden`으로 하단 탭 바 바로 위까지(아래 여백 6px) 고정되고, `.view-calendar` → `.pane-cal-main` → `.cal-carousel` → `.cal-slide` → `.big-cal--week` → `.cal-grid--week`가 `flex: 1 1 0; min-height: 0`으로 이어져 달력 격자가 남는 높이를 모두 차지합니다.
  - 격자 행: `grid-template-rows: minmax(116px, 1.12fr) repeat(3, minmax(104px, 1fr))` · `gap: 5px` · `padding: 2px`. 화면이 충분히 크면 월요일이 1.12 : 1 비율로 조금 더 크고 화~일은 같은 크기로 빈 공간 없이 늘어납니다. 화면이 작아 최소 높이(월 116px · 화~일 104px, 격자 최소 447px)에 못 미치면 칸을 더 줄이지 않고 `.cal-grid--week`만 `overflow-y: auto`로 스크롤됩니다(스크롤바 숨김 · `overscroll-behavior: contain`).
  - 주간 캐러셀의 가로 스크롤바를 숨겨(`scrollbar-width: none` · `::-webkit-scrollbar { display: none }`) 격자 아래에 남던 막대를 없앴습니다. 좌우 스와이프·`data-period` 슬라이드 3장·`+` 버튼·`data-action`은 그대로입니다.
  - 커진 칸에 맞춰 미리보기 줄 수를 `.cal-cell--mon` 4줄 · `.cal-cell--week` 3줄로 늘렸습니다.
  - 데스크톱(`min-width: 1024px`)은 기존 2단 계산기 레이아웃 그대로이며 새 규칙은 모바일 미디어 쿼리 안에만 있습니다.
- **일기 보기/쓰기 — 직접 잡고 끄는 스크롤바** (`app.js` 11-b절 · `styles.css`):
  - 기존 `styles.css`의 `::-webkit-scrollbar`(12px) 스타일은 데스크톱용 시각 스타일일 뿐 **안드로이드 Chrome에서는 그려지지도, 드래그되지도 않아** v1.2의 “스크롤바 드래그”가 실기기에서 잡히지 않았습니다. JS 쪽에는 기존에 스크롤바 드래그 구현이 없었으므로(중복 없음) 이번에 새로 만들었습니다.
  - 모든 에디터 본문(`.editor-body` — 일기 읽기 `diary-read` / 일기 쓰기·수정 `diary-form`, 메모 `essay-read`·`essay-form`, 편지 `letter-read`·`letter-form`, 일정 `schedule-read`·`schedule-form`)을 `.editor-scroll` 래퍼로 감싸고 오른쪽에 `.cscroll`(폭 26px · `touch-action: none`) + `.cscroll-track` + `.cscroll-thumb`(폭 8px · 둥근 pill · 최소 44px)을 둡니다. 본문의 기본 스크롤바는 이 래퍼 안에서 숨깁니다.
  - 순수 함수: `cscrollMetrics(scrollTop, scrollHeight, clientHeight, trackLen, minThumb)` → `{ hidden, thumbTop, thumbLen, ratio, maxScroll }`(썸 길이 = `max(최소 44px, 트랙 × 보이는높이/전체높이)`, 위치 = 남는 트랙 × 스크롤 비율), `cscrollThumbTopFromDrag(startTop, dy, …)` → 트랙 안으로 제한한 새 썸 위치, `cscrollScrollTopForThumb(top, …)` → 비례 `scrollTop`.
  - 이벤트(`bindEvents`): `document` `pointerdown` → `cscrollOnPointerDown`(썸을 잡으면 그 자리에서, 트랙을 누르면 그 높이로 썸 이동 후 드래그 시작 · `setPointerCapture` · `preventDefault`), `window` `pointermove` → `cscrollOnPointerMove`(`scrollTop` 즉시 비례 이동), `pointerup`/`pointercancel` → `cscrollOnPointerUp`, `scroll`(capture) → `cscrollOnScroll`, `input`(capture) → `cscrollOnInput`, `resize` → `cscrollSyncAll`. 렌더 직후 `cscrollBindAll(root)`가 썸을 맞추고 `ResizeObserver`로 본문·자식 크기 변화(키보드 열림·글 늘어남)를 감시합니다.
  - 내용이 한 화면보다 짧으면 썸을 숨기고(`thumb.hidden = true`) `.cscroll.is-idle`(`pointer-events: none`)로 터치를 막지 않습니다.
  - 색: 라이트 `#a8603a→#7c3f1f`, 다크 `#8b98ad→#5d6980`(끌 때 진해짐) — 다크 대비 감사 포함.
- **버전·문서**: `APP_VERSION = '1.3.10'`, `sw.js` 캐시 `withme-pwa-v1.3.10`, `index.html`·`manifest.webmanifest` 설명, `APP_CHANGELOG` 맨 앞에 `v1.3.10` 추가(설정 › 업데이트 내역 14개 버전, 최신 펼침).
- **검증**: `work/verify_withme_v1310.py`(v1.3.9 테스트 확장 + AB절) · `work/audit_dark_contrast.py`(미달 0건). 캐시 `withme-pwa-v1.3.10`.

## 4-0-l. v1.3.9 업데이트 요약 (2026-12-31) — 뒤로가기 토스트 종료 · 종료 확인 팝업 제거 · 뒤로가기 닫기 순서에 작은 달력

- **토스트 종료 방식** (`app.js` 22-c절 `navBottomBack`·`handlePopState`): 메인 화면(히스토리 바닥, `st.wmId === -1 || st.wmId == null`)에서 뒤로가기가 들어오면
  - 마지막 뒤로가기로부터 **2초(2000ms, `NAV_EXIT_WINDOW_MS`) 이내**가 아니면 `nav.lastBackAt = Date.now()` 기록 + `toast('뒤로가기를 한 번 더 누르면 종료됩니다.')` + `navRearm()`으로 가드 재무장.
  - 2초 이내에 한 번 더 들어오면 `nav.exiting = true` 표시하고 재무장하지 않으며, `history.back()` 한 칸으로 브라우저/PWA 종료로 넘깁니다(사용자 제스처가 없어 브라우저가 이 호출을 무시하면 다음 뒤로가기에서 그대로 빠져나갑니다).
  - 2초가 지나면 다시 첫 번째 뒤로가기로 취급합니다.
- **종료 확인 모달 제거**: `showExitConfirm()`(`종료하시겠습니까?`) 모달, `window.close()` 호출, `앱을 닫으려면 기기의 뒤로가기 버튼을 한 번 더 눌러 주세요.` 문구를 완전히 없앴습니다.
- **뒤로가기 닫기 순서**: 모달(`state.ui.modal`) → 작은 달력 팝업(`state.ui.datePicker` → `closeDatePicker()`) → 라이트박스 → 검색 → 하위 화면 스냅숏 복원 → 메인 화면 토스트 종료.
- **Back Button Intervention 대응**: 앱 시작 직후 `navInitHistory()`는 그대로 두되, 첫 사용자 제스처(`pointerdown`/`keydown`, `bindEvents`에서 `navOnUserGesture` 등록) 때 히스토리 현재 항목이 가드(`wmId === -1`/`null`)면 `navArmOnce()`가 `navRearm()`으로 안전하게 한 번 보강합니다. 그래서 앱을 만지고 난 뒤에는 뒤로가기 1번에 토스트가 확실히 뜹니다.
- **버전·문서**: `APP_VERSION = '1.3.9'`, `sw.js` 캐시 `withme-pwa-v1.3.9`, `index.html`·`manifest.webmanifest` 설명, `APP_CHANGELOG` 맨 앞에 `v1.3.9` 항목 추가(설정 › 업데이트 내역 13개 버전, 최신 `v1.3.9` 펼침).
- **검증**: `work/verify_withme_v139.py`(v1.3.8 테스트 확장) · `work/audit_dark_contrast.py`(미달 0건). 캐시 `withme-pwa-v1.3.9`.

## 4-0-k. v1.3.8 업데이트 요약 (2026-12-31) — 날짜 입력 한 줄·작은 달력 팝업 · `+ 일정` 매년 문구 삭제 · 업데이트 내역

- **날짜 입력 공통 컴포넌트** (`app.js`): `normalizeDateTyping`·`dateInputHtml`·`datePickerHtml`·`openDatePicker`·`closeDatePicker`·`datePickerShift`·`datePickerPick`·`applyDateValue`·`handleDateTextInput`·`handleDateTextCommit`.
  - 입력칸은 `<input class="input date-text" type="text" inputmode="numeric" data-date-text="1" data-input="…" data-field="…" placeholder="YYYY-MM-DD">` + 옆의 `<button class="dp-open-btn" data-action="dp-open">`(달력 아이콘).
  - 타이핑: 숫자만 남겨 8자리를 `YYYY-MM-DD`로 자동 하이픈(`20261231` → `2026-12-31`). 중간 상태(`2026-`, `2026-12-`)는 유지. 유효한 날짜(윤년 포함)면 초안에 바로 반영, 아니면 무시하고 입력칸을 떠날 때(change) 안내 토스트 후 원래 값으로 되돌림.
  - 작은 달력 팝업 (`#datepicker-root`, `state.ui.datePicker`): 이전/다음 달(`dp-prev`/`dp-next`), `YYYY년 M월`, 요일(일~토), 날짜 탭(`dp-pick`, 앞뒤 달 날짜는 흐린 색), `오늘`(`dp-today`), `닫기`(`dp-close`), 바깥 탭·ESC로 닫기. `width: min(340px, calc(100vw - 20px))`로 360~390px 폭에서도 화면 안에 들어오고, 다크 테마 대비 보정 포함.
  - 적용 위치: 일기 쓰기/수정 날짜(`diary-field`), 메모/수필(`essay-field`), 편지(`letter-field`), 디데이(`dday-field`), 일정·기념일(`schedule-date-full`), 달력 상단(`date-nav`/`calendar`), 일기 상단(`date-nav`/`diary`), 월계획 상단(`date-nav`/`plan`). 달력·일기·월계획의 연·월 선택(select)과 오늘 버튼은 그대로 두고 옆에 작은 달력 버튼을 더했습니다.
- **`+ 일정` 매년 문구 삭제**: `scheduleEditHtml`의 일정 날짜는 `날짜` 한 줄(`schedule-date-full`, `YYYY-MM-DD`)로 바뀌었고 `매년 (월)`/`매년 (일)` 선택을 없앴습니다. 읽기 화면(`scheduleReadHtml`)은 `일정 · 2027년 12월 25일`처럼 다음 도래일을 년-월-일로 보여 줍니다(`매년` 없음). 목록·디데이 모아보기(`eventItemsForFilter`·`ddaysListInner`·`allDdayItems`)도 `YYYY.MM.DD` 표기.
  - 저장은 기존처럼 `date`(`MM-DD`, 매칭은 `dayEvents`/`monthEventsFor`/`daysUntilMMDD` 그대로) + 새 선택 필드 `year`(편집 화면 표시용, 없으면 올해). 옛 `.mdw` 일정(`date:"12-25"`, year 없음)도 그대로 표시·수정·저장되고, `YYYY-MM-DD`로 들어온 데이터는 정규화(`normalizeSchedule`)에서 월·일로 나눠 `year`에 보존합니다. `flag`·`section`·`content` 등 레거시 필드는 그대로입니다.
- **기념일 날짜 한 줄**: `매년 반복` ON/OFF 모두 `schedule-date-full` 한 줄 입력 + 작은 달력입니다. ON이면 고른 날짜의 `MM-DD`를 매년 매칭에 쓰고(`year`는 저장 시 `null`), OFF면 `year + MM-DD`로 그 하루만 매칭합니다(v1.3.7 로직 유지).
- **설정 › 업데이트 내역**: `renderSettings`에 `#set-changelog` 카드(현재 버전 `v1.3.8` 표시 · `data-action="open-changelog"` 버튼)를 추가했습니다. 누르면 `APP_CHANGELOG`(`v1.3.8` → `v1.0.0`, 12개 버전)을 접이식 카드 목록(최신 버전 펼침)으로 보여 주는 모달(`openChangelog`)이 열립니다.
- **검증**: `work/verify_withme_v138.py`(v1.3.7 테스트 확장) · `work/audit_dark_contrast.py`(작은 달력 팝업·업데이트 내역 모달 포함, 미달 0건). 캐시 `withme-pwa-v1.3.8`.

## 4-0-j. v1.3.7 업데이트 요약 (2026-12-29) — 주간 달력 높이 확대 · 기념일 반복 · 군더더기 숨김

- **주간 달력 세로 높이** (`styles.css`): `.cal-cell--mon` 104px → **116px**, `.cal-cell--week` 92px → **104px**, `.cal-cell--sun` 104px, 격자 간격 4px 유지. 주간 격자 전체 높이 116 + 3×104 + 3×4 = **440px**(v1.3.6 392px 대비 +48px).
- **기념일 ‘매년 반복’** (`app.js`): 기념일 데이터에 `repeatYearly`(기본 `true` — 옛 기록·`.mdw` 호환)와 `year`(한 번만일 때만 사용)를 추가했습니다. 헬퍼 `memorialFullDate`·`memorialMatchesDate`·`daysUntilMemorial`이 반복이면 `date`(MM-DD)로 매년 맞추고, 반복이 아니면 `year + date`(YYYY-MM-DD)로 그 하루만 맞춥니다. 일정·기념일 목록, 홈 오늘 카드, 달력 칸·아래 목록, 이달의 기념일, 오늘은, 이번 달 디데이 모아보기, 검색이 모두 이 헬퍼를 씁니다.
- **기념일 추가·수정** (`scheduleEditHtml`): `기념일 이름` · `매년 반복` 체크 · 날짜(켜면 `월`/`일` 선택, 끄면 `날짜` date 입력) · `메모`만 남겼습니다. `기념일/공휴일`·`표시`·`알람`·`기타` 입력, `D-Day` 미리보기, `(원래 위드미 desc)` 문구를 삭제했습니다. 토글은 `data-change="schedule-repeat-yearly"`, 날짜 입력은 `data-input="schedule-date-full"`.
- **일정 추가·수정** (`scheduleEditHtml`): `일정 제목` · `매년 (월)`/`매년 (일)` · `내용`만 남기고 `표시` 입력과 `D-Day` 미리보기를 삭제했습니다.
- **읽기 화면** (`scheduleReadHtml`): 레거시 칩(`기념일/공휴일`, `표시 N`, `알람 N`, `etc`)을 숨겼습니다. 반복 기념일은 `기념일 · 매년 반복 · 12월 25일`, 한 번만 하는 기념일은 `기념일 · 2026년 12월 29일`과 `D+n`/`D-n` 표시를 보여 줍니다.
- **데이터 보존**: `holiday`·`flag`·`alarm`·`etc`·`section`은 `normalizeMemorial`/`normalizeSchedule`/`saveScheduleDraft`/`serializeData`에서 그대로 유지되고, 편집 저장 후에도 남습니다. 데이터 형식 `version: 2` 유지.
- **호환**: 새 필드 `repeatYearly`·`year`는 선택 사항이라 옛 파일은 두 필드가 없어도 매년 반복으로 동작합니다. 캐시 `withme-pwa-v1.3.7`.

## 4-0-i. v1.3.6 업데이트 요약 (2026-12-29) — 주간 달력 컴팩트 · 일정 '휴'/'구분' 숨김 · 메모 폴더 중심

- **주간 달력 세로 컴팩트** (`styles.css`): `.cal-cell--mon` 104px · `.cal-cell--week` 92px · 일요일 92px · 격자 간격 4px로 줄여 월요일 전체 폭 + 화~일 2×3(네 줄)이 휴대폰 한 화면에 들어오도록 했습니다. `.cal-grid--week { grid-auto-rows: auto }`로 각 칸은 내용만큼만 늘어나며, 날짜+요일은 한 줄(20px/24px), 본문 미리보기는 `-webkit-line-clamp: 2`(월요일 3줄)로 제한합니다. `+` 버튼(`.cal-cell-add`)은 칸 오른쪽 위 30px 원형으로 옮겨 글과 겹치지 않고, 기념일 `★`는 버튼 왼쪽에 표시됩니다.
- **일정·기념일 공휴일 `휴` 삭제** (`eventsListInner`): 공휴일 줄 제목 앞의 `휴 ` 접두어를 없앴습니다. 공휴일 줄에 `.is-holiday`를 붙여 제목을 빨간색(`#9f2d20`, 다크 `#ff9b8e`)으로 유지하고, 날짜·D-Day·`대한민국 법정공휴일` 설명은 그대로 둡니다.
- **레거시 `구분`(section 1/2) 숨김**: 일정·기념일 목록의 부제(`· 구분 1/2`, 일정의 section 값), 읽기 화면의 `구분` 칩, 수정 화면의 `구분` 선택/입력 칸을 삭제했습니다. `section` 값은 `normalizeData`·저장(`saveScheduleDraft`)·`.mdw` 변환기·내보내기/복원에서 그대로 보존합니다.
- **메모 종류 → 폴더로 통합** (`essayEditHtml`·`letterEditHtml`): 새 글 에디터의 `종류` 선택 줄(`memo-kind-row`·`memo-kind-seg`·`data-action="memo-kind-set"`)과 `memoKindRowHtml`/`memoKindSet`, 수정 화면 아래 바의 종류 칩을 삭제했습니다. `+ 글쓰기`는 지금 폴더 기준으로 새 글을 엽니다(전체·미분류 → 메모·미분류, 일반 폴더 → 메모·그 폴더, 이름이 `편지`/`수필`인 폴더 → 편지/수필). 기존 `essays`(`kind: memo/essay`), `letters`(`to`), 편집·저장·`.mdw` 복원의 폴더 자동 매핑은 그대로입니다.
- **목록 폴더 칩** (`memoListInner`): 오른쪽 `.memo-folder-chip`은 활성 필터가 `전체`일 때만 표시하고, 특정 폴더·`미분류`를 볼 때는 숨겨 제목이 쓸 폭을 넓혔습니다.
- **호환**: 데이터 형식·암호화 백업·`.mdw` 변환기·`normalizeData` 변경 없음. 캐시 `withme-pwa-v1.3.6`.

## 4-0-h. v1.3.5 업데이트 요약 (2026-12-29) — 달력 월간 '+ 쓰기' 버튼

- **`+ 쓰기` 버튼** (`calDayListHtml`): 달력-월간에서 선택한 날짜 아래 목록 머리의 버튼 글자를 `+ 이 날 일기 쓰기` → **`+ 쓰기`**로 줄였습니다. `data-action="diary-write-date"` · `data-date` 동작은 그대로이고, 접근성을 위해 `aria-label="이 날 일기 쓰기"` · `title="이 날 일기 쓰기"`를 붙였습니다.
- **호환**: 데이터 형식·암호화 백업·`.mdw` 변환기·`normalizeData` 변경 없음. 캐시 `withme-pwa-v1.3.5`.

## 4-0-g. v1.3.4 업데이트 요약 (2026-12-29) — 홈 정리 · 공휴일 '휴' 배지 · 다크 테마 대비

- **홈 정리** (`renderHome`): `recent-card`(최근 일기 5편)와 `continue-card`(지난번에 보던 기록) 카드를 삭제했습니다. `state.ui.diary.lastReadId`(PDF '최근에 본 일기' 범위)와 설정의 원래 위드미 기록(legacy) 영역은 그대로 둡니다.
- **그날의 추억 = 일기 목록 한 줄**: `article.card.memory-card` 안에 `.entry-row.diary-entry.memory-row` 한 줄(왼쪽 `.entry-date` 날짜 블록 + `.entry-title` 17px 굵은 제목 + `.entry-snippet` `연도 · #태그 본문 1~2줄`)만 둡니다. 줄 전체를 누르면 `open-diary-from-home`으로 그 일기가 바로 열립니다. 위 헤더(`그날의 추억`)와 오늘(월·일) 우선/전체 랜덤 세그, 카드 위 작은 `↻ 다른 추억`(`memory-shuffle`) 버튼만 남겼고, 예전의 그라데이션 카드·주황 왼쪽 띠·본문 상자·큰 버튼 2개는 뺐습니다. `.home-grid`에는 이번 달 계획·진행 중 목표 두 카드만 남습니다.
- **공휴일 '휴' 삭제** (`calCellHtml`): 날짜 칸 위 빨간 `<span class="cal-hol-badge">휴</span>` 배지와 월간 보기 공휴일 막대의 `휴 ` 접두어를 제거했습니다. `.cal-cell.is-holiday`와 빨간 날짜 숫자, 공휴일 이름(일정 막대·아래 목록·오늘 카드)은 유지하고, 개인 기념일 `★`(`.cal-star`)도 유지합니다.
- **다크 테마 전수 점검** (`work/audit_dark_contrast.py`): 실제 화면 HTML과 CSS 캐스케이드를 계산해 다크 테마 대비를 점검(모바일 390px·데스크톱 1280px, 45개 화면 상태, 글자 요소 약 1만 개). 48개 유형의 저대비 항목을 찾아 모두 고쳤습니다 — `.memory-card`·`.editor-head`·`.view-diary > .diary-topbar`·`.view-diary > .pane-photos`·`.view-split > .pane-list`·`.font-option`/`.font-preview`·`.notice-box strong`·`.return-banner`·`.cal-cell.is-holiday .cal-day`·`.cal-weekdays` 일/토·`.cal-cell.is-other .cal-day`·`.cal-list-ev.is-holiday`·`.mini-event.is-holiday .mini-event-title`·`.ev-schedule`·`.dday-box.is-today`·`code`·`.btn-primary`/`.btn-danger`·`.input::placeholder`·`.rt-aa-btn.is-active`·`.nav-item.is-active`·`.lock-screen`·`.drive-status.is-busy`·`.schema-table th`·`.color-input`·`.read-photo`·`.more-card:hover`·`.filter-chip:hover`·`.cal-cell--week .cal-entry-btn:hover` 등. 다크에서는 일기 배경색(파스텔) 인라인 배경을 입히지 않아 글자가 묻히지 않습니다.
- **호환**: 데이터 형식·암호화 백업·`.mdw` 변환기·`normalizeData` 변경 없음. 캐시 `withme-pwa-v1.3.4`.

## 4-0-f. v1.3.3 업데이트 요약 (2026-12-29) — 메모 글쓰기 버튼 통합

- **상단 가로 폴더 칩 확정**: v1.3.2의 `memoChipStripHtml()`(모바일 전용 상단 가로 스크롤 폴더 칩, 전체/미분류/폴더+개수, ✎ 이름 변경, ＋ 폴더 추가)을 변경 없이 유지합니다.
- **`+ 글쓰기` 통합 버튼**: `renderEssay` 목록 머리에서 `data-action="essay-new"`(+ 수필/+ 메모) · `data-action="letter-new"`(+ 편지) 버튼 3개를 삭제하고 `data-action="memo-write"`인 **`+ 글쓰기`** 버튼 하나로 바꿨습니다. (기존 `essay-new`·`letter-new` 액션 처리도 호환용으로 남아 있음)
- **새 글 흐름**(`memoWriteNew` → `memoNew(kind, folderOverride)`): 보고 있는 폴더가 있으면 그 폴더를 미리 선택, ‘전체’·‘미분류’이면 폴더 없음(미분류). 기본 종류는 `메모`이며, 폴더 이름이 `편지`/`수필`이면 각각 `편지`/`수필`로 시작합니다. 종류에 따라 `state.data.essays`(kind: memo/essay) 또는 `state.data.letters`에 저장합니다.
- **에디터 ‘종류’ 선택**(`memoKindRowHtml`, `memoKindSet`): 새 글(`_new`) 에디터에만 `메모 · 수필 · 편지` 세그먼트 버튼(`data-action="memo-kind-set"`)을 표시합니다. 전환할 때 제목·날짜·폴더·본문(리치 HTML)·첨부를 유지하고, 편지↔메모/수필을 오갈 때 받는 사람(`to`)도 보존합니다. 저장된 글을 수정할 때는 종류 선택이 나타나지 않으며 기존 `kind`·배열·폴더가 그대로 유지됩니다.
- **안내 문구**: 빈 목록·빈 에디터 문구를 `[+ 글쓰기]` 기준으로 고쳤습니다.
- **호환**: 데이터 형식·암호화 백업·`.mdw` 변환기·`normalizeData`·검색·읽기/수정·폴더 매핑 변경 없음. 캐시 `withme-pwa-v1.3.3`.

## 4-0-e. v1.3.2 업데이트 요약 (2026-12-29) — UI 정리·수정

- **일기 목록** (`diaryListInner`): 기분 이모티콘 `chip-feel` 삭제 · 제목 `.entry-title` 17px/800(2줄) · 본문 `.entry-snippet` 14px(2줄)·연한 색 · `#태그`는 연한 글자만 · `.entry-row`는 테두리/둥근 상자 대신 1px 헤어라인 구분선.
- **일기 쓰기** (`diaryEditHtml`):
  - `.meta-compact-row` 3열 그리드(날씨·기상·취침) 한 줄.
  - 오늘의 기분: 접힌 버튼 `#diary-feel-toggle`(data-action="diary-mood-toggle", `state.ui.diary.moodOpen`) → `#diary-feel-panel`에 이모티콘 10종·기분 글 입력. 기본 접힘.
  - 아래 섹션: `.acc-card` + `.acc-head`(data-action="diary-sec-toggle", `state.ui.diary.secOpen`) — 오늘의 메모 3칸 · 이달의 기념일 · 오늘은 기본 접힘, 개수 표시.
  - 하단 바 안내 문구·`<small class="field-sub">` 부연 삭제(글씨 크기 A-/A+만 유지).
  - 리치 툴바: `.rt-row-main`(카메라·사진·녹음·B·I·U·글자색·배경색) + `#rt-format-toggle`(＋) → `#rt-format-row` 더 보기 줄. 기존 `data-action`/`data-cmd` 그대로 유지.
- **달력**: `calTopbarHtml` 이전/다음 삭제, `calCarouselHtml` 하단 스와이프 바 삭제, `diaryCalHtml` 힌트 삭제. 주간은 `cal-cell--mon`(월요일 `grid-column: 1 / -1`)이 맨 위 전체 폭, 화~일 2×3. `.cal-filter-checks`는 `.cal-mode-row` 그리드 가운데 열.
- **메모**: `memoChipStripHtml()`(모바일 전용 상단 폴더 칩, 전체/미분류/폴더+개수, ✎ 이름 변경, ＋ 폴더 추가). 1024px 미만은 레일 숨김 + 칩 줄 + 목록 `overflow-y:auto`·`-webkit-overflow-scrolling:touch`, `.view-root--essay` 높이·flex 수정. 1024px 이상은 기존 3단 유지.
- **호환**: 데이터 형식·암호화 백업(AES-256-GCM / PBKDF2-SHA256)·`.mdw` 변환기 변경 없음. 캐시 `withme-pwa-v1.3.2`.

## 4-0-d. v1.3.1 업데이트 요약 (2026-12-27)

- **홈 디데이 박스**: 한 줄 칩 대신 2열 카드 그리드(`.dday-boxes > .dday-box`, 넓은 화면 4열) — D-XX · 제목 · 날짜가 한눈에. 누르면 해당 디데이·일정·기념일·공휴일로 이동.
- **주간 달력 2×3+1**: 월~토를 2열×3행, 일요일은 맨 아래 전체 폭(1칸). 각 칸에 큰 날짜 숫자 + 요일 + 넉넉한 본문 미리보기(제목·요약) + 우하단 `+` 버튼(그날 새 일기). 칸 안 글을 누르면 바로 읽기, 아래 미리보기 카드 없음, 좌우 스와이프로 주 이동. `diaryWeekDates()`가 월요일 시작으로 바뀜.
- **다크 테마**: `state.settings.theme`(`'light'` 기본값 유지) → `html[data-theme="dark"]`. 설정 → 화면 테마 카드와 빠른 토글(상단 헤더 🌙/☀️, 데스크톱 사이드바)로 전환. 다크에서는 검정 바탕·흰 글씨에 일정(주황)·기념일(자홍)·공휴일(빨강) 막대 바가 또렷하게 보이고, 월간 달력의 여백을 줄이고 칸을 더 크게 키움.
- **초슬림 `Aa` 접이식 툴바**: 닫힘 상태는 1줄(실행취소·다시실행·카메라·사진·녹음·위치·태그 + `Aa`=`#rt-format-toggle`, 높이 44px 이하), `Aa`를 누르면 `#rt-format-row` 서식 줄이 펼쳐짐(B·I·U·S·글자색·배경색·좌/중/우·번호·점목록·코드 블록·인용구·들여쓰기·내어쓰기·링크·서식지우기). 일기·메모·편지 리치 에디터 공통.
- **블로그형 사진 블록**: `figure.rt-photo-block[data-photo-id]` 안에 `img.rt-photo`(전체 폭) + `figcaption.rt-photo-cap`(캡션 입력/표시) + 편집 모드 전용 삭제 `button.rt-photo-del`(×). 사진을 넣으면 바로 아래에 `<p><br></p>`를 자동 생성하고 커서를 그 문단으로 옮김. `sanitizeRichHtml`은 캡션 안쪽은 글자·`<br>`만, 버튼(삭제 ×)은 저장 HTML에서 제거하며, 읽기 화면에는 깔끔한 사진+캡션만 표시.
- **서식 도구 5개 추가**:
  - **코드 블록(`</>`)** — 선택 글은 `<pre><code>`로 감싸고, 선택이 없으면 현재 문단을 코드 블록(`formatBlock pre`)으로. 고정폭·배경 박스, 다크 테마 대응.
  - **인용구(")** — 현재 문단을 `<blockquote>`로 토글. 왼쪽 세로 강조선·연한 배경, 다크 테마 대응.
  - **들여쓰기(⇥) / 내어쓰기(⇤)** — `execCommand('indent' / 'outdent')`.
  - **링크 삽입(🔗)** — URL 모달에서 `http://`·`https://`만 허용해 `<a href="..." target="_blank" rel="noopener noreferrer">` 삽입. `javascript:`·`data:` 등 다른 스킴은 입력 단계(`normalizeLinkUrl`)와 `sanitizeRichHtml`(`richSafeHref`) 양쪽에서 차단.
- **허용 태그 확장**: `sanitizeRichHtml` 허용 목록에 `pre`, `code`, `blockquote`, `a`(http/https만), `figure`, `figcaption` 추가. `script`/`style`/`iframe`/`object`/`embed`/`button`은 내용까지 통째로 제거.
- **샘플·미리보기**: `withme_data.sample.json`의 2026-12-25 「성탄절 아침 (샘플)」을 글 사이에 샘플 사진 2장(캡션 포함)이 들어간 블로그형 리치 일기로 갱신 → 「위드미 미리보기」 미니앱에서 바로 확인.
- **캐시**: `withme-pwa-v1.3.1` · 기존 v1.3.0 데이터·설정(`withme.settings.v1`)·암호화 백업/복원 형식 그대로 호환(테마 값은 새 선택 필드, 없으면 라이트).

## 4-0-c. v1.3 업데이트 요약 (2026-12-27)

- **제목·브랜드**: `위드미일기장` (index.html title, manifest name/short_name, 헤더·사이드바) · 설정 맨 위에 “엔머니뱅크의 위드미 일기장을 추억하며 만들었습니다.” 소개/헌정
- **5탭 + ⚙️**: 홈 · 일기 · 달력 · 일정 · 메모 (하단 탭바·사이드바 동일 순서), 설정은 우측 상단 ⚙️ / 사이드바에서
- **홈**: 그날의 추억 카드에서 날씨·기분·기상·취침·오늘의 일기 쓰기 버튼 삭제, 이번 달 작은 달력 삭제 → 임박 디데이 칩(3개) · 오늘의 일정·기념일·공휴일(있을 때만) · 이번 달 계획 진행률+미완료 3개 바로 체크 · 진행 중인 목표 진행 바 · 최근 일기 5편
- **일기**: 목록/사진만 · 기간 필터에서 ‘지난달 일기’ 삭제 · 검색에 #태그·리치 글 반영
- **달력 탭**: 넓은 달력 삭제(월간·주간) · ‘일기 있는 날만’ → `일기`/`일정` 체크박스 · 월간은 칸 안 글을 누를 수 없고 날짜 칸 선택 → 아래 목록 제목만 → 글 읽기 · 주간은 7칸 안 글을 바로 눌러 읽기(아래 미리보기 카드 삭제) · 이전|현재|다음 3장 가로 스크롤 캐러셀(스냅)로 월/주 스와이프 · 기분 달력 아래 **기분 통계** 버튼(월별/전체 분포·이모티콘별 횟수·비율)
- **일정 탭**: 소메뉴 `목표` · `월계획` · `디데이` · `일정·기념일`
  - 목표: 장기/연간/분기 목표 CRUD · 세부 체크 항목 · 진행률 자동 계산(읽기 화면에서 바로 체크)
  - 월계획: 연도·월별 할 일 CRUD · 달성률 · **지난 달 미완료 이월**(중복 방지, `carriedFrom` 기록)
  - 디데이: 별도 디데이 CRUD(전체 날짜, 지나면 D+) + 기존 일정·기념일 D-Day 모아보기
  - 일정·기념일: 전체/일정/기념일/공휴일 필터 분리(공휴일은 읽기 전용)
- **메모**: `미분류` 폴더 명시(폴더 미지정 글) · 폴더 레일(`.rail-list`)과 글 목록(`.memo-list-results`)을 각각 `overflow-y: auto` 독립 스크롤로 분리
- **읽기/쓰기**: 읽기 화면 상단 헤더 글씨 버튼 삭제(아래 바 A-/A+만) · 아래 바의 날씨·기분·기상·취침 삭제 → 제목 아래 `.read-meta`에 `q-chip` 스타일로 표시(+위치·태그) · 일기 쓰기에서 날짜를 바꾸면 아래 ‘오늘은’(다른 해 같은 날 일기·일정·기념일·공휴일) 즉시 갱신
- **리치 텍스트 에디터(일기·메모 공통)**:
  - 1줄(고정): 실행취소↩ · 다시실행↪ · 📷 카메라(`<input type="file" accept="image/*" capture="environment">`) · 🖼 사진 · 🎙 녹음 · 📍 위치 · # 태그
  - 2줄(가로 스크롤): B · I · U · S · 서식지우기 · 글자색 · 배경색 · 좌/중/우 정렬 · 1.2.3 번호목록 · • 점목록
  - 본문은 `contenteditable` 리치 HTML. `contentHtml`(안전 태그/속성만 남기는 sanitizer)과 평문 `content`(검색·구버전 호환)를 함께 저장해 v1.1/v1.2/원본 `withme_data.json`과 100% 호환
  - 글 안 사진은 커서 자리에 data URL 사진(`img.rt-photo[data-photo-id]`)으로 삽입, 사진 탭·라이트박스에도 함께 표시
  - 녹음: `MediaRecorder` 시작/일시정지/재개/정지 후 즉시 첨부 → `audios:[{id,mime,data,dur}]` + 글 안 자리표시(`span.rt-audio[data-audio-id]`, 읽기 화면에서 `<audio controls>`로 재생) · 미지원 브라우저는 안내
  - 위치: `navigator.geolocation`으로 현재 위·경도를 기본 저장, 장소명을 직접 바꿔 저장하거나 삭제(`location:{lat,lng,label}`)
  - 태그: `#태그` 추가/제거(`tags:[]`), 일기·메모 검색·전체 검색에서 `#태그` 매칭
  - 실행취소/다시실행: 입력마다 스냅숏 히스토리(최대 100) + `execCommand` 연동, Ctrl/⌘+Z·Shift+Z·Y
- **사진 탭**: 격자 ↔ 크게 보기(피드 카드·사진 여러 장 좌우 스와이프·1/2 카운터·점 표시) · 사진 크기(작게/보통/크게)
- **설정 → PDF 내보내기**: `window.print()` + 전용 `@media print`(A4, 페이지 나눔 방지, 한글 폰트 스택) · 범위 `전체 일기`(일기+수필·메모·편지) / `이번 달 일기` / `최근에 본 일기` → 인쇄 창에서 ‘PDF로 저장’
- **캐시**: `withme-pwa-v1.3.1` · 새 필드는 전부 선택 필드(v1.1/v1.2/원본과 호환)

### v1.3 데이터 필드 (선택 필드 · 없으면 기본값)
| 위치 | 필드 |
| --- | --- |
| 일기·수필·메모·편지 | `contentHtml`(리치 HTML, 없으면 평문) · `audios[{id,mime,data,dur,name}]` · `location{lat,lng,label}` · `tags[]` |
| 최상위 | `goals[{id,title,category(long/year/quarter),period,desc,items[{id,text,done}],createdAt,updatedAt}]` · `monthlyPlans[{id,month(YYYY-MM),text,done,carriedFrom,createdAt}]` · `ddays[{id,title,date(YYYY-MM-DD),desc,createdAt}]` |
| 내보내기 | `format:"withme-data"`, `version:2` 유지 + `appVersion:"1.3.4"` |

## 4-0-b. v1.2 업데이트 요약 (2026-12-26)

### 🔐 비밀번호 기반 암호화 백업·복원 (AES-256-GCM)
- **내보내기**: 설정 › 데이터 › **[암호화 백업 내보내기]** → 앱 안의 비밀번호 모달에서 **비밀번호 + 비밀번호 확인**(4자 이상)을 입력하면 `withme_data_YYYYMMDD_encrypted.json`으로 저장됩니다. ([비밀번호로 암호화하기] 체크를 풀거나 비밀번호를 비워 두면 예전처럼 일반 `withme_data_YYYYMMDD.json`으로 내보냅니다.)
- **암호화 방식**(브라우저 표준 Web Crypto API, 외부 라이브러리 없음·오프라인 동작): `PBKDF2 + SHA-256` **210,000회** + 무작위 salt 16바이트 → `AES-256-GCM` 256비트 + 무작위 IV 12바이트.
- **저장 형식**: `{ "format": "withme-encrypted", "version": 1, "kdf": "PBKDF2-SHA256", "iterations": 210000, "salt": "<base64>", "cipher": "AES-GCM-256", "iv": "<base64>", "data": "<base64>" }` — 일기·사진이 모두 `data` 안에 암호화되어 들어갑니다.
- **복원(가져오기)**: 파일을 고르면 `format`을 자동 판별합니다. 암호화 파일이면 비밀번호 입력 모달이 뜨고, **비밀번호가 틀리면 기존 데이터를 절대 건드리지 않고** “비밀번호가 올바르지 않거나 파일이 손상되었습니다.”를 보여 준 뒤 다시 입력받습니다.
- **하위 호환**: 암호화하지 않은 `withme_data.json`, `.mdw` 변환 JSON은 예전처럼 바로 가져옵니다.
- **비밀번호는 앱과 백업 파일 어디에도 저장하지 않습니다.** ⚠️ **비밀번호를 잊으면 그 백업 파일은 복구할 수 없습니다.**
- **Google Drive**: 같은 암호화 래퍼를 그대로 재사용합니다. 설정 › Google Drive의 **[드라이브 파일도 비밀번호로 암호화]**를 켜면 올리거나 가져올 때 비밀번호를 묻고, 비밀번호는 저장하지 않고 화면 메모리에만 두며 앱을 잠그거나 새로 열면 지워집니다. (암호화 중에는 비밀번호를 입력한 동안만 자동 업로드가 동작합니다.) 꺼 두면 예전과 똑같이 평문 `withme_data.json`으로 동기화합니다.

### 일기·화면 사용성
- **직접 잡고 끄는 스크롤바(v1.3.10)**: 일기 보기/쓰기(메모·일정 에디터 포함) 오른쪽에 폭 26px 터치 영역 + 8px 썸의 커스텀 스크롤바(`.cscroll`)를 두어 손가락·마우스로 잡고 위아래로 끌어 스크롤합니다. 그 밖의 목록·본문·모달에는 두께 12px · 진한 색(썸 `#8a4723`) · `scrollbar-width: auto` 스크롤바가 적용됩니다.
- **주간 달력 좌우 스와이프(v1.3.11)**: 주간 달력에서도 좌우로 밀어 이전 주·다음 주로 넘깁니다. 세로로 스크롤되는 격자 위에서도 동작하도록 `touch-action: pan-y` + 터치 스와이프 핸들러(`calTouchStart`/`calTouchEnd` → `calSwipeCommit`)로 처리하고, 이전 | 현재 | 다음 주 3장 슬라이드가 스크롤 스냅으로 이어집니다.
- **일기 상단 한 줄 바**: 왼쪽에 **연도·월 선택(‹ ›)**, 오른쪽에 **목록 / 달력 / 사진** 전환과 **오늘** 버튼을 한 줄로 배치했습니다. (360px 폭에서도 줄바꿈·가로넘침 없음)
- **달력 날짜 칸**: 누르면 **하단 미리보기 카드만** 바뀌고, 카드 안의 **[일기 열기]**를 눌러야 상세/작성 화면으로 들어갑니다. 일기가 1개뿐인 날은 제목이 **최대 2줄**까지 보입니다.
- **일기 조회 화면에도** ‘이달의 기념일’과 ‘오늘은’을 표시합니다. ‘오늘은’에는 **연도가 다른 같은 날(MM-DD) 일기만** 보이고, 눌러 조회한 뒤 뒤로가기(←)나 배너를 누르면 **쓰던 일기 초안·전에 보던 일기로 그대로 돌아옵니다.**
- **메모 3칸(잊지말아요 · 참잘했어요 · 왜그랬을까)**: 쓰기·조회 화면에서 각각 한 줄씩 **세로로** 배치합니다.
- **사진 첨부 + 사진 탭**: 일기 쓰기/수정에서 사진 **여러 장 선택**(한 편 최대 12장) → canvas로 긴 변 1280px 이하·JPEG 품질 0.8로 자동 줄여 저장, 썸네일 미리보기·삭제, 조회 화면에서 크게 보기(**라이트박스**, ←/→ 키로 넘기기). 상단 **[사진]** 탭에서는 선택한 달의 사진을 **날짜별·한 줄 제목과 함께 그리드**로 보여 주고, **이 해만 ↔ 매년 같은 달** 토글, 상단에 **사진 장수·예상 저장 용량(KB/MB)**을 표시합니다. 사진은 암호화 백업 JSON에도 함께 저장·복원됩니다.
- **뒤로가기 스택**: `history.pushState`/`popstate`로 안드로이드·브라우저 뒤로가기가 **모달·작은 달력 닫기 → 사진 보기 닫기 → 검색 닫기 → 이전 일기 복귀 → 상세에서 목록 → 다른 탭에서 메인** 순으로 동작합니다. **메인 화면에서 뒤로가기**를 누르면 `뒤로가기를 한 번 더 누르면 종료됩니다.` **토스트**가 뜨고, 2초 안에 한 번 더 누르면 종료됩니다(v1.3.9).
- **보내는 대로(메모) 폴더 통일**: 수필/메모/편지 분류 필터를 없애고 **전부 폴더 구조**로 통일했습니다. **백업 복원(가져오기) 시에만** 폴더가 없는 수필·메모·편지 항목을 각각 **「수필」「메모」「편지」 폴더**로 자동 매핑·생성합니다(이미 폴더가 있던 글은 그 폴더 유지). 새 글은 보고 있는 폴더(없으면 「메모」 등)에 저장됩니다.
- **‘더보기’에서 편지함 삭제** (편지는 손가는 대로의 폴더로 통합).
- **블루투스 키보드 스크롤**: 입력창에 포커스가 없을 때 `↑ ↓ PageUp PageDown Home End` 키로 모달 내부 → 상세/편집 본문 → 현재 화면 스크롤 영역을 바로 스크롤합니다.

---

## 4. 화면 구성과 기능

### 모바일 (안드로이드 세로)
- **상단 헤더**: 위드미 타이틀 · 검색(🔍) · 잠금(🔒)
- **하단 고정 탭바 (5개)**: `추억(홈)` · `일기` · `메모` · `일정` · `더보기(편지·설정)`
- **우하단 + 버튼**: 어느 화면에서든 오늘 일기 쓰기 화면을 바로 엽니다.
- **홈**: 굿다이어리 느낌의 **그날의 추억** 카드(예전 일기 랜덤 · [다른 추억 보기] · [오늘의 일기 쓰기]) + 이번 달 미니 달력 + 최근 일기 + 지난번에 보던 기록
- **읽기/쓰기 화면**: 풀스크린 시트 — 상단에 뒤로/저장 버튼 고정, 본문만 부드럽게 스크롤, 하단에 **날씨·기분·글씨 크기 퀵바**

### 윈도우 데스크톱 (넓은 화면)
- **좌측 사이드바**: 그날의 추억 · 일기장 · 손가는 대로 · 기억해줘 · 편지함 · 설정·동기화 · 원래 위드미 기록
- **일기장**: ①큰 월간 달력 ②이 달의 일기 목록(+검색) ③읽기/쓰기 에디터
  - 달력 날짜 칸에 **일기 제목을 직접 표시**(최대 2줄 말줄임, 하루에 2편까지 + `+N`, 제목이 없으면 본문 첫 줄), 마우스를 올리면 **전체 제목 툴팁**, 클릭하면 **오른쪽 패널에 바로 열림**(일기가 없으면 그 날짜로 새 일기 쓰기)
  - 기념일(★)·일정(·)도 날짜 칸에 함께 표시
  - **연도·월 드롭다운**, **오늘** 버튼, **일기 있는 날만** 필터
- 본문은 최대 읽기 폭(72ch)으로 제한하고, 모든 영역에 뚜렷한 스크롤바를 둡니다.

### 그날의 추억
- 홈 카드 + 전용 보기. **오늘(월·일) 우선** / **전체 랜덤** 토글.
- 같은 월·일에 쓴 예전 일기가 있으면 우선해서 보여 주고, 없으면 전체에서 고릅니다.

### 일기장 (보지마 다쳐)
- 작성/수정/삭제, 제목·본문 검색, 날짜별 달력/목록
- 원본 필드 그대로: **날짜 · 제목 · 기상 · 취침 · 날씨(목록 + 직접 입력) · 기분(목록 + 직접 입력) · 본문 · 추가 메모 3칸(area_c0~2) · 배경색 · 배경 이미지(back)**
- 원본에 있던 **기분 목록(9행 중 8개) · 날씨 목록(19행 중 18개)** 이 선택지로 살아납니다.

### 손가는 대로 (메모·수필·편지 — 폴더 구조)
- v1.2부터 **수필/메모/편지 구분 없이 전부 폴더**로 관리합니다(왼쪽 접이식 폴더 레일: 전체 + 내 폴더 + `+ 폴더`).
- **백업을 복원(가져오기)할 때만** 폴더가 없는 수필/메모/편지 항목을 `수필` · `메모` · `편지` 폴더로 자동 생성·매핑합니다. 이미 폴더가 있던 글은 그 폴더를 유지합니다.
- 글을 쓰는 형식은 **`+ 글쓰기`** 버튼 하나로 시작하며(에디터 안 ‘종류’: 메모 · 수필 · 편지(받는 사람 칸)), 새 글은 보고 있는 폴더(‘전체’·‘미분류’면 미분류)에 저장됩니다.
- **기억해줘**는 매년 반복(MM-DD) 기준으로 **다음 생일까지 D-Day**(D-DAY, D-3 …)를 계산해 목록·상세에 표시

### 글씨체 · 글씨 크기
- 설정(또는 읽기/쓰기 상단 A-/A+ 버튼)에서 **글씨체 4종**(깔끔한 고딕 / 차분한 명조 / 손글씨 느낌 / 둥근 고딕)과 **글씨 크기 13~24px**(작게 14 / 보통 16 / 크게 19 / 아주 크게 22)을 고릅니다. 줄간격도 크기에 맞춰 자동 조정됩니다.
- 이 기기에 설치된 글꼴을 사용합니다. (Pretendard, 고운바탕, 나눔손글씨 펜 등을 설치하면 더 예뻐져요 — 외부 웹폰트 다운로드는 하지 않습니다.)

### 사진 · 사진 탭 (v1.2)
- 일기 쓰기/수정의 **[사진 추가]**로 여러 장 선택(한 편 최대 12장). 긴 변 1280px 이하·JPEG 품질 0.8로 자동 축소하고, 그래도 크면 1024px·0.68로 한 번 더 줄입니다. SVG/GIF는 원본 그대로(용량 제한) 보관합니다.
- 조회 화면의 사진 썸네일을 누르면 라이트박스(크게 보기 · ←/→ · Esc 닫기).
- 일기 상단 **[사진]** 탭: 선택한 달의 사진을 **날짜별 묶음 + 한 줄 제목**으로 표시하고, **[이 해만] ↔ [매년 같은 달]** 토글과 **사진 장수 · 예상 저장 용량**을 보여 줍니다. 사진이나 제목을 누르면 그 일기가 열립니다.
- 저장 공간이 부족하면(QuotaExceededError) “저장 용량이 부족해 저장하지 못했어요…” 안내를 띄웁니다.

### 일기쓰기 알림
- 설정에서 켜기/끄기 + 매일 시각(기본 22:00) 설정, 브라우저 `Notification` 권한 요청.
- 해당 시각이 되면 Service Worker의 `showNotification`으로 **“오늘 하루를 기록해 볼까요?”** 알림을 하루 1회 보내고, 알림을 누르면 앱이 **오늘 일기 쓰기 화면**으로 이동합니다.
- **한계 (꼭 확인)**: 일반 PWA 알림은 앱이 **열려 있거나 백그라운드 탭**으로 살아 있을 때 동작합니다. 안드로이드에서 브라우저/앱을 **완전히 종료(강제 종료)**하면 OS 수준의 정시 푸시가 누락될 수 있습니다. 정시 알림을 놓치지 않으려면 온라인 푸시 서버(웹 푸시)를 붙인 별도 버전이 필요하거나, **피클의 매일 아침 알림**을 함께 쓰는 방법이 있습니다.

### 앱 잠금 (PIN 4~6자리 / 일반 비밀번호)
- 모바일에서 엄지로 누르기 편한 **숫자 키패드형 잠금 화면**(PIN 4~6자리) 또는 일반 비밀번호.
- 비밀번호는 **Web Crypto API SHA-256 + 무작위 솔트 해시**로만 localStorage에 저장합니다(평문 저장 안 함).
- 상단 헤더의 🔒 버튼으로 즉시 잠금, 앱을 열 때 잠금 화면 표시, **`visibilitychange`로 백그라운드 전환 후 복귀 시 자동 재잠금**(즉시 / 1분 / 5분 / 사용 안 함).
- 설정에서 켜기·변경·끄기를 할 수 있고, 잠금 화면의 “잠금 초기화(데이터는 유지)”로 잊어버린 잠금을 풀 수 있습니다.
- ※ 로컬 보호용 잠금이며 일기 데이터 자체를 암호화하지는 않습니다. 기기 자체의 생체 인증·화면 잠금을 대신하지 않습니다.

### 원래 위드미 기록
- `Info_TBL`(지난번 보던 일기/수필), `Option_TBL`(메뉴 표시 설정), `Search_TBL`(최근 검색어), `user_tbl`(사용자 정보 — 비밀번호 3필드는 “보안상 내보내지 않음”), `source.tables`(원본 표 17개 구조), `rawTables`(설정 표 원본 행)을 볼 수 있습니다.

---

## 5. Google Drive 동기화 — OAuth 클라이언트 ID 5분 가이드

앱의 **설정 › Google Drive 동기화** 에서 본인 명의의 Google Cloud **OAuth 클라이언트 ID**를 입력해 연결합니다. (앱 개발자의 키가 아니라 **사용자 본인 프로젝트**의 키를 쓰므로, 일기 파일은 본인 드라이브에만 저장됩니다.)

1. <https://console.cloud.google.com/> 접속 → 프로젝트 선택 → **새 프로젝트** (예: `withme`)
2. **API 및 서비스 › 라이브러리** → `Google Drive API` 검색 → **사용 설정**
3. **API 및 서비스 › OAuth 동의 화면** → User Type **외부(External)** → 앱 이름 `위드미`, 사용자 지원 이메일·개발자 이메일(본인) 입력 → 저장 → **테스트 사용자**에 본인 Google 계정 추가 (또는 게시 상태를 “프로덕션”으로 게시)
4. **API 및 서비스 › 사용자 인증 정보 › 사용자 인증 정보 만들기 › OAuth 클라이언트 ID**
   - 애플리케이션 유형: **웹 애플리케이션**
   - **승인된 JavaScript 원본**에 앱 주소의 origin을 추가:
     - GitHub Pages 사용 시: `https://<아이디>.github.io`
     - 로컬 테스트: `http://localhost:8000`
5. 만들어지면 **클라이언트 ID**(`1234-abc.apps.googleusercontent.com`)를 복사
6. 앱 **설정 › Google Drive 동기화** 입력칸에 붙여넣고 **[Google Drive 연결]** → Google 로그인 창에서 허용
7. **[드라이브에 올리기]** → 내 드라이브에 `withme_data.json` 생성. 안드로이드 등 다른 기기에서 같은 클라이언트 ID로 연결 후 **[드라이브에서 가져오기]**

- 권한 범위는 **`drive.file`** — 이 앱이 만들거나 연 파일만 접근합니다. 다른 방법으로 올린 `withme_data.json`은 목록에 안 보일 수 있으니, 한 기기에서 올린 뒤 다른 기기에서 가져오세요.
- **[지금 동기화]** 는 이 기기와 드라이브의 수정 시각을 비교해 자동으로 올리거나 내리며, **둘 다 바뀌었으면 충돌 안내 창**에서 “드라이브 내용 가져오기 / 이 기기 내용 올리기 / 취소”를 고르게 합니다. 덮어쓰기 전에 이 기기 데이터를 자동 백업합니다.
- “저장할 때마다 자동으로 드라이브에 올리기” 옵션도 있습니다(연결된 세션에서만 동작).

---

## 6. 데이터 · 개인정보

- 일기 데이터는 **이 브라우저의 IndexedDB**에만 저장됩니다. 피클/개발자 서버로 보내지 않습니다.
- **가져오기/내보내기**: 설정 › 데이터에서 백업 가져오기(일반 JSON · 암호화 파일 자동 판별), **암호화 백업 내보내기**(`withme_data_YYYYMMDD_encrypted.json`, AES-256-GCM) 또는 암호화를 끄고 일반 `withme_data_YYYYMMDD.json` 내보내기.
- **암호화 백업 형식**: `PBKDF2-SHA256 210,000회`(salt 16바이트) + `AES-256-GCM 256비트`(IV 12바이트), 브라우저 내장 Web Crypto API만 사용. 비밀번호는 저장하지 않으며 **분실 시 복구 불가**입니다.
- **자동 백업**: 가져오기·드라이브에서 가져오기·모두 지우기 직전의 데이터를 브라우저 저장소(`backup-latest`)에 백업합니다.
- 내보낸 JSON·드라이브의 `withme_data.json`·첨부 사진에는 개인 일기 내용이 들어 있으니 공유·전송하지 마세요. (그래서 암호화 백업을 권장합니다)
- 변환기는 `user_tbl`의 비밀번호 관련 값(`Pwd`, `Pwd_q`, `Pwd_a`)을 결과 JSON에 넣지 않습니다.
- 구글 드라이브 연결 시에만 `accounts.google.com`(로그인 스크립트)과 `googleapis.com`(드라이브 API)에 접속합니다. 그 외 외부 CDN·추적 스크립트는 없습니다.

---

## 7. 문제 해결 (FAQ)

| 증상 | 확인 |
| --- | --- |
| `convert_withme.bat` 실행 시 “Python 을 찾을 수 없음” | Python 3 설치 + *Add python.exe to PATH* 체크 후 새 창에서 다시 실행 |
| 변환 요약에서 “깨짐” 건수가 0이 아님 | 원본이 다른 코드페이지일 수 있음 → `--encoding cp949` 또는 파일 헤더 코드페이지 확인 |
| 안드로이드에서 알림이 안 옴 | 브라우저 사이트 설정 › 알림 **허용** 확인. 앱을 강제 종료하면 정시 알림은 누락될 수 있음(위 한계 참고) |
| 잠금을 잊음 | 잠금 화면에서 두 번 틀리면 나오는 **잠금 초기화(데이터는 유지)** — 데이터는 그대로 남습니다 |
| Drive 연결 오류 `redirect_uri_mismatch`/origin 오류 | Google Cloud의 OAuth 클라이언트 **승인된 JavaScript 원본**에 현재 주소의 origin을 추가 |
| Drive에서 파일이 안 보임 | `drive.file` 권한 특성상 이 앱이 만든 파일만 보입니다. 한 기기에서 먼저 **[드라이브에 올리기]** |
| 암호화 백업 비밀번호를 잊음 | **복구할 수 없습니다.** 비밀번호는 앱·파일에 저장되지 않습니다. 다른 백업이나 이 기기의 데이터를 이용해 새로 암호화 백업을 만들어 두세요 |
| 암호화 내보내기가 안 됨 | 주소가 HTTPS(또는 localhost)인지 확인하세요. Web Crypto는 비보안 주소에서 동작하지 않아 일반 JSON 내보내기만 가능합니다 |
| 폰트가 바뀌지 않음 | 선택한 글씨체의 글꼴이 기기에 설치되어 있지 않으면 비슷한 글꼴로 대체됩니다 |
| 오프라인인데 흰 화면 | 한 번 이상 온라인에서 앱을 연 뒤여야 서비스 워커 캐시가 채워집니다 |

---

## 8. 검증 메모

- v1.3.13(2026-12-31): 자동 검증 `work/verify_withme_v1313.py` — v1.3.12 회귀 + 글씨체 4종(실제 이름·`--font-content` 본문 전용·`--font-ui` 고정·옛 키 마이그레이션·Google Fonts 링크 교체) · 설정 순서(시작 화면→테마→글씨체→데이터 메뉴)와 목록형 데이터 메뉴 3줄(데이터·Drive·PDF 하위 화면 진입/복귀, Drive 요약·PDF 미리보기·가져오기/내보내기 기능 보존) · 업데이트 내역 17개 버전과 앱 설치 안내 5줄 요약 · 주간 달력 실시간 스와이프(`translate3d`·180ms 이징·임계값/플릭/세로 양보/월간 회귀/연속 스와이프)와 다중 일기 줄 수(`n1/n2/n3` CSS 캐스케이드) · 월간 달력 개수 배지·제목 확대 CSS·하단 목록 본문 미리보기/태그/사진 표시 · 뒤로가기 가드(가드+앱 항목 최대 3칸·`armed` 항목 push·바닥 popstate 토스트+재무장·설정 하위 화면 뒤로가기) · 토스트 위쪽(`toast-root--top`·`toastTopPx`)과 하단 툴바 아이콘 7개(A-/A+ 복원·aria-label 유지) · 글 안 사진 커서 위치 직접 삽입(Range 분할·`<p><br></p>`·커서 이동·sanitize/contentHtml/백업 보존·기존 photos[] 호환) · 다크 대비 감사(미달 0건) · zip 15개 파일 CRC.
- v1.3.12(2026-12-31): 자동 검증 `work/verify_withme_v1312.py` — v1.3.11 회귀(268개) + 시작 화면 설정(5택·저장·재열기) · PIN 저장 길이(4/5/6자리) 자동 검증·오류 비움·구버전 PIN 호환 · 상위 뒤로가기 계층(모달→달력→라이트박스→검색→하위 화면→시작 화면→토스트→종료, 히스토리 1칸 유지·20회 오간 뒤에도 3번 안에 닫힘) · 웹폰트 링크·FONT_STACKS 우선순위·설정 버튼 미리보기 · badge-96.png 규격(96×96 RGBA·투명 바탕·흰색 단색·알림 옵션·SW 캐시) · PDF 올해/기간 지정·미리보기·날짜 팝업 · 헌정 문구 삭제 · 모바일 가로 폭 CSS 캐스케이드 · 툴바 공백 0px CSS(캐스케이드) · 다크 대비 감사(미달 0건) · zip 15개 파일 CRC. 실기기 안드로이드 Chrome의 실제 알림 표시·웹폰트 로드·하드웨어 뒤로가기 동작은 이 환경에서 확인하지 못했습니다.
- 변환기: 위드미 `.mdw`(Access 97 / Jet 3, 코드페이지 949, 2,427 페이지)로 검증 —
  일기 428 · 일정 352 · 기념일 56 · 수필 32 · 편지 12 · 기분 8 · 날씨 18 · 검색어 14, 디코딩 대체문자 0, 메모 길이 불일치 0, RTF 472/472 평문 일치.
- `app.js` · `sw.js`: 구문 검사 통과, `python3 -m py_compile` 통과.
- 배포 폴더에는 실제 일기 데이터가 없고 가짜 샘플 18건만 포함됩니다.
- v1.1(2026-12-25): 이 환경에 Node.js가 없어 `node --check` 대신 QuickJS 엔진으로 `app.js` 구문 검사 및 핵심 로직 62개 항목을 자동 검증했습니다(기간 필터 8종, 기분 이모티콘 매핑, 폴더 추가·이름 변경·삭제 및 하위 호환, 메모 3칸 이름, 이달의 기념일·오늘은 MM-DD·공휴일 중복 제거, 공휴일 데이터 개수·대체공휴일). 실기기 Chrome/Android 렌더링과 터치 동작은 이 환경에서 확인하지 못했습니다.
- v1.3.11(2026-12-31): 자동 검증 `work/verify_withme_v1311.py` — v1.3.10 회귀(255개) + 주간 달력 좌우 스와이프(3장 슬라이드 이전/현재/다음 주 · `calSwipeNeedsJs` · `calSwipeTargetScrollLeft` · `calSwipeCommit` smooth 전환·`scrollend`/타이머 마무리 · `calTouchStart`/`calTouchEnd` 터치 제스처 시뮬레이션(이전 주/다음 주 · 임계값 미달 무시 · 세로 드래그 무시 · 월간 회귀) · 애니메이션 중 스크롤 핸들러 무시 · `calStep` 주 범위·연·월 갱신과 `data-period` 3장 · CSS `touch-action: pan-y`·`overscroll-behavior-x: auto`/`-y: contain` 캐스케이드(모바일 390px 적용 · 데스크톱 1280px 미적용) · v1.3.10 꽉 채우기·스크롤바 회귀) · 다크 테마 대비 감사(`work/audit_dark_contrast.py`, 미달 0건) · 버전·캐시 v1.3.11 · 미리보기·zip 일치/CRC 검증. 실기기 안드로이드 Chrome의 실제 손가락 스와이프 감각과 네이티브 스크롤 체이닝은 이 환경에서 확인하지 못했습니다.
- v1.3.10(2026-12-31): 자동 검증 `work/verify_withme_v1310.py` — v1.3.9 회귀 + 주간 달력 꽉 채우기(`view-root--cal-week` 클래스·`grid-template-rows: minmax(116px, 1.12fr) repeat(3, minmax(104px, 1fr))`·flex 사슬·작은 화면 `overflow-y: auto`·미리보기 3/4줄·캐러셀 가로 스크롤바 숨김, 모바일 390/360px·데스크톱 1280px CSS 캐스케이드 계산) · 직접 잡고 끄는 스크롤바(`cscrollMetrics` 썸 길이/위치, 드래그 비례 `scrollTop`, 트랙 탭 이동, pointerdown/move/up 시뮬레이션, `ResizeObserver`/입력/스크롤 동기화, 짧은 내용 숨김, 일기 보기·쓰기와 메모·일정 에디터 마크업) · 설정 › 업데이트 내역 `v1.3.10`·14개 버전 · 다크 테마 대비 감사(`work/audit_dark_contrast.py`, 미달 0건) · 버전·캐시 v1.3.10 · 미리보기·zip 일치/CRC 검증. 실기기 Chrome/Android의 실제 손가락 드래그 감각과 화면 높이(dvh) 렌더링은 이 환경에서 확인하지 못했습니다.
- v1.3.9(2026-12-31): 자동 검증 `work/verify_withme_v139.py` — v1.3.8 회귀 + 메인 화면 뒤로가기 1회(모달 안 열림·`뒤로가기를 한 번 더 누르면 종료됩니다.` 토스트·가드 재무장) · 2초 이내 2회(재무장 안 함·`nav.exiting === true`) · 2초 경과 후 다시 토스트+재무장 · 작은 달력·모달·라이트박스·검색이 열려 있을 때 뒤로가기는 그것부터 닫고 종료 토스트 없음 · 첫 사용자 제스처 시 가드 재무장(`navArmOnce`) · 종료 확인 모달·`window.close()`·옛 안내 문구 없음 · 설정 › 업데이트 내역 `v1.3.9`·13개 버전 · 다크 테마 대비 감사(`work/audit_dark_contrast.py`, 미달 0건) · 버전·캐시 v1.3.9 · 미리보기·zip 일치/CRC 검증. 실기기 Chrome/Android의 실제 종료 동작과 Back Button Intervention은 이 환경에서 확인하지 못했습니다.
- v1.3.8(2026-12-31): 자동 검증 `work/verify_withme_v138.py` — v1.3.7 회귀 + 날짜 입력 한 줄(`YYYY-MM-DD`)과 작은 달력 팝업(이전/다음 달·오늘·닫기·ESC·탭 선택·자동 하이픈·유효 날짜 검증) · 일정·기념일·일기·메모·편지·디데이·달력/일기/월계획 날짜 이동 전수 확인 · `+ 일정`의 `매년` 문구 삭제와 레거시 `MM-DD` 일정 호환·매칭 유지 · 기념일 `매년 반복` ON/OFF 년-월-일 한 줄 저장 · 설정 › 업데이트 내역(현재 v1.3.8·12개 버전·모달) · 다크 테마 대비 감사(`work/audit_dark_contrast.py`, 작은 달력 팝업·업데이트 내역 모달 포함 0건 미달) · 버전·캐시 v1.3.8 · 미리보기·zip 일치/CRC 검증. 실기기 렌더링·터치는 이 환경에서 확인하지 못했습니다.
- v1.3.7(2026-12-29): 자동 검증 `work/verify_withme_v137.py` — v1.3.6 회귀 + 주간 달력 세로 높이(월 116px·칸 104px·간격 4px·전체 440px, CSS 캐스케이드 계산) · 기념일 `매년 반복` 켜고 끄기(반복 매칭·한 번만 매칭·D-n/D-DAY/D+n 계산·저장·목록·달력·홈·디데이·검색 반영) · 기념일·일정 추가/수정/읽기 화면 군더더기 삭제와 레거시 필드 보존 · 다크 테마 대비 감사(`work/audit_dark_contrast.py`, 0건 미달) · 버전·캐시 v1.3.7 · 미리보기·zip 일치/CRC 검증. 실기기 렌더링·터치는 이 환경에서 확인하지 못했습니다.
- v1.3.6(2026-12-29): 자동 검증 `work/verify_withme_v136.py` — v1.3.5 회귀 + 주간 달력 컴팩트 CSS(월 104px·칸 92px·간격 4px·미리보기 2/3줄·`+` 오른쪽 위) · 일정 공휴일 `휴` 접두어 삭제(빨간 제목 유지) · 레거시 `구분`(section 1/2) 목록·읽기·수정에서 숨김(데이터 보존) · 메모 종류 선택 줄 삭제(폴더 기준 새 글) · 폴더 칩 전체에서만 표시 · 다크 테마 대비 감사(`work/audit_dark_contrast.py`, 0건 미달) · 버전·캐시 v1.3.6 · 미리보기·zip 일치/CRC 검증. 실기기 렌더링·터치는 이 환경에서 확인하지 못했습니다.
- v1.3.5(2026-12-29): 자동 검증 `work/verify_withme_v135.py` — v1.3.4 회귀 + 달력-월간 날짜 목록 버튼이 `+ 쓰기`(aria-label·title `이 날 일기 쓰기` 유지, `data-action="diary-write-date"`·`data-date` 동작 유지) · `+ 이 날 일기 쓰기` 문구 없음 · 버전·캐시 v1.3.5 · 미리보기·zip 일치/CRC 검증. 실기기 렌더링·터치는 이 환경에서 확인하지 못했습니다.
- v1.3.4(2026-12-29): 자동 검증 `work/verify_withme_v134.py` — v1.3.3 회귀 + 홈 최근 일기/지난번 카드 없음·그날의 추억 일기 목록 한 줄(누르면 열림) · 공휴일 '휴' 배지/접두어 없음(빨간 날짜·공휴일 이름·★ 유지) · 다크 테마 대비 감사(`work/audit_dark_contrast.py`, 0건 미달) · 미리보기·zip 일치/CRC 검증. 실기기 렌더링·터치·실제 Chrome WebCrypto는 이 환경에서 확인하지 못했습니다.
- v1.3.3(2026-12-29): 자동 검증 `work/verify_withme_v133.py` — v1.3.2 회귀 + 메모 목록 머리 `+ 글쓰기` 단일 버튼(수필/메모/편지 버튼 제거) · 상단 가로 폴더 칩 유지 · 새 글 기본 종류/폴더 선택 · 에디터 종류 전환(메모↔수필↔편지, 데이터 보존) · 기존 글 수정 시 kind/folder 보존 · 빈 문구 갱신 · 미리보기·zip 일치/CRC 검증. 실기기 렌더링·터치 스크롤·카메라·마이크·GPS·실제 Chrome WebCrypto는 이 환경에서 확인하지 못했습니다.
- v1.3.2(2026-12-29): 자동 검증 `work/verify_withme_v132.py` — v1.3.1 회귀 + 일기 목록 이모티콘 태그 삭제·제목/본문 확대 CSS · 날씨/기상/취침 한 줄 · 기분 접이식 · 툴바 기본 줄+＋ 더 보기(모든 도구 유지) · 접이식 섹션 · 달력 이전/다음 삭제·월요일 전체 폭·체크 가운데 · 메모 상단 칩·스크롤 CSS · 미리보기 반영 · zip 일치/CRC 검증. 실기기 렌더링·터치 스크롤·카메라·마이크·GPS·실제 Chrome WebCrypto는 이 환경에서 확인하지 못했습니다.
- v1.3.1(2026-12-27): 자동 검증 `work/verify_withme_v131.py` — v1.3.0 회귀 + 디데이 박스 · 주간 2×3+1 · 다크 테마(전환·CSS 변수·막대 바) · 초슬림 Aa 툴바 · 블로그형 사진 블록(자동 아래 문단·캡션·삭제·sanitize) · 서식 도구 5개(코드·인용·들여쓰기/내어쓰기·링크 + `javascript:` 차단) · zip 일치/CRC 검증. 실기기 렌더링·터치·카메라·마이크·GPS·실제 Chrome WebCrypto는 이 환경에서 확인하지 못했습니다.
- v1.2(2026-12-26): QuickJS 자동 검증 **66개 항목 통과** — 암호화 래퍼 검증(형식·버전·kdf·cipher·반복 횟수·salt/IV 길이·base64 오류), `PBKDF2-SHA256 210,000회 / salt 16바이트 / AES-GCM 256비트 / IV 12바이트 / tagLength 128` 파라미터 호출 확인(모의 WebCrypto), 암·복호화 왕복·틀린 비밀번호 거부·손상 파일 거부, 내보내기 모달 검증(빈 비번·4자 미만·불일치)과 파일명/래퍼, 암호화·평문·옛 JSON 가져오기와 틀린 비번일 때 데이터 불변, 수필/메모/편지 폴더 복원 매핑, 일기 상단 바·달력 미리보기·2줄 제목·기념일/오늘은/다른 해 복귀·사진 첨부·압축·사진 탭·라이트박스, 메모 3칸 세로, 뒤로가기 스택(탭 이동·편집 초안 복귀·모달·종료 확인), 블루투스 키보드 스크롤, 드라이브 암호화 업로드 경로(평문/암호화). 실제 브라우저 WebCrypto(AES-GCM) 실행·실기기 Chrome 렌더링·Google Drive 실통신·OS/브라우저의 실제 종료 동작은 이 환경에서 확인하지 못했습니다.
- v1.3.14(2027-01-02): 자동 검증 `work/verify_withme_v1314.py` — v1.3.13 회귀 + v1.3.14 신규 기능 전항목(달력 바텀시트·주간 동적 높이·스와이프 touch-action·날짜팝업 빨간 날·목록 스와이프/기간표시/자동 스크롤·임시저장/이어서 쓰기·더블탭 수정·사진 드래그·인용구 블록·전환형 툴바/편집 보조 도구·최근 본 기록·홈 명언/자유 카드/홈 화면 구성/디데이 분리·사진 전체/연도별·검색 필터·하단 탭 재탭·홈 2초 쿨타임 더블백·스크롤 복원/↑ 버튼·설정 하위 화면) · 다크 대비 감사(`work/audit_dark_contrast.py`, 미달 0건) · zip 15파일 CRC · 미리보기 동기화.

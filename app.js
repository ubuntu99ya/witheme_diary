/* =========================================================================
   위드미일기장(WithMe) PWA — app.js (v1.3.14)
   바닐라 JS(ES2017), 외부 라이브러리 없음.
   · 5탭(홈 · 일기 · 달력 · 일정 · 메모) + 우측 상단 ⚙️ 설정
   · 다시 꺼낸 하루(일기 목록 한 줄) · 임박 디데이 · 오늘의 일정/기념일/공휴일 · 이번 달 계획 · 진행 중 목표
   · 일기(목록/사진 피드) · 달력(월간·주간·기분 달력 + 기분 통계, 좌우 스와이프) · 일정(목표/월계획/디데이/일정·기념일)
   · v1.3.1: 홈 디데이 박스 · 주간 달력 2×3+1(월~토+일요일 전체 폭) · 다크(검정) 테마 · 초슬림 접이식(Aa) 1줄 툴바 + 코드·인용·들여쓰기·링크 · 블로그형 사진 블록(캡션·삭제·아래 빈 문단)
   · v1.3.2: UI 정리(일기 목록 이모티콘 태그 삭제·제목/본문 확대 · 날씨/기상/취침 한 줄 · 기분 접이식 · 툴바 기본 줄+＋ 더보기 · 아래 섹션 접기 · 달력 이전/다음 삭제·월요일 전체 폭·체크박스 가운데 · 메모 상단 폴더 칩+스크롤 수정)
   · v1.3.3: 메모(손가는 대로) 상단 가로 폴더 칩 확정 · [+ 수필] [+ 메모] [+ 편지] 버튼을 [+ 글쓰기] 하나로 통합(에디터 안에서 종류 메모·수필·편지 선택)
   · v1.3.4: 홈 최근 일기·지난번에 보던 기록 카드 삭제 · 다시 꺼낸 하루을 일기 목록 한 줄로 · 달력 공휴일 '휴' 배지 삭제 · 다크 테마 안 보이던 글자·배경 전수 수정
   · v1.3.5: 달력-월간 아래 날짜 목록의 '+ 이 날 일기 쓰기' 버튼을 '+ 쓰기'로 짧게(aria-label·title '이 날 일기 쓰기' 유지)
   · v1.3.6: 주간 달력 세로 컴팩트(월 전체 폭+화~일 2×3 한 화면) · 일정·기념일 공휴일 '휴' 접두어·레거시 구분(1/2) 숨김 · 메모 '종류' 선택 줄 삭제(폴더로 통합)·전체 폴더일 때만 폴더 칩 표시
   · v1.3.7: 주간 달력 세로 높이 반 칸 확대(월 116px· 칸 104px = 440px) · 기념일 '매년 반복' 켜끄기(끄면 연도 포함 날짜로 한 번만) · 기념일·일정 추가/수정/읽기 화면 군더더기(기념일/공휴일·표시·알람·기타·D-Day·레거시 설명) 숨김(데이터 보존)
   · v1.3.8: 날짜 입력 공통(YYYY-MM-DD 한 줄 직접 입력 + 작은 달력 팝업: 이전/다음 달·오늘·닫기·ESC) · `+ 일정`의 '매년' 문구 삭제(레거시 MM-DD 일정 호환·매칭 유지) · 기념일 날짜 년-월-일 한 줄(매년 반복 ON/OFF 모두) · 설정 › 업데이트 내역(v1.3.8~v1.0.0) 추가
   · v1.3.9: 메인 화면 뒤로가기 종료를 토스트 방식으로 변경(1번째: 「뒤로가기를 한 번 더 누르면 종료됩니다.」 토스트 + 가드 재무장 · 2초 안에 2번째: 종료) · 종료 확인 모달 제거 · 뒤로가기 닫기 순서에 작은 달력 팝업 추가 · 첫 사용자 제스처 때 가드 재무장(navArmOnce, Back Button Intervention 대응)
   · v1.3.10: 주간 달력이 화면 아래 빈 공간까지 꽉 차게(월 1.12fr·화~일 1fr, 최소 116/104px, 작은 화면은 스크롤) · 일기 보기·쓰기(메모·일정 에디터 포함) 오른쪽에 직접 잡고 끄는 커스텀 스크롤바(터치 영역 26px·썸 8px pill·pointer 이벤트·비례 scrollTop)
   · v1.3.11: 주간 달력 좌우 스와이프 복구 — 세로 스크롤 격자(overflow-y:auto) 안에서도 터치 가로 드래그를 직접 받아 이전/다음 주 슬라이드로 부드럽게 전환(touch-action: pan-y · calTouchStart/End · calSwipeCommit · calSwipeFinish · scrollend)
   · v1.3.13: 글씨체 4종 실제 이름(노토 산스·고운돋움·나눔명조·개구체)+일기·글 본문에만 적용 · 설정 순서 재배치+데이터 메뉴 목록(가져오기/내보내기·Drive·PDF) · 업데이트 내역·앱 설치 안내 한 줄 요약 · 주간 달력 60fps 실시간 스와이프+다중 일기 줄 수 자동 조절 · 월간 달력 하단 본문 미리보기+2편 이상 개수 배지+제목 글자수 확대 · 뒤로가기 가드(사용자 제스처 pushState) · 토스트 위쪽 표시+하단 툴바 아이콘만+글씨 크기 A-/A+ 복원 · 글 안 사진 커서 위치 직접 삽입(execCommand 대신 Range)
   · v1.3.14: 달력 월간 꽉 채우기+날짜 바텀시트(+ 이 날 쓰기) · 주간 달력 높이 확대·동적 높이·좌우 스와이프 수정(touch-action: pan-y) · 헤더 슬림(46px) · 날짜팝업 스와이프/공휴일 빨간날 · 목록 좌우 스와이프·상단 기간 표시·날짜 이동 스크롤 · ＋ 버튼은 항상 새 일기 · 하단 바 아이콘 축소 · 오른쪽 글 폭 확대 · 쓰기 뒤로가기 자동 임시저장+이어서 쓰기 배너 · 보기 더블탭 수정 · 사진 길게 눌러 드래그 이동 · 네이버 블로그풍 인용구 블록 · 전환형 한 줄 툴바(기본/서식/편집) · 편집 보조 툴바(모두선택·잘라내기·복사·붙여넣기·▲▼◀▶·최상단/최하단) · 최근 본 기록 빠른 전환 · 홈 '다시 꺼낸 하루'+오늘의 명언+자유 카드 2개+홈 화면 구성(순서·숨김) · 사진 전체보기/연도별 · 검색 필터 칩(태그·기분·사진/녹음/위치/종류/연도) · 하단 탭 다시 누르면 내부 전환 · 뒤로가기 홈 2초 쿨타임+더블백 · 스크롤 위치 복원 · 맨 위로 ↑ 버튼 · 설정 목록형 하위 화면 개편
   · 손가는 대로(미분류 폴더 포함, 폴더/목록 스크롤 분리) · PDF로 저장(@media print)
   · IndexedDB 자동 저장 · Service Worker 오프라인 캐시 · 글씨체/크기 · 앱 잠금 · 일기쓰기 알림 · Google Drive 동기화
   · 암호화 백업/복원(PBKDF2-SHA256 210,000회 + AES-256-GCM) · 뒤로가기 히스토리 · 블루투스 키보드 스크롤
   ========================================================================= */
(function () {
  'use strict';

  /* ---------------------------------------------------------------------
   * 0. 작은 도우미들
   * ------------------------------------------------------------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function str(v) { return typeof v === 'string' ? v : (v == null ? '' : String(v)); }
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function parseISODate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
    if (!m) return null;
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    if (d.getFullYear() !== +m[1] || d.getMonth() !== +m[2] - 1 || d.getDate() !== +m[3]) return null;
    return d;
  }
  function validDateStr(s) { return !!parseISODate(s); }
  function isoOfDate(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function fmtKoDate(iso, withWeekday) {
    var d = parseISODate(iso);
    if (!d) return iso || '';
    var wd = '일월화수목금토'[d.getDay()];
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일' + (withWeekday === false ? '' : ' ' + wd + '요일');
  }
  function fmtKoDateShort(iso) {
    var d = parseISODate(iso);
    if (!d) return iso || '';
    return d.getFullYear() + '.' + pad2(d.getMonth() + 1) + '.' + pad2(d.getDate());
  }
  function fmtMMDD(mmdd) {
    var m = /^(\d{1,2})-(\d{1,2})$/.exec(mmdd || '');
    if (!m) return mmdd || '';
    return (+m[1]) + '월 ' + (+m[2]) + '일';
  }
  function fmtDateTime(v) {
    if (!v) return '-';
    var d = new Date(v);
    if (isNaN(d.getTime())) return String(v);
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function daysBetween(fromIso, toIso) {
    var a = parseISODate(fromIso), b = parseISODate(toIso);
    if (!a || !b) return 0;
    return Math.round((b.getTime() - a.getTime()) / 86400000);
  }
  function nextMMDD(mmdd, today) {
    var m = /^(\d{1,2})-(\d{1,2})$/.exec(mmdd || '');
    if (!m) return null;
    var mo = +m[1], da = +m[2];
    var t = parseISODate(today);
    if (!t) return null;
    var base = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    for (var y = t.getFullYear(); y <= t.getFullYear() + 8; y++) {
      var d = new Date(y, mo - 1, da);
      if (d.getMonth() === mo - 1 && d.getDate() === da && d.getTime() >= base.getTime()) return d;
    }
    return null;
  }
  function daysUntilMMDD(mmdd, today) {
    var d = nextMMDD(mmdd, today);
    var t = parseISODate(today);
    if (!d || !t) return null;
    var base = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    return Math.round((d.getTime() - base.getTime()) / 86400000);
  }
  /* v1.3.7 기념일: 매년 반복(repeatYearly !== false)이면 date(MM-DD)로, 한 번만(repeatYearly === false)이면 year + date(YYYY-MM-DD)로 날짜를 맞춘다 */
  function memorialFullDate(m) {
    if (m && m.repeatYearly === false && m.year != null && isFinite(Number(m.year))) {
      return String(Math.floor(Number(m.year))) + '-' + m.date;
    }
    return null;
  }
  function memorialMatchesDate(m, isoDate) {
    if (!m || !isoDate) return false;
    if (m.repeatYearly === false) return !!memorialFullDate(m) && memorialFullDate(m) === isoDate;
    return m.date === isoDate.slice(5);
  }
  function daysUntilMemorial(m, today) {
    var full = memorialFullDate(m);
    if (full) return daysBetween(today, full);
    return daysUntilMMDD(m.date, today);
  }
  function memorialDateText(m) {
    var full = memorialFullDate(m);
    if (full) {
      var d = parseISODate(full);
      return d ? (d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일') : full;
    }
    return fmtMMDD(m.date);
  }
  function memorialDateLabel(m) {
    var full = memorialFullDate(m);
    return full ? fmtKoDateShort(full) : ('매년 ' + fmtMMDD(m.date));
  }
  function dayRelText(days) {
    if (days == null) return '';
    if (days === 0) return '오늘';
    return days > 0 ? (days + '일 후') : (Math.abs(days) + '일 전');
  }
  function ddayLabel(days) {
    if (days == null) return '?';
    if (days === 0) return 'D-DAY';
    return 'D-' + days;
  }
  function fmtNum(n) { try { return Number(n).toLocaleString('ko-KR'); } catch (e) { return String(n); } }
  function snippet(text, max) {
    var t = str(text).replace(/\s+/g, ' ').trim();
    if (t.length <= max) return t;
    return t.slice(0, max) + '…';
  }
  function firstLine(text) {
    var lines = str(text).split('\n');
    for (var i = 0; i < lines.length; i++) {
      if (lines[i].trim()) return lines[i].trim();
    }
    return '';
  }
  function newId(prefix) {
    return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }
  function normClock(v) {
    var s = str(v).trim();
    if (!s || /^[_:.\-\s]+$/.test(s)) return '';
    var m = /^(\d{1,2}):(\d{2})$/.exec(s);
    if (m) return pad2(Math.min(23, +m[1])) + ':' + m[2];
    return s;
  }
  function colorToCss(v) {
    if (typeof v !== 'number') return null;
    var u = v >>> 0;
    if (u & 0x80000000) return null;
    var r = u & 255, g = (u >>> 8) & 255, b = (u >>> 16) & 255;
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }
  function colorToHex(v) {
    var u = (typeof v === 'number' ? v : 16777215) >>> 0;
    if (u & 0x80000000) return '#fffdf8';
    var r = u & 255, g = (u >>> 8) & 255, b = (u >>> 16) & 255;
    return '#' + pad2(r.toString(16)) + pad2(g.toString(16)) + pad2(b.toString(16));
  }
  function hexToAccessColor(hex) {
    var m = /^#?([0-9a-fA-F]{6})$/.exec(hex || '');
    if (!m) return 16777215;
    var r = parseInt(m[1].slice(0, 2), 16), g = parseInt(m[1].slice(2, 4), 16), b = parseInt(m[1].slice(4, 6), 16);
    return r + (g << 8) + (b << 16);
  }

  /* ---------------------------------------------------------------------
   * 0-a2. v1.3.8 날짜 입력 공통 — YYYY-MM-DD 한 줄 입력 + 작은 달력 팝업
   * ------------------------------------------------------------------- */
  var DP_ICON_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/></svg>';
  var DP_WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];
  /* 타이핑한 날짜를 YYYY-MM-DD 모양으로 정리 (숫자만 남겨 20261231 → 2026-12-31) */
  function normalizeDateTyping(raw) {
    var s = str(raw).trim();
    var digits = s.replace(/[^0-9]/g, '').slice(0, 8);
    var text = digits;
    if (digits.length >= 5) text = digits.slice(0, 4) + '-' + digits.slice(4, 6);
    if (digits.length >= 7) text = digits.slice(0, 4) + '-' + digits.slice(4, 6) + '-' + digits.slice(6, 8);
    /* "2026-" 처럼 하이픈까지 친 중간 상태 유지 */
    if (digits.length === 4 && /^\d{4}-$/.test(s)) text = digits + '-';
    else if (digits.length === 6 && /^\d{4}-\d{2}-$/.test(s)) text = digits.slice(0, 4) + '-' + digits.slice(4) + '-';
    var valid = /^\d{4}-\d{2}-\d{2}$/.test(text) && validDateStr(text);
    return { text: text, iso: valid ? text : '', valid: valid };
  }
  /* 한 줄 날짜 입력 + 옆의 작은 달력 버튼 (모든 날짜 항목 공통) */
  function dateInputHtml(inputKind, field, value, opts) {
    opts = opts || {};
    return '<div class="date-field">' +
      '<input class="input date-text" type="text" inputmode="numeric" autocomplete="off" spellcheck="false" maxlength="10"' + (opts.id ? ' id="' + esc(opts.id) + '"' : '') +
        ' data-input="' + esc(inputKind) + '" data-field="' + esc(field) + '" data-date-text="1" value="' + esc(value) + '"' +
        ' placeholder="YYYY-MM-DD" aria-label="' + esc(opts.aria || '날짜 (년-월-일)') + '">' +
      '<button type="button" class="dp-open-btn" data-action="dp-open" data-input="' + esc(inputKind) + '" data-field="' + esc(field) + '" aria-label="작은 달력 열기" title="작은 달력에서 날짜 선택">' + DP_ICON_SVG + '</button>' +
    '</div>';
  }
  /* 일정: 저장은 MM-DD(매년 같은 날 매칭 — 옛 .mdw 호환) + 화면 표시용 year(없으면 올해) */
  function scheduleDisplayYear(s) {
    if (s && s.year != null && s.year !== '' && isFinite(Number(s.year)) && Number(s.year) >= 1900 && Number(s.year) <= 2999) return Math.floor(Number(s.year));
    return null;
  }
  function scheduleNextIso(s, today) {
    var n = nextMMDD(s && s.date, today || todayISO());
    return n ? isoOfDate(n) : '';
  }
  function scheduleDateText(s) { /* 목록·읽기용: 다음 도래일을 년-월-일로 */
    var iso = scheduleNextIso(s);
    return iso ? fmtKoDate(iso, false) : fmtMMDD(s && s.date);
  }
  /* 편집 화면 날짜 입력값 (YYYY-MM-DD): 저장된 year(또는 올해) + MM-DD */
  function scheduleEditDateValue(dr) {
    var y = scheduleDisplayYear(dr);
    if (y == null) y = parseInt(todayISO().slice(0, 4), 10);
    var iso = y + '-' + str(dr && dr.date);
    return validDateStr(iso) ? iso : todayISO();
  }
  function datePickerTargetValue(inputKind, field) {
    var ui = state.ui;
    if (inputKind === 'diary-field') return (ui.diary.draft && validDateStr(ui.diary.draft.date)) ? ui.diary.draft.date : todayISO();
    if (inputKind === 'essay-field' || inputKind === 'letter-field') return (ui.essay.draft && validDateStr(ui.essay.draft.date)) ? ui.essay.draft.date : todayISO();
    if (inputKind === 'dday-field') return (ui.schedule.draft && validDateStr(ui.schedule.draft.date)) ? ui.schedule.draft.date : todayISO();
    if (inputKind === 'schedule-date-full') return ui.schedule.draft ? scheduleEditDateValue(ui.schedule.draft) : todayISO();
    if (inputKind === 'print-from') return printRangeBounds().from;
    if (inputKind === 'print-to') return printRangeBounds().to;
    if (inputKind === 'date-nav') {
      if (field === 'calendar') {
        var ms = ui.diary.month || todayISO().slice(0, 7);
        if (ui.diary.calDate && validDateStr(ui.diary.calDate) && ui.diary.calDate.slice(0, 7) === ms) return ui.diary.calDate;
        return validDateStr(ms + '-01') ? (ms + '-01') : todayISO();
      }
      if (field === 'diary') {
        var ms2 = ui.diary.month || todayISO().slice(0, 7);
        return validDateStr(ms2 + '-01') ? (ms2 + '-01') : todayISO();
      }
      if (field === 'plan') {
        var pm = ui.schedule.planMonth || todayISO().slice(0, 7);
        return validDateStr(pm + '-01') ? (pm + '-01') : todayISO();
      }
    }
    return todayISO();
  }
  function applyDateValue(inputKind, field, iso) {
    if (!validDateStr(iso)) return false;
    var ui = state.ui;
    if (inputKind === 'diary-field') {
      if (!ui.diary.draft) return false;
      ui.diary.draft.date = iso;
      try { refreshDiaryEditExtras(); } catch (e) { /* noop */ }
      return true;
    }
    if (inputKind === 'essay-field' || inputKind === 'letter-field') {
      if (!ui.essay.draft) return false;
      ui.essay.draft.date = iso;
      return true;
    }
    if (inputKind === 'dday-field') {
      if (!ui.schedule.draft) return false;
      ui.schedule.draft.date = iso;
      return true;
    }
    if (inputKind === 'schedule-date-full') {
      if (!ui.schedule.draft) return false;
      ui.schedule.draft.date = iso.slice(5);
      ui.schedule.draft.year = parseInt(iso.slice(0, 4), 10);
      return true;
    }
    if (inputKind === 'print-from' || inputKind === 'print-to') {
      /* v1.3.12: PDF 기간 직접 지정 시작일·종료일 */
      if (inputKind === 'print-from') {
        ui.print.from = iso;
        if (validDateStr(ui.print.to) && ui.print.to < iso) ui.print.to = iso;
      } else {
        ui.print.to = iso;
        if (validDateStr(ui.print.from) && ui.print.from > iso) ui.print.from = iso;
      }
      try { var ppv = document.getElementById('print-scope-preview'); if (ppv) ppv.innerHTML = printPreviewHtml(); } catch (ePv) { /* noop */ }
      return true;
    }
    if (inputKind === 'date-nav') {
      if (field === 'calendar' || !field) {
        ui.diary.month = iso.slice(0, 7);
        ui.diary.calDate = iso;
        ui.diary.weekAnchor = iso;
      } else if (field === 'diary') {
        ui.diary.month = iso.slice(0, 7);
        ui.diary.calDate = iso;
        ui.diary.scrollToDate = iso;
        if (ui.diary.listMode === 'thisYear') ui.diary.listYear = iso.slice(0, 4);
      } else if (field === 'plan') {
        ui.schedule.planMonth = iso.slice(0, 7);
      }
      return true;
    }
    return false;
  }
  function datePickerHtml() {
    var dp = state.ui.datePicker;
    if (!dp) return '';
    var ym = (dp.viewYM || todayISO().slice(0, 7)).split('-');
    var year = parseInt(ym[0], 10), month = parseInt(ym[1], 10);
    if (!(year >= 1900 && year <= 2999) || !(month >= 1 && month <= 12)) { year = parseInt(todayISO().slice(0, 4), 10); month = parseInt(todayISO().slice(5, 7), 10); }
    var startDow = new Date(year, month - 1, 1).getDay();
    var dim = new Date(year, month, 0).getDate();
    var prevY = month === 1 ? year - 1 : year, prevM = month === 1 ? 12 : month - 1;
    var nextY = month === 12 ? year + 1 : year, nextM = month === 12 ? 1 : month + 1;
    var prevDim = new Date(prevY, prevM, 0).getDate();
    var today = todayISO();
    var total = Math.ceil((startDow + dim) / 7) * 7;
    var cells = '';
    for (var i = 0; i < total; i++) {
      var n = i - startDow + 1, cy = year, cm = month, cd = n, other = false;
      if (n < 1) { cy = prevY; cm = prevM; cd = prevDim + n; other = true; }
      else if (n > dim) { cy = nextY; cm = nextM; cd = n - dim; other = true; }
      var iso = cy + '-' + pad2(cm) + '-' + pad2(cd);
      var dow = new Date(cy, cm - 1, cd).getDay();
      var holName = holidaysEnabled() ? KR_HOLIDAYS[iso] : '';
      var cls = 'dp-day' + (other ? ' is-other' : '') + (iso === today ? ' is-today' : '') + (iso === dp.selected ? ' is-selected' : '') + (dow === 0 || holName ? ' is-sun is-red' : '') + (holName ? ' is-holiday' : '') + (dow === 6 ? ' is-sat' : '');
      cells += '<button type="button" class="' + cls + '" data-action="dp-pick" data-date="' + iso + '"' + (iso === dp.selected ? ' aria-pressed="true"' : '') + (holName ? ' title="' + esc(holName) + '"' : '') + '>' + cd + '</button>';
    }
    var wd = DP_WEEKDAYS.map(function (w, wi) { return '<span class="' + (wi === 0 ? 'is-sun' : (wi === 6 ? 'is-sat' : '')) + '">' + w + '</span>'; }).join('');
    var pickedText = validDateStr(dp.selected) ? fmtKoDate(dp.selected, false) : '';
    return '<div class="dp-overlay" data-action="dp-close" aria-hidden="true"></div>' +
      '<div class="dp-card" role="dialog" aria-modal="true" aria-label="작은 달력 · 날짜 선택">' +
        '<div class="dp-head">' +
          '<button type="button" class="icon-btn dp-nav-btn" data-action="dp-prev" aria-label="이전 달">‹</button>' +
          '<strong class="dp-month" id="dp-month-label">' + year + '년 ' + month + '월</strong>' +
          '<button type="button" class="icon-btn dp-nav-btn" data-action="dp-next" aria-label="다음 달">›</button>' +
          '<button type="button" class="icon-btn dp-close-x" data-action="dp-close" aria-label="달력 닫기">✕</button>' +
        '</div>' +
        '<div class="dp-weekdays" aria-hidden="true">' + wd + '</div>' +
        '<div class="dp-grid">' + cells + '</div>' +
        '<div class="dp-foot">' +
          '<button type="button" class="btn btn-xs dp-today-btn" data-action="dp-today">오늘</button>' +
          '<span class="dp-picked">' + esc(pickedText) + '</span>' +
          '<button type="button" class="btn btn-xs dp-close-btn" data-action="dp-close">닫기</button>' +
        '</div>' +
      '</div>';
  }
  function renderDatePicker() {
    var root = document.getElementById('datepicker-root');
    if (!root) return;
    root.innerHTML = datePickerHtml();
  }
  function openDatePicker(inputKind, field) {
    var val = datePickerTargetValue(inputKind, field);
    state.ui.datePicker = { input: inputKind, field: field || '', selected: val, viewYM: val.slice(0, 7) };
    renderDatePicker();
    return state.ui.datePicker.selected;
  }
  function closeDatePicker() {
    if (!state.ui.datePicker) return;
    state.ui.datePicker = null;
    renderDatePicker();
  }
  function datePickerShift(delta) {
    var dp = state.ui.datePicker;
    if (!dp) return '';
    var p = dp.viewYM.split('-');
    var y = parseInt(p[0], 10), m = parseInt(p[1], 10) + delta;
    if (m < 1) { m = 12; y -= 1; }
    if (m > 12) { m = 1; y += 1; }
    dp.viewYM = y + '-' + pad2(m);
    renderDatePicker();
    return dp.viewYM;
  }
  function datePickerPick(iso) {
    var dp = state.ui.datePicker;
    if (!dp || !validDateStr(iso)) return false;
    dp.selected = iso; dp.viewYM = iso.slice(0, 7);
    var applied = applyDateValue(dp.input, dp.field, iso);
    state.ui.datePicker = null;
    renderDatePicker();
    render();
    return applied;
  }
  /* 날짜 글 입력 처리: 타이핑 중에는 8자리 숫자를 자동 하이픈 포맷, 유효한 날짜면 바로 반영 */
  function handleDateTextInput(el) {
    var res = normalizeDateTyping(el.value);
    if (res.text !== el.value) el.value = res.text;
    if (res.valid) return applyDateValue(el.dataset.input, el.dataset.field, res.iso);
    return false;
  }
  /* 입력칸을 떠날 때(change): 잘못된 날짜면 안내하고 원래 값으로 되돌림 */
  function handleDateTextCommit(el) {
    var res = normalizeDateTyping(el.value);
    if (res.valid) {
      if (el.value !== res.iso) el.value = res.iso;
      return applyDateValue(el.dataset.input, el.dataset.field, res.iso);
    }
    if (str(el.value).trim() === '') toast('날짜를 입력해 주세요. (예: 2026-12-31)', 'error');
    else toast('날짜는 YYYY-MM-DD 형식으로 입력해 주세요. (예: 2026-12-31)', 'error');
    el.value = datePickerTargetValue(el.dataset.input, el.dataset.field);
    return false;
  }

  /* ---------------------------------------------------------------------
   * 0-b. v1.3 도우미 — 리치 텍스트(sanitize) · 태그 · 위치 · 녹음 · 기간
   * ------------------------------------------------------------------- */
  function htmlUnescape(v) {
    return String(v == null ? '' : v)
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x27;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
  }
  function attrEsc(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  var RICH_TAGS = { p: 1, br: 1, div: 1, span: 1, b: 1, strong: 1, i: 1, em: 1, u: 1, s: 1, strike: 1, del: 1, ul: 1, ol: 1, li: 1, blockquote: 1, pre: 1, code: 1, a: 1, figure: 1, figcaption: 1, h1: 1, h2: 1, h3: 1, h4: 1, font: 1, img: 1 };
  var RICH_VOID = { br: 1, img: 1 };
  var RICH_BLOCK = { p: 1, div: 1, li: 1, blockquote: 1, pre: 1, figure: 1, figcaption: 1, h1: 1, h2: 1, h3: 1, h4: 1 };
  var RICH_SAFE_COLOR = /^(#[0-9a-fA-F]{3,8}|rgba?\(\s*[0-9.,%\s]+\)|[a-zA-Z]{3,20})$/;
  function richParseAttrs(attrStr) {
    var out = {}, re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g, m;
    while ((m = re.exec(attrStr || ''))) {
      var name = m[1].toLowerCase();
      var val = m[2] != null ? m[2] : (m[3] != null ? m[3] : (m[4] != null ? m[4] : ''));
      out[name] = htmlUnescape(val);
    }
    return out;
  }
  function richFilterStyle(styleStr, allowTextAlign) {
    var parts = String(styleStr || '').split(';'), out = [];
    for (var i = 0; i < parts.length; i++) {
      var idx = parts[i].indexOf(':');
      if (idx < 0) continue;
      var prop = parts[i].slice(0, idx).trim().toLowerCase();
      var val = parts[i].slice(idx + 1).trim();
      if (!val) continue;
      if (prop === 'color' || prop === 'background-color' || prop === 'background') {
        var v = val.replace(/^background\s*:\s*/, '');
        if (RICH_SAFE_COLOR.test(v)) out.push((prop === 'background' ? 'background-color' : prop) + ':' + v);
      } else if (allowTextAlign && prop === 'text-align') {
        var ta = val.toLowerCase();
        if (ta === 'left' || ta === 'center' || ta === 'right' || ta === 'justify') out.push('text-align:' + ta);
      } else if (prop === 'font-weight') {
        if (val === 'bold' || val === 'normal' || val === '700' || val === '400') out.push('font-weight:' + val);
      }
    }
    return out.join(';');
  }
  function richSafeImgSrc(src) {
    var v = String(src || '').trim();
    if (/^data:image\/(png|jpe?g|gif|webp|svg\+xml);base64,[A-Za-z0-9+/=\s]+$/i.test(v)) return v;
    return '';
  }
  /* 링크는 http:// · https:// 만 허용 (javascript: · data: · vbscript: 등 차단) */
  function richSafeHref(href) {
    var v = String(href == null ? '' : href).trim();
    if (!/^https?:\/\/[^\s"'<>]+$/i.test(v)) return '';
    if (/[\u0000-\u001f\u007f]/.test(v)) return '';
    return v.slice(0, 2000);
  
  }
  /* contenteditable 리치 HTML → 허용 태그/속성만 남긴 안전한 HTML (평문·옛 일기와 100% 호환)
   * v1.3.1: figure/figcaption(사진 블록·캡션), pre/code(코드 블록), a(http/https 링크만) 추가 */
  function sanitizeRichHtml(html) {
    var src = String(html == null ? '' : html);
    if (!src) return '';
    var tokenRe = /<!--[\s\S]*?-->|<\/?([a-zA-Z][a-zA-Z0-9]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g;
    var out = [], stack = [], last = 0, m;
    var captionDepth = 0;
    function pushText(t) {
      if (!t) return;
      out.push(t.replace(/</g, '&lt;').replace(/>/g, '&gt;'));
    }
    while ((m = tokenRe.exec(src))) {
      var full = m[0];
      var tag = (m[1] || '').toLowerCase();
      var closing = full.charAt(1) === '/';
      /* script/style/iframe/object/embed/button 등 위험·도구 태그는 안쪽 내용까지 통째로 버림 */
      if (!closing && (tag === 'script' || tag === 'style' || tag === 'iframe' || tag === 'object' || tag === 'embed' || tag === 'button')) {
        pushText(src.slice(last, m.index));
        var closeRe = new RegExp('</' + tag + '\\s*>', 'i');
        var rest = src.slice(tokenRe.lastIndex);
        var cm = closeRe.exec(rest);
        last = cm ? tokenRe.lastIndex + cm.index + cm[0].length : src.length;
        tokenRe.lastIndex = last;
        continue;
      }
      pushText(src.slice(last, m.index));
      last = tokenRe.lastIndex;
      if (full.indexOf('<!--') === 0) continue;
      /* figcaption 안쪽은 글자와 <br>만 허용 */
      if (captionDepth > 0) {
        if (tag === 'figcaption' && closing) {
          captionDepth -= 1;
          var fat = stack.lastIndexOf('figcaption');
          if (fat >= 0) { while (stack.length > fat) out.push('</' + stack.pop() + '>'); }
        } else if (tag === 'br' && !closing) {
          out.push('<br>');
        }
        continue;
      }
      if (!RICH_TAGS[tag]) continue;
      if (closing) {
        if (RICH_VOID[tag]) continue;
        var at = stack.lastIndexOf(tag);
        if (at < 0) continue;
        while (stack.length > at) out.push('</' + stack.pop() + '>');
        continue;
      }
      var attrs = richParseAttrs(m[2] || '');
      if (tag === 'br') { out.push('<br>'); continue; }
      if (tag === 'img') {
        var safeSrc = richSafeImgSrc(attrs.src);
        if (!safeSrc) continue;
        var pid = str(attrs['data-photo-id']).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60);
        var imgHtml = '<img class="rt-photo"' + (pid ? ' data-photo-id="' + pid + '"' : '') + ' src="' + attrEsc(safeSrc) + '" alt="' + attrEsc(str(attrs.alt || '사진').slice(0, 80)) + '">';
        if (stack.lastIndexOf('figure') >= 0) out.push(imgHtml);
        else out.push('<figure class="rt-photo-block"' + (pid ? ' data-photo-id="' + pid + '"' : '') + '>' + imgHtml + '</figure>');
        continue;
      }
      if (tag === 'figure') {
        var fpid = str(attrs['data-photo-id']).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60);
        out.push('<figure class="rt-photo-block"' + (fpid ? ' data-photo-id="' + fpid + '"' : '') + '>');
        stack.push('figure');
        continue;
      }
      if (tag === 'figcaption') {
        out.push('<figcaption class="rt-photo-cap">');
        stack.push('figcaption');
        captionDepth += 1;
        continue;
      }
      if (tag === 'a') {
        var safeHref = richSafeHref(attrs.href);
        if (!safeHref) continue;
        out.push('<a href="' + attrEsc(safeHref) + '" target="_blank" rel="noopener noreferrer">');
        stack.push('a');
        continue;
      }
      if (tag === 'pre' || tag === 'code') {
        out.push('<' + tag + '>');
        stack.push(tag);
        continue;
      }
      var cls = str(attrs['class']).trim();
      if (tag === 'span' && cls.indexOf('rt-audio') >= 0) {
        var rawAid = str(attrs['data-audio-id']);
        var aid = /^[A-Za-z0-9_-]{1,60}$/.test(rawAid) ? rawAid : '';
        var afterAudio = src.slice(tokenRe.lastIndex);
        var aClose = afterAudio.search(/<\/span\s*>/i);
        var aEnd = aClose >= 0 ? tokenRe.lastIndex + aClose + afterAudio.slice(aClose).indexOf('>') + 1 : src.length;
        tokenRe.lastIndex = aEnd; last = aEnd;
        if (aid) out.push('<span class="rt-audio" data-audio-id="' + aid + '" contenteditable="false">🎙 녹음</span>');
        continue;
      }
      if (tag === 'font') {
        var col = str(attrs.color).trim();
        if (RICH_SAFE_COLOR.test(col)) out.push('<font color="' + attrEsc(col) + '">');
        else out.push('<font>');
      } else {
        var st = richFilterStyle(attrs.style, tag === 'p' || tag === 'div' || tag === 'h1' || tag === 'h2' || tag === 'h3' || tag === 'h4' || tag === 'blockquote');
        /* v1.3.14: 네이버 블로그풍 인용구 블록(rt-quote-card · rt-qmark · rt-quote-p)만 클래스 보존 */
        var safeCls = '';
        if (tag === 'div' && cls === 'rt-quote-card') safeCls = 'rt-quote-card';
        else if (tag === 'div' && (cls === 'rt-qmark rt-qmark-top' || cls === 'rt-qmark rt-qmark-bottom')) safeCls = cls;
        else if (tag === 'p' && cls === 'rt-quote-p') safeCls = 'rt-quote-p';
        var attrOut = (safeCls ? ' class="' + attrEsc(safeCls) + '"' : '') + (st ? ' style="' + attrEsc(st) + '"' : '');
        out.push('<' + tag + attrOut + '>');
      }
      if (!RICH_VOID[tag]) stack.push(tag);
    }
    pushText(src.slice(last));
    while (stack.length) out.push('</' + stack.pop() + '>');
    return out.join('');
  }
  /* 편집 모드용: 저장용 사진 블록(figure)에 삭제(×) 버튼과 캡션 입력(contenteditable)을 붙여 돌려줌.
   * 편집 화면에서만 보이는 도구이며 저장·읽기용 HTML에는 sanitizeRichHtml이 이것을 도로 걷어 냅니다. */
  function richEditHtml(html) {
    var clean = sanitizeRichHtml(html);
    return clean.replace(/<figure class="rt-photo-block"(?: data-photo-id="([A-Za-z0-9_-]+)")?>([\s\S]*?)<\/figure>/g, function (all, pid, inner) {
      var idAttr = pid ? ' data-photo-id="' + pid + '"' : '';
      var del = pid ? '<button type="button" class="rt-photo-del" data-action="rt-photo-remove" data-photo-id="' + pid + '" contenteditable="false" aria-label="사진 삭제" title="사진 삭제">×</button>' : '';
      var editInner = inner.replace(/<figcaption class="rt-photo-cap">/g, '<figcaption class="rt-photo-cap" contenteditable="true" data-placeholder="사진 설명을 적어 보세요 (캡션)">');
      var drag = '<span class="rt-photo-drag" contenteditable="false" aria-hidden="true" title="길게 눌러 옮기기">⋮⋮</span>';
      return '<figure class="rt-photo-block" contenteditable="false"' + idAttr + '>' + editInner + del + drag + '</figure>';
    });
  }
  function plainToRichHtml(text) {
    var t = str(text);
    if (!t) return '';
    return esc(t).replace(/\r\n/g, '\n').replace(/\n/g, '<br>');
  }
  /* 리치 HTML → 평문 (검색·호환용 content 필드) */
  function richToPlain(html) {
    var src = sanitizeRichHtml(html);
    if (!src) return '';
    var tokenRe = /<\/?([a-zA-Z][a-zA-Z0-9]*)((?:"[^"]*"|'[^']*'|[^'">])*)>|[^<]+/g, m, buf = '';
    function newline() { if (buf && buf.charAt(buf.length - 1) !== '\n') buf += '\n'; }
    while ((m = tokenRe.exec(src))) {
      var full = m[0];
      if (full.charAt(0) !== '<') { buf += htmlUnescape(full); continue; }
      var tag = (m[1] || '').toLowerCase();
      var closing = full.charAt(1) === '/';
      if (tag === 'br') { buf += '\n'; continue; }
      if (tag === 'img') { buf += '[사진]'; continue; }
      if (tag === 'span' && full.indexOf('data-audio-id') >= 0 && !closing) {
        buf += '[녹음]';
        var plRest = src.slice(tokenRe.lastIndex);
        var plClose = plRest.search(/<\/span\s*>/i);
        if (plClose >= 0) tokenRe.lastIndex = tokenRe.lastIndex + plClose + plRest.slice(plClose).indexOf('>') + 1;
        continue;
      }
      if (tag === 'figcaption') {
        if (!closing && buf && buf.charAt(buf.length - 1) !== '\n' && buf.charAt(buf.length - 1) !== ' ') buf += ' ';
        continue;
      }
      if (RICH_BLOCK[tag]) {
        if (!closing) newline(); else newline();
      }
    }
    return buf.replace(/\n{3,}/g, '\n\n').replace(/^\n+/, '').replace(/\s+$/, '');
  }
  function hasRichMarkup(html) {
    var clean = sanitizeRichHtml(html).replace(/<br>/g, '').replace(/&nbsp;/g, ' ').trim();
    return /<[a-z][^>]*>/i.test(clean);
  }
  function normalizeTags(arr) {
    var list = [];
    if (typeof arr === 'string') list = arr.split(/[\s,]+/);
    else if (Array.isArray(arr)) {
      for (var i = 0; i < arr.length; i++) {
        var parts = String(arr[i] == null ? '' : arr[i]).split(/[\s,]+/);
        for (var j = 0; j < parts.length; j++) list.push(parts[j]);
      }
    }
    var out = [], seen = {};
    for (var k = 0; k < list.length; k++) {
      var t = String(list[k] || '').replace(/^#+/, '').trim().slice(0, 20);
      if (!t) continue;
      var key = t.toLowerCase();
      if (seen[key]) continue;
      seen[key] = true;
      out.push(t);
      if (out.length >= 30) break;
    }
    return out;
  }
  function tagsSearchText(tags) {
    if (!Array.isArray(tags) || !tags.length) return '';
    return tags.map(function (t) { return '#' + t + ' ' + t; }).join(' ');
  }
  function normalizeAudios(arr) {
    if (!Array.isArray(arr)) return [];
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var a = arr[i];
      if (!a || typeof a !== 'object') continue;
      if (typeof a.data !== 'string' || !a.data) continue;
      var dur = Number(a.dur);
      out.push({
        id: str(a.id) || ('audio-' + (i + 1)),
        mime: str(a.mime) || 'audio/webm',
        data: String(a.data),
        dur: isFinite(dur) && dur > 0 ? Math.round(dur * 10) / 10 : 0,
        name: str(a.name).slice(0, 60)
      });
    }
    return out;
  }
  function geoAutoLabel(lat, lng) {
    return '현재 위치 (' + Number(lat).toFixed(4) + ', ' + Number(lng).toFixed(4) + ')';
  }
  function normalizeLocation(loc) {
    if (!loc || typeof loc !== 'object') return null;
    var lat = Number(loc.lat), lng = Number(loc.lng);
    if (!isFinite(lat) || !isFinite(lng)) return null;
    var label = str(loc.label).trim().slice(0, 80) || geoAutoLabel(lat, lng);
    return { lat: Math.round(lat * 1e6) / 1e6, lng: Math.round(lng * 1e6) / 1e6, label: label };
  }
  function fmtDuration(sec) {
    var s = Math.max(0, Math.round(Number(sec) || 0));
    var m = Math.floor(s / 60), r = s % 60;
    return m + ':' + pad2(r);
  }
  function ddayLabelSigned(days) {
    if (days == null || !isFinite(days)) return '?';
    if (days === 0) return 'D-DAY';
    return days > 0 ? ('D-' + days) : ('D+' + (-days));
  }
  function prevMonthOf(monthStr) {
    var ym = String(monthStr || todayISO().slice(0, 7)).split('-');
    var y = parseInt(ym[0], 10), m = parseInt(ym[1], 10) - 1;
    if (m < 1) { m = 12; y -= 1; }
    return y + '-' + pad2(m);
  }
  function nextMonthOf(monthStr) {
    var ym = String(monthStr || todayISO().slice(0, 7)).split('-');
    var y = parseInt(ym[0], 10), m = parseInt(ym[1], 10) + 1;
    if (m > 12) { m = 1; y += 1; }
    return y + '-' + pad2(m);
  }

  /* ---------------------------------------------------------------------
   * 1. 상수 · 상태
   * ------------------------------------------------------------------- */
  var SETTINGS_KEY = 'withme.settings.v1';
  var SWATCHES = ['#ffffff', '#fff7ea', '#fdf1dc', '#f5f3ea', '#eef4fa', '#f4f0fb', '#fbeeee', '#eef6ef'];
  var DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.file';
  var DRIVE_FILE_NAME = 'withme_data.json';
  var APP_VERSION = '1.3.14';
  var APP_TITLE = '위드미일기장';
  var MISC_FOLDER_ID = '__misc__';
  var GOAL_CATEGORIES = [['long', '장기'], ['year', '연간'], ['quarter', '분기']];
  var PRINT_SCOPES = [['all', '전체 일기'], ['year', '올해 일기'], ['month', '이번 달 일기'], ['range', '기간 직접 지정'], ['current', '최근에 본 일기']];
  /* v1.3.12: 시작 화면(첫 화면) 선택 — 홈/일기/달력/일정/메모 */
  var START_TABS = [['home', '홈'], ['diary', '일기'], ['calendar', '달력'], ['schedule', '일정'], ['essay', '메모']];
  var RICH_HISTORY_MAX = 100;

  /* v1.3.13: 글씨체 4종 — 실제 이름 그대로(노토 산스 · 고운돋움 · 나눔명조 · 개구체).
     index.html에서 불러오는 무료 한글 웹폰트(Google Fonts)를 최우선으로 쓰고, 오프라인·로드 실패 시 기기 글꼴로 폴백.
     선택한 글씨체(--font-content)는 일기·수필·메모·편지의 제목과 본문에만 적용하고,
     앱 화면(버튼·탭·설정·헤더·달력 요일 등, --font-body/--font-ui)은 깔끔한 기본 고딕으로 고정한다. */
  var FONT_UI_STACK = '"Noto Sans KR", "Pretendard", "Pretendard Variable", "Malgun Gothic", "맑은 고딕", "Apple SD Gothic Neo", "Noto Sans CJK KR", system-ui, -apple-system, "Segoe UI", sans-serif';
  var FONT_STACKS = {
    gothic: '"Noto Sans KR", "Pretendard", "Pretendard Variable", "Malgun Gothic", "맑은 고딕", "Apple SD Gothic Neo", "Noto Sans CJK KR", system-ui, -apple-system, "Segoe UI", sans-serif',
    dodum: '"Gowun Dodum", "고운돋움", "Nanum Gothic", "나눔고딕", "Malgun Gothic", "맑은 고딕", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif',
    myeongjo: '"Nanum Myeongjo", "나눔명조", "Noto Serif KR", "Batang", "바탕", "AppleMyungjo", Georgia, "Times New Roman", serif',
    gaegu: '"Gaegu", "개구", "Nanum Pen Script", "Malgun Gothic", "맑은 고딕", "Apple SD Gothic Neo", cursive'
  };
  var FONT_LABELS = { gothic: '노토 산스 (기본 고딕)', dodum: '고운돋움', myeongjo: '나눔명조', gaegu: '개구체' };
  /* v1.3.13: v1.3.12까지 저장된 옛 키(serif·hand·round)도 새 4종으로 자동 연결 */
  var FONT_MIGRATE = { serif: 'myeongjo', hand: 'gaegu', round: 'dodum', batang: 'myeongjo', pen: 'gaegu', gowun: 'dodum', dodum: 'dodum', myeongjo: 'myeongjo', gaegu: 'gaegu', gothic: 'gothic' };
  function normalizeFontFamily(v) {
    var k = FONT_MIGRATE[String(v == null ? '' : v)];
    return (k && FONT_STACKS[k]) ? k : 'gothic';
  }

  /* v1.3.14: 홈 '오늘의 명언' 기본 문구(수정·추가·삭제 가능) + 사용자 자유 카드 2개(책 속 문장 등) */
  var DEFAULT_QUOTES = [
    { id: 'q-1', text: '천 리 길도 한 걸음부터.', author: '속담' },
    { id: 'q-2', text: '아는 것이 힘이다.', author: '프랜시스 베이컨' },
    { id: 'q-3', text: '오늘 할 수 있는 일을 내일로 미루지 마라.', author: '벤저민 프랭클린' },
    { id: 'q-4', text: '삶이 있는 한 희망은 있다.', author: '키케로' },
    { id: 'q-5', text: '고난은 인내의 스승이다.', author: '탈무드' },
    { id: 'q-6', text: '가장 큰 영광은 한 번도 넘어지지 않은 데 있지 않고, 넘어질 때마다 일어서는 데 있다.', author: '공자' },
    { id: 'q-7', text: '천천히 가는 것을 두려워하지 말고 멈추는 것을 두려워하라.', author: '중국 속담' },
    { id: 'q-8', text: '좋은 책 한 권은 인생을 바꾸는 씨앗이다.', author: '작자 미상' },
    { id: 'q-9', text: '행복은 이미 지나간 순간이 아니라 오늘의 작은 선택에서 자란다.', author: '작자 미상' },
    { id: 'q-10', text: '말은 마음을 담는 그릇이다.', author: '한국 속담' },
    { id: 'q-11', text: '고요한 물이 깊이 흐른다.', author: '라틴 속담' },
    { id: 'q-12', text: '할 수 있다고 믿는 사람은 결국 해낸다.', author: '버질' },
    { id: 'q-13', text: '시간은 금이다.', author: '벤저민 프랭클린' },
    { id: 'q-14', text: '작은 습관이 하루를 만들고, 하루가 한 해를 만든다.', author: '작자 미상' },
    { id: 'q-15', text: '지금 이 순간을 사랑하는 사람이 내일도 빛난다.', author: '작자 미상' },
    { id: 'q-16', text: '독서는 남의 지혜를 내 것으로 만드는 일이다.', author: '작자 미상' }
  ];
  var FREE_CARD_IDS = ['free1', 'free2'];
  var FREE_CARD_DEFAULT_TITLES = { free1: '책 속 문장 1', free2: '책 속 문장 2' };
  /* v1.3.14: 홈 카드 기본 순서 — ① 오늘의 명언 ② 자유 카드 1·2 ③ 다시 꺼낸 하루 ④ 디데이 ⑤ 오늘의 일정·기념일·공휴일 ⑥ 이번 달 계획·진행 중 목표 */
  var HOME_CARD_IDS = ['quotes', 'free1', 'free2', 'memory', 'dday', 'today', 'plans'];
  var HOME_CARD_TITLES = { quotes: '오늘의 명언', free1: '책 속 문장 1', free2: '책 속 문장 2', memory: '다시 꺼낸 하루', dday: '다이어리 디데이', today: '오늘의 일정 · 기념일 · 공휴일', plans: '이번 달 계획 · 진행 중 목표' };
  var HOME_LAYOUT_DEFAULT = { order: HOME_CARD_IDS.slice(), hidden: {} };
  function defaultQuotes() {
    return DEFAULT_QUOTES.map(function (q) { return { id: q.id, text: q.text, author: q.author }; });
  }
  function defaultFreeCards() {
    return FREE_CARD_IDS.map(function (id, i) { return { id: id, title: FREE_CARD_DEFAULT_TITLES[id], items: [] }; });
  }
  function normalizeQuotes(arr, rawHadKey) {
    if (!Array.isArray(arr)) return defaultQuotes();
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var q = arr[i];
      if (typeof q === 'string') { if (q.trim()) out.push({ id: 'q-' + (i + 1), text: q.trim().slice(0, 300), author: '' }); continue; }
      if (!q || typeof q !== 'object') continue;
      var text = str(q.text != null ? q.text : q.quote).trim().slice(0, 300);
      if (!text) continue;
      out.push({ id: str(q.id) || ('q-' + (i + 1)), text: text, author: str(q.author).trim().slice(0, 60) });
    }
    return out;
  }
  function normalizeFreeCards(arr) {
    var map = {};
    if (Array.isArray(arr)) {
      for (var i = 0; i < arr.length; i++) {
        var c = arr[i];
        if (!c || typeof c !== 'object') continue;
        var cid = FREE_CARD_IDS.indexOf(str(c.id)) >= 0 ? str(c.id) : FREE_CARD_IDS[i];
        if (!cid) continue;
        var title = str(c.title).trim().slice(0, 40) || FREE_CARD_DEFAULT_TITLES[cid];
        var items = [];
        if (Array.isArray(c.items)) {
          for (var k = 0; k < c.items.length; k++) {
            var it = c.items[k];
            if (typeof it === 'string') { if (it.trim()) items.push({ id: cid + '-' + (k + 1), text: it.trim().slice(0, 400) }); continue; }
            if (!it || typeof it !== 'object') continue;
            var txt = str(it.text).trim().slice(0, 400);
            if (!txt) continue;
            items.push({ id: str(it.id) || (cid + '-' + (k + 1)), text: txt });
          }
        }
        map[cid] = { id: cid, title: title, items: items };
      }
    }
    return FREE_CARD_IDS.map(function (id) { return map[id] || { id: id, title: FREE_CARD_DEFAULT_TITLES[id], items: [] }; });
  }
  /* 홈 화면 구성(순서·표시) — 설정에 저장, 없으면 기본 순서/모두 표시 */
  function homeLayout() {
    var raw = state.settings && state.settings.homeLayout;
    var out = { order: [], hidden: {} };
    var seen = {};
    if (raw && Array.isArray(raw.order)) {
      for (var i = 0; i < raw.order.length; i++) {
        var id = raw.order[i];
        if (HOME_CARD_IDS.indexOf(id) >= 0 && !seen[id]) { out.order.push(id); seen[id] = true; }
      }
    }
    HOME_CARD_IDS.forEach(function (id) { if (!seen[id]) out.order.push(id); });
    if (raw && raw.hidden && typeof raw.hidden === 'object') {
      Object.keys(raw.hidden).forEach(function (k) { if (raw.hidden[k] && HOME_CARD_IDS.indexOf(k) >= 0) out.hidden[k] = true; });
    }
    return out;
  }
  function saveHomeLayout(layout) {
    if (!state.settings) return;
    state.settings.homeLayout = { order: layout.order.slice(), hidden: Object.assign({}, layout.hidden || {}) };
    saveSettings();
  }
  function homeCardVisible(id) {
    var lay = homeLayout();
    return !lay.hidden[id];
  }
  function homeCardTitle(id) {
    if (id === 'free1' || id === 'free2') {
      var cs = normalizeFreeCards(state.data && state.data.freeCards);
      for (var i = 0; i < cs.length; i++) if (cs[i].id === id) return cs[i].title || HOME_CARD_TITLES[id];
    }
    return HOME_CARD_TITLES[id] || id;
  }

  /* 오늘기분 이모티콘 목록 (선택 + 텍스트 직접 입력 모두 지원) */
  var FEEL_EMOJIS = [
    { e: '😊', label: '웃는 얼굴' }, { e: '😄', label: '행복' }, { e: '🤩', label: '신남' }, { e: '🥰', label: '설렘·사랑' },
    { e: '😌', label: '평온' }, { e: '😐', label: '무표정' }, { e: '😴', label: '피곤' }, { e: '😢', label: '슬픔·우는 얼굴' },
    { e: '😠', label: '화남' }, { e: '🤒', label: '아픔' }
  ];
  /* 옛날 일기(텍스트 기분만 있음) → 기분 달력 이모티콘 자동 매칭 (위에서부터 먼저 잡히는 규칙) */
  var FEEL_KEYWORD_RULES = [
    { e: '😌', words: ['평온'] },
    { e: '🤩', words: ['신남', '신나', '최고', '즐거움', '즐거워', '신남'] },
    { e: '😄', words: ['행복'] },
    { e: '🥰', words: ['설렘', '설레', '사랑', '감사'] },
    { e: '😊', words: ['웃음', '웃어', '기쁨', '좋음', '좋은', '좋아', '뿌듯', '만족'] },
    { e: '😢', words: ['슬픔', '우울', '눈물', '속상', '아쉽', '힘듦', '힘들', '힘드'] },
    { e: '😠', words: ['화남', '화가', '짜증', '열받', '분노', '답답'] },
    { e: '😴', words: ['피곤', '지침', '지쳐', '졸림', '귀찮'] },
    { e: '🤒', words: ['아픔', '아파', '감기', '두통'] },
    { e: '😐', words: ['무표정', '보통', '그냥', '평범', '담담', '차분', '무난'] }
  ];
  var FEEL_UNKNOWN_EMOJI = '❓';

  /* 일기 하단 메모 3칸(area_c0~2) 기본 이름 */
  var DEFAULT_AREA_LABELS = ['잊지말아요', '참잘했어요', '왜그랬을까'];

  /* ---------------------------------------------------------------------
   * 1-b. 대한민국 최신 법정공휴일 (2025~2028, 대체공휴일·선거일·임시공휴일 포함)
   *   근거: 관공서의 공휴일에 관한 규정(대통령령 제36290호, 2026-04-30 개정 · 2026-05-01 시행)
   *        → 노동절(5/1) 신규 공휴일, 제헌절(7/17) 공휴일 재지정 + 두 날 모두 대체공휴일 대상
   *        한국천문연구원 월력요항(음력 설·추석·부처님오신날) · 임시공휴일/선거일 공고
   *   확인일: 2026-12-25. 임시공휴일은 새로 지정되면 이 표만 고치면 됩니다.
   * ------------------------------------------------------------------- */
  var KR_HOLIDAYS_UPDATED = '2026-12-25';
  var KR_HOLIDAYS = {
    /* 2025년 (19일) */
    '2025-01-01': '신정',
    '2025-01-27': '임시공휴일(설 연휴)',
    '2025-01-28': '설날 연휴',
    '2025-01-29': '설날',
    '2025-01-30': '설날 연휴',
    '2025-03-01': '삼일절',
    '2025-03-03': '대체공휴일(삼일절)',
    '2025-05-05': '어린이날·부처님오신날',
    '2025-05-06': '대체공휴일(어린이날·부처님오신날)',
    '2025-06-03': '제21대 대통령 선거일',
    '2025-06-06': '현충일',
    '2025-08-15': '광복절',
    '2025-10-03': '개천절',
    '2025-10-05': '추석 연휴',
    '2025-10-06': '추석',
    '2025-10-07': '추석 연휴',
    '2025-10-08': '대체공휴일(추석)',
    '2025-10-09': '한글날',
    '2025-12-25': '기독탄신일',

    /* 2026년 (22일) — 노동절·제헌절 신규 포함, 6/3 지방선거일 */
    '2026-01-01': '신정',
    '2026-02-16': '설날 연휴',
    '2026-02-17': '설날',
    '2026-02-18': '설날 연휴',
    '2026-03-01': '삼일절',
    '2026-03-02': '대체공휴일(삼일절)',
    '2026-05-01': '노동절',
    '2026-05-05': '어린이날',
    '2026-05-24': '부처님오신날',
    '2026-05-25': '대체공휴일(부처님오신날)',
    '2026-06-03': '전국동시지방선거일',
    '2026-06-06': '현충일',
    '2026-07-17': '제헌절',
    '2026-08-15': '광복절',
    '2026-08-17': '대체공휴일(광복절)',
    '2026-09-24': '추석 연휴',
    '2026-09-25': '추석',
    '2026-09-26': '추석 연휴',
    '2026-10-03': '개천절',
    '2026-10-05': '대체공휴일(개천절)',
    '2026-10-09': '한글날',
    '2026-12-25': '기독탄신일',

    /* 2027년 (24일, 대체공휴일 7일) */
    '2027-01-01': '신정',
    '2027-02-06': '설날 연휴',
    '2027-02-07': '설날',
    '2027-02-08': '설날 연휴',
    '2027-02-09': '대체공휴일(설날)',
    '2027-03-01': '삼일절',
    '2027-05-01': '노동절',
    '2027-05-03': '대체공휴일(노동절)',
    '2027-05-05': '어린이날',
    '2027-05-13': '부처님오신날',
    '2027-06-06': '현충일',
    '2027-07-17': '제헌절',
    '2027-07-19': '대체공휴일(제헌절)',
    '2027-08-15': '광복절',
    '2027-08-16': '대체공휴일(광복절)',
    '2027-09-14': '추석 연휴',
    '2027-09-15': '추석',
    '2027-09-16': '추석 연휴',
    '2027-10-03': '개천절',
    '2027-10-04': '대체공휴일(개천절)',
    '2027-10-09': '한글날',
    '2027-10-11': '대체공휴일(한글날)',
    '2027-12-25': '기독탄신일',
    '2027-12-27': '대체공휴일(기독탄신일)',

    /* 2028년 (19일, 대체공휴일 1일) — 4/12 국회의원선거일, 10/3 추석·개천절 겹침 → 10/5 대체 */
    '2028-01-01': '신정',
    '2028-01-26': '설날 연휴',
    '2028-01-27': '설날',
    '2028-01-28': '설날 연휴',
    '2028-03-01': '삼일절',
    '2028-04-12': '국회의원선거일',
    '2028-05-01': '노동절',
    '2028-05-02': '부처님오신날',
    '2028-05-05': '어린이날',
    '2028-06-06': '현충일',
    '2028-07-17': '제헌절',
    '2028-08-15': '광복절',
    '2028-10-02': '추석 연휴',
    '2028-10-03': '추석·개천절',
    '2028-10-04': '추석 연휴',
    '2028-10-05': '대체공휴일(추석·개천절)',
    '2028-10-09': '한글날',
    '2028-12-25': '기독탄신일'
  };
  var KR_HOLIDAY_YEARS = [2025, 2026, 2027, 2028];

  function holidaysEnabled() { return !(state.settings && state.settings.showHolidays === false); }
  function holidayOn(iso) { return (holidaysEnabled() && KR_HOLIDAYS[iso]) ? KR_HOLIDAYS[iso] : ''; }
  function holidayListInYear(year) {
    var prefix = year + '-';
    return Object.keys(KR_HOLIDAYS).filter(function (iso) { return iso.indexOf(prefix) === 0; }).sort().map(function (iso) {
      return { date: iso, mmdd: iso.slice(5), name: KR_HOLIDAYS[iso], substitute: KR_HOLIDAYS[iso].indexOf('대체공휴일') === 0 };
    });
  }
  /* 이름 정규화 — 개인 기념일과 내장 공휴일이 같은 날 같은 뜻이면 중복 표시하지 않기 위함 (데이터는 그대로 보존) */
  function normHolidayName(v) {
    var t = str(v).toLowerCase();
    t = t.replace(/[\s·.\-*()\[\]{}<>~_'"“”‘’,:;!?]/g, '');
    t = t.replace(/대체공휴일/g, '').replace(/(전날|다음날|연휴)$/g, '');
    if (!t) return '';
    if (t === '31절' || t === '삼일절' || t === '3월1일') return '삼일절';
    if (t === '성탄절' || t === '크리스마스' || t === '크리스마스이브' || t === '기독탄신일' || t === '예수탄생일') return '기독탄신일';
    if (t === '신정' || t === '신정연휴' || t === '새해첫날' || t === '새해' || t === '1월1일') return '신정';
    if (t === '부처님오신날' || t === '석가탄신일' || t === '초파일') return '부처님오신날';
    if (t === '추석' || t === '한가위') return '추석';
    if (t === '설날' || t === '구정') return '설날';
    if (t === '노동절' || t === '근로자의날' || t === '메이데이') return '노동절';
    if (t.indexOf('선거') >= 0) return '선거일';
    if (t === '임시공휴일') return '임시공휴일';
    return t;
  }
  function holidaySameName(a, b) {
    var ka = normHolidayName(a), kb = normHolidayName(b);
    if (!ka || !kb) return false;
    if (ka === kb) return true;
    var short = ka.length <= kb.length ? ka : kb, long = ka.length <= kb.length ? kb : ka;
    return short.length >= 2 && long.indexOf(short) >= 0;
  }
  function personalMatchesHoliday(title, holidayNames) {
    for (var i = 0; i < holidayNames.length; i++) if (holidaySameName(title, holidayNames[i])) return true;
    return false;
  }
  function holidaysInMonth(year, month) {
    if (!holidaysEnabled()) return [];
    var prefix = year + '-' + pad2(month) + '-';
    return Object.keys(KR_HOLIDAYS).filter(function (iso) { return iso.indexOf(prefix) === 0; }).sort().map(function (iso) {
      return { date: iso, mmdd: iso.slice(5), name: KR_HOLIDAYS[iso], substitute: KR_HOLIDAYS[iso].indexOf('대체공휴일') === 0 };
    });
  }
  function holidayNamesInMonthDay(year, mmdd) {
    if (!holidaysEnabled()) return [];
    var name = KR_HOLIDAYS[year + '-' + mmdd];
    return name ? [name] : [];
  }
  function holidaysByYearHtml() {
    return KR_HOLIDAY_YEARS.map(function (y) {
      var list = holidayListInYear(y);
      return '<div class="holiday-year"><h4>' + y + '년 <span class="pane-sub">' + list.length + '일</span></h4><ul class="holiday-list">' +
        list.map(function (h) {
          var sub = h.substitute || h.name.indexOf('선거') >= 0 || h.name.indexOf('임시공휴일') >= 0;
          return '<li' + (sub ? ' class="is-sub"' : '') + '><span class="holiday-date">' + esc(fmtMMDD(h.mmdd)) + '</span><span class="holiday-name">' + esc(h.name) + '</span></li>';
        }).join('') + '</ul></div>';
    }).join('');
  }

  var DEFAULT_SETTINGS = {
    fontFamily: 'gothic', fontSize: 16,
    theme: 'light',
    startTab: 'home',
    lockPinLength: 0,
    areaLabels: DEFAULT_AREA_LABELS.slice(),
    homeLayout: null,
    showHolidays: true,
    remindEnabled: false, remindTime: '22:00', lastRemindDate: '',
    lockEnabled: false, lockType: 'pin', lockSalt: '', lockHash: '', autoLock: '1',
    gdriveClientId: '', gdriveAutoUpload: false, gdriveEncrypt: false, gdriveFileId: '', gdriveLastSyncAt: '', gdriveRemoteModified: '',
    lastBackupAt: ''
  };
  /* v1.3.12: 시작 화면(첫 화면) — 설정 값이 없거나 잘못되면 홈 */
  function startTabValid(t) {
    for (var i = 0; i < START_TABS.length; i++) if (START_TABS[i][0] === t) return true;
    return false;
  }
  function startTabValue() {
    var t = state.settings && state.settings.startTab;
    return startTabValid(t) ? t : 'home';
  }
  function startTabLabel(t) {
    for (var i = 0; i < START_TABS.length; i++) if (START_TABS[i][0] === t) return START_TABS[i][1];
    return '홈';
  }
  function cleanAreaLabels(arr) {
    var out = DEFAULT_AREA_LABELS.slice();
    if (Array.isArray(arr)) {
      for (var i = 0; i < 3; i++) {
        var v = str(arr[i]).trim();
        if (v) out[i] = v.slice(0, 24);
      }
    }
    return out;
  }
  function areaLabels() {
    return cleanAreaLabels(state.settings && state.settings.areaLabels);
  }

  var state = {
    data: null,
    settings: null,
    ui: {
      view: 'home',
      settingsSection: '',
      locked: false,
      hiddenAt: 0,
      pendingWriteToday: false,
      lock: { visible: false, flow: null, kind: 'pin', step: 1, first: '', buffer: '', message: '', failed: false, verifying: false },
      home: { month: null, memoryId: null, memoryMode: 'today', quoteId: null, quoteIdx: null, freeIdx: { free1: 0, free2: 0 }, cardEdit: null },
      diary: { month: null, query: '', mobileTab: 'list', listMode: 'month', selectedId: null, mode: 'none', draft: null,
        calMode: 'title', calView: 'month', calDate: null, weekAnchor: null, editorOpen: false, labelEdit: false,
        moodOpen: false, secOpen: {},
        calFilterDiary: true, calFilterEvent: true, photoScope: 'year', photoView: 'grid', photoSize: 'md', returnFrom: null, lastReadId: null,
        daySheet: null, fromHome: false, scrollToDate: '', photoYearOpen: {}, listYear: null },
      essay: { query: '', filter: 'all', railOpen: true, selectedType: null, selectedId: null, mode: 'none', draft: null },
      letter: { query: '', selectedId: null, mode: 'none', draft: null },
      schedule: { tab: 'goals', eventFilter: 'all', query: '', selectedType: null, selectedId: null, mode: 'none', draft: null, planMonth: null },
      rich: { history: [], hi: -1, lastRange: null, kind: '', tbMode: 'basic', dragPhoto: null },
      rec: { state: 'idle', elapsed: 0, startedAt: 0 },
      print: { scope: 'all', from: '', to: '' },
      search: { open: false, query: '', tag: '', mood: '', hasPhoto: false, hasAudio: false, hasLoc: false, kind: '', year: '' },
      recent: { open: false, items: [] },
      lastReadTap: null,
      scrollPos: {},
      drive: { token: null, expiresAt: 0, busy: false, message: '', cryptPassword: '' },
      lightbox: null,
      cryptEncryptDefault: true,
      datePicker: null,
      modal: null,
      installPrompt: null,
      lastSavedAt: null
    }
  };

  window.addEventListener('error', function (ev) {
    try { console.error('[withme]', ev && ev.message ? ev.message : ev); } catch (e) { /* noop */ }
  });

  /* ---------------------------------------------------------------------
   * 2. 설정 로드/저장
   * ------------------------------------------------------------------- */
  function loadSettings() {
    try {
      var raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
      var merged = Object.assign({}, DEFAULT_SETTINGS, raw || {});
      merged.areaLabels = cleanAreaLabels(merged.areaLabels);
      if (merged.showHolidays === undefined || merged.showHolidays === null) merged.showHolidays = true;
      if (merged.theme !== 'dark' && merged.theme !== 'light') merged.theme = 'light';
      merged.fontFamily = normalizeFontFamily(merged.fontFamily);
      if (!startTabValid(merged.startTab)) merged.startTab = 'home';
      var pl = parseInt(merged.lockPinLength, 10);
      merged.lockPinLength = (pl >= 4 && pl <= 6) ? pl : 0;
      return merged;
    } catch (e) {
      return Object.assign({}, DEFAULT_SETTINGS, { areaLabels: DEFAULT_AREA_LABELS.slice(), theme: 'light' });
    }
  }
  function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings)); } catch (e) { /* 저장소 꽉 참 등 */ }
  }
  function currentTheme() {
    return (state.settings && state.settings.theme === 'dark') ? 'dark' : 'light';
  }
  /* 테마: html[data-theme="light|dark"] — 라이트는 기존 따뜻한 종이색, 다크는 검정 */
  function applyTheme() {
    var theme = currentTheme();
    var root = document.documentElement;
    if (root) {
      if (root.setAttribute) root.setAttribute('data-theme', theme);
      if (root.classList && root.classList.toggle) root.classList.toggle('theme-dark', theme === 'dark');
    }
    var meta = document.querySelector ? document.querySelector('meta[name="theme-color"]') : null;
    if (meta && meta.setAttribute) meta.setAttribute('content', theme === 'dark' ? '#0b0d11' : '#8a5a3b');
    var icons = document.querySelectorAll ? document.querySelectorAll('[data-theme-icon]') : [];
    for (var i = 0; i < icons.length; i++) icons[i].textContent = theme === 'dark' ? '☀️' : '🌙';
    var labels = document.querySelectorAll ? document.querySelectorAll('[data-theme-label]') : [];
    for (var j = 0; j < labels.length; j++) labels[j].textContent = theme === 'dark' ? '라이트 테마로' : '다크 테마로';
    return theme;
  }
  function setTheme(theme) {
    var next = theme === 'dark' ? 'dark' : 'light';
    if (!state.settings) state.settings = Object.assign({}, DEFAULT_SETTINGS, { areaLabels: DEFAULT_AREA_LABELS.slice() });
    state.settings.theme = next;
    saveSettings();
    applyTheme();
    return next;
  }
  function applyTypography() {
    var s = state.settings;
    var key = normalizeFontFamily(s.fontFamily);
    if (s.fontFamily !== key) s.fontFamily = key;
    var size = Math.min(24, Math.max(13, parseInt(s.fontSize, 10) || 16));
    var stack = FONT_STACKS[key] || FONT_STACKS.gothic;
    var lh = size <= 14 ? 1.75 : size <= 17 ? 1.85 : size <= 20 ? 1.95 : 2.05;
    var root = document.documentElement.style;
    /* v1.3.13: 앱 UI(--font-body/--font-ui)는 기본 고딕 고정, 선택한 글씨체는 글 본문(--font-content)에만 */
    root.setProperty('--font-ui', FONT_UI_STACK);
    root.setProperty('--font-body', FONT_UI_STACK);
    root.setProperty('--font-content', stack);
    root.setProperty('--read-size', size + 'px');
    root.setProperty('--read-lh', String(lh));
    applyTheme();
    var label = document.getElementById('font-size-value');
    if (label) label.textContent = size + 'px';
    var quick = document.querySelectorAll('[data-font-size-label]');
    for (var i = 0; i < quick.length; i++) quick[i].textContent = size + 'px';
  }

  /* ---------------------------------------------------------------------
   * 3. IndexedDB 저장소
   * ------------------------------------------------------------------- */
  var idbInstance = null;
  function idbOpen() {
    if (idbInstance) return Promise.resolve(idbInstance);
    return new Promise(function (resolve, reject) {
      if (!('indexedDB' in window)) { reject(new Error('IndexedDB를 사용할 수 없는 브라우저입니다.')); return; }
      var req = indexedDB.open('withme-diary-db', 1);
      req.onupgradeneeded = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
      };
      req.onsuccess = function () { idbInstance = req.result; resolve(idbInstance); };
      req.onerror = function () { reject(req.error || new Error('IndexedDB를 열지 못했습니다.')); };
    });
  }
  function idbGet(key) {
    return new Promise(function (resolve, reject) {
      idbOpen().then(function (db) {
        var tx = db.transaction('kv', 'readonly');
        var req = tx.objectStore('kv').get(key);
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { reject(req.error || new Error('읽기 오류')); };
      }).catch(reject);
    });
  }
  function idbPut(key, value) {
    return new Promise(function (resolve, reject) {
      idbOpen().then(function (db) {
        var tx = db.transaction('kv', 'readwrite');
        tx.objectStore('kv').put(value, key);
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { reject(tx.error || new Error('저장 오류')); };
      }).catch(reject);
    });
  }

  /* ---------------------------------------------------------------------
   * 4. 데이터 모델 정규화
   * ------------------------------------------------------------------- */
  function emptyData() {
    return {
      format: 'withme-data', version: 2, updatedAt: new Date().toISOString(),
      diaries: [], moods: [], weathers: [], schedules: [], memorials: [], essays: [], letters: [], memoFolders: [],
      goals: [], monthlyPlans: [], ddays: [], quotes: defaultQuotes(), freeCards: defaultFreeCards(),
      legacy: { info: {}, option: {}, searches: [], user: {}, redacted: [] },
      rawTables: {}, source: null
    };
  }
  function normalizeBack(b) {
    if (!b || typeof b !== 'object' || !b.data) return null;
    var mime = typeof b.mime === 'string' ? b.mime : 'application/octet-stream';
    return { mime: mime, data: String(b.data) };
  }
  /* 일기에 첨부한 사진 목록 (base64 데이터 · 암호화 백업 JSON에도 그대로 포함) */
  function normalizePhotos(arr) {
    if (!Array.isArray(arr)) return [];
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var p = arr[i];
      if (!p || typeof p !== 'object') continue;
      if (typeof p.data !== 'string' || !p.data) continue;
      out.push({
        id: str(p.id) || ('photo-' + (i + 1)),
        mime: typeof p.mime === 'string' && p.mime ? p.mime : 'image/jpeg',
        data: String(p.data),
        w: (typeof p.w === 'number' ? p.w : parseInt(p.w, 10) || 0),
        h: (typeof p.h === 'number' ? p.h : parseInt(p.h, 10) || 0)
      });
    }
    return out;
  }
  function normalizeDiary(r, i) {
    r = r || {};
    var areas = Array.isArray(r.areas) ? r.areas : [r.area_c0 || '', r.area_c1 || '', r.area_c2 || ''];
    var id = r.id != null ? String(r.id) : 'diary-' + (i + 1);
    var content1 = (r.content1 != null) ? r.content1 : (r.content != null ? r.content : '');
    return {
      id: id,
      legacyId: (r.legacyId != null) ? r.legacyId : (typeof r.id === 'number' ? r.id : null),
      date: validDateStr(r.date) ? r.date : '1970-01-01',
      title: str(r.title),
      weather: str(r.weather),
      feel: str(r.feel),
      feelEmoji: str(r.feelEmoji != null ? r.feelEmoji : r.feel_emoji).trim(),
      wakeup: normClock(r.wakeup),
      sleep: normClock(r.sleep),
      content: str(content1),
      contentRtfText: str(r.content != null ? r.content : content1),
      areas: [str(areas[0]), str(areas[1]), str(areas[2])],
      photos: normalizePhotos(r.photos),
      contentHtml: sanitizeRichHtml(r.contentHtml || ''),
      audios: normalizeAudios(r.audios),
      location: normalizeLocation(r.location),
      tags: normalizeTags(r.tags),
      back: normalizeBack(r.back),
      backColor: (typeof r.backColor === 'number') ? r.backColor : 16777215,
      hasRtf: !!r.hasRtf
    };
  }
  function normalizeEssay(r, i) {
    r = r || {};
    var c = (r.content1 != null) ? r.content1 : (r.content != null ? r.content : (r.essay != null ? r.essay : ''));
    return {
      id: r.id != null ? String(r.id) : 'essay-' + (i + 1),
      legacyId: (r.legacyId != null) ? r.legacyId : (typeof r.id === 'number' ? r.id : null),
      title: str(r.title), date: validDateStr(r.date) ? r.date : '1970-01-01',
      kind: r.kind === 'memo' ? 'memo' : 'essay',
      folderId: str(r.folderId != null ? r.folderId : r.folder_id).trim(),
      content: str(c), contentHtml: sanitizeRichHtml(r.contentHtml || ''), audios: normalizeAudios(r.audios),
      location: normalizeLocation(r.location), tags: normalizeTags(r.tags),
      back: normalizeBack(r.back),
      backColor: (typeof r.backcolor === 'number') ? r.backcolor : ((typeof r.backColor === 'number') ? r.backColor : 16777215),
      hasRtf: !!r.hasRtf
    };
  }
  function normalizeLetter(r, i) {
    r = r || {};
    var c = (r.content1 != null) ? r.content1 : (r.content != null ? r.content : '');
    return {
      id: r.id != null ? String(r.id) : 'letter-' + (i + 1),
      legacyId: (r.legacyId != null) ? r.legacyId : (typeof r.id === 'number' ? r.id : null),
      title: str(r.title), date: validDateStr(r.date) ? r.date : '1970-01-01', to: str(r.to),
      folderId: str(r.folderId != null ? r.folderId : r.folder_id).trim(),
      content: str(c), contentHtml: sanitizeRichHtml(r.contentHtml || ''), audios: normalizeAudios(r.audios),
      location: normalizeLocation(r.location), tags: normalizeTags(r.tags),
      back: normalizeBack(r.back),
      backColor: (typeof r.backcolor === 'number') ? r.backcolor : ((typeof r.backColor === 'number') ? r.backColor : 16777215),
      hasRtf: !!r.hasRtf
    };
  }
  function normalizeGoal(r, i) {
    r = r || {};
    var cat = r.category === 'long' || r.category === 'quarter' ? r.category : 'year';
    var items = [];
    if (Array.isArray(r.items)) {
      for (var k = 0; k < r.items.length; k++) {
        var it = r.items[k];
        if (it && typeof it === 'object') {
          var text = str(it.text != null ? it.text : it.title).trim().slice(0, 120);
          if (!text) continue;
          items.push({ id: str(it.id) || ('gi-' + (k + 1)), text: text, done: !!it.done });
        } else if (typeof it === 'string' && it.trim()) {
          items.push({ id: 'gi-' + (k + 1), text: it.trim().slice(0, 120), done: false });
        }
      }
    }
    return {
      id: r.id != null ? String(r.id) : 'goal-' + (i + 1),
      title: str(r.title).trim().slice(0, 80),
      category: cat, period: str(r.period).trim().slice(0, 40), desc: str(r.desc),
      items: items, createdAt: str(r.createdAt), updatedAt: str(r.updatedAt)
    };
  }
  function normalizeMonthlyPlan(r, i) {
    r = r || {};
    var month = /^\d{4}-\d{2}$/.test(str(r.month)) ? str(r.month) : '1970-01';
    return {
      id: r.id != null ? String(r.id) : 'plan-' + (i + 1),
      month: month, text: str(r.text != null ? r.text : r.title).trim().slice(0, 120),
      done: !!r.done, carriedFrom: str(r.carriedFrom), createdAt: str(r.createdAt)
    };
  }
  function normalizeDday(r, i) {
    r = r || {};
    return {
      id: r.id != null ? String(r.id) : 'dday-' + (i + 1),
      title: str(r.title).trim().slice(0, 80),
      date: validDateStr(r.date) ? r.date : '1970-01-01',
      desc: str(r.desc), createdAt: str(r.createdAt)
    };
  }
  function normalizeMemoFolders(arr) {
    if (!Array.isArray(arr)) return [];
    var out = [], seen = {};
    for (var i = 0; i < arr.length; i++) {
      var f = arr[i];
      if (!f || typeof f !== 'object') continue;
      var id = str(f.id != null ? f.id : f.folderId).trim();
      var name = str(f.name).trim().slice(0, 30);
      if (!name) continue;
      if (!id) id = 'folder-' + (i + 1);
      if (seen[id]) continue;
      seen[id] = true;
      out.push({ id: id, name: name });
    }
    return out;
  }
  function normMMDD(v) {
    var m = /^(\d{1,2})-(\d{1,2})$/.exec(str(v).trim());
    if (!m) return '01-01';
    return pad2(Math.min(12, Math.max(1, +m[1]))) + '-' + pad2(Math.min(31, Math.max(1, +m[2])));
  }
  function normalizeSchedule(r, i) {
    r = r || {};
    /* v1.3.8: 저장은 MM-DD(매년 같은 날 매칭 — 레거시 .mdw 호환). YYYY-MM-DD로 들어오면 월·일만 남기고 연도는 year에 보존 */
    var rawDate = str(r.date).trim();
    var dateMMDD = normMMDD(rawDate);
    var year = null;
    var fm = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(rawDate);
    if (fm) { year = parseInt(fm[1], 10); dateMMDD = pad2(+fm[2]) + '-' + pad2(+fm[3]); }
    var yv = (r.year != null && r.year !== '') ? parseInt(r.year, 10) : NaN;
    if (isFinite(yv) && yv >= 1900 && yv <= 2999) year = yv;
    return {
      id: r.id != null ? String(r.id) : 'schedule-' + (i + 1),
      legacyId: (r.legacyId != null) ? r.legacyId : (typeof r.id === 'number' ? r.id : null),
      date: dateMMDD, year: year, title: str(r.title), flag: typeof r.flag === 'number' ? r.flag : 0,
      section: str(r.section), content: str(r.content)
    };
  }
  function normalizeMemorial(r, i) {
    r = r || {};
    var rawDate = str(r.date).trim();
    var dateMMDD = normMMDD(rawDate);
    var repeatYearly = r.repeatYearly !== false; /* 옛 기록·기본값은 매년 반복(true) */
    var year = null;
    var fm = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(rawDate);
    if (fm) { year = parseInt(fm[1], 10); dateMMDD = pad2(+fm[2]) + '-' + pad2(+fm[3]); }
    var yv = (r.year != null && r.year !== '') ? parseInt(r.year, 10) : NaN;
    if (isFinite(yv) && yv >= 1900 && yv <= 2999) year = yv;
    if (!repeatYearly && year == null) repeatYearly = true; /* 연도가 없으면 사라지지 않도록 매년 반복으로 안전 처리 */
    return {
      id: r.id != null ? String(r.id) : 'memorial-' + (i + 1),
      legacyId: (r.legacyId != null) ? r.legacyId : (typeof r.id === 'number' ? r.id : null),
      title: str(r.title), date: dateMMDD, flag: typeof r.flag === 'number' ? r.flag : 0,
      desc: str(r.desc), alarm: typeof r.alarm === 'number' ? r.alarm : 0,
      holiday: typeof r.holiday === 'number' ? r.holiday : 0,
      section: typeof r.section === 'number' ? r.section : 0, etc: str(r.etc),
      repeatYearly: repeatYearly, year: repeatYearly ? null : year
    };
  }
  function cleanStringList(arr) {
    if (!Array.isArray(arr)) return [];
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      if (typeof arr[i] === 'string' && arr[i].trim()) out.push(arr[i].trim());
    }
    return out;
  }
  function normalizeData(raw) {
    raw = raw || {};
    if (!raw || typeof raw !== 'object') throw new Error('withme_data.json 형식이 아닙니다.');
    if (!Array.isArray(raw.diaries) && !Array.isArray(raw.essays) && !Array.isArray(raw.letters) && !Array.isArray(raw.schedules) && !Array.isArray(raw.memorials)) {
      throw new Error('withme_data.json 형식이 아닙니다. (diaries 등 데이터 목록이 없습니다)');
    }
    var legacy = raw.legacy && typeof raw.legacy === 'object' ? raw.legacy : {};
    return {
      format: 'withme-data', version: 2,
      updatedAt: raw.updatedAt || new Date().toISOString(),
      sample: !!raw.sample,
      source: raw.source || null,
      diaries: (Array.isArray(raw.diaries) ? raw.diaries : []).map(normalizeDiary),
      moods: cleanStringList(raw.moods),
      weathers: cleanStringList(raw.weathers),
      schedules: (Array.isArray(raw.schedules) ? raw.schedules : []).map(normalizeSchedule),
      memorials: (Array.isArray(raw.memorials) ? raw.memorials : []).map(normalizeMemorial),
      essays: (Array.isArray(raw.essays) ? raw.essays : []).map(normalizeEssay),
      letters: (Array.isArray(raw.letters) ? raw.letters : []).map(normalizeLetter),
      memoFolders: normalizeMemoFolders(raw.memoFolders || raw.memo_folders),
      goals: (Array.isArray(raw.goals) ? raw.goals : []).map(normalizeGoal),
      monthlyPlans: (Array.isArray(raw.monthlyPlans) ? raw.monthlyPlans : []).map(normalizeMonthlyPlan),
      ddays: (Array.isArray(raw.ddays) ? raw.ddays : []).map(normalizeDday),
      quotes: normalizeQuotes(raw.quotes, Object.prototype.hasOwnProperty.call(raw, 'quotes')),
      freeCards: normalizeFreeCards(raw.freeCards),
      legacy: {
        info: (legacy.info && typeof legacy.info === 'object') ? legacy.info : {},
        option: (legacy.option && typeof legacy.option === 'object') ? legacy.option : {},
        searches: cleanStringList(legacy.searches),
        user: (legacy.user && typeof legacy.user === 'object') ? legacy.user : {},
        redacted: Array.isArray(legacy.redacted) ? legacy.redacted : []
      },
      rawTables: (raw.rawTables && typeof raw.rawTables === 'object') ? raw.rawTables : {}
    };
  }
  function serializeRichExtras(x, o) {
    if (x.contentHtml) o.contentHtml = x.contentHtml;
    if (x.audios && x.audios.length) o.audios = x.audios.map(function (a) { return { id: a.id, mime: a.mime, data: a.data, dur: a.dur || 0, name: a.name || '' }; });
    if (x.location) o.location = { lat: x.location.lat, lng: x.location.lng, label: x.location.label };
    if (x.tags && x.tags.length) o.tags = x.tags.slice();
    return o;
  }
  function serializeData() {
    var d = state.data;
    var out = {
      format: 'withme-data', version: 2, appVersion: APP_VERSION, exportedAt: new Date().toISOString(), exportedBy: 'withme-pwa',
      source: d.source || null,
      diaries: d.diaries.map(function (x) {
        return serializeRichExtras(x, {
          id: x.legacyId != null ? x.legacyId : x.id, date: x.date, title: x.title, weather: x.weather, feel: x.feel,
          feelEmoji: x.feelEmoji || '',
          wakeup: x.wakeup, sleep: x.sleep, content1: x.content, content: x.contentRtfText || x.content, hasRtf: !!x.hasRtf,
          area_c0: x.areas[0] || '', area_c1: x.areas[1] || '', area_c2: x.areas[2] || '',
          photos: (x.photos || []).map(function (p) { return { id: p.id, mime: p.mime, data: p.data, w: p.w || 0, h: p.h || 0 }; }),
          back: x.back || null, backColor: x.backColor
        });
      }),
      moods: d.moods.slice(), weathers: d.weathers.slice(),
      schedules: d.schedules.map(function (x) {
        return { id: x.legacyId != null ? x.legacyId : x.id, date: x.date, year: (x.year != null ? x.year : null), title: x.title, flag: x.flag, section: x.section, content: x.content };
      }),
      memorials: d.memorials.map(function (x) {
        return { id: x.legacyId != null ? x.legacyId : x.id, title: x.title, date: x.date, flag: x.flag, desc: x.desc, alarm: x.alarm, holiday: x.holiday, section: x.section, etc: x.etc,
          repeatYearly: x.repeatYearly !== false, year: x.repeatYearly === false ? (x.year != null ? x.year : null) : null };
      }),
      essays: d.essays.map(function (x) {
        var o = serializeRichExtras(x, { id: x.legacyId != null ? x.legacyId : x.id, title: x.title, date: x.date, content1: x.content, essay: x.content, hasRtf: !!x.hasRtf, back: x.back || null, backcolor: x.backColor });
        if (x.kind === 'memo') o.kind = 'memo';
        if (x.folderId) o.folderId = x.folderId;
        return o;
      }),
      letters: d.letters.map(function (x) {
        var o = serializeRichExtras(x, { id: x.legacyId != null ? x.legacyId : x.id, title: x.title, date: x.date, to: x.to, content1: x.content, content: x.content, hasRtf: !!x.hasRtf, back: x.back || null, backcolor: x.backColor });
        if (x.folderId) o.folderId = x.folderId;
        return o;
      }),
      memoFolders: (d.memoFolders || []).map(function (f) { return { id: f.id, name: f.name }; }),
      legacy: d.legacy || {}, rawTables: d.rawTables || {}
    };
    out.goals = (d.goals || []).map(function (g) {
      return { id: g.id, title: g.title, category: g.category, period: g.period, desc: g.desc, createdAt: g.createdAt, updatedAt: g.updatedAt,
        items: (g.items || []).map(function (it) { return { id: it.id, text: it.text, done: !!it.done }; }) };
    });
    out.monthlyPlans = (d.monthlyPlans || []).map(function (pl) {
      return { id: pl.id, month: pl.month, text: pl.text, done: !!pl.done, carriedFrom: pl.carriedFrom || '', createdAt: pl.createdAt };
    });
    out.ddays = (d.ddays || []).map(function (x) { return { id: x.id, title: x.title, date: x.date, desc: x.desc, createdAt: x.createdAt }; });
    out.quotes = (d.quotes || []).map(function (q) { return { id: q.id, text: q.text, author: q.author || '' }; });
    out.freeCards = (d.freeCards || defaultFreeCards()).map(function (c) {
      return { id: c.id, title: c.title, items: (c.items || []).map(function (it) { return { id: it.id, text: it.text }; }) };
    });
    return out;
  }
  function hasAnyData() {
    var d = state.data;
    return !!(d && (d.diaries.length || d.essays.length || d.letters.length || d.schedules.length || d.memorials.length ||
      (d.goals && d.goals.length) || (d.monthlyPlans && d.monthlyPlans.length) || (d.ddays && d.ddays.length)));
  }
  function resetUiAfterDataChange() {
    state.ui.home.memoryId = null;
    state.ui.diary.selectedId = null; state.ui.diary.mode = 'none'; state.ui.diary.draft = null; state.ui.diary.query = '';
    state.ui.diary.calDate = null; state.ui.diary.weekAnchor = null; state.ui.diary.editorOpen = false; state.ui.diary.listMode = 'month'; state.ui.diary.labelEdit = false;
    state.ui.diary.returnFrom = null; state.ui.diary.lastReadId = null;
    state.ui.essay.selectedType = null; state.ui.essay.selectedId = null; state.ui.essay.mode = 'none'; state.ui.essay.draft = null; state.ui.essay.query = ''; state.ui.essay.filter = 'all';
    state.ui.letter.selectedId = null; state.ui.letter.mode = 'none'; state.ui.letter.draft = null; state.ui.letter.query = '';
    state.ui.schedule.tab = 'goals'; state.ui.schedule.eventFilter = 'all'; state.ui.schedule.planMonth = null;
    state.ui.schedule.selectedType = null; state.ui.schedule.selectedId = null; state.ui.schedule.mode = 'none'; state.ui.schedule.draft = null;
    state.ui.rich = { history: [], hi: -1, lastRange: null, kind: '' };
    state.ui.rec = { state: 'idle', elapsed: 0, startedAt: 0 };
    state.ui.lightbox = null;
    state.ui.home.month = todayISO().slice(0, 7);
    state.ui.diary.month = todayISO().slice(0, 7);
    state.ui.diary.daySheet = null; state.ui.diary.fromHome = false; state.ui.diary.scrollToDate = ''; state.ui.diary.listYear = null;
    state.ui.home.quoteIdx = null; state.ui.home.freeIdx = { free1: 0, free2: 0 }; state.ui.home.cardEdit = null;
    state.ui.recent = { open: false, items: [] };
    state.ui.search = { open: false, query: '', tag: '', mood: '', hasPhoto: false, hasAudio: false, hasLoc: false, kind: '', year: '' };
    state.ui.scrollPos = {}; state.ui.lastScroller = null;
  }

  var saveChain = Promise.resolve();
  function isQuotaError(err) {
    if (!err) return false;
    var name = String(err.name || '');
    var msg = String(err.message || '');
    return name === 'QuotaExceededError' || name === 'NS_ERROR_DOM_QUOTA_REACHED' || err.code === 22 || err.code === 1014 || /quota|용량|공간/i.test(msg);
  }
  function saveData() {
    state.data.updatedAt = new Date().toISOString();
    state.ui.lastSavedAt = state.data.updatedAt;
    saveChain = saveChain.then(function () {
      return idbPut('withme-data', state.data).catch(function (err) {
        if (isQuotaError(err)) toast('저장 용량이 부족해 저장하지 못했어요. 사진 수를 줄이거나 기기의 저장 공간을 확인해 주세요.', 'error');
        else toast('저장에 실패했어요: ' + (err && err.message ? err.message : '저장소 오류'), 'error');
      });
    });
    updateSyncBadge();
    scheduleAutoUpload();
    return saveChain;
  }
  function saveBackup(reason) {
    if (!state.data || !hasAnyData()) return Promise.resolve();
    var pack = { savedAt: new Date().toISOString(), reason: reason || '', data: state.data };
    state.settings.lastBackupAt = pack.savedAt;
    saveSettings();
    return idbPut('backup-latest', pack).catch(function () { /* 백업 실패는 치명적이지 않음 */ });
  }

  /* ---------------------------------------------------------------------
   * 5. 파생 인덱스
   * ------------------------------------------------------------------- */
  function diaryMapByDate() {
    var map = {};
    state.data.diaries.forEach(function (d) { (map[d.date] = map[d.date] || []).push(d); });
    return map;
  }
  function diariesOnDate(date) {
    return state.data.diaries.filter(function (d) { return d.date === date; });
  }
  function findDiary(id) {
    for (var i = 0; i < state.data.diaries.length; i++) if (state.data.diaries[i].id === id) return state.data.diaries[i];
    return null;
  }
  function findEssay(id) {
    for (var i = 0; i < state.data.essays.length; i++) if (state.data.essays[i].id === id) return state.data.essays[i];
    return null;
  }
  function findLetter(id) {
    for (var i = 0; i < state.data.letters.length; i++) if (state.data.letters[i].id === id) return state.data.letters[i];
    return null;
  }
  function findSchedule(id) {
    for (var i = 0; i < state.data.schedules.length; i++) if (state.data.schedules[i].id === id) return state.data.schedules[i];
    return null;
  }
  function findMemorial(id) {
    for (var i = 0; i < state.data.memorials.length; i++) if (state.data.memorials[i].id === id) return state.data.memorials[i];
    return null;
  }
  function eventsOnMMDD(mmdd) {
    var out = [];
    state.data.schedules.forEach(function (s) { if (s.date === mmdd) out.push({ type: 'schedule', id: s.id, title: s.title }); });
    state.data.memorials.forEach(function (m) { if (m.date === mmdd) out.push({ type: 'memorial', id: m.id, title: m.title }); });
    return out;
  }
  /* 날짜(YYYY-MM-DD) 기준 이벤트: 내장 공휴일 + 개인 기념일(이름 중복은 숨김) + 개인 일정(데이터는 그대로 보존) */
  function dayEvents(iso) {
    var mmdd = iso.slice(5);
    var out = [];
    var hname = holidayOn(iso);
    var hnames = hname ? [hname] : [];
    if (hname) out.push({ type: 'holiday', name: hname, title: hname, substitute: hname.indexOf('대체공휴일') === 0 });
    state.data.memorials.forEach(function (m) {
      if (!memorialMatchesDate(m, iso)) return;
      if (personalMatchesHoliday(m.title, hnames)) return; /* 같은 날 같은 이름이면 공휴일 배지 하나로만 표시 */
      out.push({ type: 'memorial', id: m.id, title: m.title });
    });
    state.data.schedules.forEach(function (s) { if (s.date === mmdd) out.push({ type: 'schedule', id: s.id, title: s.title }); });
    return out;
  }
  function monthEventsFor(year, month) {
    var out = [];
    holidaysInMonth(year, month).forEach(function (h) { out.push({ type: 'holiday', title: h.name, date: h.date }); });
    state.data.memorials.forEach(function (m) {
      if (m.repeatYearly === false && m.year != null && m.year !== year) return;
      if (+m.date.slice(0, 2) !== month) return;
      if (personalMatchesHoliday(m.title, holidayNamesInMonthDay(year, m.date))) return;
      out.push({ type: 'memorial', title: m.title, date: year + '-' + m.date });
    });
    state.data.schedules.forEach(function (s) {
      if (+s.date.slice(0, 2) === month) out.push({ type: 'schedule', title: s.title, date: year + '-' + s.date });
    });
    return out;
  }
  /* 기분 달력 이모티콘: 저장된 이모티콘이 있으면 그것, 없으면 기분 텍스트 키워드 자동 매칭, 안 잡히면 ❓ */
  function diaryFeelEmoji(d) {
    if (!d) return '';
    var saved = str(d.feelEmoji).trim();
    if (saved) return saved;
    var text = str(d.feel).trim();
    if (!text) return FEEL_UNKNOWN_EMOJI;
    for (var i = 0; i < FEEL_KEYWORD_RULES.length; i++) {
      var words = FEEL_KEYWORD_RULES[i].words;
      for (var j = 0; j < words.length; j++) {
        if (text.indexOf(words[j]) >= 0) return FEEL_KEYWORD_RULES[i].e;
      }
    }
    return FEEL_UNKNOWN_EMOJI;
  }
  function feelEmojiLabel(emoji) {
    for (var i = 0; i < FEEL_EMOJIS.length; i++) if (FEEL_EMOJIS[i].e === emoji) return FEEL_EMOJIS[i].label;
    return '';
  }
  function eventItems() {
    var today = todayISO();
    var out = [];
    state.data.schedules.forEach(function (s) { out.push({ type: 'schedule', id: s.id, item: s, days: daysUntilMMDD(s.date, today) }); });
    state.data.memorials.forEach(function (m) { out.push({ type: 'memorial', id: m.id, item: m, days: daysUntilMemorial(m, today) }); });
    return out;
  }
  function plainOf(x) {
    if (!x) return '';
    if (x.contentHtml) { var p = richToPlain(x.contentHtml); if (p) return p; }
    return str(x.content);
  }
  function diaryDisplayTitle(d) {
    if (d.title && d.title.trim()) return d.title.trim();
    var f = firstLine(plainOf(d));
    return f || '제목 없는 일기';
  }
  function essayDisplayTitle(e) {
    if (e.title && e.title.trim()) return e.title.trim();
    var f = firstLine(plainOf(e));
    return f || '제목 없는 메모';
  }
  function letterDisplayTitle(l) {
    if (l.title && l.title.trim()) return l.title.trim();
    var f = firstLine(plainOf(l));
    return f || '제목 없는 편지';
  }
  function itemSearchText(x) {
    return [str(x.title), str(x.content), richToPlain(x.contentHtml || ''), str(x.weather), str(x.feel), str(x.feelEmoji || ''),
      str(x.date), str(x.to), tagsSearchText(x.tags), x.location ? str(x.location.label) : ''].join(' ').toLowerCase();
  }
  function yearRange() {
    var cur = new Date().getFullYear();
    var min = cur - 1, max = cur + 1;
    state.data.diaries.forEach(function (d) {
      var y = parseInt(d.date.slice(0, 4), 10);
      if (y) { if (y < min) min = y; if (y > max) max = y; }
    });
    if (min > 2011) min = 2011;
    return { min: min, max: max };
  }

  /* ---------------------------------------------------------------------
   * 5-b. v1.3 파생 — 목표 진행률 · 월계획 · 디데이 · 오늘 이벤트 · 기분 통계 · 사진(글 안 포함)
   * ------------------------------------------------------------------- */
  function goalProgress(g) {
    var items = (g && g.items) || [];
    var done = 0;
    for (var i = 0; i < items.length; i++) if (items[i].done) done += 1;
    var total = items.length;
    return { done: done, total: total, pct: total ? Math.round(done * 100 / total) : 0 };
  }
  function goalCategoryLabel(c) {
    for (var i = 0; i < GOAL_CATEGORIES.length; i++) if (GOAL_CATEGORIES[i][0] === c) return GOAL_CATEGORIES[i][1];
    return '연간';
  }
  function monthPlans(month) {
    var m = month || todayISO().slice(0, 7);
    return (state.data.monthlyPlans || []).filter(function (p) { return p.month === m; });
  }
  function monthPlanProgress(month) {
    var list = monthPlans(month), done = 0;
    for (var i = 0; i < list.length; i++) if (list[i].done) done += 1;
    return { done: done, total: list.length, pct: list.length ? Math.round(done * 100 / list.length) : 0 };
  }
  function ddayDaysFromDate(iso) {
    return daysBetween(todayISO(), iso);
  }
  /* 디데이 모음: 별도 디데이(전체 날짜) + 매년 반복 일정·기념일·공휴일(다음 도래일) */
  function allDdayItems() {
    var today = todayISO();
    var out = [];
    (state.data.ddays || []).forEach(function (d) {
      out.push({ type: 'dday', id: d.id, title: d.title || '(제목 없음)', days: ddayDaysFromDate(d.date), dateLabel: fmtKoDateShort(d.date) });
    });
    (state.data.schedules || []).forEach(function (s) {
      var nIso = scheduleNextIso(s, today);
      out.push({ type: 'schedule', id: s.id, title: s.title || '(제목 없음)', days: daysUntilMMDD(s.date, today), dateLabel: nIso ? fmtKoDateShort(nIso) : fmtMMDD(s.date) });
    });
    (state.data.memorials || []).forEach(function (m) {
      out.push({ type: 'memorial', id: m.id, title: m.title || '(제목 없음)', days: daysUntilMemorial(m, today), dateLabel: memorialDateLabel(m) });
    });
    if (holidaysEnabled()) {
      Object.keys(KR_HOLIDAYS).forEach(function (iso) {
        if (iso < today) return;
        out.push({ type: 'holiday', id: iso, title: KR_HOLIDAYS[iso], days: daysBetween(today, iso), dateLabel: fmtKoDateShort(iso) });
      });
    }
    out.sort(function (a, b) {
      var da = a.days == null ? 99999 : a.days, db = b.days == null ? 99999 : b.days;
      if (da !== db) return da - db;
      return String(a.title) < String(b.title) ? -1 : 1;
    });
    return out;
  }
  function imminentDdays(n) {
    var max = n || 3;
    var today = todayISO();
    return allDdayItems().filter(function (it) { return it.days != null && it.days >= 0; }).slice(0, max);
  }
  function feelStatsFor(scope, monthStr) {
    var list = state.data.diaries.filter(function (d) {
      if (scope === 'month') return d.date.slice(0, 7) === (monthStr || todayISO().slice(0, 7));
      return true;
    });
    var counts = {}, order = [];
    var monthCounts = {};
    list.forEach(function (d) {
      var em = diaryFeelEmoji(d);
      if (!counts[em]) { counts[em] = 0; order.push(em); }
      counts[em] += 1;
      var mk = d.date.slice(0, 7);
      if (!monthCounts[mk]) monthCounts[mk] = {};
      monthCounts[mk][em] = (monthCounts[mk][em] || 0) + 1;
    });
    var total = list.length;
    var rows = order.map(function (em) {
      return { emoji: em, label: feelEmojiLabel(em) || (em === FEEL_UNKNOWN_EMOJI ? '기록 없음·기타' : '직접 고른 기분'),
        count: counts[em], pct: total ? Math.round(counts[em] * 1000 / total) / 10 : 0 };
    });
    rows.sort(function (a, b) { return b.count - a.count || (a.emoji < b.emoji ? -1 : 1); });
    var monthKeys = Object.keys(monthCounts).sort().reverse();
    var months = monthKeys.map(function (mk) {
      var ems = Object.keys(monthCounts[mk]);
      ems.sort(function (a, b) { return monthCounts[mk][b] - monthCounts[mk][a]; });
      var mt = 0; ems.forEach(function (e) { mt += monthCounts[mk][e]; });
      return { month: mk, total: mt, top: ems[0] || '', topCount: ems[0] ? monthCounts[mk][ems[0]] : 0, counts: ems.map(function (e) { return { emoji: e, count: monthCounts[mk][e] }; }) };
    });
    return { scope: scope, month: monthStr || todayISO().slice(0, 7), total: total, rows: rows, months: months };
  }
  /* 글 안 사진(data:image) + 일반 사진 배열 = 사진 탭·라이트박스에서 함께 보기 */
  function inlinePhotosFromHtml(html) {
    var out = [];
    var src = String(html || '');
    var re = /<img\b[^>]*>/gi, m, idx = 0;
    while ((m = re.exec(src))) {
      var attrs = richParseAttrs(m[0].replace(/^<img/i, '').replace(/>$/, ''));
      var s2 = richSafeImgSrc(attrs.src);
      if (!s2) continue;
      var mm = /^data:([^;]+);base64,([\s\S]+)$/.exec(s2);
      if (!mm) continue;
      idx += 1;
      out.push({ id: str(attrs['data-photo-id']) || ('inline-' + idx), mime: mm[1], data: mm[2].replace(/\s+/g, ''), w: 0, h: 0, inline: true });
    }
    return out;
  }
  function diaryAllPhotos(d) {
    if (!d) return [];
    var list = (d.photos || []).slice();
    var seen = {};
    list.forEach(function (p) { seen[p.id] = true; });
    inlinePhotosFromHtml(d.contentHtml).forEach(function (p) { if (!seen[p.id]) { seen[p.id] = true; list.push(p); } });
    return list;
  }
  /* 읽기용 리치 HTML: 글 안 녹음 자리를 실제 <audio> 플레이어로 바꿔 표시 */
  function audioPlayHtml(record, audioId) {
    var list = (record && record.audios) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === audioId) {
        return '<span class="rt-audio-play" data-audio-id="' + esc(audioId) + '">🎙 <audio controls preload="metadata" src="data:' + esc(list[i].mime || 'audio/webm') + ';base64,' + list[i].data + '"></audio>' +
          (list[i].dur ? '<small>' + esc(fmtDuration(list[i].dur)) + '</small>' : '') + '</span>';
      }
    }
    return '<span class="rt-audio-missing">🎙 녹음(없음)</span>';
  }
  function renderRichHtml(html, record) {
    var clean = sanitizeRichHtml(html);
    return clean.replace(/<span class="rt-audio" data-audio-id="([^"]+)"[^>]*>[\s\S]*?<\/span>/g, function (all, aid) {
      return audioPlayHtml(record, aid);
    });
  }

  /* ---------------------------------------------------------------------
   * 6. 토스트 · 모달
   * ------------------------------------------------------------------- */
  var toolToastEl = null;
  function dismissToolToast() {
    if (toolToastEl && toolToastEl.parentNode) toolToastEl.parentNode.removeChild(toolToastEl);
    toolToastEl = null;
  }
  /* v1.3.13: 키보드·손가락에 가리지 않게 토스트를 위쪽에 띄우는 경우 —
     툴바 버튼 이름 토스트(kind='tool') · 글쓰기 화면(에디터가 떠 있을 때) · 모바일 키보드가 올라왔을 때(visualViewport). */
  function toastUsesTop(kind) {
    if (kind === 'tool') return true;
    try {
      if (document.getElementById('rt-editor')) return true;
      var vv = window.visualViewport;
      if (vv && window.innerHeight && vv.height > 0 && vv.height < window.innerHeight * 0.82) return true;
    } catch (e) { /* noop */ }
    return false;
  }
  /* 위쪽 토스트의 세로 위치(px) — .rt-toolbar(고정 서식 툴바) 바로 아래, 없으면 상단 78~88px */
  function toastTopPx() {
    var base = 78;
    try {
      var tb = document.getElementById('rt-toolbar');
      if (tb && typeof tb.getBoundingClientRect === 'function') {
        var r = tb.getBoundingClientRect();
        if (r && r.height > 0 && r.bottom > 0) return Math.max(64, Math.round(r.bottom + 28));
      }
      var vv = window.visualViewport;
      if (vv && window.innerHeight && vv.height > 0 && vv.height < window.innerHeight * 0.82) return 88;
    } catch (e) { /* noop */ }
    return base;
  }
  function toast(msg, kind, opts) {
    var root = document.getElementById('toast-root');
    if (!root) return;
    opts = opts || {};
    var isTool = kind === 'tool';
    /* v1.3.12: 툴바 버튼 이름 토스트는 짧게(약 1.1초) — 기능이 자기 토스트를 띄우면 이름 토스트는 바로 치운다 */
    if (!isTool) dismissToolToast();
    /* v1.3.13: 편집 중·키보드·툴바 이름 토스트는 화면 위쪽에 (키보드에 가리지 않게) */
    var topMode = !!opts.top || toastUsesTop(kind);
    try {
      if (root.classList) { if (topMode) root.classList.add('toast-root--top'); else root.classList.remove('toast-root--top'); }
      if (root.style) root.style.top = topMode ? (toastTopPx() + 'px') : '';
    } catch (eTop) { /* noop */ }
    var el = document.createElement('div');
    el.className = 'toast' + (kind === 'error' ? ' toast-error' : '') + (isTool ? ' toast-tool' : '') + (topMode ? ' toast-top' : '');
    el.textContent = msg;
    root.appendChild(el);
    if (isTool) { dismissToolToast(); toolToastEl = el; }
    var dur = (typeof opts.duration === 'number' && opts.duration > 0) ? opts.duration : 2600;
    setTimeout(function () { if (el.classList) el.classList.add('is-out'); }, dur);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); if (toolToastEl === el) toolToastEl = null; }, dur + 400);
  }
  function openModal(opts) {
    return new Promise(function (resolve) {
      state.ui.modal = {
        title: opts.title || '',
        body: opts.body || '',
        input: opts.input || null,
        wide: !!opts.wide,
        kind: opts.kind || '',
        needConfirm: !!opts.needConfirm,
        focusId: opts.focusId || '',
        buttons: opts.buttons || [{ label: '확인', value: 'ok', kind: 'primary' }],
        resolve: resolve
      };
      renderModal();
      var fid = opts.focusId || (opts.input ? 'modal-text-input' : '');
      if (fid) {
        setTimeout(function () {
          var inp = document.getElementById(fid);
          if (inp) { try { inp.focus(); if (inp.select && opts.input) inp.select(); } catch (e) { /* noop */ } }
        }, 40);
      }
    });
  }
  function renderModal() {
    var root = document.getElementById('modal-root');
    if (!root) return '';
    var m = state.ui.modal;
    if (!m) { root.innerHTML = ''; return ''; }
    root.innerHTML =
      '<div class="modal-overlay" data-action="modal-overlay">' +
        '<div class="modal-card' + (m.wide ? ' modal-wide' : '') + '" role="dialog" aria-modal="true">' +
          '<h2 class="modal-title">' + esc(m.title) + '</h2>' +
          '<div class="modal-body" data-scroll-key="modal-body">' + m.body +
            (m.input ? '<div class="modal-input-row"><input id="modal-text-input" class="input" type="text" maxlength="' + esc(m.input.maxLength || 40) + '" value="' + esc(m.input.value || '') + '" placeholder="' + esc(m.input.placeholder || '') + '" autocomplete="off" aria-label="' + esc(m.title) + '"></div>' : '') +
          '</div>' +
          '<div class="modal-actions">' +
            m.buttons.map(function (b) {
              var cls = b.kind === 'primary' ? 'btn-primary' : (b.kind === 'danger' ? 'btn-danger' : '');
              return '<button type="button" class="btn ' + cls + '" data-action="modal-btn" data-value="' + esc(b.value) + '">' + esc(b.label) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>';
    return root.innerHTML;
  }
  function resolveModal(value, fromPop) {
    var m = state.ui.modal;
    state.ui.modal = null;
    renderModal();
    if (m && typeof m.resolve === 'function') m.resolve(value);
  }
  function confirmDialog(title, text, okLabel, danger) {
    return openModal({
      title: title,
      body: '<p>' + esc(text) + '</p>',
      buttons: [
        { label: '취소', value: 'cancel' },
        { label: okLabel || '확인', value: 'ok', kind: danger ? 'danger' : 'primary' }
      ]
    }).then(function (v) { return v === 'ok'; });
  }

  /* ---------------------------------------------------------------------
   * 7. SHA-256 (crypto.subtle 우선, 비보안 컨텍스트용 순수 JS 폴백)
   * ------------------------------------------------------------------- */
  function sha256HexFallback(text) {
    /* UTF-8 바이트열로 바꿔서 처리 (한글 비밀번호도 지원) */
    var ascii;
    try { ascii = unescape(encodeURIComponent(String(text))); } catch (e) { ascii = String(text); }
    function rightRotate(v, amt) { return (v >>> amt) | (v << (32 - amt)); }
    var maxWord = Math.pow(2, 32), result = '', words = [], asciiBitLength = ascii.length * 8;
    var hash = [], k = [], primeCounter = 0, isComposite = {};
    for (var candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (var i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    hash.length = 8;   /* 초기 해시값은 앞 8개만 사용 (나머지는 버림) */
    ascii += '\x80';
    while (ascii.length % 64 - 56) ascii += '\x00';
    for (i = 0; i < ascii.length; i++) {
      var j = ascii.charCodeAt(i);
      if (j >> 8) return '';
      words[i >> 2] |= j << ((3 - i) % 4) * 8;
    }
    words[words.length] = ((asciiBitLength / maxWord) | 0);
    words[words.length] = asciiBitLength;
    for (var jj = 0; jj < words.length;) {
      var w = words.slice(jj, jj += 16), oldHash = hash.slice(0);
      for (i = 0; i < 64; i++) {
        var w15 = w[i - 15], w2 = w[i - 2];
        var a = hash[0], e = hash[4];
        var temp1 = hash[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) + ((e & hash[5]) ^ ((~e) & hash[6])) + k[i] +
          (w[i] = (i < 16) ? w[i] : (w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0);
        var temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
        hash.pop();
      }
      for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (i = 0; i < 8; i++) {
      for (var b = 3; b + 1; b--) {
        var bt = (hash[i] >> (b * 8)) & 255;
        result += ((bt < 16) ? 0 : '') + bt.toString(16);
      }
    }
    return result;
  }
  function sha256Hex(text) {
    if (window.crypto && window.crypto.subtle && typeof TextEncoder !== 'undefined') {
      return window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
        var arr = new Uint8Array(buf), out = '';
        for (var i = 0; i < arr.length; i++) out += (arr[i] < 16 ? '0' : '') + arr[i].toString(16);
        return out;
      }).catch(function () { return sha256HexFallback(text); });
    }
    return Promise.resolve(sha256HexFallback(text));
  }
  function randomSalt() {
    var b = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(b);
    else for (var i = 0; i < 16; i++) b[i] = Math.floor(Math.random() * 256);
    var out = '';
    for (var j = 0; j < b.length; j++) out += (b[j] < 16 ? '0' : '') + b[j].toString(16);
    return out;
  }

  /* ---------------------------------------------------------------------
   * 7-b. 암호화 백업 (Web Crypto API 표준 · 외부 라이브러리 없음 · 오프라인 PWA 호환)
   *   키 유도: PBKDF2 + SHA-256, 210,000회 + 무작위 salt 16바이트
   *   암호화: AES-256-GCM, 무작위 IV 12바이트
   *   저장 래퍼: { format:'withme-encrypted', version:1, kdf:'PBKDF2-SHA256', iterations:210000,
   *                salt:'<base64>', cipher:'AES-GCM-256', iv:'<base64>', data:'<base64>' }
   *   비밀번호는 앱·파일 어디에도 저장하지 않습니다. (드라이브용은 화면 메모리에만 임시 보관)
   * ------------------------------------------------------------------- */
  var ENC_FORMAT = 'withme-encrypted';
  var ENC_VERSION = 1;
  var ENC_KDF = 'PBKDF2-SHA256';
  var ENC_ITERATIONS = 210000;
  var ENC_CIPHER = 'AES-GCM-256';
  var ENC_MIN_ITERATIONS = 10000;
  var ENC_MAX_ITERATIONS = 5000000;
  var ENC_MIN_PASSWORD = 4;
  var ENC_BAD_MESSAGE = '비밀번호가 올바르지 않거나 파일이 손상되었습니다.';

  function cryptoAvailable() {
    return !!(window.crypto && window.crypto.subtle && typeof window.crypto.subtle.importKey === 'function' && typeof TextEncoder !== 'undefined' && typeof TextDecoder !== 'undefined');
  }
  function bytesToBase64(bytes) {
    var arr = (bytes instanceof Uint8Array) ? bytes : new Uint8Array(bytes);
    var out = '', chunk = 0x8000;
    for (var i = 0; i < arr.length; i += chunk) {
      out += String.fromCharCode.apply(null, arr.subarray(i, Math.min(i + chunk, arr.length)));
    }
    return btoa(out);
  }
  function base64ToBytes(b64) {
    var bin = atob(String(b64 == null ? '' : b64));
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function randomBytes(n) {
    var b = new Uint8Array(n);
    window.crypto.getRandomValues(b);
    return b;
  }
  function isEncryptedEnvelope(obj) {
    return !!(obj && typeof obj === 'object' && obj.format === ENC_FORMAT);
  }
  /* 래퍼 구조 검증: 문제가 없으면 '' 반환, 문제가 있으면 설명 문자열 반환 */
  function validateEncryptedEnvelope(env) {
    if (!isEncryptedEnvelope(env)) return '암호화 백업 파일 형식이 아니에요.';
    if (Number(env.version) !== ENC_VERSION) return '지원하지 않는 암호화 백업 버전이에요. (version ' + String(env.version) + ')';
    if (env.kdf !== ENC_KDF) return '지원하지 않는 키 유도 방식이에요. (' + String(env.kdf) + ')';
    if (env.cipher !== ENC_CIPHER) return '지원하지 않는 암호화 방식이에요. (' + String(env.cipher) + ')';
    var it = Number(env.iterations);
    if (!isFinite(it) || Math.floor(it) !== it || it < ENC_MIN_ITERATIONS || it > ENC_MAX_ITERATIONS) return '암호화 파일의 반복 횟수 정보가 올바르지 않아요.';
    var salt, iv, data;
    try {
      salt = base64ToBytes(env.salt); iv = base64ToBytes(env.iv); data = base64ToBytes(env.data);
    } catch (e) { return '암호화 파일이 손상되었어요. (base64 오류)'; }
    if (salt.length !== 16) return '암호화 파일의 salt 길이가 올바르지 않아요.';
    if (iv.length !== 12) return '암호화 파일의 IV 길이가 올바르지 않아요.';
    if (!data.length) return '암호화된 데이터가 비어 있어요.';
    return '';
  }
  function deriveAesKey(password, salt, iterations, usages) {
    var enc = new TextEncoder();
    return window.crypto.subtle.importKey('raw', enc.encode(String(password)), { name: 'PBKDF2' }, false, ['deriveKey']).then(function (baseKey) {
      return window.crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt: salt, iterations: iterations, hash: 'SHA-256' },
        baseKey, { name: 'AES-GCM', length: 256 }, false, usages
      );
    });
  }
  /* 평문 문자열 → 암호화 래퍼 객체 (JSON 직렬화 전) */
  function encryptBackupText(plainText, password) {
    if (!cryptoAvailable()) return Promise.reject(new Error('이 브라우저에서는 암호화(Web Crypto)를 쓸 수 없어요. HTTPS 주소로 열거나 일반 JSON으로 백업해 주세요.'));
    if (!password) return Promise.reject(new Error('암호화할 비밀번호가 비어 있어요.'));
    var salt = randomBytes(16), iv = randomBytes(12);
    var data = new TextEncoder().encode(String(plainText));
    return deriveAesKey(password, salt, ENC_ITERATIONS, ['encrypt']).then(function (key) {
      return window.crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv, tagLength: 128 }, key, data);
    }).then(function (cipherBuf) {
      return {
        format: ENC_FORMAT, version: ENC_VERSION, kdf: ENC_KDF, iterations: ENC_ITERATIONS,
        salt: bytesToBase64(salt), cipher: ENC_CIPHER, iv: bytesToBase64(iv), data: bytesToBase64(new Uint8Array(cipherBuf))
      };
    });
  }
  /* 암호화 래퍼 객체 → 평문 문자열. 비밀번호가 틀리거나 손상됐으면 ENC_BAD_MESSAGE 오류(code: ENCRYPTED_BAD_PASSWORD) */
  function decryptBackupText(env, password) {
    if (!cryptoAvailable()) return Promise.reject(new Error('이 브라우저에서는 암호화(Web Crypto)를 쓸 수 없어요. HTTPS 주소로 열어 주세요.'));
    var bad = validateEncryptedEnvelope(env);
    if (bad) { var e0 = new Error(bad); e0.code = 'ENCRYPTED_INVALID'; return Promise.reject(e0); }
    if (!password) { var e1 = new Error('비밀번호를 입력해 주세요.'); e1.code = 'ENCRYPTED_EMPTY_PASSWORD'; return Promise.reject(e1); }
    var salt = base64ToBytes(env.salt), iv = base64ToBytes(env.iv), data = base64ToBytes(env.data);
    var iterations = Math.floor(Number(env.iterations));
    return deriveAesKey(password, salt, iterations, ['decrypt']).then(function (key) {
      return window.crypto.subtle.decrypt({ name: 'AES-GCM', iv: iv, tagLength: 128 }, key, data);
    }).then(function (buf) {
      return new TextDecoder('utf-8').decode(new Uint8Array(buf));
    }).catch(function (err) {
      if (err && err.code) throw err;
      var e = new Error(ENC_BAD_MESSAGE); e.code = 'ENCRYPTED_BAD_PASSWORD'; throw e;
    });
  }
  /* 공통(내보내기·드라이브 동기화): 지금 데이터의 평문 JSON 문자열 */
  function buildBackupJson() { return JSON.stringify(serializeData()); }
  /* 공통: 평문 JSON 문자열 → 비밀번호가 있으면 암호화 래퍼 JSON 문자열, 없으면 그대로 반환 */
  function encodeBackupPayload(plainJsonText, password) {
    if (!password) return Promise.resolve(plainJsonText);
    return encryptBackupText(plainJsonText, password).then(function (env) { return JSON.stringify(env); });
  }
  /* 공통: 백업 텍스트(평문 또는 암호화 래퍼)를 해석해 평문으로. 암호화 파일인데 비밀번호가 없으면 code 'ENCRYPTED_NEED_PASSWORD' 오류 */
  function decodeBackupPayload(text, password) {
    var raw;
    try { raw = JSON.parse(text); } catch (e) { return Promise.reject(new Error('백업 JSON을 읽지 못했어요. (JSON 형식 오류)')); }
    if (!isEncryptedEnvelope(raw)) return Promise.resolve(raw);
    if (!password) { var e = new Error('비밀번호가 필요한 암호화 백업이에요.'); e.code = 'ENCRYPTED_NEED_PASSWORD'; return Promise.reject(e); }
    return decryptBackupText(raw, password).then(function (plain) {
      try { return JSON.parse(plain); } catch (e2) { var e3 = new Error(ENC_BAD_MESSAGE); e3.code = 'ENCRYPTED_BAD_PASSWORD'; throw e3; }
    });
  }
  function cryptoModalError(msg, focusEl) {
    var errEl = document.getElementById('crypto-error');
    if (errEl) errEl.textContent = msg;
    if (focusEl && focusEl.focus) { try { focusEl.focus(); } catch (e) { /* noop */ } }
  }
  /* 암호화 관련 모달(내보내기 비밀번호 · 가져오기 비밀번호 · 드라이브 비밀번호)의 [확인] 처리. 처리했으면 true */
  function handleCryptoModalButton(mv) {
    var m = state.ui.modal;
    if (!m || (m.kind !== 'crypto-export' && m.kind !== 'crypto-import' && m.kind !== 'crypto-drive')) return false;
    if (mv !== 'ok') { resolveModal(mv); return true; }
    var pwEl = document.getElementById('crypto-pw');
    var pw2El = document.getElementById('crypto-pw2');
    var pw = pwEl ? pwEl.value : '';
    if (m.kind === 'crypto-export') {
      var chk = document.getElementById('crypto-encrypt-check');
      var encrypt = !!(chk && chk.checked);
      if (!encrypt) { resolveModal({ encrypt: false, password: '' }); return true; }
      if (!cryptoAvailable()) { cryptoModalError('이 브라우저·주소에서는 암호화를 쓸 수 없어요. HTTPS 주소로 열거나 [비밀번호로 암호화하기]를 꺼 주세요.', chk); return true; }
      if (!pw) { cryptoModalError('비밀번호를 입력해 주세요. (암호화 없이 내보내려면 [비밀번호로 암호화하기]를 꺼 주세요.)', pwEl); return true; }
      if (pw.length < ENC_MIN_PASSWORD) { cryptoModalError('비밀번호는 ' + ENC_MIN_PASSWORD + '자 이상으로 정해 주세요.', pwEl); return true; }
      if (pw !== (pw2El ? pw2El.value : '')) { cryptoModalError('비밀번호가 서로 달라요. 두 칸을 똑같이 입력해 주세요.', pw2El || pwEl); return true; }
      resolveModal({ encrypt: true, password: pw });
      return true;
    }
    if (!pw) { cryptoModalError('비밀번호를 입력해 주세요.', pwEl); return true; }
    if (m.needConfirm) {
      if (pw.length < ENC_MIN_PASSWORD) { cryptoModalError('비밀번호는 ' + ENC_MIN_PASSWORD + '자 이상으로 정해 주세요.', pwEl); return true; }
      if (pw !== (pw2El ? pw2El.value : '')) { cryptoModalError('비밀번호가 서로 달라요. 두 칸을 똑같이 입력해 주세요.', pw2El || pwEl); return true; }
    }
    resolveModal({ password: pw });
    return true;
  }

  /* ---------------------------------------------------------------------
   * 8. 잠금 화면
   * ------------------------------------------------------------------- */
  function updateLockScreen() {
    var l = state.ui.lock;
    var screen = document.getElementById('lock-screen');
    if (!screen) return;
    if (!l.visible) { screen.hidden = true; return; }
    screen.hidden = false;
    var isPin = l.kind === 'pin';
    var title = APP_TITLE + ' 잠금', desc = '';
    if (l.flow === 'unlock') {
      title = APP_TITLE + ' 잠금';
      desc = isPin ? 'PIN을 입력해 주세요.' : '비밀번호를 입력해 주세요.';
    } else if (l.flow === 'setup') {
      title = l.step === 1 ? '새 잠금 비밀번호 설정' : '한 번 더 입력해 주세요';
      desc = l.step === 1
        ? (isPin ? '사용할 PIN 4~6자리를 입력해 주세요.' : '사용할 비밀번호(4자 이상)를 입력해 주세요.')
        : '확인을 위해 똑같이 한 번 더 입력해 주세요.';
    }
    $('#lock-title').textContent = title;
    $('#lock-desc').textContent = desc;
    var dots = $('#lock-dots');
    if (isPin) {
      dots.hidden = false;
      var html = '';
      for (var i = 0; i < 6; i++) html += '<span class="lock-dot' + (i < l.buffer.length ? ' is-filled' : '') + '"></span>';
      dots.innerHTML = html;
    } else {
      dots.hidden = true;
    }
    $('#lock-password-wrap').hidden = isPin;
    $('#lock-keypad').hidden = !isPin;
    $('#lock-submit-btn').hidden = isPin;
    $('#lock-error').textContent = l.message || '';
    $('#lock-cancel-btn').hidden = (l.flow === 'unlock');
    $('#lock-forgot-btn').hidden = !(l.flow === 'unlock' && l.failed === true);
    if (!isPin) {
      var inp = $('#lock-password-input');
      if (inp) { inp.value = ''; setTimeout(function () { try { inp.focus(); } catch (e) { /* noop */ } }, 30); }
    }
  }
  function lockNow() {
    if (!state.settings.lockEnabled) {
      toast('설정 › 앱 잠금에서 잠금을 먼저 켜 주세요.');
      return;
    }
    if (state.ui.modal) resolveModal(null);
    closeSearch();
    state.ui.lightbox = null;
    state.ui.drive.cryptPassword = '';
    state.ui.locked = true;
    state.ui.lock = { visible: true, flow: 'unlock', kind: state.settings.lockType || 'pin', step: 1, first: '', buffer: '', message: '', failed: false, verifying: false };
    render();
    updateLockScreen();
  }
  function finishLockScreen() {
    state.ui.lock = { visible: false, flow: null, kind: 'pin', step: 1, first: '', buffer: '', message: '', failed: false, verifying: false };
    updateLockScreen();
  }
  function unlockApp() {
    state.ui.locked = false;
    finishLockScreen();
    toast('잠금을 풀었어요.');
    if (state.ui.pendingWriteToday) {
      state.ui.pendingWriteToday = false;
      openWriteToday();
    } else {
      render();
    }
  }
  function startLockSetup(kind) {
    state.ui.lock = { visible: true, flow: 'setup', kind: kind || 'pin', step: 1, first: '', buffer: '', message: '', failed: false, verifying: false };
    updateLockScreen();
  }
  function verifySecret(entry) {
    return sha256Hex(state.settings.lockSalt + ':' + entry).then(function (h) { return h === state.settings.lockHash; });
  }
  /* v1.3.12: PIN 자동 열림 — 저장된 PIN 실제 길이(lockPinLength: 4~6)에 도달하면 확인 버튼 없이 즉시 검증.
     v1.3.12 이전에 정한 PIN(길이 미저장)은 4자리에서 한 번 시도해 맞으면 열리고, 틀리면 6자리까지 더 입력하게 둔다. */
  function lockPinTargetLength() {
    var n = parseInt(state.settings && state.settings.lockPinLength, 10);
    return (n >= 4 && n <= 6) ? n : 0;
  }
  function lockAutoSubmitReady(l) {
    if (!l || l.kind !== 'pin' || l.flow !== 'unlock' || l.verifying) return false;
    var target = lockPinTargetLength();
    if (target) return l.buffer.length === target;
    return l.buffer.length === 4 || l.buffer.length === 6;
  }
  function submitLock() {
    var l = state.ui.lock;
    if (!l.visible) return;
    var entry;
    if (l.kind === 'pin') entry = l.buffer;
    else { var inp = $('#lock-password-input'); entry = inp ? inp.value : ''; }
    if (l.flow === 'unlock') {
      if (!entry) { l.message = l.kind === 'pin' ? 'PIN을 입력해 주세요.' : '비밀번호를 입력해 주세요.'; updateLockScreen(); return; }
      if (l.verifying) return;
      l.verifying = true;
      var legacyProbe = (l.kind === 'pin' && lockPinTargetLength() === 0 && entry.length === 4);
      verifySecret(entry).then(function (ok) {
        l.verifying = false;
        if (ok) { unlockApp(); }
        else if (legacyProbe && state.ui.lock === l && l.visible && l.flow === 'unlock' && l.buffer.length === 4) {
          /* 구버전 6자리 PIN일 수 있으니 지우지 않고 6자리째에 다시 검증 */
        }
        else {
          state.ui.lock.message = '비밀번호가 맞지 않아요. 다시 입력해 주세요.';
          state.ui.lock.failed = true;
          state.ui.lock.buffer = '';
          var inp2 = $('#lock-password-input'); if (inp2) inp2.value = '';
          updateLockScreen();
        }
      });
      return;
    }
    /* 설정(setup) 흐름 */
    if (l.step === 1) {
      if (l.kind === 'pin' && (entry.length < 4 || entry.length > 6 || /[^0-9]/.test(entry))) {
        l.message = 'PIN은 숫자 4~6자리로 정해 주세요.'; updateLockScreen(); return;
      }
      if (l.kind === 'password' && entry.length < 4) {
        l.message = '비밀번호는 4자 이상으로 정해 주세요.'; updateLockScreen(); return;
      }
      l.first = entry; l.step = 2; l.buffer = ''; l.message = '';
      var inp3 = $('#lock-password-input'); if (inp3) inp3.value = '';
      updateLockScreen(); return;
    }
    if (entry !== l.first) {
      l.message = '두 번 입력한 값이 서로 달라요. 처음부터 다시 입력해 주세요.';
      l.step = 1; l.first = ''; l.buffer = '';
      var inp4 = $('#lock-password-input'); if (inp4) inp4.value = '';
      updateLockScreen(); return;
    }
    var salt = randomSalt();
    sha256Hex(salt + ':' + entry).then(function (hash) {
      state.settings.lockEnabled = true;
      state.settings.lockType = l.kind;
      state.settings.lockSalt = salt;
      state.settings.lockHash = hash;
      state.settings.lockPinLength = (l.kind === 'pin') ? entry.length : 0;
      saveSettings();
      finishLockScreen();
      toast('잠금이 설정되었습니다. 다음에 열 때 비밀번호를 물어봐요.');
      render();
    });
  }

  /* ---------------------------------------------------------------------
   * 9. 일기쓰기 알림
   * ------------------------------------------------------------------- */
  var reminderTimer = null;
  function scheduleReminder() {
    if (reminderTimer) { clearTimeout(reminderTimer); reminderTimer = null; }
    if (!state.settings.remindEnabled) return;
    reminderTimer = setTimeout(reminderTick, 30000);
  }
  function reminderTick() {
    reminderTimer = null;
    var s = state.settings;
    if (s.remindEnabled && ('Notification' in window) && Notification.permission === 'granted' && !state.ui.locked) {
      var today = todayISO();
      var parts = (s.remindTime || '22:00').split(':');
      var hh = parseInt(parts[0], 10) || 0, mm = parseInt(parts[1], 10) || 0;
      var now = new Date();
      var due = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hh, mm, 0, 0);
      if (now.getTime() >= due.getTime() && s.lastRemindDate !== today) {
        sendWriteReminder(today);
      }
    }
    scheduleReminder();
  }
  function sendWriteReminder(today) {
    var title = '오늘 하루를 기록해 볼까요?';
    var opts = {
      body: '위드미일기장에서 오늘의 이야기를 남겨 보세요.', tag: 'withme-daily-write', renotify: true,
      icon: './icons/icon-192.png', badge: './icons/badge-96.png', data: { url: './?write=today' }
    };
    var p;
    if ('serviceWorker' in navigator) {
      p = navigator.serviceWorker.ready.then(function (reg) {
        if (reg && reg.showNotification) return reg.showNotification(title, opts);
        return new Notification(title, opts);
      });
    } else {
      p = Promise.resolve(new Notification(title, opts));
    }
    return p.then(function () {
      state.settings.lastRemindDate = today || todayISO();
      saveSettings();
      toast('일기쓰기 알림을 보냈어요.');
      if (state.ui.view === 'settings') render();
    }).catch(function (err) {
      toast('알림을 표시하지 못했어요: ' + (err && err.message ? err.message : ''), 'error');
    });
  }
  function reminderPermissionLabel() {
    if (!('Notification' in window)) return '이 브라우저는 알림을 지원하지 않아요.';
    if (Notification.permission === 'granted') return '알림 권한: 허용됨';
    if (Notification.permission === 'denied') return '알림 권한: 차단됨 (브라우저 주소창 옆 사이트 설정에서 알림을 허용해 주세요)';
    return '알림 권한: 아직 묻지 않음';
  }

  /* ---------------------------------------------------------------------
   * 10. Google Drive 연동
   * ------------------------------------------------------------------- */
  var tokenClient = null, tokenClientFor = '';
  function loadScriptOnce(src) {
    return new Promise(function (resolve, reject) {
      if (document.querySelector('script[data-src="' + src + '"]')) { resolve(); return; }
      var s = document.createElement('script');
      s.src = src; s.async = true; s.defer = true;
      s.setAttribute('data-src', src);
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('Google 로그인 스크립트를 불러오지 못했습니다. 인터넷 연결을 확인해 주세요.')); };
      document.head.appendChild(s);
    });
  }
  function ensureTokenClient() {
    var cid = (state.settings.gdriveClientId || '').trim();
    if (!cid) return Promise.reject(new Error('Google OAuth 클라이언트 ID를 먼저 입력해 주세요.'));
    if (!/^[0-9A-Za-z\-_]+\.apps\.googleusercontent\.com$/.test(cid)) {
      return Promise.reject(new Error('클라이언트 ID 형식이 올바르지 않아요. (...apps.googleusercontent.com)'));
    }
    return loadScriptOnce('https://accounts.google.com/gsi/client').then(function () {
      if (!window.google || !google.accounts || !google.accounts.oauth2) throw new Error('Google Identity Services를 사용할 수 없습니다.');
      if (!tokenClient || tokenClientFor !== cid) {
        tokenClient = google.accounts.oauth2.initTokenClient({ client_id: cid, scope: DRIVE_SCOPE, callback: function () {} });
        tokenClientFor = cid;
      }
      return tokenClient;
    });
  }
  function requestToken(silent) {
    return new Promise(function (resolve, reject) {
      ensureTokenClient().then(function (tc) {
        tc.callback = function (resp) {
          if (resp && resp.access_token) {
            state.ui.drive.token = resp.access_token;
            state.ui.drive.expiresAt = Date.now() + ((resp.expires_in || 3600) - 90) * 1000;
            resolve(resp.access_token);
          } else {
            reject(new Error(resp && resp.error ? ('인증 오류: ' + resp.error) : '인증이 취소되었습니다.'));
          }
        };
        try {
          tc.requestAccessToken(silent ? { prompt: '' } : { prompt: 'consent' });
        } catch (err) { reject(err); }
      }).catch(reject);
    });
  }
  function getFreshToken() {
    if (state.ui.drive.token && Date.now() < state.ui.drive.expiresAt) return Promise.resolve(state.ui.drive.token);
    return requestToken(true).catch(function (err) {
      state.ui.drive.message = 'Google Drive 다시 연결이 필요해요: ' + (err && err.message ? err.message : '');
      throw err;
    });
  }
  function driveFetch(path, opts) {
    opts = opts || {};
    var url = 'https://www.googleapis.com/drive/v3/' + path;
    return getFreshToken().then(function (token) {
      var headers = Object.assign({ 'Authorization': 'Bearer ' + token }, opts.headers || {});
      return fetch(url, { method: opts.method || 'GET', headers: headers, body: opts.body });
    }).then(function (res) {
      if (res.status === 401) {
        state.ui.drive.token = null;
        return getFreshToken().then(function (token2) {
          return fetch(url, { method: opts.method || 'GET', headers: Object.assign({ 'Authorization': 'Bearer ' + token2 }, opts.headers || {}), body: opts.body });
        });
      }
      return res;
    }).then(function (res) {
      if (!res.ok) {
        return res.text().then(function (t) { throw new Error('Drive API 오류 ' + res.status + (t ? ' · ' + t.slice(0, 140) : '')); }, function () { throw new Error('Drive API 오류 ' + res.status); });
      }
      return res;
    });
  }
  function findDriveFile() {
    var q = "name='" + DRIVE_FILE_NAME + "' and trashed=false";
    var fields = 'files(id,name,modifiedTime,size,md5Checksum)';
    return driveFetch('files?spaces=drive&q=' + encodeURIComponent(q) + '&fields=' + encodeURIComponent(fields) +
      '&orderBy=' + encodeURIComponent('modifiedTime desc') + '&pageSize=10')
      .then(function (res) { return res.json(); })
      .then(function (j) {
        var files = (j && j.files) || [];
        if (!files.length) return null;
        if (state.settings.gdriveFileId) {
          for (var i = 0; i < files.length; i++) if (files[i].id === state.settings.gdriveFileId) return files[i];
        }
        return files[0];
      });
  }
  function uploadDriveFile(fileId, payloadText) {
    return getFreshToken().then(function (token) {
      var jsonStr = payloadText;
      var boundary = 'withme_' + Date.now().toString(36) + Math.random().toString(36).slice(2);
      var metadata = { name: DRIVE_FILE_NAME, mimeType: 'application/json' };
      var body = '--' + boundary + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' + JSON.stringify(metadata) +
        '\r\n--' + boundary + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' + jsonStr + '\r\n--' + boundary + '--';
      var url = fileId
        ? ('https://www.googleapis.com/upload/drive/v3/files/' + encodeURIComponent(fileId) + '?uploadType=multipart&fields=id,name,modifiedTime,size')
        : ('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,modifiedTime,size');
      return fetch(url, {
        method: fileId ? 'PATCH' : 'POST',
        headers: { 'Authorization': 'Bearer ' + token, 'Content-Type': 'multipart/related; boundary=' + boundary },
        body: body
      });
    }).then(function (res) {
      if (!res.ok) {
        return res.text().then(function (t) { throw new Error('업로드 실패 ' + res.status + (t ? ' · ' + t.slice(0, 140) : '')); }, function () { throw new Error('업로드 실패 ' + res.status); });
      }
      return res.json();
    });
  }
  function downloadDriveText(fileId) {
    return driveFetch('files/' + encodeURIComponent(fileId) + '?alt=media')
      .then(function (res) { return res.text(); });
  }
  /* 드라이브 암호화용 비밀번호 입력 모달 (needConfirm: 새 비밀번호 정하기 + 확인) */
  function askDrivePassword(needConfirm, errorMsg) {
    var body = '<p>' + (needConfirm ? '드라이브에 올릴 백업을 암호화할 비밀번호를 정해 주세요.' : '드라이브의 암호화된 백업 파일을 열 비밀번호를 입력해 주세요.') + '</p>' +
      '<label class="field crypto-field"><span>비밀번호' + (needConfirm ? ' (' + ENC_MIN_PASSWORD + '자 이상)' : '') + '</span><input class="input" id="crypto-pw" type="password" autocomplete="off" placeholder="' + (needConfirm ? '암호화 비밀번호' : '백업 비밀번호') + '" maxlength="200"></label>' +
      (needConfirm ? '<label class="field crypto-field"><span>비밀번호 확인</span><input class="input" id="crypto-pw2" type="password" autocomplete="off" placeholder="한 번 더 입력" maxlength="200"></label>' : '') +
      '<p class="hint crypto-note">비밀번호는 저장되지 않고, 이 화면을 닫거나 잠그면 지워져요.' + (needConfirm ? ' <strong>잊으면 드라이브 백업을 복구할 수 없어요.</strong>' : '') + '</p>' +
      '<p class="crypto-error" id="crypto-error" role="alert">' + esc(errorMsg || '') + '</p>';
    return openModal({
      kind: 'crypto-drive', needConfirm: !!needConfirm,
      title: needConfirm ? '드라이브 암호화 비밀번호' : '드라이브 백업 풀기',
      body: body, focusId: 'crypto-pw',
      buttons: [{ label: '취소', value: 'cancel' }, { label: needConfirm ? '확인' : '풀어서 가져오기', value: 'ok', kind: 'primary' }]
    }).then(function (res) {
      if (res && typeof res === 'object' && res.password) return res.password;
      return '';
    });
  }
  /* v1.3.12: Google Drive 동기화 요약 메타 — localStorage(WithMe 전용 키)에 마지막 동기화 시각과 드라이브 일기 수를 기록 */
  var DRIVE_SYNC_KEY = 'withme.driveSync.v1';
  function loadDriveSyncMeta() {
    try {
      var o = JSON.parse(localStorage.getItem(DRIVE_SYNC_KEY) || '{}');
      return (o && typeof o === 'object') ? o : {};
    } catch (e) { return {}; }
  }
  function saveDriveSyncMeta(meta) {
    try { localStorage.setItem(DRIVE_SYNC_KEY, JSON.stringify(meta || {})); } catch (e) { /* 저장소 오류 */ }
  }
  function recordDriveSync(kind, driveDiaryCount) {
    var now = new Date().toISOString();
    var meta = loadDriveSyncMeta();
    meta.lastSyncAt = now;
    meta.lastSyncKind = kind || '';
    meta.localDiaryCount = (state.data && state.data.diaries) ? state.data.diaries.length : 0;
    if (typeof driveDiaryCount === 'number' && isFinite(driveDiaryCount)) meta.driveDiaryCount = driveDiaryCount;
    saveDriveSyncMeta(meta);
    return meta;
  }
  function driveSyncSummaryText() {
    var meta = loadDriveSyncMeta();
    var localN = (state.data && state.data.diaries) ? state.data.diaries.length : 0;
    var last = meta.lastSyncAt || (state.settings && state.settings.gdriveLastSyncAt) || '';
    if (!last) return '로컬 일기 ' + localN + '편 · 동기화 기록 없음';
    var driveN = (typeof meta.driveDiaryCount === 'number' && isFinite(meta.driveDiaryCount)) ? meta.driveDiaryCount : null;
    return '마지막 동기화 ' + fmtDateTime(last) + ' · 로컬 일기 ' + localN + '편 / 드라이브 일기 ' + (driveN != null ? driveN + '편' : '—');
  }
  function doDriveUpload(remote) {
    var targetId = remote ? remote.id : (state.settings.gdriveFileId || null);
    var encrypt = !!state.settings.gdriveEncrypt;
    var getPw;
    if (!encrypt) getPw = Promise.resolve('');
    else if (state.ui.drive.cryptPassword) getPw = Promise.resolve(state.ui.drive.cryptPassword);
    else getPw = askDrivePassword(true, '').then(function (pw) { if (pw) state.ui.drive.cryptPassword = pw; return pw; });
    return getPw.then(function (pw) {
      if (encrypt && !pw) { state.ui.drive.message = '암호화 비밀번호를 입력하지 않아 올리지 않았어요.'; return undefined; }
      return encodeBackupPayload(buildBackupJson(), encrypt ? pw : '').then(function (payloadText) {
        return uploadDriveFile(targetId, payloadText);
      }).then(function (up) {
        var now = new Date().toISOString();
        state.settings.gdriveFileId = (up && up.id) || targetId || '';
        state.settings.gdriveLastSyncAt = now;
        state.settings.gdriveRemoteModified = (up && up.modifiedTime) || now;
        saveSettings();
        recordDriveSync('upload', state.data && state.data.diaries ? state.data.diaries.length : 0);
        state.ui.drive.message = (encrypt ? '드라이브에 암호화해서 올렸어요' : '드라이브에 올렸어요') + ' · ' + fmtDateTime((up && up.modifiedTime) || now);
        toast(encrypt ? '드라이브에 암호화해서 올렸어요.' : '드라이브에 올렸어요.');
      });
    });
  }
  function doDriveDownload(remote) {
    return downloadDriveText(remote.id).then(function (text) {
      var raw;
      try { raw = JSON.parse(text); } catch (e) { throw new Error('드라이브의 withme_data.json을 읽지 못했어요. (JSON 형식 오류)'); }
      if (!isEncryptedEnvelope(raw)) return raw;
      var bad = validateEncryptedEnvelope(raw);
      if (bad) throw new Error('드라이브의 암호화 백업을 열 수 없어요: ' + bad);
      if (!cryptoAvailable()) throw new Error('이 브라우저에서는 암호화 백업을 풀 수 없어요. HTTPS 주소로 열어 주세요.');
      var cached = state.ui.drive.cryptPassword;
      var tryCached = cached
        ? decryptBackupText(raw, cached).then(function (t) { return JSON.parse(t); }).catch(function () { return null; })
        : Promise.resolve(null);
      return tryCached.then(function (parsed) {
        if (parsed) return parsed;
        return askDrivePassword(false, cached ? ENC_BAD_MESSAGE : '').then(function (pw) {
          if (!pw) throw new Error('비밀번호를 입력하지 않아 가져오기를 취소했어요.');
          return decryptBackupText(raw, pw).then(function (t) {
            state.ui.drive.cryptPassword = pw;
            try { return JSON.parse(t); } catch (e) { throw new Error(ENC_BAD_MESSAGE); }
          });
        });
      });
    }).then(function (incoming) {
      return applyIncomingData(incoming, { backupReason: '드라이브에서 가져오기 전' }).then(function () {
        var now = new Date().toISOString();
        state.settings.gdriveFileId = remote.id;
        state.settings.gdriveLastSyncAt = now;
        state.settings.gdriveRemoteModified = remote.modifiedTime || now;
        saveSettings();
        recordDriveSync('download', state.data && state.data.diaries ? state.data.diaries.length : 0);
        state.ui.drive.message = '드라이브에서 가져왔어요 · ' + fmtDateTime(remote.modifiedTime || now);
        toast('드라이브에서 가져왔어요.');
        applyTypography();
        navReplace('data');
        render();
      });
    });
  }
  function driveSync(kind) {
    if (state.ui.drive.busy) { toast('이미 동기화 중이에요.'); return Promise.resolve(); }
    state.ui.drive.busy = true;
    state.ui.drive.message = '동기화 중...';
    if (state.ui.view === 'settings') render();
    return findDriveFile().then(function (remote) {
      var lastSync = state.settings.gdriveLastSyncAt ? Date.parse(state.settings.gdriveLastSyncAt) : 0;
      var localUpdated = state.data.updatedAt ? Date.parse(state.data.updatedAt) : 0;
      var localChanged = !lastSync || (localUpdated > lastSync + 1500);
      var remoteChanged = remote ? (!state.settings.gdriveRemoteModified || state.settings.gdriveRemoteModified !== remote.modifiedTime) : false;

      if (kind === 'upload') return doDriveUpload(remote);
      if (kind === 'download') {
        if (!remote) { state.ui.drive.message = '드라이브에 ' + DRIVE_FILE_NAME + '이 아직 없어요. 먼저 올려 주세요.'; toast('드라이브에 올린 파일이 없어요.'); return; }
        return doDriveDownload(remote);
      }
      if (!remote) return doDriveUpload(null);
      if (remoteChanged && localChanged) {
        return openModal({
          title: '동기화 충돌',
          body: '<p>이 기기와 드라이브 <strong>모두</strong>에 바뀐 내용이 있어요.</p>' +
            '<ul class="conflict-list"><li>이 기기 마지막 수정: ' + esc(fmtDateTime(state.data.updatedAt)) + '</li>' +
            '<li>드라이브 마지막 수정: ' + esc(fmtDateTime(remote.modifiedTime)) + '</li></ul>' +
            '<p>어느 쪽을 남길까요? 덮어쓰기 전에 이 기기 데이터는 백업해 둡니다.</p>',
          buttons: [
            { label: '드라이브 내용 가져오기', value: 'download', kind: 'primary' },
            { label: '이 기기 내용 올리기', value: 'upload' },
            { label: '취소', value: 'cancel' }
          ]
        }).then(function (choice) {
          if (choice === 'download') return doDriveDownload(remote);
          if (choice === 'upload') return doDriveUpload(remote);
          state.ui.drive.message = '동기화를 취소했어요.';
        });
      }
      if (remoteChanged && !localChanged) return doDriveDownload(remote);
      if (!remoteChanged && localChanged) return doDriveUpload(remote);
      state.ui.drive.message = '이미 최신 상태예요. (' + fmtDateTime(remote.modifiedTime) + ')';
      recordDriveSync('sync', state.data && state.data.diaries ? state.data.diaries.length : 0);
      return undefined;
    }).catch(function (err) {
      state.ui.drive.message = '동기화 실패: ' + (err && err.message ? err.message : String(err));
      toast(state.ui.drive.message, 'error');
    }).then(function () {
      state.ui.drive.busy = false;
      if (state.ui.view === 'settings') render();
    });
  }
  var autoUploadTimer = null;
  function scheduleAutoUpload() {
    if (!state.settings.gdriveAutoUpload) return;
    if (!state.ui.drive.token || Date.now() >= state.ui.drive.expiresAt) return;
    /* 드라이브 암호화를 켰는데 비밀번호가 아직 없으면(저장 안 함) 자동 업로드는 건너뜁니다. */
    if (state.settings.gdriveEncrypt && !state.ui.drive.cryptPassword) return;
    if (autoUploadTimer) clearTimeout(autoUploadTimer);
    autoUploadTimer = setTimeout(function () {
      autoUploadTimer = null;
      driveSync('upload');
    }, 4000);
  }
  function driveStatusText() {
    if (state.ui.drive.busy) return '동기화 중...';
    var enc = state.settings.gdriveEncrypt ? ' · 암호화' : '';
    if (state.ui.drive.token && Date.now() < state.ui.drive.expiresAt) {
      return 'Google Drive 연결됨' + enc + (state.settings.gdriveLastSyncAt ? ' · 마지막 동기화 ' + fmtDateTime(state.settings.gdriveLastSyncAt) : '');
    }
    if (state.settings.gdriveLastSyncAt) return '마지막 동기화: ' + fmtDateTime(state.settings.gdriveLastSyncAt) + ' (다시 연결이 필요할 수 있어요)';
    return '아직 연결되지 않았어요.';
  }

  /* ---------------------------------------------------------------------
   * 11. 렌더링 — 공통 껍데기
   * ------------------------------------------------------------------- */
  var NAV_VIEWS = ['home', 'diary', 'calendar', 'essay', 'schedule', 'letters', 'settings', 'legacy', 'more'];
  var TAB_FOR_VIEW = { home: 'home', diary: 'diary', calendar: 'calendar', essay: 'essay', schedule: 'schedule', letters: 'essay', settings: '', legacy: '', more: '' };

  function updateChrome() {
    var view = state.ui.view;
    var app = document.getElementById('app');
    if (app) app.dataset.view = view;
    $$('.side-nav .nav-item').forEach(function (el) {
      el.classList.toggle('is-active', el.dataset.view === view);
    });
    var tabView = TAB_FOR_VIEW[view] || 'home';
    $$('.tabbar .tab-item').forEach(function (el) {
      var on = el.dataset.view === tabView;
      el.classList.toggle('is-active', on);
      if (on) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
    });
    var gear = document.getElementById('mh-gear');
    if (gear) gear.classList.toggle('is-active', view === 'settings' || view === 'legacy');
    updateSyncBadge();
    document.body.classList.toggle('sheet-open', isSheetOpen());
  }
  function updateSyncBadge() {
    var el = document.getElementById('side-sync');
    if (!el) return;
    var txt = '로컬 저장';
    if (state.settings && state.settings.gdriveLastSyncAt) txt = 'Drive 동기화됨';
    el.textContent = txt;
  }
  function isSheetOpen() {
    if ((state.ui.view === 'diary' || state.ui.view === 'calendar') && state.ui.diary.mode !== 'none' && state.ui.diary.editorOpen) return true;
    if ((state.ui.view === 'essay' || state.ui.view === 'letters') && state.ui.essay.mode !== 'none') return true;
    if (state.ui.view === 'schedule' && state.ui.schedule.mode !== 'none') return true;
    return false;
  }

  /* ---------------------------------------------------------------------
   * 11-b. v1.3.10 직접 잡고 끄는 스크롤바 (일기 보기·쓰기, 메모·일정 에디터 공통)
   *   · 안드로이드 Chrome 기본 스크롤바는 얇아서 손가락으로 잡기 어려워
   *     오른쪽에 폭 26px 터치 영역 + 8px 썸(손잡이)을 둔 커스텀 스크롤바를 만든다.
   *   · pointerdown/move/up으로 썸(또는 트랙)을 끌면 scrollTop이 비례 이동하고,
   *     scroll·입력·리사이즈 때 썸 위치·길이를 다시 맞춘다.
   * ------------------------------------------------------------------- */
  var CSCROLL_MIN_THUMB = 44;
  function cscrollHtml(key) {
    return '<div class="cscroll" data-cscroll="' + esc(key) + '" aria-hidden="true">' +
      '<div class="cscroll-track"><div class="cscroll-thumb" data-cscroll-thumb="' + esc(key) + '"></div></div>' +
    '</div>';
  }
  /* 썸 계산(순수 함수): 스크롤 양·트랙 길이 → 썸 길이/위치/비율 */
  function cscrollMetrics(scrollTop, scrollHeight, clientHeight, trackLen, minThumb) {
    var sh = Number(scrollHeight) || 0, ch = Number(clientHeight) || 0, tl = Number(trackLen) || 0;
    var mt = Number(minThumb) > 0 ? Number(minThumb) : CSCROLL_MIN_THUMB;
    var maxScroll = Math.max(0, sh - ch);
    if (tl <= 0 || ch <= 0 || sh <= ch + 2) return { hidden: true, thumbTop: 0, thumbLen: 0, ratio: 0, maxScroll: maxScroll };
    var len = Math.min(tl, Math.max(Math.min(mt, tl), Math.round(tl * ch / sh)));
    var st = Math.max(0, Math.min(maxScroll, Number(scrollTop) || 0));
    var ratio = maxScroll > 0 ? st / maxScroll : 0;
    return { hidden: false, thumbTop: Math.round((tl - len) * ratio), thumbLen: len, ratio: ratio, maxScroll: maxScroll };
  }
  /* 썸 위쪽 위치 → scrollTop (드래그 결과) */
  function cscrollScrollTopForThumb(thumbTop, trackLen, thumbLen, maxScroll) {
    var room = Math.max(0, (Number(trackLen) || 0) - (Number(thumbLen) || 0));
    var maxS = Math.max(0, Number(maxScroll) || 0);
    if (room <= 0 || maxS <= 0) return 0;
    var top = Math.max(0, Math.min(room, Number(thumbTop) || 0));
    return Math.round(maxS * top / room);
  }
  /* 드래그 시작 위치 + 이동량(dy) → 새 썸 위쪽 위치(트랙 안으로 제한) */
  function cscrollThumbTopFromDrag(startTop, dy, trackLen, thumbLen, maxScroll) {
    var room = Math.max(0, (Number(trackLen) || 0) - (Number(thumbLen) || 0));
    return Math.max(0, Math.min(room, (Number(startTop) || 0) + (Number(dy) || 0)));
  }
  /* 스크롤 몸통(.editor-body) 옆의 커스텀 스크롤바 요소 찾기 */
  function cscrollParts(scroller) {
    if (!scroller) return null;
    var wrap = scroller.parentNode || null;
    var bar = (wrap && typeof wrap.querySelector === 'function') ? wrap.querySelector('.cscroll') : null;
    if (!bar) return null;
    var track = (typeof bar.querySelector === 'function') ? bar.querySelector('.cscroll-track') : null;
    var thumb = (typeof bar.querySelector === 'function') ? bar.querySelector('.cscroll-thumb') : null;
    if (!track || !thumb) return null;
    return { bar: bar, track: track, thumb: thumb };
  }
  /* 현재 스크롤 상태를 커스텀 스크롤바에 반영 (짧은 내용이면 썸 숨김) */
  function cscrollSyncEl(scroller) {
    var parts = cscrollParts(scroller);
    if (!parts) return null;
    var trackLen = parts.track.clientHeight || 0;
    var m = cscrollMetrics(scroller.scrollTop || 0, scroller.scrollHeight || 0, scroller.clientHeight || 0, trackLen, CSCROLL_MIN_THUMB);
    var th = parts.thumb;
    if (m.hidden) {
      th.hidden = true;
      if (parts.bar.classList) parts.bar.classList.add('is-idle');
    } else {
      th.hidden = false;
      if (parts.bar.classList) parts.bar.classList.remove('is-idle');
      if (th.style) {
        th.style.height = m.thumbLen + 'px';
        th.style.transform = 'translateY(' + m.thumbTop + 'px)';
      }
    }
    return m;
  }
  /* 렌더된 편집 화면의 스크롤 몸통마다 크기 변화 감시 */
  function cscrollWatch(scroller) {
    if (!scroller || typeof ResizeObserver !== 'function') return;
    try {
      if (scroller._cscrollRO) return;
      var ro = new ResizeObserver(function () { cscrollSyncEl(scroller); });
      ro.observe(scroller);
      if (scroller.firstElementChild) ro.observe(scroller.firstElementChild);
      scroller._cscrollRO = ro;
    } catch (e) { /* noop */ }
  }
  function cscrollBindAll(root) {
    if (!root || typeof root.querySelectorAll !== 'function') return 0;
    var list = root.querySelectorAll('.editor-scroll .editor-body');
    var n = 0;
    for (var i = 0; i < list.length; i++) { cscrollWatch(list[i]); cscrollSyncEl(list[i]); n++; }
    return n;
  }
  function cscrollSyncAll() {
    if (typeof document.querySelectorAll !== 'function') return 0;
    var list = document.querySelectorAll('.editor-scroll .editor-body');
    for (var i = 0; i < list.length; i++) cscrollSyncEl(list[i]);
    return list.length;
  }
  /* 드래그 상태 */
  var cscrollDrag = null;
  function cscrollOnPointerDown(ev) {
    if (!ev || (state.ui && state.ui.locked)) return false;
    var t = ev.target;
    var bar = (t && typeof t.closest === 'function') ? t.closest('.cscroll') : null;
    if (!bar) return false;
    var wrap = bar.parentNode;
    var scroller = (wrap && typeof wrap.querySelector === 'function') ? wrap.querySelector('.editor-body') : null;
    if (!scroller) return false;
    var track = (typeof bar.querySelector === 'function') ? bar.querySelector('.cscroll-track') : null;
    var thumb = (typeof bar.querySelector === 'function') ? bar.querySelector('.cscroll-thumb') : null;
    if (!track || !thumb) return false;
    var trackLen = track.clientHeight || 0;
    var m = cscrollMetrics(scroller.scrollTop || 0, scroller.scrollHeight || 0, scroller.clientHeight || 0, trackLen, CSCROLL_MIN_THUMB);
    if (m.hidden) return false;
    var rect = (typeof track.getBoundingClientRect === 'function') ? (track.getBoundingClientRect() || { top: 0 }) : { top: 0 };
    var trackTop = Number(rect.top) || 0;
    var onThumb = !!(t.closest && t.closest('.cscroll-thumb'));
    var startTop = m.thumbTop;
    var pointerY = Number(ev.clientY) || 0;
    if (!onThumb) {
      /* 트랙을 누른 자리로 썸 가운데를 옮긴다 */
      startTop = cscrollThumbTopFromDrag(pointerY - trackTop - m.thumbLen / 2, 0, trackLen, m.thumbLen, m.maxScroll);
      scroller.scrollTop = cscrollScrollTopForThumb(startTop, trackLen, m.thumbLen, m.maxScroll);
      if (thumb.style) thumb.style.transform = 'translateY(' + startTop + 'px)';
    }
    cscrollDrag = { scroller: scroller, bar: bar, track: track, thumb: thumb, pointerId: ev.pointerId,
      startY: pointerY, startTop: startTop, trackLen: trackLen, thumbLen: m.thumbLen, maxScroll: m.maxScroll };
    if (bar.classList) bar.classList.add('is-dragging');
    if (typeof bar.setPointerCapture === 'function' && ev.pointerId != null) { try { bar.setPointerCapture(ev.pointerId); } catch (e) { /* noop */ } }
    if (typeof ev.preventDefault === 'function') ev.preventDefault();
    return true;
  }
  function cscrollOnPointerMove(ev) {
    if (!cscrollDrag || !ev) return false;
    var d = cscrollDrag;
    if (ev.pointerId != null && d.pointerId != null && ev.pointerId !== d.pointerId) return false;
    var dy = (Number(ev.clientY) || 0) - d.startY;
    var top = cscrollThumbTopFromDrag(d.startTop, dy, d.trackLen, d.thumbLen, d.maxScroll);
    var st = cscrollScrollTopForThumb(top, d.trackLen, d.thumbLen, d.maxScroll);
    d.scroller.scrollTop = st;
    if (d.thumb.style) d.thumb.style.transform = 'translateY(' + top + 'px)';
    d.lastTop = top;
    if (typeof ev.preventDefault === 'function') ev.preventDefault();
    return true;
  }
  function cscrollOnPointerUp(ev) {
    if (!cscrollDrag) return false;
    var d = cscrollDrag;
    if (ev && ev.pointerId != null && d.pointerId != null && ev.pointerId !== d.pointerId) return false;
    cscrollDrag = null;
    if (d.bar.classList) d.bar.classList.remove('is-dragging');
    if (typeof d.bar.releasePointerCapture === 'function' && d.pointerId != null) { try { d.bar.releasePointerCapture(d.pointerId); } catch (e) { /* noop */ } }
    cscrollSyncEl(d.scroller);
    return true;
  }
  function cscrollOnScroll(ev) {
    var t = ev && ev.target;
    if (!t || !t.classList || typeof t.classList.contains !== 'function' || !t.classList.contains('editor-body')) return;
    cscrollSyncEl(t);
  }
  function cscrollOnInput(ev) {
    var t = ev && ev.target;
    if (!t || typeof t.closest !== 'function') return;
    var body = t.closest('.editor-body');
    if (body) cscrollSyncEl(body);
  }

  function render() {
    if (state.ui.view === 'letters') {
      /* 편지함 단독 화면은 없어졌고 손가는 대로(폴더)로 통합 */
      state.ui.view = 'essay';
      state.ui.essay.mode = 'none'; state.ui.essay.draft = null;
    }
    var root = document.getElementById('view-root');
    if (!root || !state.data) return;
    var scrolls = {};
    $$('[data-scroll-key]', root).forEach(function (el) { scrolls[el.dataset.scrollKey] = el.scrollTop; if (el.scrollTop) rememberScrollPos(el); });
    updateChrome();
    var view = state.ui.view;
    var html = '';
    if (view === 'home') html = renderHome();
    else if (view === 'diary') html = renderDiary();
    else if (view === 'calendar') html = renderCalendar();
    else if (view === 'essay') html = renderEssay();
    else if (view === 'schedule') html = renderSchedule();
    else if (view === 'more') html = renderMore();
    else if (view === 'settings') html = renderSettings();
    else if (view === 'legacy') html = renderLegacy();
    else html = renderHome();
    root.className = 'view-root view-root--' + view + ((view === 'calendar' && state.ui.diary.calView === 'week') ? ' view-root--cal-week' : '');
    html += homeCardEditOverlayHtml() + recentSwitcherHtml();
    root.innerHTML = html;
    $$('[data-scroll-key]', root).forEach(function (el) {
      var k = el.dataset.scrollKey;
      /* v1.3.14: 같은 화면 안 갱신이면 그 위치, 다른 화면에서 돌아온 것이면 기억해 둔 위치로 복원 */
      if (typeof scrolls[k] === 'number' && scrolls[k] > 0) el.scrollTop = scrolls[k];
      else applySavedScrollPos(el);
    });
    cscrollBindAll(root);
    centerCalCarousel(root);
    updateChrome();
    renderLightbox();
    renderDatePicker();
    /* v1.3.14: 날짜 선택으로 목록에 들어오면 그 날짜 글로 자동 스크롤 */
    if (view === 'diary' && state.ui.diary.scrollToDate) { try { scrollDiaryListToDate(state.ui.diary.scrollToDate); } catch (eSt) { state.ui.diary.scrollToDate = ''; } }
    try { updateScrollTopBtn(); } catch (eTop2) { /* noop */ }
  }

  /* ---------------------------------------------------------------------
   * 12. 홈(다시 꺼낸 하루 · 오늘의 명언 · 자유 카드)
   * ------------------------------------------------------------------- */
  function randomMemory() {
    var list = state.data.diaries;
    if (!list.length) return null;
    var mmdd = todayISO().slice(5);
    var pool = list;
    if (state.ui.home.memoryMode === 'today') {
      var same = list.filter(function (x) { return x.date.slice(5) === mmdd; });
      if (same.length) pool = same;
    }
    var options = pool.filter(function (x) { return x.id !== state.ui.home.memoryId; });
    if (!options.length) options = pool;
    return options[Math.floor(Math.random() * options.length)];
  }
  function ensureMemory() {
    var list = state.data.diaries;
    if (!list.length) return null;
    var cur = null;
    for (var i = 0; i < list.length; i++) if (list[i].id === state.ui.home.memoryId) cur = list[i];
    if (!cur) { cur = randomMemory(); if (cur) state.ui.home.memoryId = cur.id; }
    return cur;
  }
  function renderMiniCal(year, month) {
    var first = new Date(year, month - 1, 1);
    var startDow = first.getDay();
    var dim = new Date(year, month, 0).getDate();
    var dmap = diaryMapByDate();
    var today = todayISO();
    var cells = '';
    for (var i = 0; i < startDow; i++) cells += '<span class="mini-cell is-empty" aria-hidden="true"></span>';
    for (var day = 1; day <= dim; day++) {
      var iso = year + '-' + pad2(month) + '-' + pad2(day);
      var n = (dmap[iso] || []).length;
      var evs = dayEvents(iso);
      var isHol = !!holidayOn(iso);
      var cls = 'mini-cell' + (iso === today ? ' is-today' : '') + (n ? ' has-diary' : '') + (evs.length ? ' has-event' : '') + (isHol ? ' is-holiday' : '');
      var tip = iso + (isHol ? ' · 공휴일 ' + holidayOn(iso) : '') + (n ? ' · 일기 ' + n + '편' : '') + (evs.length ? ' · 일정/기념일 ' + evs.length + '건' : '');
      cells += '<button type="button" class="' + cls + '" data-action="goto-diary-date" data-date="' + iso + '" title="' + esc(tip) + '">' +
        '<span class="mini-num">' + day + '</span><span class="mini-dots">' + (n ? '<i class="dot dot-diary"></i>' : '') + (evs.length ? '<i class="dot dot-event"></i>' : '') + '</span></button>';
    }
    return cells;
  }
  function renderOnboarding() {
    return '<section class="view view-home view-scroll"><div class="home-wrap">' +
      '<div class="hero-row"><div><h1 class="page-title">' + esc(APP_TITLE) + '에 오신 것을 환영해요</h1>' +
      '<p class="page-sub">옛 위드미(WithMe) 일기장을 그대로 되살려 쓰는 앱입니다.</p></div></div>' +
      '<div class="card onboard-card">' +
        '<h2>시작하기 — 3단계</h2>' +
        '<ol class="steps">' +
          '<li><strong>위드미 .mdw 백업 파일 변환</strong><br>윈도우에서 <code>convert_withme.bat</code>에 <code>.mdw</code> 파일을 끌어다 놓으면 <code>withme_data.json</code>이 만들어져요.</li>' +
          '<li><strong>만든 withme_data.json 가져오기</strong><br>아래 버튼으로 파일을 선택하세요. (비밀번호로 암호화한 백업 파일도 그대로 가져올 수 있어요)</li>' +
          '<li><strong>구글 드라이브 연동 (선택)</strong><br>우측 상단 ⚙️ 설정 › Google Drive에서 클라이언트 ID를 넣고 연결하면 안드로이드에서도 같은 일기를 써요.</li>' +
        '</ol>' +
        '<div class="btn-row">' +
          '<button type="button" class="btn btn-primary" data-action="import-trigger">백업 파일 가져오기 (JSON · 암호화)</button>' +
          '<button type="button" class="btn" data-action="load-sample">샘플 데이터로 둘러보기</button>' +
        '</div>' +
        '<p class="hint">입력한 일기 데이터는 지금 쓰는 이 브라우저(IndexedDB)에만 저장돼요. 서버로 보내지 않습니다.</p>' +
      '</div>' +
      '</div></section>';
  }
  function progressBarHtml(pct) {
    var p = Math.max(0, Math.min(100, Math.round(Number(pct) || 0)));
    return '<div class="pbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '"><span class="pbar-fill" style="width:' + p + '%"></span></div>';
  }
  /* v1.3.14 홈 카드 도우미 — 오늘의 명언 · 자유 카드 2개(책 속 문장 등) */
  function homeQuotes() {
    var d = state.data;
    return (d && Array.isArray(d.quotes)) ? d.quotes : defaultQuotes();
  }
  function homeQuoteCurrent() {
    var list = homeQuotes();
    if (!list.length) return null;
    var ui = state.ui.home;
    if (typeof ui.quoteIdx === 'number' && ui.quoteIdx >= 0) return list[ui.quoteIdx % list.length];
    /* 날짜(일 수) 기준으로 매일 같은 명언 — 하루가 바뀌면 다음 문장 */
    var t = todayISO().split('-');
    var dayIndex = Math.floor((parseInt(t[0], 10) * 372 + parseInt(t[1], 10) * 31 + parseInt(t[2], 10)) % list.length);
    return list[dayIndex];
  }
  function homeFreeCard(cardId) {
    var cards = (state.data && Array.isArray(state.data.freeCards)) ? state.data.freeCards : defaultFreeCards();
    for (var i = 0; i < cards.length; i++) if (cards[i].id === cardId) return cards[i];
    return null;
  }
  function homeFreeCurrent(cardId) {
    var c = homeFreeCard(cardId);
    if (!c || !c.items || !c.items.length) return null;
    var idx = (state.ui.home.freeIdx && state.ui.home.freeIdx[cardId]) || 0;
    idx = ((idx % c.items.length) + c.items.length) % c.items.length;
    return { card: c, item: c.items[idx], index: idx, total: c.items.length };
  }
  function findQuote(id) {
    var list = homeQuotes();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function findFreeItem(cardId, itemId) {
    var c = homeFreeCard(cardId);
    if (!c) return null;
    for (var i = 0; i < c.items.length; i++) if (c.items[i].id === itemId) return c.items[i];
    return null;
  }
  function homeQuotesCardHtml() {
    var q = homeQuoteCurrent();
    var body;
    if (!q) {
      body = '<p class="hint quote-empty">명언이 없어요. 오른쪽 위 ✎를 눌러 문장을 추가해 보세요.</p>';
    } else {
      body = '<blockquote class="quote-body">' +
        '<p class="quote-text">\u201c' + esc(q.text) + '\u201d</p>' +
        (q.author ? '<p class="quote-author">\u2014 ' + esc(q.author) + '</p>' : '') +
      '</blockquote>';
    }
    return '<article class="card home-card quote-card" data-card="quotes">' +
      '<div class="card-head home-card-head"><h3>오늘의 명언</h3>' +
        '<div class="home-card-tools">' +
          '<button type="button" class="home-tool-btn" data-action="home-quote-shuffle" aria-label="다른 명언 보기" title="다른 명언 보기">\u21bb</button>' +
          '<button type="button" class="home-tool-btn home-edit-btn" data-action="home-card-edit" data-type="quotes" aria-label="명언 편집" title="명언 추가·수정·삭제">\u270e</button>' +
        '</div>' +
      '</div>' + body +
    '</article>';
  }
  function homeFreeCardHtml(cardId) {
    var c = homeFreeCard(cardId) || { id: cardId, title: FREE_CARD_DEFAULT_TITLES[cardId], items: [] };
    var cur = homeFreeCurrent(cardId);
    var body;
    if (!cur) {
      body = '<p class="hint quote-empty">아직 적어 둔 문장이 없어요. 오른쪽 위 \u270e를 눌러 책 속 문장을 추가해 보세요.</p>';
    } else {
      body = '<div class="free-body">' +
        '<p class="free-text">' + esc(cur.item.text) + '</p>' +
        '<div class="free-foot"><span class="free-count">' + (cur.index + 1) + ' / ' + cur.total + '</span>' +
          '<button type="button" class="link-btn" data-action="home-free-shuffle" data-type="' + esc(cardId) + '">\u21bb 다른 문장</button></div>' +
      '</div>';
    }
    return '<article class="card home-card free-card" data-card="' + esc(cardId) + '">' +
      '<div class="card-head home-card-head"><h3>' + esc(c.title || FREE_CARD_DEFAULT_TITLES[cardId]) + '</h3>' +
        '<div class="home-card-tools">' +
          '<button type="button" class="home-tool-btn home-edit-btn" data-action="home-card-edit" data-type="' + esc(cardId) + '" aria-label="' + esc(c.title || '자유 카드') + ' 편집" title="제목·문장 추가·수정·삭제">\u270e</button>' +
        '</div>' +
      '</div>' + body +
    '</article>';
  }
  /* 홈 카드 편집 오버레이(명언·자유 카드 관리) — 홈의 ✎ 와 설정 › 홈 화면 구성 › 명언·자유 카드 관리 양쪽에서 열림 */
  function homeCardEditOverlayHtml() {
    var ed = state.ui.home && state.ui.home.cardEdit;
    if (!ed || !ed.type) return '';
    var type = ed.type;
    var isQuotes = type === 'quotes';
    var title, listHtml = '', titleInput = '', addAuthor = '';
    if (isQuotes) {
      title = '오늘의 명언 관리';
      var qs = homeQuotes();
      listHtml = qs.length ? qs.map(function (q) {
        return '<li class="hc-row"><span class="hc-text">' + esc(q.text) + (q.author ? '<small> \u2014 ' + esc(q.author) + '</small>' : '') + '</span>' +
          '<span class="hc-actions"><button type="button" class="hc-btn" data-action="home-card-item-edit" data-type="quotes" data-id="' + esc(q.id) + '" aria-label="명언 수정" title="수정">\u270e</button>' +
          '<button type="button" class="hc-btn hc-del" data-action="home-card-item-delete" data-type="quotes" data-id="' + esc(q.id) + '" aria-label="명언 삭제" title="삭제">\u2715</button></span></li>';
      }).join('') : '<li class="hc-empty">명언이 없어요. 아래에서 문장을 추가해 보세요.</li>';
      addAuthor = '<input class="input hc-input" id="home-card-new-author" type="text" maxlength="60" placeholder="지은이(선택)" aria-label="지은이">';
    } else {
      var c = homeFreeCard(type) || { id: type, title: FREE_CARD_DEFAULT_TITLES[type], items: [] };
      title = (c.title || FREE_CARD_DEFAULT_TITLES[type]) + ' 관리';
      titleInput = '<label class="field hc-title-field"><span>카드 제목</span><input class="input" type="text" maxlength="40" data-change="home-free-title" data-type="' + esc(type) + '" value="' + esc(c.title || '') + '" placeholder="' + esc(FREE_CARD_DEFAULT_TITLES[type]) + '"></label>';
      listHtml = c.items.length ? c.items.map(function (it, i) {
        return '<li class="hc-row"><span class="hc-num">' + (i + 1) + '</span><span class="hc-text">' + esc(it.text) + '</span>' +
          '<span class="hc-actions"><button type="button" class="hc-btn" data-action="home-card-item-edit" data-type="' + esc(type) + '" data-id="' + esc(it.id) + '" aria-label="문장 수정" title="수정">\u270e</button>' +
          '<button type="button" class="hc-btn hc-del" data-action="home-card-item-delete" data-type="' + esc(type) + '" data-id="' + esc(it.id) + '" aria-label="문장 삭제" title="삭제">\u2715</button></span></li>';
      }).join('') : '<li class="hc-empty">아직 적어 둔 문장이 없어요. 아래에서 추가해 보세요.</li>';
    }
    return '<div class="home-card-edit-overlay" id="home-card-edit-overlay">' +
      '<div class="home-card-edit-backdrop" data-action="home-card-edit-close" aria-hidden="true"></div>' +
      '<section class="home-card-edit-sheet" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
        '<div class="hc-head"><h3>' + esc(title) + '</h3>' +
          '<button type="button" class="icon-btn" data-action="home-card-edit-close" aria-label="닫기" title="닫기">\u2715</button></div>' +
        titleInput +
        '<ul class="hc-list">' + listHtml + '</ul>' +
        '<div class="hc-add-row">' +
          '<input class="input hc-input" id="home-card-new-text" type="text" maxlength="' + (isQuotes ? '300' : '400') + '" placeholder="' + (isQuotes ? '새 명언을 입력하세요' : '새 문장을 입력하세요') + '" aria-label="새 문장">' +
          addAuthor +
          '<button type="button" class="btn btn-sm btn-primary" data-action="home-card-add" data-type="' + esc(type) + '">추가</button>' +
        '</div>' +
        '<div class="hc-foot">' +
          (isQuotes ? '<button type="button" class="btn btn-xs" data-action="home-card-reset">기본 명언 복원</button>' : '') +
          '<button type="button" class="btn btn-sm btn-primary" data-action="home-card-edit-close">완료</button>' +
        '</div>' +
      '</section>' +
    '</div>';
  }
  function homeDdaySectionHtml() {
    var today = todayISO();
    var all = allDdayItems().filter(function (it) { return it.days != null && it.days >= 0; });
    var mine = all.filter(function (it) { return it.type === 'dday'; }).slice(0, 4);
    var others = all.filter(function (it) { return it.type !== 'dday'; }).slice(0, 4);
    function boxes(list, cls) {
      return '<div class="dday-boxes ' + cls + '" role="group" aria-label="' + (cls === 'dday-boxes--mine' ? '내 디데이' : '일정 기념일 공휴일') + '">' + list.map(function (it) {
        var ddCls = it.days === 0 ? ' is-today' : '';
        return '<button type="button" class="dday-box' + ddCls + '" data-action="home-open-dday" data-type="' + esc(it.type) + '" data-id="' + esc(it.id) + '" title="' + esc(it.title + ' \u00b7 ' + it.dateLabel) + '">' +
          '<span class="dday-box-dday">' + esc(it.days === 0 ? 'D-DAY' : ddayLabelSigned(it.days)) + '</span>' +
          '<span class="dday-box-title">' + esc(it.title) + '</span>' +
          '<span class="dday-box-date">' + esc(it.dateLabel) + '</span></button>';
      }).join('') + '</div>';
    }
    return '<section class="dday-section home-card" data-card="dday" aria-label="다가오는 디데이">' +
      '<div class="dday-section-head"><h3 class="dday-section-title">다가오는 디데이</h3>' +
      '<button type="button" class="link-btn" data-action="goto-schedule-tab" data-tab="ddays">디데이 보기 \u2192</button></div>' +
      (mine.length ? '<h4 class="dday-sub">내 디데이</h4>' + boxes(mine, 'dday-boxes--mine') : '') +
      (others.length ? '<h4 class="dday-sub">일정 \u00b7 기념일 \u00b7 공휴일</h4>' + boxes(others, 'dday-boxes--others') : '') +
      (!mine.length && !others.length ? '<p class="hint">다가오는 디데이\u00b7일정\u00b7공휴일이 없어요.</p>' : '') +
    '</section>';
  }
  function renderHome() {
    if (!hasAnyData()) return renderOnboarding();
    var d = state.data;
    var ui = state.ui.home;
    var today = todayISO();
    var monthCur = today.slice(0, 7);
    ui.month = monthCur;
    var mem = ensureMemory();

    var memHtml;
    if (!mem) {
      memHtml = '<article class="card memory-card" data-card="memory"><div class="card-head home-card-head"><h3>다시 꺼낸 하루</h3></div>' +
        '<div class="memory-empty">아직 꺼내 볼 일기가 없어요. 오른쪽 아래 + 버튼으로 오늘 첫 일기를 남겨 볼까요?</div></article>';
    } else {
      var daysAgo = Math.max(0, daysBetween(mem.date, today));
      var yearsAgo = Math.floor(daysAgo / 365.25);
      var agoText = daysAgo === 0 ? '오늘 기록한 일기예요' : (fmtNum(daysAgo) + '일 전' + (yearsAgo >= 1 ? ' \u00b7 ' + yearsAgo + '년 전' : ''));
      var mdt = parseISODate(mem.date);
      var mday = mdt ? mdt.getDate() : '';
      var mwd = mdt ? '일월화수목금토'[mdt.getDay()] : '';
      var mtags = (mem.tags && mem.tags.length) ? '<span class="entry-tag">#' + esc(mem.tags[0]) + (mem.tags.length > 1 ? ' +' + (mem.tags.length - 1) : '') + '</span> ' : '';
      var memPhotos = diaryAllPhotos(mem);
      var mThumb = memPhotos.length ? '<span class="entry-thumb"><img src="' + photoSrc(memPhotos[0]) + '" alt="추억 일기 사진 미리보기" loading="lazy"></span>' : '';
      memHtml = '<article class="card memory-card" data-card="memory">' +
        '<div class="card-head home-card-head"><h3>다시 꺼낸 하루</h3>' +
          '<div class="seg seg-sm" role="group" aria-label="추억 고르기 방식">' +
            '<button type="button" class="seg-btn' + (ui.memoryMode === 'today' ? ' is-active' : '') + '" data-action="memory-mode" data-mode="today">오늘(월\u00b7일) 우선</button>' +
            '<button type="button" class="seg-btn' + (ui.memoryMode === 'random' ? ' is-active' : '') + '" data-action="memory-mode" data-mode="random">전체 랜덤</button>' +
          '</div></div>' +
        '<div class="memory-meta"><span class="memory-ago">' + esc(agoText) + '</span>' +
          '<button type="button" class="memory-shuffle-btn" data-action="memory-shuffle" aria-label="다른 추억 보기">\u21bb 다른 추억</button></div>' +
        '<button type="button" class="entry-row diary-entry memory-row" data-action="open-diary-from-home" data-id="' + esc(mem.id) + '">' +
          '<span class="entry-date"><strong>' + esc(mday) + '</strong><small>' + esc(mwd) + '</small></span>' +
          '<span class="entry-main"><span class="entry-title">' + esc(diaryDisplayTitle(mem)) + '</span>' +
          '<span class="entry-snippet">' + esc(mem.date.slice(0, 4)) + ' \u00b7 ' + mtags + esc(snippet(plainOf(mem), 110)) + '</span></span>' +
          mThumb +
        '</button>' +
      '</article>';
    }

    var ddHtml = homeDdaySectionHtml();

    /* 오늘의 일정·기념일·공휴일 (있을 때만) */
    var tevs = dayEvents(today);
    var todayHtml = '';
    if (tevs.length) {
      var trows = tevs.map(function (ev) {
        var badge = ev.type === 'holiday' ? '<span class="hol-badge">공휴일</span>' : (ev.type === 'memorial' ? '<span class="ev-tag ev-tag-memorial">\u2605 기념일</span>' : '<span class="ev-tag ev-tag-schedule">\u00b7 일정</span>');
        return '<li class="today-ev">' + badge + '<span class="today-ev-title">' + esc(ev.title) + '</span></li>';
      }).join('');
      todayHtml = '<section class="card today-card home-card" data-card="today"><div class="card-head"><h3>오늘 \u00b7 ' + esc(fmtKoDate(today)) + '</h3>' +
        '<button type="button" class="link-btn" data-action="goto-schedule-tab" data-tab="events">일정\u00b7기념일 보기 \u2192</button></div>' +
        '<ul class="today-ev-list">' + trows + '</ul></section>';
    }

    /* 이번 달 계획 진행률 + 미완료 2~3개 바로 체크 */
    var mp = monthPlanProgress(monthCur);
    var mpList = monthPlans(monthCur);
    var mpUndone = mpList.filter(function (x) { return !x.done; }).slice(0, 3);
    var mpHtml = '<section class="card plan-card home-card"><div class="card-head"><h3>이번 달 계획 \u00b7 ' + parseInt(monthCur.slice(5, 7), 10) + '월</h3>' +
        '<button type="button" class="link-btn" data-action="goto-schedule-tab" data-tab="plans">월계획 관리 \u2192</button></div>' +
      '<div class="progress-row"><span class="progress-label">달성률 <strong>' + mp.pct + '%</strong> (' + mp.done + '/' + mp.total + ')</span>' + progressBarHtml(mp.pct) + '</div>' +
      (mpUndone.length
        ? '<div class="home-plan-list">' + mpUndone.map(function (x) {
            return '<label class="plan-check"><input type="checkbox" data-change="home-plan-check" data-id="' + esc(x.id) + '"><span>' + esc(x.text) + '</span></label>';
          }).join('') + '</div>'
        : '<p class="hint">' + (mpList.length ? '이번 달 계획을 모두 끝냈어요! \ud83c\udf89' : '이번 달 계획이 아직 없어요. [월계획 관리]에서 할 일을 추가해 보세요.') + '</p>') +
    '</section>';

    /* 진행 중인 목표 진행 바 */
    var ongoing = (d.goals || []).filter(function (g) { var pr = goalProgress(g); return pr.pct < 100 || pr.total === 0; });
    var goalsHtml = '';
    if ((d.goals || []).length) {
      var grows = ongoing.slice(0, 4).map(function (g) {
        var pr = goalProgress(g);
        return '<li class="goal-row"><div class="goal-row-top"><button type="button" class="goal-row-title" data-action="home-open-goal" data-id="' + esc(g.id) + '">' + esc(g.title || '(제목 없음)') + '</button>' +
          '<span class="goal-cat">' + esc(goalCategoryLabel(g.category)) + '</span><span class="goal-pct">' + pr.pct + '%</span></div>' + progressBarHtml(pr.pct) + '</li>';
      }).join('');
      goalsHtml = '<section class="card goals-card home-card"><div class="card-head"><h3>진행 중인 목표</h3>' +
        '<button type="button" class="link-btn" data-action="goto-schedule-tab" data-tab="goals">목표 관리 \u2192</button></div>' +
        (grows ? '<ul class="goal-row-list">' + grows + '</ul>' : '<p class="hint">진행 중인 목표가 없어요. 모두 달성했거나 아직 목표를 세우지 않았어요.</p>') + '</section>';
    }

    var cards = {
      quotes: function () { return homeQuotesCardHtml(); },
      free1: function () { return homeFreeCardHtml('free1'); },
      free2: function () { return homeFreeCardHtml('free2'); },
      memory: function () { return memHtml; },
      dday: function () { return ddHtml; },
      today: function () { return todayHtml; },
      plans: function () { return mpHtml + goalsHtml; }
    };
    var layout = homeLayout();
    var body = '';
    layout.order.forEach(function (id) {
      if (layout.hidden[id]) return;
      var fn = cards[id];
      if (!fn) return;
      var piece = fn();
      if (!piece) return;
      if (id === 'plans') piece = '<div class="home-grid" data-card="plans">' + piece + '</div>';
      body += piece;
    });
    if (!body) body = '<p class="empty-note">홈에 표시할 카드가 모두 꺼져 있어요. 설정 \u203a 홈 화면 구성에서 다시 켜거나 오른쪽 위 ✎로 카드를 편집해 보세요.</p>';

    return '<section class="view view-home view-scroll"><div class="home-wrap">' +
      pendingDraftBannerHtml() +
      '<div class="hero-row">' +
        '<div><h1 class="page-title">홈</h1><p class="page-sub">오늘 하루를 기록해요.</p></div>' +
        '<button type="button" class="btn btn-xs home-layout-btn" data-action="nav" data-view="settings">\u2699\ufe0f 홈 화면 구성</button>' +
      '</div>' +
      body +
      '<div class="stat-strip">' +
        '<span class="stat-pill">일기 <strong>' + d.diaries.length + '</strong></span>' +
        '<span class="stat-pill">수필\u00b7메모 <strong>' + d.essays.length + '</strong></span>' +
        '<span class="stat-pill">편지 <strong>' + d.letters.length + '</strong></span>' +
        '<span class="stat-pill">일정 <strong>' + d.schedules.length + '</strong></span>' +
        '<span class="stat-pill">기념일 <strong>' + d.memorials.length + '</strong></span>' +
        '<span class="stat-pill">목표 <strong>' + (d.goals || []).length + '</strong></span>' +
        '<span class="stat-pill">디데이 <strong>' + (d.ddays || []).length + '</strong></span>' +
        (d.sample ? '<span class="stat-pill stat-sample">샘플 데이터</span>' : '') +
      '</div>' +
      '</div></section>';
  }

  /* ---------------------------------------------------------------------
   * 13. 일기장 (보지마 다쳐)
   * ------------------------------------------------------------------- */
  var DIARY_FILTERS = [
    ['thisWeek', '이번주 일기'], ['thisMonth', '이번달 일기'], ['thisYear', '올해 쓴 일기'],
    ['last3Months', '최근 석달 일기'], ['last6Months', '최근 6개월 일기'], ['onThisDay', '매년 오늘 일기'], ['all', '전체 일기']
  ];
  function diaryIdCompare(a, b) { return String(a.id) < String(b.id) ? -1 : (String(a.id) > String(b.id) ? 1 : 0); }
  function blankDiary(date) {
    return {
      _new: true, id: null, legacyId: null, date: date || todayISO(), title: '', weather: '', feel: '', feelEmoji: '',
      wakeup: '', sleep: '', content: '', contentHtml: '', audios: [], location: null, tags: [], areas: ['', '', ''], photos: [], back: null, backColor: 16777215, hasRtf: false
    };
  }
  function draftFromDiary(d) {
    return {
      _new: false, id: d.id, legacyId: d.legacyId, date: d.date, title: d.title, weather: d.weather, feel: d.feel,
      feelEmoji: d.feelEmoji || '',
      wakeup: d.wakeup, sleep: d.sleep, content: d.content, contentHtml: d.contentHtml || '',
      audios: (d.audios || []).map(function (a) { return { id: a.id, mime: a.mime, data: a.data, dur: a.dur || 0, name: a.name || '' }; }),
      location: d.location ? { lat: d.location.lat, lng: d.location.lng, label: d.location.label } : null,
      tags: (d.tags || []).slice(), areas: d.areas.slice(),
      photos: (d.photos || []).map(function (p) { return { id: p.id, mime: p.mime, data: p.data, w: p.w || 0, h: p.h || 0 }; }),
      back: d.back ? { mime: d.back.mime, data: d.back.data } : null,
      backColor: d.backColor, hasRtf: d.hasRtf
    };
  }
  /* v1.3.14: 쓰기 중 뒤로가기·앱 종료 대비 자동 임시저장(초안) — localStorage에 보관하고 '이어서 쓰기' 배너로 복구 */
  var PENDING_DRAFT_KEY = 'withme.pendingDraft.v1';
  function readPendingDraft() {
    try {
      var raw = localStorage.getItem(PENDING_DRAFT_KEY);
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (!o || !o.draft || typeof o.draft !== 'object') return null;
      return o;
    } catch (e) { return null; }
  }
  function writePendingDraft(o) {
    try {
      if (!o) { if (typeof localStorage.removeItem === 'function') localStorage.removeItem(PENDING_DRAFT_KEY); else localStorage.setItem(PENDING_DRAFT_KEY, ''); return false; }
      localStorage.setItem(PENDING_DRAFT_KEY, JSON.stringify(o));
      return true;
    } catch (e) { return false; }
  }
  function hasPendingDraft() { return !!readPendingDraft(); }
  function diaryDraftDirty(dr) {
    if (!dr) return false;
    if (dr._new) {
      return !!((dr.title || '').trim() || (dr.content || '').trim() || (dr.contentHtml || '').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim() ||
        (dr.feel || '').trim() || (dr.feelEmoji || '').trim() || (dr.weather || '').trim() || (dr.tags && dr.tags.length) ||
        (dr.audios && dr.audios.length) || dr.location || (dr.photos && dr.photos.length) ||
        (dr.areas && (dr.areas[0] || dr.areas[1] || dr.areas[2])));
    }
    var orig = findDiary(dr.id);
    if (!orig) return true;
    try { return JSON.stringify(draftFromDiary(orig)) !== JSON.stringify(dr); } catch (e) { return true; }
  }
  function savePendingDraft(dr, opts) {
    opts = opts || {};
    if (!dr) return false;
    if (opts.onlyDirty !== false && !diaryDraftDirty(dr)) return false;
    var payload = {
      isNew: !!dr._new, id: dr._new ? null : (dr.id || null), date: dr.date || todayISO(),
      title: (dr.title || '').trim(), savedAt: new Date().toISOString(),
      draft: JSON.parse(JSON.stringify(dr))
    };
    return writePendingDraft(payload);
  }
  function clearPendingDraft() {
    try { if (typeof localStorage.removeItem === 'function') localStorage.removeItem(PENDING_DRAFT_KEY); else localStorage.setItem(PENDING_DRAFT_KEY, ''); } catch (e) { /* noop */ }
    return true;
  }
  function pendingDraftBannerHtml() {
    var p = readPendingDraft();
    if (!p) return '';
    if (state.ui.view === 'diary' && (state.ui.diary.mode === 'edit' || state.ui.diary.mode === 'new')) return '';
    var t = p.title ? ' · ' + p.title : '';
    var dateTxt = validDateStr(p.date) ? fmtKoDateShort(p.date) : '';
    return '<div class="draft-banner" id="draft-banner" role="region" aria-label="임시저장 초안">' +
      '<span class="draft-banner-text">✏️ <strong>임시저장된 일기</strong>' + (dateTxt ? ' ' + esc(dateTxt) : '') + esc(t) + '</span>' +
      '<span class="draft-banner-actions">' +
        '<button type="button" class="btn btn-xs btn-primary" data-action="draft-resume">이어서 쓰기</button>' +
        '<button type="button" class="btn btn-xs btn-danger-ghost" data-action="draft-discard">버리기</button>' +
      '</span></div>';
  }
  function resumePendingDraft() {
    var p = readPendingDraft();
    if (!p) { toast('이어서 쓸 초안이 없어요.'); return false; }
    navMarkCurrent();
    var ui = state.ui.diary;
    state.ui.view = 'diary';
    ui.mobileTab = 'list';
    var dr = JSON.parse(JSON.stringify(p.draft));
    if (!dr._new && (!dr.id || !findDiary(dr.id))) { dr._new = true; dr.id = null; }
    ui.month = (dr.date || todayISO()).slice(0, 7);
    ui.calDate = dr.date || todayISO();
    ui.weekAnchor = ui.calDate;
    ui.selectedId = dr._new ? null : dr.id;
    ui.draft = dr;
    ui.mode = dr._new ? 'new' : 'edit';
    ui.editorOpen = true;
    ui.labelEdit = false;
    ui.returnFrom = null;
    ui.fromHome = false;
    richStart('diary');
    navPush('editor');
    render();
    toast('임시저장한 일기를 이어서 씁니다.');
    return true;
  }
  function discardPendingDraft() {
    clearPendingDraft();
    toast('임시저장한 초안을 버렸어요.');
    render();
    return true;
  }
  function addMonthsToISO(iso, delta) {
    var d = parseISODate(iso);
    if (!d) return iso;
    var y = d.getFullYear(), m = d.getMonth() + delta, day = d.getDate();
    var last = new Date(y, m + 1, 0).getDate();
    return isoOfDate(new Date(y, m, Math.min(day, last)));
  }
  function prevMonthStr(today) {
    var ym = today.slice(0, 7).split('-');
    var y = parseInt(ym[0], 10), m = parseInt(ym[1], 10) - 1;
    if (m < 1) { m = 12; y -= 1; }
    return y + '-' + pad2(m);
  }
  /* v1.3.1 주간 달력: 월요일 시작 [월,화,수,목,금,토,일] — 월~토 2×3 + 일요일 전체 폭 */
  function diaryWeekDates(anchorIso) {
    var d = parseISODate(anchorIso) || parseISODate(todayISO());
    var mondayOffset = (d.getDay() + 6) % 7;
    var start = new Date(d.getFullYear(), d.getMonth(), d.getDate() - mondayOffset);
    var out = [];
    for (var i = 0; i < 7; i++) out.push(isoOfDate(new Date(start.getFullYear(), start.getMonth(), start.getDate() + i)));
    return out;
  }
  function diaryInScope(d, scope, today, monthStr) {
    var date = d.date || '';
    if (scope === 'all') return true;
    if (scope === 'month') return date.slice(0, 7) === monthStr;
    if (scope === 'thisWeek') {
      var w = diaryWeekDates(today);
      return date >= w[0] && date <= w[6];
    }
    if (scope === 'thisMonth') return date.slice(0, 7) === today.slice(0, 7);
    if (scope === 'thisYear') return date.slice(0, 4) === today.slice(0, 4);
    if (scope === 'last3Months') return date >= addMonthsToISO(today, -3) && date <= today;
    if (scope === 'last6Months') return date >= addMonthsToISO(today, -6) && date <= today;
    if (scope === 'onThisDay') return date.slice(5) === today.slice(5);
    return true;
  }
  function diaryScopeLabel(scope, today, monthStr) {
    if (scope === 'month') {
      var ym = monthStr.split('-');
      return ym[0] + '년 ' + (+ym[1]) + '월 일기';
    }
    if (scope === 'onThisDay') return '매년 오늘(' + fmtMMDD(today.slice(5)) + ') 일기';
    for (var i = 0; i < DIARY_FILTERS.length; i++) if (DIARY_FILTERS[i][0] === scope) return DIARY_FILTERS[i][1];
    return '전체 일기';
  }
  function diaryListData() {
    var ui = state.ui.diary;
    var q = ui.query.trim().toLowerCase();
    var today = todayISO();
    if (!ui.month) ui.month = today.slice(0, 7);
    var scope = ui.listMode === 'month' ? 'month' : ui.listMode;
    /* v1.3.14: 연도별로 넘겨 보는 목록(thisYear)은 listYear 기준 연도로 표시 */
    var listYear = (scope === 'thisYear') ? String(ui.listYear || today.slice(0, 4)) : today.slice(0, 4);
    var scToday = (scope === 'thisYear') ? (listYear + today.slice(4)) : today;
    var list = state.data.diaries.filter(function (d) {
      if (!diaryInScope(d, scope, scToday, ui.month)) return false;
      if (!q) return true;
      return itemSearchText(d).indexOf(q) >= 0;
    });
    list.sort(function (a, b) { return a.date < b.date ? 1 : (a.date > b.date ? -1 : (a.id < b.id ? -1 : 1)); });
    var label = diaryScopeLabel(scope, scToday, ui.month);
    if (scope === 'thisYear') label = listYear + '년 일기';
    return { list: list, q: q, scope: scope, label: label, year: listYear };
  }
  function listMonthPickHtml() {
    var ui = state.ui.diary;
    var ym = (ui.month || todayISO().slice(0, 7)).split('-');
    var year = parseInt(ym[0], 10), month = parseInt(ym[1], 10);
    var yr = yearRange();
    var opts = '';
    for (var y = yr.min; y <= yr.max; y++) opts += '<option value="' + y + '"' + (y === year ? ' selected' : '') + '>' + y + '년</option>';
    var mopts = '';
    for (var m = 1; m <= 12; m++) mopts += '<option value="' + m + '"' + (m === month ? ' selected' : '') + '>' + m + '월</option>';
    return '<div class="cal-jump list-jump' + (ui.listMode === 'month' ? ' is-active' : '') + '">' +
      '<button type="button" class="icon-btn" data-action="diary-list-prev" aria-label="이전 달">‹</button>' +
      '<select class="select" data-change="diary-list-year" aria-label="목록 연도">' + opts + '</select>' +
      '<select class="select" data-change="diary-list-month" aria-label="목록 월">' + mopts + '</select>' +
      '<button type="button" class="icon-btn" data-action="diary-list-next" aria-label="다음 달">›</button>' +
    '</div>';
  }
  /* v1.3.12: 일기 목록 오른쪽 하단 태그 배지 — 최대 1개만 고정하고 나머지는 +N (예: #7Days +2) */
  function diaryListTagsHtml(tags) {
    var list = (tags || []).filter(function (t) { return String(t == null ? '' : t).trim() !== ''; });
    if (!list.length) return '';
    var show = list.slice(0, 1);
    var extra = list.length - show.length;
    return '<span class="entry-tags" aria-label="태그">' +
      show.map(function (t) { return '<span class="entry-tag">#' + esc(t) + '</span>'; }).join('') +
      (extra > 0 ? '<span class="entry-tag entry-tag-more">+' + extra + '</span>' : '') +
      '</span>';
  }
  function diaryListInner() {
    var ui = state.ui.diary;
    var data = diaryListData();
    var heading = data.label + (data.q ? ' · 검색 “' + data.q + '”' : '');
    var rows = data.list.map(function (d) {
      var dt = parseISODate(d.date);
      var day = dt ? dt.getDate() : '';
      var wd = dt ? '일월화수목금토'[dt.getDay()] : '';
      var active = (ui.selectedId === d.id && ui.mode !== 'new');
      /* v1.3.12: 태그는 오른쪽 하단 고정 · 최대 1개만 고정하고 남는 개수는 +N */
      var tagsHtml = diaryListTagsHtml(d.tags);
      return '<button type="button" class="entry-row diary-entry' + (active ? ' is-active' : '') + (ui.scrollToDate === d.date ? ' is-flash' : '') + '" data-action="diary-open-entry" data-id="' + esc(d.id) + '" data-date="' + esc(d.date) + '">' +
        '<span class="entry-date"><strong>' + day + '</strong><small>' + wd + '</small></span>' +
        '<span class="entry-main"><span class="entry-title">' + esc(diaryDisplayTitle(d)) + '</span>' +
        '<span class="entry-snippet">' + esc(d.date.slice(0, 4)) + ' · ' + esc(snippet(plainOf(d), 110)) + '</span></span>' +
        tagsHtml +
        '</button>';
    }).join('');
    if (!rows) rows = '<p class="empty-note">' + (data.q ? '이 조건에서 “‘' + esc(data.q) + '’ 검색 결과가 없어요.' : '이 기간에는 일기가 없어요. 날짜를 눌러 새로 써 보세요.') + '</p>';
    return '<div class="list-heading"><h2 class="pane-title">' + esc(heading) + '</h2><span class="pane-sub">' + data.list.length + '편</span></div>' +
      '<div class="entry-list">' + rows + '</div>';
  }
  function refreshDiaryList() {
    var el = document.getElementById('diary-list-body');
    if (el) el.innerHTML = diaryListInner();
  }
  function diaryFeelCellHtml(ds) {
    if (!ds.length) return '<div class="cal-feel is-empty" aria-hidden="true"></div>';
    var em = diaryFeelEmoji(ds[ds.length - 1]);
    return '<div class="cal-feel" title="' + esc(em + (ds.length > 1 ? ' 외 ' + (ds.length - 1) + '편' : '')) + '">' +
      '<span class="cal-feel-emoji">' + esc(em) + '</span>' + (ds.length > 1 ? '<small class="cal-feel-more">+' + (ds.length - 1) + '</small>' : '') + '</div>';
  }
  /* 달력 칸 하나 — 월간 보기에서는 칸 안 글을 누를 수 없음(날짜 칸 선택 → 아래 목록에서 읽기).
   * 주간 보기(v1.3.2): 월요일 전체 폭 + 화~일 2×3 · 큰 날짜+요일 · 본문 미리보기 · 우하단 + 버튼(그날 새 일기) · 칸 안 글 바로 읽기 */
  function calCellHtml(iso, opts) {
    opts = opts || {};
    var ui = state.ui.diary;
    var view = opts.view || 'month';
    var isWeek = view === 'week';
    var other = !!opts.other;
    var showDiary = (ui.calFilterDiary !== false);
    var showEvent = (ui.calFilterEvent !== false);
    var dmap = diaryMapByDate();
    var ds = showDiary ? (dmap[iso] || []).slice().sort(diaryIdCompare) : [];
    var evs = showEvent ? dayEvents(iso) : [];
    var hol = showEvent ? holidayOn(iso) : '';
    var today = todayISO();
    var sel = opts.sel != null ? opts.sel : (ui.calDate === iso);
    var dt = parseISODate(iso);
    var dayNum = opts.dayNum != null ? opts.dayNum : (dt ? dt.getDate() : '');
    var wd = dt ? '일월화수목금토'[dt.getDay()] : '';
    /* v1.3.2: 주간 보기의 전체 폭(큰 칸)은 일요일 → 월요일 */
    var isFeatured = !!(isWeek && dt && dt.getDay() === 1);
    var cls = 'cal-cell cal-cell--' + view + (isFeatured ? ' cal-cell--mon' : '') + (other ? ' is-other' : '') + (iso === today ? ' is-today' : '') +
      (ds.length ? ' has-diary' : '') + (evs.length ? ' has-event' : '') + (hol ? ' is-holiday' : '') +
      (sel ? ' is-selected' : '') + (ui.calMode === 'feel' ? ' is-feel-mode' : '');
    if (!showDiary && !showEvent) cls += ' is-filtered';
    var tips = [fmtKoDate(iso)];
    if (hol) tips.push('공휴일: ' + hol);
    ds.forEach(function (d) { tips.push('일기: ' + diaryDisplayTitle(d)); });
    evs.forEach(function (e) { if (e.type === 'memorial') tips.push('기념일: ' + e.title); else if (e.type === 'schedule') tips.push('일정: ' + e.title); });

    var badges = (evs.some(function (e) { return e.type === 'memorial'; }) ? '<span class="cal-star" aria-hidden="true">★</span>' : '');
    /* v1.3.13: 월간 달력 — 일기가 2편 이상인 날은 날짜 옆에 작은 개수 배지(2, 3…)로 1편/여러 편을 구분 */
    var countBadge = (!isWeek && ds.length >= 2)
      ? '<span class="cal-count-badge" title="일기 ' + ds.length + '편" aria-label="일기 ' + ds.length + '편">' + ds.length + '</span>' : '';
    var top = isWeek
      ? '<div class="cal-cell-top cal-cell-top--week"><span class="cal-day cal-day--week">' + esc(dayNum) + '</span><span class="cal-weekday">' + esc(wd) + '</span>' + badges + '</div>'
      : '<div class="cal-cell-top"><span class="cal-day">' + esc(dayNum) + '</span><span class="cal-top-marks">' + badges + countBadge + '</span></div>';
    var addBtn = isWeek
      ? '<button type="button" class="cal-cell-add" data-action="diary-write-date" data-date="' + esc(iso) + '" aria-label="' + esc(fmtKoDate(iso)) + ' 새 일기 쓰기" title="이 날 일기 쓰기">+</button>'
      : '';

    if (ui.calMode === 'feel') {
      return '<div class="' + cls + '" data-action="diary-cal-select" data-date="' + iso + '" title="' + esc(tips.join(' / ')) + '" role="button" tabindex="0">' +
        top + diaryFeelCellHtml(ds) + addBtn + '</div>';
    }

    var entriesHtml = '';
    if (ds.length) {
      /* v1.3.14: 한 날짜에 일기가 여러 개면 칸을 공평하게 나눠(글당 1~2줄) 넘치는 만큼 +N건 */
      var maxEntries = isWeek ? (isFeatured ? 3 : 2) : 2;
      var shown = ds.slice(0, maxEntries);
      for (var j = 0; j < shown.length; j++) {
        var dd = shown[j];
        if (!isWeek) {
          /* 월간: 칸 안 제목은 표시만 하고 누를 수 없음 (날짜 칸 클릭 → 바텀시트에서 읽기) */
          entriesHtml += '<span class="cal-entry" title="' + esc(diaryDisplayTitle(dd)) + '">' + esc(diaryDisplayTitle(dd)) + '</span>';
        } else {
          /* 주간: 큰 제목 + 넉넉한 본문 미리보기, 칸 안 글을 바로 눌러 읽기 */
          var preview = snippet(plainOf(dd), isFeatured ? 170 : 78);
          entriesHtml += '<button type="button" class="cal-entry cal-entry-btn cal-entry-btn--blog" data-action="diary-cal-entry" data-date="' + iso + '" data-id="' + esc(dd.id) + '" title="' + esc(diaryDisplayTitle(dd)) + '">' +
            '<span class="cal-entry-title">' + (dd.feelEmoji ? '<span class="cal-entry-emoji" aria-hidden="true">' + esc(dd.feelEmoji) + '</span>' : '') + esc(diaryDisplayTitle(dd)) + '</span>' +
            (preview ? '<span class="cal-entry-preview">' + esc(preview) + '</span>' : '') + '</button>';
        }
      }
      if (ds.length > maxEntries) entriesHtml += '<span class="cal-more cal-more--badge">+' + (ds.length - maxEntries) + '건</span>';
    }
    var evHtml = '';
    if (evs.length) {
      var maxEv = isWeek ? 6 : 2;
      var shownEv = evs.slice(0, maxEv);
      for (var k = 0; k < shownEv.length; k++) {
        var ev = shownEv[k];
        if (ev.type === 'holiday') evHtml += '<span class="cal-ev ev-holiday" title="공휴일: ' + esc(ev.title) + '">' + esc(ev.title) + '</span>';
        else if (ev.type === 'memorial') evHtml += '<span class="cal-ev ev-memorial" title="기념일: ' + esc(ev.title) + '">★ ' + esc(ev.title) + '</span>';
        else evHtml += '<span class="cal-ev ev-schedule" title="일정: ' + esc(ev.title) + '">· ' + esc(ev.title) + '</span>';
      }
      if (evs.length > maxEv) evHtml += '<span class="cal-ev-more">+' + (evs.length - maxEv) + '</span>';
    }
    var entriesCls = 'cal-entries' + (isWeek ? (' cal-entries--week' + (ds.length ? ' cal-entries--n' + Math.min(ds.length, 3) : '') + (ds.length > 1 ? ' cal-entries--multi' : '')) : (ds.length === 1 ? ' has-one' : (ds.length > 1 ? ' cal-entries--multi' : '')));
    /* v1.3.14: 주간 달력 동적 높이 — 그 주 실제 일기 개수·글 길이에 비례해 더 많은 날을 더 높게 */
    var dynStyle = '';
    if (isWeek && opts.sel !== false) {
      var dh = calWeekCellHeight(iso, shown ? shown.length : 0, ds);
      if (dh) dynStyle = ' style="min-height:' + dh + 'px"';
    }
    return '<div class="' + cls + '" data-action="diary-cal-select" data-date="' + iso + '" title="' + esc(tips.join(' / ')) + '" role="button" tabindex="0"' + dynStyle + '>' +
      top +
      '<div class="' + entriesCls + '">' + entriesHtml + '</div>' +
      '<div class="cal-events">' + evHtml + '</div>' +
      addBtn +
      '</div>';
  }
  function calMonthGridHtml(monthStr, opts) {
    opts = opts || {};
    var viewName = opts.view || 'month';
    var ym = (monthStr || todayISO().slice(0, 7)).split('-');
    var year = parseInt(ym[0], 10), month = parseInt(ym[1], 10);
    var first = new Date(year, month - 1, 1);
    var startDow = first.getDay();
    var dim = new Date(year, month, 0).getDate();
    var totalCells = Math.ceil((startDow + dim) / 7) * 7;
    var cellsHtml = '';
    for (var c = 0; c < totalCells; c++) {
      var dayNum = c - startDow + 1;
      var dateObj = new Date(year, month - 1, dayNum);
      var iso = isoOfDate(dateObj);
      var other = (dayNum < 1 || dayNum > dim);
      var shownDay = dayNum < 1 ? new Date(year, month - 1, dayNum).getDate() : (dayNum > dim ? dayNum - dim : dayNum);
      cellsHtml += calCellHtml(iso, { view: viewName, other: other, dayNum: shownDay, sel: opts.sel === false ? false : undefined });
    }
    return '<div class="cal-weekdays" aria-hidden="true"><span>일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span>토</span></div>' +
      '<div class="cal-grid cal-grid--' + viewName + '">' + cellsHtml + '</div>';
  }
  function diaryCalMonthGrid(viewName) {
    var ui = state.ui.diary;
    return '<div class="big-cal big-cal--month">' + calMonthGridHtml(ui.month || todayISO().slice(0, 7), { view: 'month' }) + '</div>';
  }
  /* v1.3.14: 주간 달력 칸 높이 — 기본(월 150px · 화~일 135px) + 그 날 일기 개수/글 길이에 비례해 더 높게(최대 320px) */
  function calWeekCellHeight(iso, shownCount, ds) {
    var dt = parseISODate(iso);
    if (!dt) return 0;
    var base = dt.getDay() === 1 ? 150 : 135;
    var list = ds || diariesOnDate(iso);
    var n = list.length;
    if (!n) return base;
    var extraEntries = Math.max(0, n - 1);
    var lines = 0;
    list.forEach(function (d) { lines += Math.max(1, Math.ceil(str(plainOf(d)).length / 90)); });
    var bonus = Math.min(extraEntries, 4) * 30 + Math.min(3, Math.max(0, lines - n)) * 14;
    return Math.min(320, base + bonus);
  }
  /* 주간 달력 v1.3.2 — 맨 위 월요일 전체 폭(1칸) + 아래 화~일 2열 × 3행 */
  function calWeekGridHtml(anchorIso, opts) {
    opts = opts || {};
    var dates = diaryWeekDates(anchorIso || todayISO());
    var cellsHtml = dates.map(function (iso) {
      var d = parseISODate(iso);
      return calCellHtml(iso, { view: 'week', other: false, dayNum: d ? d.getDate() : '', sel: opts.sel === false ? false : undefined });
    }).join('');
    var label = fmtKoDateShort(dates[0]) + ' ~ ' + fmtKoDateShort(dates[6]);
    return '<div class="week-label">' + esc(label) + '</div>' +
      '<div class="cal-grid cal-grid--week cal-grid--week2">' + cellsHtml + '</div>';
  }
  function diaryCalWeekGrid() {
    var ui = state.ui.diary;
    var anchor = ui.weekAnchor || ui.calDate || todayISO();
    return '<div class="big-cal big-cal--week">' + calWeekGridHtml(anchor) + '</div>';
  }
  /* 달력 좌우 스와이프(횡스크롤 캐러셀): 이전 | 현재 | 다음 3장을 가로로 놓고 옆으로 밀어 월/주 이동 */
  function calCarouselHtml() {
    var ui = state.ui.diary;
    var isWeek = ui.calView === 'week';
    if (!ui.month) ui.month = todayISO().slice(0, 7);
    var cur, prevP, nextP;
    if (isWeek) {
      var anchor = ui.weekAnchor || ui.calDate || todayISO();
      var d = parseISODate(anchor) || parseISODate(todayISO());
      cur = anchor;
      prevP = isoOfDate(new Date(d.getFullYear(), d.getMonth(), d.getDate() - 7));
      nextP = isoOfDate(new Date(d.getFullYear(), d.getMonth(), d.getDate() + 7));
    } else {
      cur = ui.month;
      prevP = prevMonthOf(cur);
      nextP = nextMonthOf(cur);
    }
    function slideHtml(period, center) {
      var inner = isWeek ? calWeekGridHtml(period, { sel: center ? undefined : false }) : calMonthGridHtml(period, { view: 'month', sel: center ? undefined : false });
      return '<div class="cal-slide" data-slide="' + (center ? 0 : (period === prevP ? -1 : 1)) + '" data-period="' + esc(period) + '">' +
        '<div class="big-cal big-cal--' + (isWeek ? 'week' : 'month') + '">' + inner + '</div></div>';
    }
    return '<div class="cal-carousel" id="cal-carousel" data-cal-carousel="1" data-cal-kind="' + (isWeek ? 'week' : 'month') + '" tabindex="0" aria-label="달력 (좌우로 밀어 ' + (isWeek ? '주' : '월') + ' 이동)">' +
      slideHtml(prevP, false) + slideHtml(cur, true) + slideHtml(nextP, false) +
    '</div>';
  }
  /* 스크롤 위치의 페이지(0=이전,1=현재,2=다음) → 이동 방향. -1/1 또는 0 */
  function calSwipePage(scrollLeft, width) {
    if (!width || width <= 0) return 0;
    var page = Math.round((Number(scrollLeft) || 0) / width);
    if (page <= 0) return -1;
    if (page >= 2) return 1;
    return 0;
  }
  /* 터치/포인터 스와이프 방향 판정 (dx, dy) → -1(이전) | 1(다음) | 0 */
  function calSwipeDirection(dx, dy) {
    dx = Number(dx) || 0; dy = Number(dy) || 0;
    if (Math.abs(dx) < 54 || Math.abs(dx) < Math.abs(dy) * 1.4) return 0;
    return dx > 0 ? -1 : 1;
  }
  function calStep(step) {
    var du = state.ui.diary;
    if (du.calView === 'week') {
      var wa = du.weekAnchor || du.calDate || todayISO();
      var wd = parseISODate(wa) || parseISODate(todayISO());
      var na = isoOfDate(new Date(wd.getFullYear(), wd.getMonth(), wd.getDate() + 7 * step));
      du.weekAnchor = na;
      du.month = na.slice(0, 7);
      if (du.calDate && diaryWeekDates(na).indexOf(du.calDate) < 0) du.calDate = null;
      render();
      return na;
    }
    var ym = (du.month || todayISO().slice(0, 7)).split('-');
    var y2 = parseInt(ym[0], 10), m2 = parseInt(ym[1], 10) + step;
    if (m2 < 1) { m2 = 12; y2 -= 1; }
    if (m2 > 12) { m2 = 1; y2 += 1; }
    du.month = y2 + '-' + pad2(m2);
    syncCalDateToMonth();
    render();
    return du.month;
  }
  var calSwipeTimer = null;
  function handleCalCarouselScroll(el) {
    if (!el || !el.dataset || !el.dataset.calCarousel) return;
    if (el.dataset.calSwiping) return; /* v1.3.11: 직접 스와이프 애니메이션 중에는 스크롤 이벤트를 무시 */
    if (calSwipeTimer) clearTimeout(calSwipeTimer);
    calSwipeTimer = setTimeout(function () { calSwipeTimer = null; finishCalCarouselSwipe(el); }, 160);
  }
  function finishCalCarouselSwipe(el) {
    if (!el) return 0;
    if (el.dataset && el.dataset.calSwiping) return 0; /* v1.3.11: 직접 스와이프가 처리 중 */
    var dir = calSwipePage(el.scrollLeft, el.clientWidth || 0);
    if (dir) calStep(dir);
    return dir;
  }
  function centerCalCarousel(root) {
    var el = (root || document).querySelector ? (root || document).querySelector('#cal-carousel') : null;
    if (!el || !(el.clientWidth > 0)) return;
    el.scrollLeft = el.clientWidth;
  }
  /* ---- v1.3.11: 주간 달력 좌우 스와이프 (직접 터치 처리) ----
   * 원인: v1.3.10에서 주간 격자(.cal-grid--week)가 overflow-y:auto 세로 스크롤 상자가 되면서,
   * 안드로이드 Chrome은 그 위에서 시작한 가로 드래그를 바깥 가로 캐러셀(.cal-carousel)로 넘기지 않는다.
   * (월간은 격자가 스크롤 상자가 아니라서 캐러셀이 터치를 직접 받아 네이티브 스와이프가 된다.)
   * 해결: 주간 캐러셀·격자에 touch-action: pan-y를 주고(세로 스크롤은 격자가 그대로 담당),
   * 가로 드래그는 아래 calTouchStart/calTouchEnd가 받아 이전 | 현재 | 다음 주 슬라이드로 부드럽게 미끄러뜨린 뒤
   * calStep(dir)로 주를 바꾼다(연·월 선택과 주 범위 라벨도 함께 갱신).
   * 월간 보기는 기존처럼 네이티브 가로 스크롤 캐러셀이 처리하고(스크롤 폭이 없을 때만 JS가 보조). */
  var CAL_SWIPE_ANIM_MS = 280; /* 월간 보조(네이티브 가로 스크롤이 없을 때) 전환 시간 */
  /* v1.3.13: 주간 달력 60fps 실시간 스와이프 —
     · touchstart에서 시작점 기록 → touchmove에서 손가락 dx를 3장 슬라이드(.cal-slide)의 translate3d에 즉시 반영(실시간으로 따라옴)
     · 손을 떼면 폭의 18% 또는 50px 이상, 또는 빠른 플릭(|dx|/dt ≥ 0.45px/ms)이면
       transition: transform 180ms cubic-bezier(0.22,1,0.36,1)로 화면 밖까지 미끄러뜨린 뒤 calStep(dir)로 주 전환
     · 임계값 미만이면 같은 이징으로 제자리 복귀
     · 세로 드래그(axis='y')는 건드리지 않아 격자의 세로 스크롤을 방해하지 않는다(touch-action: pan-y) */
  var CAL_WEEK_SLIDE_MS = 180;
  var CAL_WEEK_SLIDE_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
  var CAL_WEEK_COMMIT_RATIO = 0.18;
  var CAL_WEEK_COMMIT_MIN = 50;
  var CAL_WEEK_FLICK_V = 0.45;
  var CAL_WEEK_AXIS_MIN = 6;
  /* 이 캐러셀을 JS가 직접 넘겨야 하는가? (주간: 네이티브 스크롤이 움직이지 않았으면 직접 · 월간: 가로 스크롤 폭이 없을 때만) */
  function calSwipeNeedsJs(el, startScrollLeft) {
    if (!el) return false;
    var kind = (el.dataset && el.dataset.calKind) || 'month';
    if (kind === 'week') return Math.abs((Number(el.scrollLeft) || 0) - (Number(startScrollLeft) || 0)) <= 4;
    var w = Number(el.clientWidth) || 0, sw = Number(el.scrollWidth) || 0;
    return !(w > 0 && sw > w + 4);
  }
  /* 스와이프 방향(-1 이전 | 1 다음)에 맞는 이웃 슬라이드의 가로 스크롤 목표값(가운데=clientWidth 기준) */
  function calSwipeTargetScrollLeft(el, dir) {
    var w = Number(el && el.clientWidth) || 0;
    var max = Math.max(0, (Number(el && el.scrollWidth) || 0) - w);
    var target = dir > 0 ? w * 2 : 0;
    if (target > max) target = max;
    if (target < 0) target = 0;
    return target;
  }
  var calSwipeAnimTimer = null;
  /* 미끄러지는 전환을 마치고 실제로 주를 바꾼다 */
  function calSwipeFinish(el, dir) {
    if (calSwipeAnimTimer) { clearTimeout(calSwipeAnimTimer); calSwipeAnimTimer = null; }
    if (el && el.dataset) { try { delete el.dataset.calSwiping; } catch (e) { el.dataset.calSwiping = ''; } }
    return calStep(dir);
  }
  /* 월간 보조: 한 번 밀면 이웃 슬라이드로 부드럽게 이동(scrollTo smooth)한 뒤 월을 바꾼다 */
  function calSwipeCommit(el, dir) {
    if (!el || !dir) return 0;
    var w = Number(el.clientWidth) || 0;
    var cur = Number(el.scrollLeft) || 0;
    var target = calSwipeTargetScrollLeft(el, dir);
    if (!(w > 0) || target === cur || typeof el.scrollTo !== 'function') { calStep(dir); return dir; }
    if (el.dataset) el.dataset.calSwiping = '1';
    if (calSwipeAnimTimer) clearTimeout(calSwipeAnimTimer);
    calSwipeAnimTimer = setTimeout(function () { calSwipeFinish(el, dir); }, CAL_SWIPE_ANIM_MS);
    if (typeof el.addEventListener === 'function') {
      try {
        el.addEventListener('scrollend', function () {
          if (el.dataset && el.dataset.calSwiping) calSwipeFinish(el, dir);
        }, { once: true });
      } catch (e) { /* noop */ }
    }
    try { el.scrollTo({ left: target, behavior: 'smooth' }); }
    catch (e) { calSwipeFinish(el, dir); }
    return dir;
  }
  /* ---- v1.3.13 주간 실시간 스와이프 도우미 ---- */
  function calWeekIsWeek(el) { return !!(el && el.dataset && el.dataset.calKind === 'week'); }
  function calWeekSlides(el) {
    if (!el || typeof el.querySelectorAll !== 'function') return [];
    try { return Array.prototype.slice.call(el.querySelectorAll('.cal-slide')); } catch (e) { return []; }
  }
  /* 3장 슬라이드를 dx만큼 translate3d로 이동 (animate=true면 180ms 이징 전환) */
  function calWeekSlideTransform(el, dx, animate) {
    var slides = calWeekSlides(el);
    for (var i = 0; i < slides.length; i++) {
      var s = slides[i];
      if (!s || !s.style) continue;
      s.style.transition = animate ? ('transform ' + CAL_WEEK_SLIDE_MS + 'ms ' + CAL_WEEK_SLIDE_EASE) : 'none';
      s.style.transform = dx ? ('translate3d(' + Math.round(dx) + 'px,0,0)') : '';
    }
    return slides.length;
  }
  function calWeekSlideFinish(el, dir, moved) {
    if (calSwipeAnimTimer) { clearTimeout(calSwipeAnimTimer); calSwipeAnimTimer = null; }
    if (el && el.dataset) { try { delete el.dataset.calSwiping; } catch (e) { el.dataset.calSwiping = ''; } }
    if (!moved) { calWeekSlideTransform(el, 0, false); return 0; }
    return calStep(dir);
  }
  function calWeekSlideCommit(el, dir) {
    if (!el || !dir) return 0;
    var w = Number(el.clientWidth) || 0;
    if (!(w > 0)) return calStep(dir); /* 폭을 모르면 바로 주 전환 */
    if (el.dataset) el.dataset.calSwiping = '1';
    var target = dir > 0 ? -w : w;
    if (calSwipeAnimTimer) clearTimeout(calSwipeAnimTimer);
    calSwipeAnimTimer = setTimeout(function () { calWeekSlideFinish(el, dir, true); }, CAL_WEEK_SLIDE_MS + 10);
    var slides = calWeekSlides(el);
    if (slides.length && slides[0] && slides[0].style) {
      calWeekSlideTransform(el, target, true);
      if (typeof slides[0].addEventListener === 'function') {
        try {
          slides[0].addEventListener('transitionend', function () {
            if (el.dataset && el.dataset.calSwiping) calWeekSlideFinish(el, dir, true);
          }, { once: true });
        } catch (e) { /* noop */ }
      }
    } else {
      /* 슬라이드 DOM이 없는 환경 → 바로 주 전환 */
      calWeekSlideFinish(el, dir, true);
    }
    return dir;
  }
  var calTouch = null;
  var calAuxTouch = null;
  /* v1.3.14: 달력 보조 제스처 — 날짜 바텀시트 아래로 내리기 · 작은 달력 좌우 스와이프 · 일기 목록 좌우 기간 이동 */
  function calTouchStart(ev) {
    calAuxTouch = null;
    var t = ev && ev.target;
    var cl = t && t.closest ? t : null;
    if (!ev || !ev.touches || !ev.touches.length) { calTouch = null; return null; }
    var tp = ev.touches[0];
    var sheet = cl ? cl.closest('#cal-day-sheet') : null;
    if (sheet) {
      calTouch = null;
      calAuxTouch = { kind: 'sheet', x: tp.clientX, y: tp.clientY, el: sheet, dy: 0 };
      return calAuxTouch;
    }
    if (cl && cl.closest('.cal-sheet-overlay')) { calTouch = null; return null; }
    var dp = cl ? cl.closest('.dp-card') : null;
    if (dp) { calTouch = null; calAuxTouch = { kind: 'dp', x: tp.clientX, y: tp.clientY }; return calAuxTouch; }
    var lp = cl ? cl.closest('.view-diary .pane-list') : null;
    if (lp && !(cl.closest && cl.closest('input,select,textarea,.rt-editor'))) {
      calTouch = null;
      calAuxTouch = { kind: 'list', x: tp.clientX, y: tp.clientY };
      return calAuxTouch;
    }
    var car = cl ? cl.closest('#cal-carousel') : null;
    if (!car) { calTouch = null; return null; }
    if (calWeekIsWeek(car) && car.dataset && car.dataset.calSwiping) return null; /* 전환 애니메이션 중에는 새 터치 무시 */
    var week = calWeekIsWeek(car);
    calTouch = { x: tp.clientX, y: tp.clientY, el: car, scrollLeft: Number(car.scrollLeft) || 0,
      t: Date.now(), axis: '', dx: 0, week: week };
    return calTouch;
  }
  function calTouchMove(ev) {
    if (calAuxTouch) {
      if (calAuxTouch.kind === 'sheet' && ev && ev.touches && ev.touches[0]) {
        var dyS = ev.touches[0].clientY - calAuxTouch.y;
        calAuxTouch.dy = dyS;
        if (dyS > 0 && calAuxTouch.el && calAuxTouch.el.style) {
          calAuxTouch.el.style.transition = 'none';
          calAuxTouch.el.style.transform = 'translate3d(0,' + Math.round(dyS) + 'px,0)';
        }
        if (ev.cancelable && typeof ev.preventDefault === 'function') { try { ev.preventDefault(); } catch (eP0) { /* noop */ } }
      }
      return 0;
    }
    if (!calTouch || !calTouch.week) return 0;
    var t0 = calTouch;
    var ch = ev && ev.touches && ev.touches[0];
    if (!ch) return 0;
    var dx = ch.clientX - t0.x, dy = ch.clientY - t0.y;
    t0.dx = dx;
    if (!t0.axis) {
      if (Math.abs(dx) < CAL_WEEK_AXIS_MIN && Math.abs(dy) < CAL_WEEK_AXIS_MIN) return 0;
      /* 가로가 세로보다 뚜렷할 때만 스와이프로 판정 — 세로 스크롤은 격자에 양보 */
      t0.axis = (Math.abs(dx) > Math.abs(dy) * 1.2) ? 'x' : 'y';
      if (t0.axis === 'x' && t0.el && t0.el.dataset) { try { t0.el.dataset.calSwiping = '1'; } catch (e) { t0.el.dataset.calSwiping = 'x'; } }
    }
    if (t0.axis !== 'x') return 0;
    /* 가로 드래그 중에는 브라우저 기본 동작(세로 스크롤/가로 스와이프)을 막고 손가락을 그대로 따라간다 */
    if (ev && ev.cancelable && typeof ev.preventDefault === 'function') { try { ev.preventDefault(); } catch (ePv) { /* noop */ } }
    /* 손가락 이동 거리 dx를 즉시 translate3d로 반영(실시간 60fps 따라오기) */
    calWeekSlideTransform(t0.el, dx, false);
    return dx;
  }
  function calTouchEnd(ev) {
    if (calAuxTouch) {
      var aux = calAuxTouch; calAuxTouch = null;
      var ach = ev && ev.changedTouches && ev.changedTouches[0];
      if (aux.kind === 'sheet') {
        if (aux.el && aux.el.style) {
          aux.el.style.transition = '';
          aux.el.style.transform = '';
        }
        if (aux.dy > 70 || (ach && ach.clientY - aux.y > 70)) return closeCalDaySheet() ? 1 : 0;
        return 0;
      }
      if (!ach) return 0;
      var adx = ach.clientX - aux.x, ady = ach.clientY - aux.y;
      if (aux.kind === 'dp') {
        if (Math.abs(adx) >= 48 && Math.abs(adx) > Math.abs(ady) * 1.3) { datePickerShift(adx > 0 ? -1 : 1); return adx > 0 ? -1 : 1; }
        return 0;
      }
      if (aux.kind === 'list') {
        if (Math.abs(adx) >= 60 && Math.abs(adx) > Math.abs(ady) * 1.5) { diaryListShift(adx > 0 ? -1 : 1); return adx > 0 ? -1 : 1; }
        return 0;
      }
      return 0;
    }
    if (!calTouch) return 0;
    var t0 = calTouch; calTouch = null;
    var ch = ev && ev.changedTouches && ev.changedTouches[0];
    if (t0.week) {
      if (!ch || t0.axis !== 'x') { calWeekSlideFinish(t0.el, 0, false); return 0; }
      var dxw = ch.clientX - t0.x, dyw = ch.clientY - t0.y;
      var w = Number(t0.el.clientWidth) || 0;
      var dt = Math.max(1, Date.now() - (t0.t || Date.now()));
      var velocity = Math.abs(dxw) / dt;
      var far = Math.abs(dxw) >= Math.max(CAL_WEEK_COMMIT_MIN, w * CAL_WEEK_COMMIT_RATIO);
      var flick = velocity >= CAL_WEEK_FLICK_V && Math.abs(dxw) >= 24;
      if (Math.abs(dxw) < Math.abs(dyw) * 1.4 || (!far && !flick)) {
        /* 임계값 미만 → 제자리로 부드럽게 복귀 */
        calWeekSlideTransform(t0.el, 0, true);
        if (calSwipeAnimTimer) clearTimeout(calSwipeAnimTimer);
        calSwipeAnimTimer = setTimeout(function () { calWeekSlideFinish(t0.el, 0, false); }, CAL_WEEK_SLIDE_MS + 10);
        return 0;
      }
      var dirw = dxw > 0 ? -1 : 1;
      /* 네이티브 스크롤이 대신 움직인 경우(넓은 터치스크린 등)는 양보 */
      if (!calSwipeNeedsJs(t0.el, t0.scrollLeft)) { calWeekSlideFinish(t0.el, 0, false); return 0; }
      return calWeekSlideCommit(t0.el, dirw);
    }
    /* 월간 보기: 네이티브 가로 스크롤이 처리(스크롤 폭이 없을 때만 JS 보조) */
    if (t0.el && t0.el.dataset && t0.el.dataset.calSwiping) return 0;
    if (!ch) return 0;
    var dir = calSwipeDirection(ch.clientX - t0.x, ch.clientY - t0.y);
    if (!dir) return 0;
    if (!calSwipeNeedsJs(t0.el, t0.scrollLeft)) return 0;
    return calSwipeCommit(t0.el, dir);
  }
  function calTopbarHtml() {
    var ui = state.ui.diary;
    var ym = (ui.month || todayISO().slice(0, 7)).split('-');
    var year = parseInt(ym[0], 10), month = parseInt(ym[1], 10);
    var yr = yearRange();
    var yearOpts = '', monthOpts = '';
    for (var y = yr.min; y <= yr.max; y++) yearOpts += '<option value="' + y + '"' + (y === year ? ' selected' : '') + '>' + y + '년</option>';
    for (var m = 1; m <= 12; m++) monthOpts += '<option value="' + m + '"' + (m === month ? ' selected' : '') + '>' + m + '월</option>';
    var modeBtns = [['title', '제목 달력'], ['feel', '기분 달력 😊']].map(function (p) {
      return '<button type="button" class="seg-btn' + (ui.calMode === p[0] ? ' is-active' : '') + '" data-action="diary-cal-mode" data-mode="' + p[0] + '">' + p[1] + '</button>';
    }).join('');
    var viewBtns = [['month', '월간'], ['week', '주간']].map(function (p) {
      return '<button type="button" class="seg-btn' + (ui.calView === p[0] ? ' is-active' : '') + '" data-action="diary-cal-view" data-view="' + p[0] + '">' + p[1] + '</button>';
    }).join('');
    /* v1.3.2: 달력에서는 이전/다음 버튼 삭제(연·월 선택과 오늘 버튼, 좌우 스와이프만) · 일기/일정 체크는 가운데로 */
    return '<div class="cal-topbar-row">' +
      '<div class="cal-jump diary-date-pick">' +
        '<select class="select" id="diary-year" data-change="diary-year" aria-label="연도">' + yearOpts + '</select>' +
        '<select class="select" id="diary-month" data-change="diary-month" aria-label="월">' + monthOpts + '</select>' +
        '<button type="button" class="dp-open-btn dp-nav-jump" data-action="dp-open" data-input="date-nav" data-field="calendar" aria-label="작은 달력에서 날짜 고르기" title="작은 달력으로 날짜 이동">' + DP_ICON_SVG + '</button>' +
        '<button type="button" class="icon-btn cal-arrow-btn" data-action="cal-prev" aria-label="이전" title="이전">‹</button>' +
        '<button type="button" class="icon-btn cal-arrow-btn" data-action="cal-next" aria-label="다음" title="다음">›</button>' +
      '</div>' +
      '<button type="button" class="btn btn-sm btn-today" data-action="diary-today">오늘</button>' +
    '</div>' +
    '<div class="cal-mode-row">' +
      '<div class="seg seg-sm cal-mode-seg" role="group" aria-label="달력 모드">' + modeBtns + '</div>' +
      '<div class="cal-filter-checks" role="group" aria-label="달력에 표시할 항목">' +
        '<label class="check-chip"><input type="checkbox" data-change="cal-filter-diary"' + (ui.calFilterDiary !== false ? ' checked' : '') + '><span>일기</span></label>' +
        '<label class="check-chip"><input type="checkbox" data-change="cal-filter-event"' + (ui.calFilterEvent !== false ? ' checked' : '') + '><span>일정</span></label>' +
      '</div>' +
      '<div class="seg seg-sm cal-view-seg" role="group" aria-label="달력 보기 범위">' + viewBtns + '</div>' +
    '</div>';
  }
  function diaryCalToolbarHtml() { return calTopbarHtml(); }
  /* 월간 달력 아래 목록: 선택한 날짜의 일기 — 제목 + 본문 미리보기 1줄(일기 목록처럼) + 태그 1개+N · 사진 있음 표시. 여기서 글을 눌러 읽기 */
  function calDayListHtml(isoOverride, opts) {
    opts = opts || {};
    var ui = state.ui.diary;
    var monthStr = ui.month || todayISO().slice(0, 7);
    var iso = (validDateStr(isoOverride) ? isoOverride : '') || (ui.calDate && ui.calDate.slice(0, 7) === monthStr ? ui.calDate : (todayISO().slice(0, 7) === monthStr ? todayISO() : monthStr + '-01'));
    var showDiary = (ui.calFilterDiary !== false);
    var showEvent = (ui.calFilterEvent !== false);
    var ds = showDiary ? diariesOnDate(iso).slice().sort(diaryIdCompare) : [];
    var hol = showEvent ? holidayOn(iso) : '';
    var rows = ds.map(function (d) {
      var activeRow = (ui.selectedId === d.id && ui.mode === 'read');
      var plain = snippet(plainOf(d), 90);
      var phN = diaryAllPhotos(d).length;
      var snippetLine = d.date.slice(0, 4) + (phN ? ' · 📷 ' + phN + '장' : '') + (plain ? ' · ' + plain : '');
      return '<button type="button" class="cal-list-row' + (activeRow ? ' is-active' : '') + '" data-action="diary-cal-entry" data-date="' + iso + '" data-id="' + esc(d.id) + '">' +
        '<span class="cal-list-main">' +
          '<span class="cal-list-title">' + esc(diaryDisplayTitle(d)) + '</span>' +
          '<span class="cal-list-snippet">' + esc(snippetLine) + '</span>' +
        '</span>' +
        diaryListTagsHtml(d.tags) +
        '<span class="cal-list-open">읽기 ›</span></button>';
    }).join('');
    var evRows = showEvent ? (function () {
      var list = dayEvents(iso);
      return list.map(function (ev) {
        if (ev.type === 'holiday') return '<li class="cal-list-ev is-holiday"><span class="hol-badge">공휴일</span><span>' + esc(ev.title) + '</span></li>';
        if (ev.type === 'memorial') return '<li class="cal-list-ev"><span class="ev-tag ev-tag-memorial">★ 기념일</span><span>' + esc(ev.title) + '</span></li>';
        return '<li class="cal-list-ev"><span class="ev-tag ev-tag-schedule">· 일정</span><span>' + esc(ev.title) + '</span></li>';
      }).join('');
    })() : '';
    var emptyMsg = !showDiary ? '‘일기’를 체크하면 이 날 일기 제목이 여기에 보여요.' : '이 날에는 일기가 없어요.';
    return '<section class="cal-day-list' + (opts.sheet ? ' cal-day-list--sheet' : '') + '" id="cal-day-list">' +
      '<div class="cal-day-head"><div class="cal-day-date-wrap"><strong class="cal-day-date">' + esc(fmtKoDate(iso)) + '</strong>' +
        (hol ? ' <span class="hol-badge">공휴일 · ' + esc(hol) + '</span>' : '') + '</div>' +
        '<button type="button" class="btn ' + (opts.sheet ? 'btn-sm' : 'btn-xs') + ' btn-primary cal-sheet-write" data-action="diary-write-date" data-date="' + iso + '" aria-label="이 날 일기 쓰기" title="이 날 일기 쓰기">+ 이 날 쓰기</button></div>' +
      (rows ? '<div class="cal-day-rows">' + rows + '</div>' : '<p class="preview-empty">' + emptyMsg + '</p>') +
      (evRows ? '<ul class="cal-list-evs">' + evRows + '</ul>' : '') +
    '</section>';
  }
  /* v1.3.14: 월간 달력 날짜 칸 클릭 → 그 날의 일기 오버레이 바텀시트(빈 곳·✕·아래로 내리기로 닫기, 안에 '+ 이 날 쓰기') */
  function openCalDaySheet(iso) {
    if (!validDateStr(iso)) return null;
    var ui = state.ui.diary;
    ui.calDate = iso; ui.month = iso.slice(0, 7); ui.weekAnchor = iso;
    ui.daySheet = iso;
    render();
    return iso;
  }
  function closeCalDaySheet() {
    if (!state.ui.diary.daySheet) return false;
    state.ui.diary.daySheet = null;
    render();
    return true;
  }
  function calDaySheetHtml() {
    var ui = state.ui.diary;
    var iso = ui.daySheet;
    if (!iso || state.ui.diary.calView === 'week') return '';
    return '<div class="cal-sheet-overlay" data-action="cal-sheet-close" aria-hidden="true"></div>' +
      '<div class="cal-sheet" id="cal-day-sheet" role="dialog" aria-modal="true" aria-label="' + esc(fmtKoDate(iso)) + ' 일기">' +
        '<div class="cal-sheet-handle" aria-hidden="true"><span></span></div>' +
        '<button type="button" class="icon-btn cal-sheet-x" data-action="cal-sheet-close" aria-label="닫기" title="닫기">✕</button>' +
        calDayListHtml(iso, { sheet: true }) +
      '</div>';
  }
  function feelStatsHtml(monthStr) {
    var cur = feelStatsFor('month', monthStr);
    var all = feelStatsFor('all');
    function rowsHtml(st) {
      if (!st.total) return '<p class="hint">이 기간에는 일기가 없어요.</p>';
      return '<div class="fs-rows">' + st.rows.map(function (row) {
        return '<div class="fs-row"><span class="fs-emoji" aria-hidden="true">' + esc(row.emoji) + '</span>' +
          '<span class="fs-label">' + esc(row.label) + '</span>' +
          '<div class="fs-bar"><span class="fs-bar-fill" style="width:' + row.pct + '%"></span></div>' +
          '<span class="fs-count"><strong>' + row.count + '회</strong> · ' + row.pct + '%</span></div>';
      }).join('') + '</div>';
    }
    var ym = String(monthStr || todayISO().slice(0, 7)).split('-');
    var monthsHtml = all.months.length
      ? '<div class="fs-months">' + all.months.map(function (m) {
          var parts = m.month.split('-');
          var chips = m.counts.map(function (c) { return esc(c.emoji) + ' ' + c.count; }).join(' · ');
          return '<div class="fs-month-row"><strong>' + parts[0] + '년 ' + (+parts[1]) + '월</strong><span class="fs-month-total">' + m.total + '편</span><span class="fs-month-ems">' + chips + '</span></div>';
        }).join('') + '</div>'
      : '<p class="hint">아직 일기가 없어요.</p>';
    return '<div class="fs-wrap">' +
      '<section class="fs-section"><h3>' + ym[0] + '년 ' + (+ym[1]) + '월 기분 분포 <span class="pane-sub">' + cur.total + '편</span></h3>' + rowsHtml(cur) + '</section>' +
      '<section class="fs-section"><h3>전체 기분 분포 <span class="pane-sub">' + all.total + '편</span></h3>' + rowsHtml(all) + '</section>' +
      '<section class="fs-section"><h3>월별 기분 <span class="pane-sub">' + all.months.length + '개월</span></h3>' + monthsHtml + '</section>' +
    '</div>';
  }
  function openFeelStats() {
    var monthStr = state.ui.diary.month || todayISO().slice(0, 7);
    openModal({
      title: '📊 기분 통계', wide: true, body: feelStatsHtml(monthStr),
      buttons: [{ label: '닫기', value: 'close', kind: 'primary' }]
    });
  }
  function diaryCalHtml() {
    var ui = state.ui.diary;
    if (!ui.month) ui.month = todayISO().slice(0, 7);
    if (!ui.weekAnchor) ui.weekAnchor = ui.calDate || todayISO();
    var isWeek = ui.calView === 'week';
    return '<div class="cal-toolbar">' + calTopbarHtml() + '</div>' +
      calCarouselHtml() +
      (ui.calMode === 'feel' ? '<div class="feel-stats-bar"><button type="button" class="btn btn-primary btn-sm" data-action="feel-stats">📊 기분 통계</button></div>' : '');
  }
  /* ---- v1.3 리치 텍스트 에디터 (일기 · 메모 공통) — 2줄 툴바 · 글 안 사진 · 카메라 · 녹음 · 위치 · 태그 · 실행취소 ---- */
  function currentRichKind() {
    var v = state.ui.view;
    if (v === 'diary' || v === 'calendar') return 'diary';
    if (v === 'essay' || v === 'letters') return 'essay';
    return '';
  }
  function currentRichDraft() {
    var k = currentRichKind();
    if (k === 'diary') return state.ui.diary.draft;
    if (k === 'essay') return state.ui.essay.draft;
    return null;
  }
  function richEditorInnerHtml(dr) {
    if (!dr) return '';
    if (dr.contentHtml) return richEditHtml(dr.contentHtml);
    return plainToRichHtml(dr.content || '');
  }
  /* v1.3.12 리치 툴바 재배치 —
   *   · 위쪽 기본 줄: 실행취소(↩) · 다시실행(↪) · 진하게(B) · 기울이기(I) · 취소선(S) · 밑줄(U) · 글자색 · 배경색 · ＋(더 보기)
   *   · ＋ 더 보기 줄: 나머지 서식 도구 전부(정렬 · 번호/점 목록 · 인용 · 코드 · 들여쓰기/내어쓰기 · 링크 · 서식 지우기)
   *   · 하단 툴바(richBottomBarHtml): v1.3.13부터 글자 없는 아이콘 7개 — 카메라 · 사진 · 녹음 · 위치 · 태그 · 글씨 작게(A-) · 글씨 크게(A+)
   *   · 버튼을 누르면 짧은 이름 토스트(약 1.1초, 위쪽 표시) — 기능 토스트가 뜨면 이름 토스트는 바로 치운다. */
  var RT_TOOL_NAMES = {
    'rt-undo': '실행취소', 'rt-redo': '다시실행', 'rt-format-toggle': '툴바 모드', 'rt-tb-mode': '툴바 모드',
    'rt-code': '코드 블록', 'rt-quote': '인용구', 'rt-quote-block': '인용구 블록', 'rt-link': '링크',
    'rt-select-all': '모두 선택', 'rt-cut': '잘라내기', 'rt-copy': '복사', 'rt-paste': '붙여넣기',
    'rt-move-block': '문단 옮기기', 'rt-move-caret': '커서 이동', 'rt-block-top': '최상단으로', 'rt-block-bottom': '최하단으로',
    'rt-record': '녹음', 'rt-location': '위치', 'rt-tag-add': '태그',
    'font-dec': '글씨 작게', 'font-inc': '글씨 크게'
  };
  var RT_CMD_NAMES = {
    bold: '진하게', italic: '기울이기', underline: '밑줄', strikeThrough: '취소선',
    justifyLeft: '왼쪽 정렬', justifyCenter: '가운데 정렬', justifyRight: '오른쪽 정렬',
    insertOrderedList: '번호 목록', insertUnorderedList: '점 목록',
    indent: '들여쓰기', outdent: '내어쓰기', removeFormat: '서식 지우기'
  };
  function rtToolName(action, ds) {
    if (!action) return '';
    if (action === 'rt-cmd') return RT_CMD_NAMES[(ds && ds.cmd) || ''] || '';
    return RT_TOOL_NAMES[action] || '';
  }
  var RT_TOOL_TOAST_MS = 1100;
  function toolNameToast(name) {
    if (!name) return false;
    toast(name, 'tool', { duration: RT_TOOL_TOAST_MS });
    return true;
  }
  /* v1.3.14: 전환형 한 줄 툴바 — ＋ 팝업 대신 한 줄에서 [기본] → [서식] → [편집] 모드가 돌아가며 바뀐다.
     · 기본: 실행취소/다시실행 · 진하게/기울기/취소선/밑줄 · 글자색(A 밑줄) · 형광펜 · 인용구 블록 · 링크
     · 서식: 정렬(좌/중/우) · 번호/점 목록 · 인용구 블록 · 링크 · 서식 지우기
     · 편집: 모두 선택(A) · 잘라내기(X) · 복사(C) · 붙여넣기(V) · ▲ ▼ ◀ ▶ · 최상단 · 최하단
     · 코드(</>) · 들여쓰기 · 내어쓰기 버튼은 삭제(v1.3.14). */
  var RT_TB_MODES = [['basic', '기본'], ['format', '서식'], ['edit', '편집']];
  function rtTbMode() {
    var m = state.ui.rich && state.ui.rich.tbMode;
    return (m === 'format' || m === 'edit') ? m : 'basic';
  }
  function rtTbModeLabel(m) {
    for (var i = 0; i < RT_TB_MODES.length; i++) if (RT_TB_MODES[i][0] === m) return RT_TB_MODES[i][1];
    return '기본';
  }
  function richToolbarHtml() {
    var recState = state.ui.rec && state.ui.rec.state || 'idle';
    var mode = rtTbMode();
    var tools = '';
    if (mode === 'format') {
      tools =
        '<button type="button" class="rt-btn" data-action="rt-cmd" data-cmd="justifyLeft" title="왼쪽 정렬" aria-label="왼쪽 정렬">좌</button>' +
        '<button type="button" class="rt-btn" data-action="rt-cmd" data-cmd="justifyCenter" title="가운데 정렬" aria-label="가운데 정렬">중</button>' +
        '<button type="button" class="rt-btn" data-action="rt-cmd" data-cmd="justifyRight" title="오른쪽 정렬" aria-label="오른쪽 정렬">우</button>' +
        '<span class="rt-vsep" aria-hidden="true"></span>' +
        '<button type="button" class="rt-btn" data-action="rt-cmd" data-cmd="insertOrderedList" title="번호 매기기 목록" aria-label="번호 매기기 목록">1.2.3</button>' +
        '<button type="button" class="rt-btn" data-action="rt-cmd" data-cmd="insertUnorderedList" title="글머리 기호 목록" aria-label="글머리 기호 목록">•</button>' +
        '<span class="rt-vsep" aria-hidden="true"></span>' +
        '<button type="button" class="rt-btn" data-action="rt-quote-block" title="인용구 블록" aria-label="인용구 블록"><span class="rt-q-ico" aria-hidden="true">\u201c\u201d</span></button>' +
        '<button type="button" class="rt-btn" data-action="rt-link" title="링크 삽입" aria-label="링크 삽입">🔗</button>' +
        '<button type="button" class="rt-btn" data-action="rt-cmd" data-cmd="removeFormat" title="서식지우기" aria-label="서식지우기">서식지우기</button>';
    } else if (mode === 'edit') {
      tools =
        '<button type="button" class="rt-btn rt-edit-btn" data-action="rt-select-all" title="모두 선택" aria-label="모두 선택">A</button>' +
        '<button type="button" class="rt-btn rt-edit-btn" data-action="rt-cut" title="잘라내기" aria-label="잘라내기">X</button>' +
        '<button type="button" class="rt-btn rt-edit-btn" data-action="rt-copy" title="복사" aria-label="복사">C</button>' +
        '<button type="button" class="rt-btn rt-edit-btn" data-action="rt-paste" title="붙여넣기" aria-label="붙여넣기">V</button>' +
        '<span class="rt-vsep" aria-hidden="true"></span>' +
        '<button type="button" class="rt-btn rt-edit-btn" data-action="rt-move-block" data-dir="up" title="문단 위로 옮기기" aria-label="문단 위로 옮기기">▲</button>' +
        '<button type="button" class="rt-btn rt-edit-btn" data-action="rt-move-block" data-dir="down" title="문단 아래로 옮기기" aria-label="문단 아래로 옮기기">▼</button>' +
        '<button type="button" class="rt-btn rt-edit-btn" data-action="rt-move-caret" data-dir="left" title="커서 왼쪽으로" aria-label="커서 왼쪽으로">◀</button>' +
        '<button type="button" class="rt-btn rt-edit-btn" data-action="rt-move-caret" data-dir="right" title="커서 오른쪽으로" aria-label="커서 오른쪽으로">▶</button>' +
        '<span class="rt-vsep" aria-hidden="true"></span>' +
        '<button type="button" class="rt-btn rt-edit-btn" data-action="rt-block-top" title="최상단으로" aria-label="최상단으로">최상단</button>' +
        '<button type="button" class="rt-btn rt-edit-btn" data-action="rt-block-bottom" title="최하단으로" aria-label="최하단으로">최하단</button>';
    } else {
      tools =
        '<button type="button" class="rt-btn" data-action="rt-undo" title="실행취소" aria-label="실행취소">↩</button>' +
        '<button type="button" class="rt-btn" data-action="rt-redo" title="다시실행" aria-label="다시실행">↪</button>' +
        '<span class="rt-vsep" aria-hidden="true"></span>' +
        '<button type="button" class="rt-btn" data-action="rt-cmd" data-cmd="bold" title="진하게" aria-label="진하게"><b>B</b></button>' +
        '<button type="button" class="rt-btn" data-action="rt-cmd" data-cmd="italic" title="기울기" aria-label="기울기"><i>I</i></button>' +
        '<button type="button" class="rt-btn" data-action="rt-cmd" data-cmd="strikeThrough" title="취소선" aria-label="취소선"><s>S</s></button>' +
        '<button type="button" class="rt-btn" data-action="rt-cmd" data-cmd="underline" title="밑줄" aria-label="밑줄"><u>U</u></button>' +
        '<span class="rt-vsep" aria-hidden="true"></span>' +
        '<label class="rt-btn rt-color rt-color-text" title="글자색" data-toast="글자색" aria-label="글자색">' +
          '<svg class="rt-ico" viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="15" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor" font-family="Georgia, serif">A</text><rect x="4" y="18" width="16" height="3.2" rx="1.6" fill="#c0392b"/></svg>' +
          '<input type="color" data-change="rt-color" data-kind="fore" value="#3b2f26" aria-label="글자색">' +
        '</label>' +
        '<label class="rt-btn rt-color rt-color-back" title="배경색(형광펜)" data-toast="배경색" aria-label="배경색">' +
          '<svg class="rt-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15.5l8.8-8.8a1.9 1.9 0 0 1 2.7 2.7L7.7 18.2 4 19.3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M15.6 5l2.9 2.9" stroke="currentColor" stroke-width="1.8"/><rect x="3.5" y="20" width="17" height="3" rx="1.5" fill="#f2c94c"/></svg>' +
          '<input type="color" data-change="rt-color" data-kind="back" value="#fff3b0" aria-label="배경색">' +
        '</label>' +
        '<span class="rt-vsep" aria-hidden="true"></span>' +
        '<button type="button" class="rt-btn" data-action="rt-quote-block" title="인용구 블록" aria-label="인용구 블록"><span class="rt-q-ico" aria-hidden="true">\u201c\u201d</span></button>' +
        '<button type="button" class="rt-btn" data-action="rt-link" title="링크 삽입" aria-label="링크 삽입">🔗</button>';
    }
    return '<div class="rt-toolbar rt-toolbar--mode-' + mode + '" id="rt-toolbar" role="toolbar" aria-label="본문 서식 도구 (' + rtTbModeLabel(mode) + ' 모드)">' +
      '<div class="rt-row rt-primary-wrap">' +
        '<div class="rt-row rt-row-main" role="presentation">' + tools + '</div>' +
        '<button type="button" class="rt-btn rt-tb-mode-btn" id="rt-tb-mode" data-action="rt-tb-mode" data-mode="' + mode + '" aria-label="툴바 모드 바꾸기: 지금 ' + rtTbModeLabel(mode) + ' 모드" title="툴바 모드 바꾸기 (기본 → 서식 → 편집)">' +
          '<span class="rt-tb-mode-name">' + rtTbModeLabel(mode) + '</span><span class="rt-tb-mode-cyc" aria-hidden="true">▾</span></button>' +
      '</div>' +
      '<div class="rt-rec-bar" id="rt-rec-bar"' + (recState === 'idle' ? ' hidden' : '') + '>' +
        '<span class="rt-rec-status" id="rt-rec-status">● 녹음 중 <b id="rt-rec-time">0:00</b></span>' +
        '<button type="button" class="btn btn-xs" data-action="rt-rec-pause"' + (recState === 'paused' ? ' hidden' : '') + '>일시정지</button>' +
        '<button type="button" class="btn btn-xs" data-action="rt-rec-resume"' + (recState === 'paused' ? '' : ' hidden') + '>재개</button>' +
        '<button type="button" class="btn btn-xs btn-danger" data-action="rt-rec-stop">정지 후 첨부</button>' +
      '</div>' +
    '</div>';
  }
  /* v1.3.14: 툴바 모드 순환 (기본 → 서식 → 편집 → 기본) — 에디터 DOM은 그대로 두고 툴바만 다시 그린다 */
  function rtCycleTbMode(nextMode) {
    if (!state.ui.rich) state.ui.rich = { history: [], hi: -1, lastRange: null, kind: '', tbMode: 'basic' };
    var cur = rtTbMode();
    var next;
    if (nextMode === 'basic' || nextMode === 'format' || nextMode === 'edit') next = nextMode;
    else {
      var order = ['basic', 'format', 'edit'];
      next = order[(order.indexOf(cur) + 1) % order.length];
    }
    state.ui.rich.tbMode = next;
    var tb = document.getElementById('rt-toolbar');
    if (tb) {
      try { tb.outerHTML = richToolbarHtml(); } catch (e) { /* noop */ }
    }
    return next;
  }
  function richBottomBarHtml() {
    var recState = state.ui.rec && state.ui.rec.state || 'idle';
    return '<div class="rt-bottom-bar" id="rt-bottom-bar" role="toolbar" aria-label="첨부 · 글씨 도구">' +
      '<label class="rt-btn file-btn rt-bottom-btn" title="카메라로 찍어 넣기" aria-label="카메라로 찍어 넣기" data-toast="카메라">📷<input type="file" accept="image/*" capture="environment" data-change="rt-camera-input" hidden></label>' +
      '<label class="rt-btn file-btn rt-bottom-btn" title="사진 넣기" aria-label="사진 넣기" data-toast="사진">🖼<input type="file" accept="image/*" multiple data-change="rt-photo-input" hidden></label>' +
      '<button type="button" class="rt-btn rt-bottom-btn' + (recState !== 'idle' ? ' is-rec' : '') + '" data-action="rt-record" title="녹음 시작 (일시정지·재개·정지)" aria-label="녹음">🎙</button>' +
      '<button type="button" class="rt-btn rt-bottom-btn" data-action="rt-location" title="현재 위치 저장" aria-label="위치">📍</button>' +
      '<button type="button" class="rt-btn rt-bottom-btn" data-action="rt-tag-add" title="태그 추가" aria-label="태그 추가">#</button>' +
      '<span class="rt-vsep" aria-hidden="true"></span>' +
      '<button type="button" class="rt-btn rt-bottom-btn rt-aa-btn" data-action="font-dec" title="글씨 작게" aria-label="글씨 작게">A-</button>' +
      '<button type="button" class="rt-btn rt-bottom-btn rt-aa-btn" data-action="font-inc" title="글씨 크게" aria-label="글씨 크게">A+</button>' +
    '</div>';
  }
  function richMetaChipsHtml(dr) {
    if (!dr) return '';
    var html = '';
    if (dr.location) {
      html += '<span class="q-chip loc-chip">📍 ' + esc(dr.location.label) +
        '<button type="button" class="chip-x" data-action="rt-location-edit" aria-label="장소명 바꾸기" title="장소명 바꾸기">✎</button>' +
        '<button type="button" class="chip-x" data-action="rt-location-remove" aria-label="위치 삭제" title="위치 삭제">✕</button></span>';
    }
    (dr.tags || []).forEach(function (t) {
      html += '<span class="q-chip tag-chip">#' + esc(t) +
        '<button type="button" class="chip-x" data-action="rt-tag-remove" data-tag="' + esc(t) + '" aria-label="태그 빼기" title="태그 빼기">✕</button></span>';
    });
    (dr.audios || []).forEach(function (a) {
      html += '<span class="q-chip audio-chip">🎙 ' + esc(a.dur ? fmtDuration(a.dur) : '녹음') +
        ' <audio controls preload="none" src="data:' + esc(a.mime || 'audio/webm') + ';base64,' + a.data + '"></audio>' +
        '<button type="button" class="chip-x" data-action="rt-audio-remove" data-id="' + esc(a.id) + '" aria-label="녹음 삭제" title="녹음 삭제">✕</button></span>';
    });
    return '<div class="rich-meta" id="rich-meta">' + html + '</div>';
  }
  function richEditorFieldHtml(dr, placeholder) {
    return '<div class="field content-field rich-field"><span class="field-label">본문</span>' +
      richToolbarHtml() +
      richMetaChipsHtml(dr) +
      '<div class="rt-editor editor-textarea" id="rt-editor" contenteditable="true" role="textbox" aria-multiline="true" aria-label="본문" data-input="rt-editor" data-placeholder="' + esc(placeholder || '오늘 하루는 어땠나요?') + '">' +
        richEditorInnerHtml(dr) +
      '</div></div>';
  }
  function richStart(kind) {
    var dr = currentRichDraft();
    var prevMode = rtTbMode();
    state.ui.rich = { history: [sanitizeRichHtml(richEditorInnerHtml(dr))], hi: 0, lastRange: null, kind: kind || currentRichKind(), tbMode: prevMode, dragPhoto: null };
  }
  function richPushHistory() {
    var dr = currentRichDraft();
    if (!dr) return;
    var el = document.getElementById('rt-editor');
    var snap = el ? sanitizeRichHtml(el.innerHTML) : richEditorInnerHtml(dr);
    var h = state.ui.rich.history || (state.ui.rich.history = []);
    var hi = state.ui.rich.hi;
    if (hi >= 0 && h[hi] === snap) return;
    h = h.slice(0, hi + 1);
    h.push(snap);
    if (h.length > RICH_HISTORY_MAX) h.splice(0, h.length - RICH_HISTORY_MAX);
    state.ui.rich.history = h;
    state.ui.rich.hi = h.length - 1;
  }
  function applyRichSnapshot(html) {
    var dr = currentRichDraft();
    if (!dr) return;
    var el = document.getElementById('rt-editor');
    if (el) el.innerHTML = richEditHtml(html);
    richSetDraftFromHtml(html);
  }
  function richSetDraftFromHtml(html) {
    var dr = currentRichDraft();
    if (!dr) return;
    var clean = sanitizeRichHtml(html);
    dr.contentHtml = hasRichMarkup(clean) ? clean : '';
    dr.content = richToPlain(clean);
  }
  /* 에디터 DOM → 현재 초안(contentHtml·content)으로 동기화 */
  function syncRichDraftFromDom() {
    var el = document.getElementById('rt-editor');
    if (!el) return false;
    var dr = currentRichDraft();
    if (!dr) return false;
    richSetDraftFromHtml(el.innerHTML);
    return true;
  }
  function rtUndo() {
    var r = state.ui.rich;
    if (r.hi > 0) { r.hi -= 1; applyRichSnapshot(r.history[r.hi]); return true; }
    if (typeof document.execCommand === 'function') { try { document.execCommand('undo'); } catch (e) { /* noop */ } }
    toast('더 되돌릴 내용이 없어요.');
    return false;
  }
  function rtRedo() {
    var r = state.ui.rich;
    if (r.hi < r.history.length - 1) { r.hi += 1; applyRichSnapshot(r.history[r.hi]); return true; }
    if (typeof document.execCommand === 'function') { try { document.execCommand('redo'); } catch (e) { /* noop */ } }
    toast('다시 실행할 내용이 없어요.');
    return false;
  }
  function rtExec(cmd, value) {
    if (!cmd || typeof document.execCommand !== 'function') return false;
    restoreRichSelection();
    try { document.execCommand(cmd, false, value == null ? null : value); } catch (e) { return false; }
    syncRichDraftFromDom();
    richPushHistory();
    return true;
  }
  function saveRichSelection() {
    try {
      if (typeof window.getSelection !== 'function') return;
      var sel = window.getSelection();
      if (!sel || !sel.rangeCount) return;
      var editor = document.getElementById('rt-editor');
      if (!editor) return;
      var r = sel.getRangeAt(0);
      if (editor.contains(r.commonAncestorContainer)) state.ui.rich.lastRange = r.cloneRange();
    } catch (e) { /* noop */ }
  }
  function restoreRichSelection() {
    var editor = document.getElementById('rt-editor');
    if (!editor) return false;
    try {
      editor.focus();
      var range = state.ui.rich.lastRange;
      if (range && typeof window.getSelection === 'function') {
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
      return true;
    } catch (e) { return false; }
  }
  /* v1.3.13: 커서가 지금 어디에 있는지 — ① 에디터 안의 실제 선택 → ② 파일 선택창을 여느라 포커스를 잃기 전에 기억해 둔 마지막 커서(lastRange).
     (안드로이드 Chrome은 파일/카메라 선택창을 다녀오면 선택 영역이 풀려서 execCommand(insertHTML)가 빈손으로 돌아오는 일이 많았다) */
  function rtCaretRangeInEditor(editor) {
    try {
      if (typeof window.getSelection === 'function') {
        var sel = window.getSelection();
        if (sel && sel.rangeCount) {
          var r = sel.getRangeAt(0);
          if (r && editor.contains && editor.contains(r.commonAncestorContainer)) return r;
        }
      }
    } catch (e) { /* noop */ }
    try {
      var lr = state.ui.rich && state.ui.rich.lastRange;
      if (lr && editor.contains && editor.contains(lr.commonAncestorContainer)) return lr;
    } catch (e2) { /* noop */ }
    return null;
  }
  var RICH_BLOCK_TAGS = { P: 1, DIV: 1, LI: 1, BLOCKQUOTE: 1, PRE: 1, FIGURE: 1, H1: 1, H2: 1, H3: 1, H4: 1 };
  function rtClosestBlock(node, editor) {
    var n = node;
    while (n && n !== editor) {
      if (n.nodeType === 1 && RICH_BLOCK_TAGS[String(n.tagName || '').toUpperCase()]) return n;
      n = n.parentNode;
    }
    return null;
  }
  function rtSetCaretInside(node, atEnd) {
    try {
      var editor = document.getElementById('rt-editor');
      if (editor && typeof editor.focus === 'function') editor.focus();
      if (!node || typeof document.createRange !== 'function') return false;
      var sel = window.getSelection ? window.getSelection() : null;
      if (!sel) return false;
      var r = document.createRange();
      r.selectNodeContents(node);
      r.collapse(!!atEnd);
      sel.removeAllRanges();
      sel.addRange(r);
      saveRichSelection();
      return true;
    } catch (e) { return false; }
  }
  function rtSetCaretAfterNode(node) {
    try {
      if (!node || !node.parentNode || typeof document.createRange !== 'function') return false;
      var sel = window.getSelection ? window.getSelection() : null;
      if (!sel) return false;
      var r = document.createRange();
      r.setStartAfter(node);
      r.collapse(true);
      sel.removeAllRanges();
      sel.addRange(r);
      saveRichSelection();
      return true;
    } catch (e) { return false; }
  }
  /* v1.3.13: 커서 위치에 HTML을 DOM Range로 직접 삽입(execCommand 의존 제거).
     · 인라인(링크·녹음 등)은 커서 자리에 그대로 넣고 커서를 그 뒤로 옮긴다.
     · 블록(figure·pre·blockquote·p…)을 문단(p/div/li…) 안 커서 자리에 넣으면, 원래 문단을 커서 뒤에서 둘로 갈라
       [앞 문단] [사진 블록] [뒤 문단(또는 빈 문단)] 순서로 끼워 넣는다(블로그형 자유 삽입). 뒤에 이어 쓸 글이 있으면
       빈 문단을 만들지 않고 그 문단의 첫 자리로 커서를 옮긴다. */
  function rtInsertAtRange(editor, range, html) {
    var holder = document.createElement('div');
    holder.innerHTML = html;
    var nodes = [];
    while (holder.firstChild) nodes.push(holder.removeChild(holder.firstChild));
    if (!nodes.length) return false;
    var first = nodes[0];
    var blockLevel = !!(first && first.nodeType === 1 && RICH_BLOCK_TAGS[String(first.tagName || '').toUpperCase()]);
    var block = rtClosestBlock(range.startContainer, editor);
    if (!blockLevel) {
      range.deleteContents();
      var fragIn = document.createDocumentFragment();
      for (var i = 0; i < nodes.length; i++) fragIn.appendChild(nodes[i]);
      range.insertNode(fragIn);
      rtSetCaretAfterNode(nodes[nodes.length - 1]);
      return true;
    }
    if (block && block !== editor) {
      var afterBlock = null;
      try {
        afterBlock = block.cloneNode(false);
        var tail = document.createRange();
        tail.setStart(range.startContainer, range.startOffset);
        tail.setEnd(block, block.childNodes.length);
        afterBlock.appendChild(tail.extractContents());
      } catch (eSplit) { afterBlock = null; range.deleteContents(); }
      var tailText = afterBlock ? String(afterBlock.textContent || '').replace(/\u200b/g, '').trim() : '';
      var tailRich = !!(afterBlock && afterBlock.querySelector && afterBlock.querySelector('img,audio,figure'));
      var hasTail = !!(tailText || tailRich);
      var insertNodes = nodes.slice();
      /* 뒤에 이어 쓸 내용이 있으면 맨 끝 빈 문단(<p><br></p>)은 빼고 뒤 문단에 그대로 이어 쓴다 */
      if (hasTail && insertNodes.length > 1) {
        var lastCandidate = insertNodes[insertNodes.length - 1];
        if (lastCandidate && lastCandidate.nodeType === 1 && String(lastCandidate.tagName || '').toUpperCase() === 'P'
            && !String(lastCandidate.textContent || '').trim()) {
          insertNodes.pop();
        }
      }
      var parent = block.parentNode || editor;
      var ref = block.nextSibling;
      for (var j = 0; j < insertNodes.length; j++) parent.insertBefore(insertNodes[j], ref);
      if (hasTail) parent.insertBefore(afterBlock, ref);
      /* 커서: 뒤 문단이 있으면 그 첫 자리, 없으면 마지막에 넣은 빈 문단(또는 사진 블록 바로 뒤) */
      var caretTarget = hasTail ? afterBlock : (insertNodes.length ? insertNodes[insertNodes.length - 1] : null);
      if (caretTarget && caretTarget.nodeType === 1 && String(caretTarget.tagName || '').toUpperCase() === 'P') rtSetCaretInside(caretTarget, false);
      else if (caretTarget === afterBlock) rtSetCaretInside(afterBlock, false);
      else if (caretTarget) rtSetCaretAfterNode(caretTarget);
      return true;
    }
    /* 커서가 문단 밖(에디터 바로 아래)일 때: 커서 자리에 블록들을 그대로 넣고 커서를 마지막 블록 뒤로 */
    range.deleteContents();
    var fragB = document.createDocumentFragment();
    for (var k = 0; k < nodes.length; k++) fragB.appendChild(nodes[k]);
    range.insertNode(fragB);
    var lastB = nodes[nodes.length - 1];
    if (lastB && String(lastB.tagName || '').toUpperCase() === 'P') rtSetCaretInside(lastB, false);
    else rtSetCaretAfterNode(lastB);
    return true;
  }
  function rtInsertHtml(html) {
    if (!html) return false;
    var editor = document.getElementById('rt-editor');
    if (!editor) return false;
    var ok = false;
    try {
      var range = rtCaretRangeInEditor(editor);
      if (range && typeof document.createRange === 'function' && typeof document.createDocumentFragment === 'function' && typeof document.createElement === 'function') {
        ok = rtInsertAtRange(editor, range, html);
      }
    } catch (e) { ok = false; }
    if (!ok) {
      /* DOM Range를 쓸 수 없는 환경(테스트 스텁 등): 문자열로 이어 붙임 — 편집 도구(삭제 ×·캡션)가 유지되도록 richEditHtml 사용 */
      editor.innerHTML = richEditHtml(String(editor.innerHTML || '') + html);
      var pmid = /<figure[^>]*data-photo-id="([A-Za-z0-9_-]+)"/.exec(html);
      if (pmid) { try { placeCaretAfterPhotoBlock(pmid[1]); } catch (eP) { /* noop */ } }
    }
    syncRichDraftFromDom();
    richPushHistory();
    return true;
  }
  /* v1.3.1 블로그형 사진 블록: 전체 폭 카드 + 캡션(figcaption) + 편집 모드 전용 삭제(×) 버튼 */
  function photoBlockHtml(ph, opts) {
    opts = opts || {};
    var pid = esc(ph.id);
    var src = 'data:' + esc(ph.mime || 'image/jpeg') + ';base64,' + (ph.data || '');
    var cap = opts.caption != null ? esc(opts.caption) : '';
    var editing = !!opts.editing;
    var del = editing ? '<button type="button" class="rt-photo-del" data-action="rt-photo-remove" data-photo-id="' + pid + '" contenteditable="false" aria-label="사진 삭제" title="사진 삭제">×</button>' : '';
    var drag = editing ? '<span class="rt-photo-drag" contenteditable="false" aria-hidden="true" title="길게 눌러 옮기기">⋮⋮</span>' : '';
    var capEl = editing
      ? '<figcaption class="rt-photo-cap" contenteditable="true" data-placeholder="사진 설명을 적어 보세요 (캡션)">' + cap + '</figcaption>'
      : '<figcaption class="rt-photo-cap">' + cap + '</figcaption>';
    return '<figure class="rt-photo-block"' + (editing ? ' contenteditable="false"' : '') + ' data-photo-id="' + pid + '">' +
      '<img class="rt-photo" data-photo-id="' + pid + '" src="' + src + '" alt="' + esc(opts.alt || '사진') + '">' +
      capEl + del + drag + '</figure>';
  }
  /* 사진 삽입 HTML: 블로그형 사진 블록 + 바로 아래 빈 문단(<p><br></p>) — 커서는 그 빈 문단으로 이동 */
  function inlinePhotoHtml(ph) {
    return photoBlockHtml(ph, { editing: true }) + '<p><br></p>';
  }
  function placeCaretAfterPhotoBlock(photoId) {
    try {
      var editor = document.getElementById('rt-editor');
      if (!editor || !editor.querySelectorAll || typeof document.createRange !== 'function') return false;
      var figs = editor.querySelectorAll('figure.rt-photo-block');
      var fig = null;
      for (var i = 0; i < figs.length; i++) {
        if (figs[i].getAttribute && figs[i].getAttribute('data-photo-id') === photoId) { fig = figs[i]; break; }
      }
      if (!fig) return false;
      var next = fig.nextElementSibling;
      if (!next || next.tagName !== 'P') {
        next = document.createElement('p');
        next.innerHTML = '<br>';
        if (fig.parentNode) fig.parentNode.insertBefore(next, fig.nextSibling);
      }
      editor.focus();
      var range = document.createRange();
      range.setStart(next, 0); range.collapse(true);
      var sel = window.getSelection ? window.getSelection() : null;
      if (!sel) return false;
      sel.removeAllRanges(); sel.addRange(range);
      saveRichSelection();
      return true;
    } catch (e) { return false; }
  }
  /* 글 안 사진 첨부(카메라·사진 선택) — 커서 위치에 블로그형 사진 블록이 들어가고 커서는 바로 아래 빈 문단으로 */
  function handleRichPhotoInput(input) {
    var files = input && input.files ? Array.prototype.slice.call(input.files) : [];
    if (!files.length) { return; }
    if (!currentRichDraft()) { input.value = ''; return; }
    syncRichDraftFromDom();
    toast('사진을 줄이는 중... (' + files.length + '장)');
    var added = 0, failed = 0;
    files.reduce(function (chain, file) {
      return chain.then(function () {
        return compressPhotoFile(file).then(function (ph) {
          if (ph.data.length > PHOTO_MAX_ONE_B64) {
            return compressPhotoFile(file, { maxSide: 1024, quality: 0.68 }).then(function (ph2) {
              if (ph2.data.length > PHOTO_MAX_ONE_B64) throw new Error('용량이 너무 커요');
              return ph2;
            });
          }
          return ph;
        }).then(function (ph) {
          var photo = { id: newId('photo'), mime: ph.mime, data: ph.data, w: ph.w, h: ph.h };
          /* v1.3.13: 커서 위치(없으면 맨 끝)에 블로그형 사진 블록 + 아래 빈 문단을 바로 삽입 — rtInsertHtml이 커서도 옮겨 준다 */
          rtInsertHtml(inlinePhotoHtml(photo));
          added += 1;
        }).catch(function () { failed += 1; });
      });
    }, Promise.resolve()).then(function () {
      try { input.value = ''; } catch (e) { /* noop */ }
      if (added) toast('사진 ' + added + '장을 글 안에 넣었어요.' + (failed ? ' (' + failed + '장은 실패)' : ''));
      else toast('사진을 넣지 못했어요. (지원하지 않는 형식이거나 용량 초과)', 'error');
    });
  }
  /* 편집 모드 사진 블록 삭제(×) — 초안 contentHtml과 편집기 DOM에서 모두 제거 */
  function rtPhotoRemove(photoId) {
    var dr = currentRichDraft();
    if (!dr) return false;
    var id = String(photoId || '').replace(/[^A-Za-z0-9_-]/g, '');
    if (!id) return false;
    var el = document.getElementById('rt-editor');
    var html = el ? String(el.innerHTML || '') : String(dr.contentHtml || '');
    var figRe = new RegExp('<figure[^>]*data-photo-id="' + id + '"[^>]*>[\\s\\S]*?<\\/figure>', 'i');
    var next = html.replace(figRe, '');
    if (next === html) next = html.replace(new RegExp('<img[^>]*data-photo-id="' + id + '"[^>]*>', 'i'), '');
    if (next === html) return false;
    if (el) el.innerHTML = next;
    syncRichDraftFromDom();
    richPushHistory();
    toast('사진을 뺐어요.');
    render();
    return true;
  }
  /* v1.3.2 ＋ 토글: '더 보기' 서식 줄을 펼치거나 접음 (기본 닫힘 — 본문을 가리지 않게) */
  function rtToggleFormat(force) {
    var cur = rtTbMode();
    var next = force === true ? 'format' : (force === false ? 'basic' : (cur === 'format' ? 'basic' : 'format'));
    rtCycleTbMode(next);
    return next;
  }
  /* v1.3.14: 네이버 블로그풍 인용구 블록 — 가운데 정렬 " 내용을 입력하세요. " + 위/아래 큰 따옴표 장식 */
  function rtQuoteBlockHtml() {
    return '<div class="rt-quote-card"><div class="rt-qmark rt-qmark-top" contenteditable="false" aria-hidden="true">“</div>' +
      '<p class="rt-quote-p"><br></p>' +
      '<div class="rt-qmark rt-qmark-bottom" contenteditable="false" aria-hidden="true">”</div></div><p><br></p>';
  }
  function rtInsertQuoteBlock() {
    return rtInsertHtml(rtQuoteBlockHtml());
  }
  /* ---- v1.3.14 편집 보조 도구: 모두 선택 · 잘라내기 · 복사 · 붙여넣기 · 문단/커서 이동 · 최상단/최하단 ---- */
  function rtSelectedText() {
    try {
      if (typeof window.getSelection !== 'function') return '';
      var sel = window.getSelection();
      if (sel && sel.rangeCount) return String(sel.toString() || '');
    } catch (e) { /* noop */ }
    return '';
  }
  function rtSelectAll() {
    var editor = document.getElementById('rt-editor');
    if (!editor) return false;
    try {
      if (typeof editor.focus === 'function') editor.focus();
      if (typeof document.createRange === 'function' && typeof window.getSelection === 'function') {
        var r = document.createRange();
        r.selectNodeContents(editor);
        var sel = window.getSelection();
        sel.removeAllRanges(); sel.addRange(r);
        state.ui.rich.lastRange = r.cloneRange();
        return true;
      }
    } catch (e) { /* noop */ }
    return rtExec('selectAll', null);
  }
  function rtClipboardFail(op) {
    var msg = op === 'paste'
      ? '붙여넣기 권한이 없어요. 입력칸을 길게 눌러 [붙여넣기]를 사용해 주세요.'
      : (op === 'cut' ? '잘라내기 권한이 없어요. 길게 눌러 [잘라내기]를 사용해 주세요.' : '복사 권한이 없어요. 길게 눌러 [복사]를 사용해 주세요.');
    toast(msg, 'error');
    return false;
  }
  function rtCopyText(text) {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        return navigator.clipboard.writeText(text).then(function () { toast('복사했어요.'); return true; }).catch(function () {
          try { if (typeof document.execCommand === 'function') { var ok = document.execCommand('copy', false, null); if (ok) { toast('복사했어요.'); return true; } } } catch (e) { /* noop */ }
          return rtClipboardFail('copy');
        });
      }
    } catch (e2) { /* noop */ }
    try { if (typeof document.execCommand === 'function' && document.execCommand('copy', false, null)) { toast('복사했어요.'); return true; } } catch (e3) { /* noop */ }
    return rtClipboardFail('copy');
  }
  function rtCopy() {
    restoreRichSelection();
    var text = rtSelectedText();
    if (!text) {
      /* 선택이 없으면 편집기 전체 글을 복사 */
      var editor = document.getElementById('rt-editor');
      if (editor) text = String(editor.textContent || '');
    }
    if (!text) { toast('복사할 내용이 없어요.'); return false; }
    return rtCopyText(text);
  }
  function rtCut() {
    restoreRichSelection();
    var text = rtSelectedText();
    if (!text) { toast('먼저 잘라낼 글을 선택해 주세요.'); return false; }
    var self = this;
    var after = function (ok) {
      if (!ok) return false;
      try {
        if (typeof document.execCommand === 'function' && document.execCommand('delete', false, null)) { /* ok */ }
      } catch (e) { /* noop */ }
      syncRichDraftFromDom();
      richPushHistory();
      toast('잘라냈어요.');
      return true;
    };
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        return navigator.clipboard.writeText(text).then(function () { return after(true); }).catch(function () {
          try { if (typeof document.execCommand === 'function' && document.execCommand('cut', false, null)) { after(true); return true; } } catch (e2) { /* noop */ }
          return rtClipboardFail('cut');
        });
      }
    } catch (e3) { /* noop */ }
    try { if (typeof document.execCommand === 'function' && document.execCommand('cut', false, null)) return after(true); } catch (e4) { /* noop */ }
    return rtClipboardFail('cut');
  }
  function rtPasteInsert(text) {
    if (!text) return false;
    restoreRichSelection();
    var html = plainToRichHtml(text);
    var ok = rtInsertHtml(html);
    if (ok) toast('붙여넣었어요.');
    return ok;
  }
  function rtPaste() {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.readText === 'function') {
        return navigator.clipboard.readText().then(function (txt) { return rtPasteInsert(String(txt || '')); }).catch(function () {
          return rtClipboardFail('paste');
        });
      }
    } catch (e) { /* noop */ }
    return rtClipboardFail('paste');
  }
  function rtMoveCurrentBlock(dir) {
    var editor = document.getElementById('rt-editor');
    if (!editor) return false;
    var range = rtCaretRangeInEditor(editor);
    var block = range ? rtClosestBlock(range.startContainer, editor) : null;
    if (!block || block === editor) { toast('옮길 문단에 커서를 두세요.'); return false; }
    if (block.parentNode !== editor) block = block.parentNode;
    if (!block || block.parentNode !== editor) return false;
    if (dir === 'top') {
      if (editor.firstElementChild === block) return false;
      editor.insertBefore(block, editor.firstChild);
    } else if (dir === 'bottom') {
      if (editor.lastElementChild === block) return false;
      editor.appendChild(block);
    } else {
      var sib = dir === 'up' ? block.previousElementSibling : block.nextElementSibling;
      if (!sib) return false;
      if (dir === 'up') editor.insertBefore(block, sib);
      else editor.insertBefore(sib, block);
    }
    syncRichDraftFromDom();
    richPushHistory();
    toast(dir === 'up' ? '문단을 위로 옮겼어요.' : (dir === 'down' ? '문단을 아래로 옮겼어요.' : (dir === 'top' ? '문단을 최상단으로 옮겼어요.' : '문단을 최하단으로 옮겼어요.')));
    return true;
  }
  function rtMoveCaret(dir) {
    restoreRichSelection();
    try {
      if (typeof window.getSelection !== 'function') return false;
      var sel = window.getSelection();
      if (!sel || !sel.modify) return false;
      sel.modify('move', dir === 'left' ? 'backward' : 'forward', 'character');
      saveRichSelection();
      return true;
    } catch (e) { return false; }
  }
  /* ---- v1.3.14: 글 안 사진 길게 눌러 드래그 이동(밴드 스타일) — 일반 세로 스크롤은 유지 ---- */
  var RT_DRAG_DELAY_MS = 420;
  function rtPhotoFigureById(photoId) {
    try {
      var editor = document.getElementById('rt-editor');
      if (!editor || typeof editor.querySelectorAll !== 'function') return null;
      var figs = editor.querySelectorAll('figure.rt-photo-block');
      for (var i = 0; i < figs.length; i++) if (figs[i].getAttribute && figs[i].getAttribute('data-photo-id') === photoId) return figs[i];
      return null;
    } catch (e) { return null; }
  }
  function rtPhotoBeginDrag(photoId) {
    var fig = rtPhotoFigureById(photoId);
    if (!fig) return false;
    if (!state.ui.rich) state.ui.rich = { history: [], hi: -1, lastRange: null, kind: '', tbMode: 'basic' };
    state.ui.rich.dragPhoto = { id: photoId, el: fig, moved: false };
    if (fig.classList) fig.classList.add('is-dragging');
    try { if (document.body && document.body.classList) document.body.classList.add('photo-dragging'); } catch (e0) { /* noop */ }
    return true;
  }
  function rtPhotoDragToPoint(x, y) {
    var d = state.ui.rich && state.ui.rich.dragPhoto;
    if (!d || !d.el) return false;
    var editor = document.getElementById('rt-editor');
    if (!editor) return false;
    var target = null;
    try { target = document.elementFromPoint ? document.elementFromPoint(x, y) : null; } catch (e) { target = null; }
    var block = null;
    var n = target;
    while (n && n !== editor) {
      if (n.parentNode === editor) { block = n; break; }
      n = n.parentNode;
    }
    if (!block || block === d.el) return false;
    if (!RICH_BLOCK_TAGS[String(block.tagName || '').toUpperCase()] && block.tagName !== 'FIGURE') return false;
    var rect = block.getBoundingClientRect ? block.getBoundingClientRect() : null;
    var after = rect ? (y > rect.top + rect.height / 2) : true;
    try {
      if (after) editor.insertBefore(d.el, block.nextSibling);
      else editor.insertBefore(d.el, block);
    } catch (e2) { return false; }
    d.moved = true;
    return true;
  }
  function rtPhotoEndDrag() {
    var d = state.ui.rich && state.ui.rich.dragPhoto;
    if (!d) return false;
    if (d.el && d.el.classList) d.el.classList.remove('is-dragging');
    try { if (document.body && document.body.classList) document.body.classList.remove('photo-dragging'); } catch (e0) { /* noop */ }
    state.ui.rich.dragPhoto = null;
    if (d.moved) {
      syncRichDraftFromDom();
      richPushHistory();
      toast('사진 위치를 옮겼어요.');
      return true;
    }
    return false;
  }
  /* 방향키처럼 한 칸씩 옮기는 보조 도구(테스트·접근성용) */
  function rtReorderPhotoByDirection(photoId, dir) {
    var fig = rtPhotoFigureById(photoId);
    if (!fig) return false;
    var editor = document.getElementById('rt-editor');
    if (!editor) return false;
    if (dir === 'up' || dir === 'down') {
      var sib = dir === 'up' ? fig.previousElementSibling : fig.nextElementSibling;
      if (!sib) return false;
      if (dir === 'up') editor.insertBefore(fig, sib); else editor.insertBefore(sib, fig);
    } else if (dir === 'top') { editor.insertBefore(fig, editor.firstChild); }
    else if (dir === 'bottom') { editor.appendChild(fig); }
    else return false;
    syncRichDraftFromDom();
    richPushHistory();
    return true;
  }
  /* 코드 블록(</>) — 선택한 글은 <pre><code>로 감싸고, 선택이 없으면 현재 문단을 코드 블록으로 */
  function rtWrapCode() {
    var editor = document.getElementById('rt-editor');
    var text = '';
    try {
      if (window.getSelection && editor && editor.contains) {
        var sel = window.getSelection();
        if (sel && sel.rangeCount) {
          var rng = sel.getRangeAt(0);
          if (editor.contains(rng.commonAncestorContainer)) text = String(rng.toString() || '');
        }
      }
    } catch (e) { text = ''; }
    if (text) return rtInsertHtml('<pre><code>' + esc(text) + '</code></pre>');
    return rtExec('formatBlock', 'pre');
  }
  /* 인용구(") — 현재 문단을 <blockquote>로 감싸거나 다시 문단으로 */
  function rtToggleBlockquote() {
    var inQ = false;
    try {
      var sel = window.getSelection ? window.getSelection() : null;
      var node = sel && sel.rangeCount ? sel.getRangeAt(0).startContainer : null;
      if (node && node.nodeType === 3) node = node.parentNode;
      var ed = document.getElementById('rt-editor');
      if (node && ed && ed.contains && ed.contains(node) && node.closest) inQ = !!node.closest('blockquote');
    } catch (e) { inQ = false; }
    return rtExec('formatBlock', inQ ? 'p' : 'blockquote');
  }
  /* 링크 주소 정규화 — http:// · https:// 만 허용 (javascript: 등 다른 스킴은 빈 문자열) */
  function normalizeLinkUrl(v) {
    var s = String(v == null ? '' : v).trim();
    if (!s) return '';
    if (/^https?:\/\//i.test(s)) return /^https?:\/\/[^\s"'<>]+$/i.test(s) ? s.slice(0, 2000) : '';
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(s)) return '';
    if (/^[^\s"'<>]+\.[^\s"'<>]+$/.test(s)) return ('https://' + s).slice(0, 2000);
    return '';
  }
  /* 링크 삽입(🔗): URL 모달 → 선택한 글(없으면 주소)에 http/https 링크 삽입 */
  function rtLinkInsert() {
    var dr = currentRichDraft();
    if (!dr) { toast('먼저 일기나 메모를 열어 주세요.'); return; }
    syncRichDraftFromDom();
    var selected = '';
    try {
      var sel = window.getSelection ? window.getSelection() : null;
      var ed = document.getElementById('rt-editor');
      if (sel && sel.rangeCount && ed) {
        var r = sel.getRangeAt(0);
        if (ed.contains && ed.contains(r.commonAncestorContainer)) selected = String(r.toString() || '');
      }
    } catch (e) { selected = ''; }
    saveRichSelection();
    openModal({
      title: '🔗 링크 삽입',
      body: '<p>주소를 넣어 주세요. <strong>http://</strong> 또는 <strong>https://</strong>로 시작하는 주소만 들어가요.</p>' +
        (selected ? '<p class="hint">선택한 글: “' + esc(selected.slice(0, 60)) + '”</p>' : '<p class="hint">선택한 글이 없으면 커서 자리에 주소가 링크로 들어가요.</p>'),
      input: { value: '', placeholder: 'https://example.com', maxLength: 2000 },
      buttons: [{ label: '취소', value: 'cancel' }, { label: '링크 넣기', value: 'ok', kind: 'primary' }]
    }).then(function (v) {
      if (v == null || v === 'cancel') return;
      var url = normalizeLinkUrl(v);
      if (!url) { toast('http:// 또는 https:// 주소만 넣을 수 있어요.', 'error'); return; }
      var label = selected || url;
      rtInsertHtml('<a href="' + attrEsc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + '</a>');
      toast('링크를 넣었어요.');
    });
  }
  /* ---- 녹음 (MediaRecorder API): 시작 / 일시정지 / 재개 / 정지 후 즉시 첨부 ---- */
  function recSupported() {
    return typeof MediaRecorder !== 'undefined' && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  }
  function recUpdateBar() {
    var rec = state.ui.rec;
    var bar = document.getElementById('rt-rec-bar');
    if (bar) bar.hidden = rec.state === 'idle';
    var timeEl = document.getElementById('rt-rec-time');
    if (timeEl) timeEl.textContent = fmtDuration(rec.elapsed);
    var pauseB = document.querySelector ? document.querySelector('[data-action="rt-rec-pause"]') : null;
    var resB = document.querySelector ? document.querySelector('[data-action="rt-rec-resume"]') : null;
    if (pauseB) pauseB.hidden = rec.state !== 'recording';
    if (resB) resB.hidden = rec.state !== 'paused';
    var statusEl = document.getElementById('rt-rec-status');
    if (statusEl) statusEl.textContent = (rec.state === 'paused' ? '⏸ 일시정지 ' : '● 녹음 중 ') + fmtDuration(rec.elapsed);
  }
  function rtRecordStart() {
    var rec = state.ui.rec;
    if (rec.state !== 'idle') { toast('이미 녹음 중이에요.'); return; }
    if (!recSupported()) { toast('이 브라우저에서는 녹음을 지원하지 않아요. (MediaRecorder API 미지원 또는 마이크 권한 불가)', 'error'); return; }
    if (!currentRichDraft()) { toast('먼저 일기나 메모를 열어 주세요.'); return; }
    syncRichDraftFromDom();
    rec.state = 'starting';
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      var mr;
      try { mr = new MediaRecorder(stream); } catch (e) { stream.getTracks().forEach(function (t) { t.stop(); }); rec.state = 'idle'; toast('녹음을 시작하지 못했어요: ' + (e && e.message ? e.message : ''), 'error'); return; }
      var r2 = state.ui.rec = { state: 'recording', mr: mr, stream: stream, chunks: [], startedAt: Date.now(), elapsed: 0, timer: null, kind: currentRichKind(), mime: (mr.mimeType || 'audio/webm') };
      mr.ondataavailable = function (e) { if (e && e.data && e.data.size) r2.chunks.push(e.data); };
      mr.onstop = function () {
        try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) { /* noop */ }
        if (r2.timer) { clearInterval(r2.timer); r2.timer = null; }
        var dur = r2.elapsed;
        var blob = new Blob(r2.chunks || [], { type: r2.mime || 'audio/webm' });
        var stateBackup = { state: 'idle', elapsed: 0, startedAt: 0, mr: null, stream: null, chunks: [], timer: null, kind: r2.kind };
        state.ui.rec = stateBackup;
        recReadBlobDataUrl(blob).then(function (dataUrl) {
          var res = rtAttachAudio(dataUrl, dur, r2.mime);
          if (res) { toast('녹음(' + fmtDuration(dur) + ')을 글에 첨부했어요.'); render(); }
          else toast('녹음을 첨부하지 못했어요.', 'error');
        }).catch(function () {
          toast('녹음 첨부에 실패했어요.', 'error');
          render();
        });
      };
      try { mr.start(); } catch (e2) { rec.state = 'idle'; toast('녹음을 시작하지 못했어요.', 'error'); return; }
      r2.timer = setInterval(function () {
        if (state.ui.rec.state === 'recording') { state.ui.rec.elapsed = (Date.now() - state.ui.rec.startedAt) / 1000; recUpdateBar(); }
      }, 250);
      render();
    }).catch(function (err) {
      state.ui.rec.state = 'idle';
      toast('마이크를 쓸 수 없어요. 브라우저에서 마이크 권한을 허용해 주세요: ' + (err && err.message ? err.message : ''), 'error');
    });
  }
  function recReadBlobDataUrl(blob) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { resolve(String(reader.result || '')); };
      reader.onerror = function () { reject(new Error('녹음 파일을 읽지 못했어요.')); };
      reader.readAsDataURL(blob);
    });
  }
  function rtRecordPause() {
    var rec = state.ui.rec;
    if (rec.state === 'recording' && rec.mr && rec.mr.pause) {
      try { rec.mr.pause(); rec.state = 'paused'; rec.pausedAt = Date.now(); } catch (e) { /* noop */ }
      recUpdateBar();
    }
  }
  function rtRecordResume() {
    var rec = state.ui.rec;
    if (rec.state === 'paused' && rec.mr && rec.mr.resume) {
      try { rec.mr.resume(); rec.state = 'recording'; rec.startedAt = Date.now() - rec.elapsed * 1000; } catch (e) { /* noop */ }
      recUpdateBar();
    }
  }
  function rtRecordStop() {
    var rec = state.ui.rec;
    if ((rec.state === 'recording' || rec.state === 'paused') && rec.mr) {
      try { rec.mr.stop(); } catch (e) { state.ui.rec.state = 'idle'; render(); }
    }
  }
  /* data URL → base64 → audios 배열에 추가하고 커서 자리에 녹음 자리표시 삽입 */
  function rtAttachAudio(dataUrl, dur, mime) {
    var dr = currentRichDraft();
    if (!dr || !dataUrl) return null;
    var m = /^data:([^;]+);base64,(.*)$/.exec(String(dataUrl));
    if (!m) return null;
    var audio = { id: newId('audio'), mime: mime || m[1] || 'audio/webm', data: m[2], dur: Math.round((Number(dur) || 0) * 10) / 10, name: '' };
    if (!dr.audios) dr.audios = [];
    dr.audios.push(audio);
    rtInsertHtml('<span class="rt-audio" data-audio-id="' + esc(audio.id) + '" contenteditable="false">🎙 녹음</span>&nbsp;');
    return audio;
  }
  function rtAudioRemove(id) {
    var dr = currentRichDraft();
    if (!dr) return;
    syncRichDraftFromDom();
    dr.audios = (dr.audios || []).filter(function (a) { return a.id !== id; });
    dr.contentHtml = sanitizeRichHtml(dr.contentHtml || '').replace(new RegExp('<span class="rt-audio" data-audio-id="' + id.replace(/[^A-Za-z0-9_-]/g, '') + '"[^>]*>[\\s\\S]*?</span>', 'g'), '');
    dr.content = richToPlain(dr.contentHtml);
    richPushHistory();
    render();
  }
  /* ---- 위치: Geolocation API로 현재 위치를 기본 저장, 장소명은 직접 바꿔 저장하거나 삭제 ---- */
  function setRichLocation(lat, lng, label) {
    var dr = currentRichDraft();
    if (!dr) return null;
    dr.location = normalizeLocation({ lat: lat, lng: lng, label: label });
    richPushHistory();
    return dr.location;
  }
  function rtGeoLocate() {
    if (!currentRichDraft()) { toast('먼저 일기나 메모를 열어 주세요.'); return; }
    if (!navigator.geolocation || typeof navigator.geolocation.getCurrentPosition !== 'function') {
      toast('이 브라우저에서는 위치 기능을 쓸 수 없어요.', 'error'); return;
    }
    syncRichDraftFromDom();
    toast('현재 위치를 확인하는 중...');
    navigator.geolocation.getCurrentPosition(function (pos) {
      var lat = pos.coords.latitude, lng = pos.coords.longitude;
      var auto = geoAutoLabel(lat, lng);
      openModal({
        title: '📍 위치 저장', wide: false,
        body: '<p>현재 위치를 일기 위치로 저장해요. 장소명을 직접 적어 바꾸거나 그대로 저장해도 돼요.</p>' +
          '<p class="hint">위도 ' + esc(Number(lat).toFixed(5)) + ' · 경도 ' + esc(Number(lng).toFixed(5)) + '</p>',
        input: { value: auto, placeholder: '장소명 (예: 집, 부산 해운대)', maxLength: 80 },
        buttons: [{ label: '취소', value: 'cancel' }, { label: '저장', value: 'ok', kind: 'primary' }]
      }).then(function (v) {
        if (v == null || v === 'cancel') return;
        var label2 = str(v).trim() || auto;
        setRichLocation(lat, lng, label2);
        toast('위치를 저장했어요: ' + label2);
        render();
      });
    }, function (err) {
      var msg = '위치를 가져오지 못했어요. 브라우저 위치 권한을 허용해 주세요.';
      if (err && err.code === 1) msg = '위치 권한이 거부됐어요. 브라우저 설정에서 위치를 허용해 주세요.';
      else if (err && err.code === 3) msg = '위치를 확인하는 데 시간이 걸려요. 다시 시도해 주세요.';
      toast(msg, 'error');
    }, { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 });
  }
  function rtLocationEdit() {
    var dr = currentRichDraft();
    if (!dr || !dr.location) return;
    syncRichDraftFromDom();
    var loc = dr.location;
    openModal({
      title: '📍 장소명 바꾸기',
      body: '<p>저장된 위치의 장소명을 바꿔요.</p><p class="hint">위도 ' + esc(Number(loc.lat).toFixed(5)) + ' · 경도 ' + esc(Number(loc.lng).toFixed(5)) + '</p>',
      input: { value: loc.label, placeholder: '장소명', maxLength: 80 },
      buttons: [{ label: '취소', value: 'cancel' }, { label: '저장', value: 'ok', kind: 'primary' }]
    }).then(function (v) {
      if (v == null || v === 'cancel') return;
      var label = str(v).trim() || geoAutoLabel(loc.lat, loc.lng);
      setRichLocation(loc.lat, loc.lng, label);
      toast('장소명을 저장했어요: ' + label);
      render();
    });
  }
  function rtLocationRemove() {
    var dr = currentRichDraft();
    if (!dr) return;
    syncRichDraftFromDom();
    dr.location = null;
    richPushHistory();
    toast('위치를 뺐어요.');
    render();
  }
  /* ---- 태그(#태그): 추가·제거, 일기·메모 검색에서 태그 매칭 ---- */
  function addRichTags(text) {
    var dr = currentRichDraft();
    if (!dr) return 0;
    var before = (dr.tags || []).length;
    dr.tags = normalizeTags((dr.tags || []).concat([text]));
    richPushHistory();
    return dr.tags.length - before;
  }
  function rtTagAdd() {
    if (!currentRichDraft()) { toast('먼저 일기나 메모를 열어 주세요.'); return; }
    syncRichDraftFromDom();
    openModal({
      title: '# 태그 추가',
      body: '<p>태그를 넣어 주세요. 여러 개는 쉼표나 띄어쓰기로 나눠도 돼요. (예: 가족 여행)</p>',
      input: { value: '', placeholder: '태그 (예: 가족)', maxLength: 120 },
      buttons: [{ label: '취소', value: 'cancel' }, { label: '추가', value: 'ok', kind: 'primary' }]
    }).then(function (v) {
      if (v == null || v === 'cancel') return;
      var n = addRichTags(v);
      toast(n ? '태그 ' + n + '개를 추가했어요.' : '새 태그가 없어요.');
      render();
    });
  }
  function rtTagRemove(tag) {
    var dr = currentRichDraft();
    if (!dr) return;
    syncRichDraftFromDom();
    var key = String(tag || '').toLowerCase();
    dr.tags = (dr.tags || []).filter(function (t) { return t.toLowerCase() !== key; });
    richPushHistory();
    render();
  }

  function areaNotesHtml(areas) {
    var html = '';
    var labels = areaLabels();
    for (var i = 0; i < 3; i++) {
      if (areas[i] && areas[i].trim()) {
        html += '<div class="area-note"><h4>' + esc(labels[i]) + '</h4><p>' + esc(areas[i]) + '</p></div>';
      }
    }
    return html ? '<div class="read-areas">' + html + '</div>' : '';
  }
  /* ---- 일기 사진 도우미 (base64 데이터 · 암호화 백업 JSON에도 함께 저장) ---- */
  var PHOTO_MAX_SIDE = 1280;
  var PHOTO_JPEG_QUALITY = 0.8;
  var PHOTO_MAX_PER_DIARY = 12;
  var PHOTO_MAX_ONE_B64 = 1800000; /* 약 1.3MB (base64 글자 수 기준) */
  function photoSrc(p) {
    return 'data:' + ((p && p.mime) || 'image/jpeg') + ';base64,' + ((p && p.data) || '');
  }
  function photoBytes(p) {
    return Math.floor(((p && p.data) || '').length * 3 / 4);
  }
  function fmtBytes(n) {
    n = Number(n) || 0;
    if (n < 1024) return n + ' B';
    if (n < 1024 * 1024) return (n / 1024).toFixed(n < 10240 ? 1 : 0) + ' KB';
    return (n / 1048576).toFixed(2) + ' MB';
  }
  function diaryPhotosTotalBytes(photos) {
    var s = 0;
    (photos || []).forEach(function (p) { s += photoBytes(p); });
    return s;
  }
  function diaryReadPhotosHtml(d) {
    var photos = d.photos || [];
    if (!photos.length) return '';
    return '<div class="read-photos" aria-label="첨부 사진">' +
      '<h4 class="read-photos-title">사진 ' + photos.length + '장 <small>눌러서 크게 보기</small></h4>' +
      '<div class="read-photo-grid">' + photos.map(function (p, i) {
        return '<button type="button" class="read-photo" data-action="photo-open" data-diary="' + esc(d.id) + '" data-index="' + i + '" aria-label="사진 ' + (i + 1) + ' 크게 보기"><img src="' + photoSrc(p) + '" alt="일기 사진 ' + (i + 1) + '" loading="lazy"></button>';
      }).join('') + '</div></div>';
  }
  function fontQuickHtml() {
    return '<div class="font-quick"><button type="button" class="btn btn-xs" data-action="font-dec" aria-label="글씨 작게">A-</button>' +
      '<span class="font-size-now" data-font-size-label>' + (parseInt(state.settings.fontSize, 10) || 16) + 'px</span>' +
      '<button type="button" class="btn btn-xs" data-action="font-inc" aria-label="글씨 크게">A+</button></div>';
  }
  /* 제목 바로 아래(.read-meta)에 q-chip 스타일로 날씨·기분·기상·취침·위치·태그 표시 (아래 바 중복 제거) */
  function readMetaChipsHtml(x) {
    var meta = '';
    if (x.weather) meta += '<span class="q-chip q-chip-weather">날씨 ' + esc(x.weather) + '</span>';
    if (x.feel || x.feelEmoji) meta += '<span class="q-chip q-chip-feel">기분 ' + (x.feelEmoji ? esc(x.feelEmoji) + ' ' : '') + esc(x.feel) + '</span>';
    if (x.wakeup) meta += '<span class="q-chip">기상 ' + esc(x.wakeup) + '</span>';
    if (x.sleep) meta += '<span class="q-chip">취침 ' + esc(x.sleep) + '</span>';
    if (x.location) meta += '<span class="q-chip q-chip-loc">📍 ' + esc(x.location.label) + '</span>';
    (x.tags || []).forEach(function (t) { meta += '<span class="q-chip q-chip-tag">#' + esc(t) + '</span>'; });
    return meta;
  }
  function diaryReadHtml(d) {
    var tint = colorToCss(d.backColor);
    var bodyStyle = (tint && tint !== 'rgb(255,255,255)' && currentTheme() !== 'dark') ? ' style="background:' + tint + '"' : '';
    var meta = readMetaChipsHtml(d);
    var ret = state.ui.diary.returnFrom;
    var retBanner = ret ? '<button type="button" class="return-banner" data-action="diary-close">← ' + esc(ret.label || '돌아가기') + '</button>' : '';
    var contentHtml = d.contentHtml ? renderRichHtml(d.contentHtml, d) : esc(d.content);
    return '<div class="editor-head">' +
        '<button type="button" class="icon-btn editor-back" data-action="diary-close" aria-label="뒤로">←</button>' +
        '<div class="editor-head-meta"><span class="editor-date">' + esc(fmtKoDate(d.date)) + '</span><span class="editor-head-title">' + esc(diaryDisplayTitle(d)) + '</span></div>' +
        '<div class="editor-head-actions">' +
          '<button type="button" class="btn btn-sm btn-recent" data-action="recent-open" aria-label="최근 본 기록 빠른 전환" title="최근 본 기록">🕘 최근</button>' +
          '<button type="button" class="btn btn-sm" data-action="diary-edit">수정</button>' +
          '<button type="button" class="btn btn-sm btn-danger-ghost" data-action="diary-delete">삭제</button>' +
        '</div>' +
      '</div>' +
      '<div class="editor-scroll">' +
      '<div class="editor-body read-body" data-scroll-key="diary-read"' + bodyStyle + '>' +
        retBanner +
        (d.back ? '<div class="back-image"><img src="data:' + esc(d.back.mime) + ';base64,' + esc(d.back.data) + '" alt="일기 배경 이미지"></div>' : '') +
        '<h1 class="read-title">' + esc(diaryDisplayTitle(d)) + '</h1>' +
        (meta ? '<div class="read-meta">' + meta + '</div>' : '') +
        '<div class="read-content' + (d.contentHtml ? ' rich-content' : '') + '">' + contentHtml + '</div>' +
        diaryReadPhotosHtml(d) +
        areaNotesHtml(d.areas) +
        '<div class="edit-extra read-extra">' + editMonthMemorialsHtml(d.date) + editTodaySectionHtml(d.date, d.id) + '</div>' +
      '</div>' +
      cscrollHtml('diary-read') +
      '</div>' +
      '<div class="quickbar">' +
        '<div class="quickbar-info"></div>' +
        fontQuickHtml() +
      '</div>';
  }
  /* ---- v1.3.2 접이식 섹션 · 기분 접이식 도우미 ---- */
  function diarySecIsOpen(sec) {
    var st = state.ui.diary.secOpen;
    return !!(st && st[sec]);
  }
  /* 접이식 섹션 열기/닫기 — DOM만 바로 바꾸어 작성 중인 글·스크롤을 유지 */
  function diarySecToggle(sec) {
    var ui = state.ui.diary;
    if (!ui.secOpen) ui.secOpen = {};
    var next = !ui.secOpen[sec];
    ui.secOpen[sec] = next;
    var btn = (typeof document.querySelector === 'function') ? document.querySelector('[data-action="diary-sec-toggle"][data-sec="' + sec + '"]') : null;
    if (btn) {
      if (btn.setAttribute) btn.setAttribute('aria-expanded', next ? 'true' : 'false');
      if (btn.classList && btn.classList.toggle) btn.classList.toggle('is-open', next);
    }
    var body = document.getElementById('diary-sec-' + sec);
    if (body) body.hidden = !next;
    cscrollSyncAll();
    return next;
  }
  function diarySecHeadHtml(sec, title, count, unit) {
    var open = diarySecIsOpen(sec);
    return '<button type="button" class="acc-head' + (open ? ' is-open' : '') + '" data-action="diary-sec-toggle" data-sec="' + sec + '" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="diary-sec-' + sec + '">' +
      '<span class="acc-title">' + esc(title) + '</span>' +
      '<span class="acc-count">' + esc(count) + (unit ? ' ' + esc(unit) : '') + '</span>' +
      '<span class="acc-caret" aria-hidden="true">▾</span></button>';
  }
  function diarySecBodyOpenTag(sec) {
    return '<div class="acc-body" id="diary-sec-' + sec + '"' + (diarySecIsOpen(sec) ? '' : ' hidden') + '>';
  }
  function diaryFeelToggleText(dr) {
    var v = (((dr && dr.feelEmoji) || '') + ' ' + ((dr && dr.feel) || '')).trim();
    return v || '기분 선택';
  }
  function diaryToggleMood(force) {
    var ui = state.ui.diary;
    var next = force === true ? true : (force === false ? false : !ui.moodOpen);
    ui.moodOpen = next;
    var btn = document.getElementById('diary-feel-toggle');
    if (btn) {
      if (btn.setAttribute) btn.setAttribute('aria-expanded', next ? 'true' : 'false');
      if (btn.classList && btn.classList.toggle) btn.classList.toggle('is-open', next);
    }
    var panel = document.getElementById('diary-feel-panel');
    if (panel) panel.hidden = !next;
    cscrollSyncAll();
    return next;
  }
  function refreshFeelToggleText() {
    var el = document.getElementById('diary-feel-toggle-value');
    var dr = state.ui.diary.draft;
    if (el && dr) el.textContent = diaryFeelToggleText(dr);
  }
  function editMonthMemorialsHtml(dateIso) {
    var dt = parseISODate(dateIso);
    if (!dt) return '';
    var y = dt.getFullYear(), m = dt.getMonth() + 1;
    var hols = holidaysInMonth(y, m);
    var mems = state.data.memorials.filter(function (x) {
      if (parseInt(x.date.slice(0, 2), 10) !== m) return false;
      if (x.repeatYearly === false && x.year != null && x.year !== y) return false;
      return !personalMatchesHoliday(x.title, holidayNamesInMonthDay(y, x.date));
    });
    var items = [];
    hols.forEach(function (h) { items.push({ mmdd: h.mmdd, kind: 'holiday', name: h.name, sub: h.substitute ? '대체공휴일' : '공휴일' }); });
    mems.forEach(function (x) { items.push({ mmdd: x.date, kind: 'memorial', name: x.title || '(제목 없음)', sub: '기념일' }); });
    items.sort(function (a, b) { return a.mmdd < b.mmdd ? -1 : (a.mmdd > b.mmdd ? 1 : 0); });
    var rows = items.map(function (it) {
      return '<li class="mini-event' + (it.kind === 'holiday' ? ' is-holiday' : '') + '"><span class="mini-event-date">' + esc(fmtMMDD(it.mmdd)) + '</span>' +
        (it.kind === 'holiday' ? '<span class="hol-badge">' + esc(it.sub) + '</span>' : '<span class="mini-event-tag">★</span>') +
        '<span class="mini-event-title">' + esc(it.name) + '</span></li>';
    }).join('');
    return '<section class="edit-extra-card acc-card">' + diarySecHeadHtml('mems', '이달의 기념일 · ' + m + '월', items.length, '개') +
      diarySecBodyOpenTag('mems') +
      (rows ? '<ul class="mini-event-list">' + rows + '</ul>' : '<p class="hint">이 달에는 기념일·공휴일이 없어요.</p>') + '</div></section>';
  }
  /* '오늘은' 섹션: 공휴일·일정·기념일 + 그 날짜(MM-DD)와 연도가 다른 일기만 (현재 연도/자기 자신 제외) */
  function editTodaySectionHtml(dateIso, excludeId) {
    var mmdd = dateIso.slice(5);
    var year = dateIso.slice(0, 4);
    var hol = holidayOn(dateIso);
    var hnames = hol ? [hol] : [];
    var mems = state.data.memorials.filter(function (x) { return memorialMatchesDate(x, dateIso) && !personalMatchesHoliday(x.title, hnames); });
    var scheds = state.data.schedules.filter(function (x) { return x.date === mmdd; });
    var past = state.data.diaries.filter(function (x) { return x.date.slice(5) === mmdd && x.date.slice(0, 4) !== year && x.id !== excludeId; })
      .sort(function (a, b) { return a.date < b.date ? 1 : (a.date > b.date ? -1 : (a.id < b.id ? -1 : 1)); });
    var rows = '';
    if (hol) rows += '<li class="mini-event is-holiday"><span class="mini-event-date">' + esc(fmtMMDD(mmdd)) + '</span><span class="hol-badge">공휴일</span><span class="mini-event-title">' + esc(hol) + '</span></li>';
    scheds.forEach(function (s) {
      rows += '<li class="mini-event"><span class="mini-event-date">' + esc(fmtMMDD(mmdd)) + '</span><span class="mini-event-tag">·</span><span class="mini-event-title">' + esc(s.title || '(제목 없음)') + '</span>' +
        (s.content ? '<span class="mini-event-desc">' + esc(snippet(s.content, 40)) + '</span>' : '') + '</li>';
    });
    mems.forEach(function (x) {
      rows += '<li class="mini-event"><span class="mini-event-date">' + esc(fmtMMDD(mmdd)) + '</span><span class="mini-event-tag">★</span><span class="mini-event-title">' + esc(x.title || '(제목 없음)') + '</span>' +
        (x.desc ? '<span class="mini-event-desc">' + esc(snippet(x.desc, 40)) + '</span>' : '') + '</li>';
    });
    past.forEach(function (x) {
      rows += '<li class="mini-event is-past"><button type="button" class="mini-event-link" data-action="diary-open-past" data-id="' + esc(x.id) + '" title="다른 해 같은 날 일기 열기">' +
        '<span class="mini-event-date">' + esc(x.date.slice(0, 4)) + '년 ' + esc(fmtMMDD(mmdd)) + '</span>' +
        '<span class="mini-event-title">' + (x.feelEmoji ? esc(x.feelEmoji) + ' ' : '') + esc(diaryDisplayTitle(x)) + '</span></button></li>';
    });
    var count = (hol ? 1 : 0) + scheds.length + mems.length + past.length;
    return '<section class="edit-extra-card acc-card">' + diarySecHeadHtml('today', '오늘은 · ' + fmtMMDD(mmdd), count, '개') +
      diarySecBodyOpenTag('today') +
      (rows ? '<ul class="mini-event-list">' + rows + '</ul>' : '<p class="hint">이 날짜에 해당하는 일정·기념일·다른 해 같은 날 일기가 없어요.</p>') + '</div></section>';
  }
  function diaryPhotoEditHtml(dr) {
    var photos = dr.photos || [];
    var thumbs = photos.map(function (p, i) {
      return '<div class="edit-photo"><img src="' + photoSrc(p) + '" alt="첨부 사진 ' + (i + 1) + '">' +
        '<button type="button" class="edit-photo-del" data-action="diary-photo-remove" data-id="' + esc(p.id) + '" aria-label="사진 ' + (i + 1) + ' 빼기">✕</button></div>';
    }).join('');
    return '<div class="field photo-field"><span class="field-label">사진 첨부</span>' +
      '<div class="upload-row"><label class="btn btn-sm file-btn">사진 추가<input type="file" accept="image/*" multiple data-change="diary-photo-upload" hidden></label>' +
      (photos.length ? '<span class="hint">' + photos.length + '장 · 약 ' + fmtBytes(diaryPhotosTotalBytes(photos)) + '</span>' : '<span class="hint">사진 없음</span>') + '</div>' +
      (thumbs ? '<div class="edit-photo-grid">' + thumbs + '</div>' : '') + '</div>';
  }
  function diaryEditHtml(dr) {
    var wl = state.data.weathers.map(function (w) { return '<option value="' + esc(w) + '"></option>'; }).join('');
    var ml = state.data.moods.map(function (w) { return '<option value="' + esc(w) + '"></option>'; }).join('');
    var labels = areaLabels();
    var emojiBtns = FEEL_EMOJIS.map(function (fe) {
      var on = dr.feelEmoji === fe.e;
      return '<button type="button" class="emoji-btn' + (on ? ' is-active' : '') + '" data-action="diary-emoji" data-emoji="' + fe.e + '" aria-pressed="' + (on ? 'true' : 'false') + '" title="' + esc(fe.label) + '">' +
        '<span class="emoji-char">' + fe.e + '</span><span class="emoji-label">' + esc(fe.label) + '</span></button>';
    }).join('');
    var labelInputs = '';
    for (var li = 0; li < 3; li++) {
      labelInputs += '<label class="field"><span>메모 ' + (li + 1) + ' 이름</span><input class="input" type="text" maxlength="24" data-change="area-label" data-idx="' + li + '" value="' + esc(labels[li]) + '" placeholder="' + esc(DEFAULT_AREA_LABELS[li]) + '"></label>';
    }
    var swatches = SWATCHES.map(function (c) {
      return '<button type="button" class="swatch' + (colorToHex(dr.backColor) === c ? ' is-active' : '') + '" style="background:' + c + '" data-action="diary-backcolor" data-color="' + c + '" aria-label="배경색 ' + c + '"></button>';
    }).join('');
    return '<div class="editor-head">' +
        '<button type="button" class="icon-btn editor-back" data-action="diary-close" aria-label="취소하고 뒤로">←</button>' +
        '<div class="editor-head-meta"><strong>' + (dr._new ? '일기 쓰기' : '일기 수정') + '</strong><span class="editor-date" id="editor-date-label">' + esc(fmtKoDate(dr.date)) + '</span></div>' +
        '<div class="editor-head-actions"><button type="button" class="btn btn-sm btn-recent" data-action="recent-open" aria-label="최근 본 기록 빠른 전환" title="최근 본 기록">🕘 최근</button><button type="button" class="btn btn-sm btn-primary" data-action="diary-save">저장</button></div>' +
      '</div>' +
      '<div class="editor-scroll">' +
      '<form class="editor-body editor-form" id="diary-form" action="javascript:void(0)" data-scroll-key="diary-form">' +
        '<div class="form-row two">' +
          '<div class="field field-date"><span>날짜</span>' + dateInputHtml('diary-field', 'date', dr.date, { aria: '일기 날짜 (년-월-일)' }) + '</div>' +
          '<label class="field grow"><span>제목</span><input class="input" type="text" data-input="diary-field" data-field="title" value="' + esc(dr.title) + '" maxlength="120" placeholder="제목을 적어 주세요"></label>' +
        '</div>' +
        '<div class="form-row meta-compact-row">' +
          '<label class="field field-compact"><span>날씨</span><input class="input" list="weather-list" type="text" data-input="diary-field" data-field="weather" value="' + esc(dr.weather) + '" placeholder="예: 맑음"></label>' +
          '<label class="field field-compact"><span>기상</span><input class="input" type="time" data-input="diary-field" data-field="wakeup" value="' + esc(dr.wakeup) + '"></label>' +
          '<label class="field field-compact"><span>취침</span><input class="input" type="time" data-input="diary-field" data-field="sleep" value="' + esc(dr.sleep) + '"></label>' +
        '</div>' +
        '<div class="field feel-field feel-collapsible">' +
          '<button type="button" class="feel-toggle' + (state.ui.diary.moodOpen ? ' is-open' : '') + '" id="diary-feel-toggle" data-action="diary-mood-toggle" aria-expanded="' + (state.ui.diary.moodOpen ? 'true' : 'false') + '" aria-controls="diary-feel-panel">' +
            '<span class="feel-toggle-label">오늘의 기분</span>' +
            '<span class="feel-toggle-value" id="diary-feel-toggle-value">' + esc(diaryFeelToggleText(dr)) + '</span>' +
            '<span class="feel-toggle-caret" aria-hidden="true">▾</span>' +
          '</button>' +
          '<div class="feel-panel" id="diary-feel-panel"' + (state.ui.diary.moodOpen ? '' : ' hidden') + '>' +
            '<div class="emoji-picker" role="group" aria-label="오늘기분 이모티콘">' + emojiBtns + '</div>' +
            '<input class="input" list="mood-list" type="text" data-input="diary-field" data-field="feel" value="' + esc(dr.feel) + '" placeholder="기분을 글로 적어도 돼요 (예: 평온, 설렘)" maxlength="60">' +
          '</div>' +
        '</div>' +
        richEditorFieldHtml(dr, '오늘 하루는 어땠나요?') +
        diaryPhotoEditHtml(dr) +
        (function () {
          var filled = 0;
          for (var ai = 0; ai < 3; ai++) if (dr.areas[ai] && String(dr.areas[ai]).trim()) filled += 1;
          return '<section class="area-edit-block acc-card">' +
            diarySecHeadHtml('areas', '오늘의 메모 3칸', filled, '칸') +
            diarySecBodyOpenTag('areas') +
              '<div class="area-edit-head"><span class="area-edit-names">' + esc(labels.join(' · ')) + '</span>' +
                '<button type="button" class="btn btn-xs" data-action="toggle-area-labels">' + (state.ui.diary.labelEdit ? '이름 바꾸기 닫기' : '칸 이름 바꾸기') + '</button></div>' +
              (state.ui.diary.labelEdit
                ? '<div class="area-label-editor"><p class="hint">3칸의 이름을 바꾸면 앞으로 쓰는 일기와 읽기 화면, 설정에 바로 반영돼요.</p><div class="form-row three">' + labelInputs + '</div></div>'
                : '') +
              '<div class="area-fields">' +
                '<label class="field"><span data-area-label="0">' + esc(labels[0]) + '</span><textarea class="input small-ta" rows="2" data-input="diary-field" data-field="area0" placeholder="' + esc(labels[0]) + '">' + esc(dr.areas[0]) + '</textarea></label>' +
                '<label class="field"><span data-area-label="1">' + esc(labels[1]) + '</span><textarea class="input small-ta" rows="2" data-input="diary-field" data-field="area1" placeholder="' + esc(labels[1]) + '">' + esc(dr.areas[1]) + '</textarea></label>' +
                '<label class="field"><span data-area-label="2">' + esc(labels[2]) + '</span><textarea class="input small-ta" rows="2" data-input="diary-field" data-field="area2" placeholder="' + esc(labels[2]) + '">' + esc(dr.areas[2]) + '</textarea></label>' +
              '</div>' +
            '</div></section>';
        })() +
        '<div class="edit-extra" id="diary-edit-extra">' + editMonthMemorialsHtml(dr.date) + editTodaySectionHtml(dr.date, dr._new ? null : dr.id) + '</div>' +
        '<details class="more-fields">' +
          '<summary>배경색 · 배경이미지</summary>' +
          '<div class="form-row two">' +
            '<label class="field"><span>배경색</span><input type="color" class="color-input" data-input="diary-backcolor" value="' + esc(colorToHex(dr.backColor)) + '" aria-label="배경색 선택"></label>' +
            '<div class="field"><span>빠른 배경색</span><div class="swatches">' + swatches + '</div></div>' +
          '</div>' +
          '<div class="field"><span>배경 이미지</span>' +
            '<div class="upload-row">' +
              '<label class="btn btn-sm file-btn">이미지 선택<input type="file" accept="image/*" data-change="diary-back-upload" hidden></label>' +
              (dr.back ? '<button type="button" class="btn btn-sm btn-danger-ghost" data-action="diary-back-remove">이미지 제거</button>' : '') +
            '</div>' +
            (dr.back ? '<img class="upload-preview" src="data:' + esc(dr.back.mime) + ';base64,' + esc(dr.back.data) + '" alt="배경 이미지 미리보기">' : '<span class="hint">배경 이미지 없음</span>') +
          '</div>' +
        '</details>' +
        '<datalist id="weather-list">' + wl + '</datalist>' +
        '<datalist id="mood-list">' + ml + '</datalist>' +
      '</form>' +
      cscrollHtml('diary-form') +
      '</div>' +
      '<div class="quickbar edit-quickbar">' + richBottomBarHtml() + '</div>';
  }
  /* v1.3.14: 일기 목록 상단 기간 제목(2027년 1월 · 2027년 …) */
  function diaryListPeriodLabel() {
    var ui = state.ui.diary;
    var month = ui.month || todayISO().slice(0, 7);
    var ym = month.split('-');
    if (!ui.listMode || ui.listMode === 'month') return ym[0] + '년 ' + (+ym[1]) + '월';
    if (ui.listMode === 'thisYear') return String(ui.listYear || todayISO().slice(0, 4)) + '년';
    for (var i = 0; i < DIARY_FILTERS.length; i++) if (DIARY_FILTERS[i][0] === ui.listMode) return DIARY_FILTERS[i][1];
    return ym[0] + '년 ' + (+ym[1]) + '월';
  }
  /* v1.3.14: 목록 좌우 스와이프/화살표 — 보기 방식(월/년)에 맞춰 기간 이동. 이동했으면 새 기간 문자열, 못 하면 '' */
  function diaryListShift(dir) {
    var ui = state.ui.diary;
    if (!dir) return '';
    if (!ui.listMode || ui.listMode === 'month') {
      var ym = (ui.month || todayISO().slice(0, 7)).split('-');
      var y = parseInt(ym[0], 10), m = parseInt(ym[1], 10) + (dir < 0 ? -1 : 1);
      if (m < 1) { m = 12; y -= 1; }
      if (m > 12) { m = 1; y += 1; }
      ui.month = y + '-' + pad2(m);
      render();
      return ui.month;
    }
    if (ui.listMode === 'thisYear') {
      var cy = parseInt(ui.listYear || todayISO().slice(0, 4), 10) + (dir < 0 ? -1 : 1);
      ui.listYear = cy;
      render();
      return String(cy);
    }
    return '';
  }
  /* v1.3.14: 일기 목록 날짜 선택 → 그 날짜 글로 자동 스크롤 + 잠깐 강조 */
  function scrollDiaryListToDate(iso) {
    if (!validDateStr(iso)) return false;
    var ui = state.ui.diary;
    var box = document.getElementById('diary-list-body');
    if (!box) { ui.scrollToDate = ''; return false; }
    var row = null;
    if (typeof box.querySelector === 'function') {
      try { row = box.querySelector('.entry-row[data-date="' + iso + '"]'); } catch (e) { row = null; }
    }
    ui.scrollToDate = '';
    if (!row) return false;
    try {
      if (typeof row.scrollIntoView === 'function') row.scrollIntoView({ block: 'center', behavior: 'smooth' });
      else if (box && typeof row.offsetTop === 'number') box.scrollTop = Math.max(0, row.offsetTop - 60);
    } catch (e2) { /* noop */ }
    return true;
  }
  /* ---- 일기 상단 한 줄 바: 날짜 선택 + 작은 달력 + ‹ › + 목록 기간 + 목록/사진 + 오늘 ---- */
  function diaryTopbarHtml() {
    var ui = state.ui.diary;
    var ym = (ui.month || todayISO().slice(0, 7)).split('-');
    var year = parseInt(ym[0], 10), month = parseInt(ym[1], 10);
    var yr = yearRange();
    var yearOpts = '', monthOpts = '';
    for (var y = yr.min; y <= yr.max; y++) yearOpts += '<option value="' + y + '"' + (y === year ? ' selected' : '') + '>' + y + '년</option>';
    for (var m = 1; m <= 12; m++) monthOpts += '<option value="' + m + '"' + (m === month ? ' selected' : '') + '>' + m + '월</option>';
    var tabs = [['list', '목록'], ['photo', '사진']].map(function (t) {
      return '<button type="button" class="seg-btn' + (ui.mobileTab === t[0] ? ' is-active' : '') + '" data-action="diary-tab" data-tab="' + t[0] + '">' + t[1] + '</button>';
    }).join('');
    return '<div class="diary-topbar">' +
      '<div class="cal-jump diary-date-pick">' +
        '<select class="select" id="diary-year" data-change="diary-year" aria-label="연도">' + yearOpts + '</select>' +
        '<select class="select" id="diary-month" data-change="diary-month" aria-label="월">' + monthOpts + '</select>' +
        '<button type="button" class="dp-open-btn dp-nav-jump" data-action="dp-open" data-input="date-nav" data-field="diary" aria-label="작은 달력에서 날짜 고르기" title="작은 달력으로 날짜 이동">' + DP_ICON_SVG + '</button>' +
        '<button type="button" class="icon-btn cal-arrow-btn" data-action="diary-prev" aria-label="이전" title="이전">‹</button>' +
        '<button type="button" class="icon-btn cal-arrow-btn" data-action="diary-next" aria-label="다음" title="다음">›</button>' +
      '</div>' +
      '<div class="diary-top-actions">' +
        '<span class="diary-period-label" id="diary-period-label">' + esc(diaryListPeriodLabel()) + '</span>' +
        '<div class="seg seg-sm diary-tab-seg" role="group" aria-label="일기 보기 전환">' + tabs + '</div>' +
        '<button type="button" class="btn btn-sm btn-today" data-action="diary-today">오늘</button>' +
      '</div>' +
    '</div>';
  }

  /* ---- 사진 탭: 격자 ↔ 피드(인스타그램처럼 크게 보기) · 사진 크기 조절 · 글 안 사진 포함 ---- */
  function diaryPhotoGroups(scopeAll) {
    var ui = state.ui.diary;
    var monthStr = ui.month || todayISO().slice(0, 7);
    var mm = monthStr.slice(5, 7);
    var list = state.data.diaries.filter(function (d) {
      if (!diaryAllPhotos(d).length) return false;
      return scopeAll ? d.date.slice(5, 7) === mm : d.date.slice(0, 7) === monthStr;
    });
    list.sort(function (a, b) { return a.date < b.date ? 1 : (a.date > b.date ? -1 : (a.id < b.id ? -1 : 1)); });
    var groups = [], map = {};
    list.forEach(function (d) {
      if (!map[d.date]) { map[d.date] = { date: d.date, entries: [] }; groups.push(map[d.date]); }
      map[d.date].entries.push(d);
    });
    return groups;
  }
  function photoScopeStats(groups) {
    var count = 0, bytes = 0;
    groups.forEach(function (g) { g.entries.forEach(function (d) { diaryAllPhotos(d).forEach(function (p) { count++; bytes += photoBytes(p); }); }); });
    return { count: count, bytes: bytes };
  }
  function photoSizeCls() {
    var sz = state.ui.diary.photoSize;
    return sz === 'sm' ? 'photo-size-sm' : (sz === 'lg' ? 'photo-size-lg' : 'photo-size-md');
  }
  function photoFeedCardHtml(d) {
    var photos = diaryAllPhotos(d);
    var slides = photos.map(function (p, i) {
      return '<div class="feed-slide" data-slide="' + i + '"><button type="button" class="feed-photo-btn" data-action="photo-open" data-diary="' + esc(d.id) + '" data-index="' + i + '" aria-label="' + esc(diaryDisplayTitle(d)) + ' 사진 ' + (i + 1) + ' 크게 보기">' +
        '<img src="' + photoSrc(p) + '" alt="일기 사진 ' + (i + 1) + '" loading="lazy"></button></div>';
    }).join('');
    var dots = photos.length > 1 ? '<div class="feed-dots" aria-hidden="true">' + photos.map(function (p, i) { return '<span class="feed-dot' + (i === 0 ? ' is-active' : '') + '"></span>'; }).join('') + '</div>' : '';
    return '<article class="feed-card" data-feed-diary="' + esc(d.id) + '">' +
      '<header class="feed-head"><button type="button" class="feed-title-btn" data-action="diary-open-entry" data-id="' + esc(d.id) + '">' +
        '<strong>' + (d.feelEmoji ? esc(d.feelEmoji) + ' ' : '') + esc(diaryDisplayTitle(d)) + '</strong>' +
        '<small>' + esc(fmtKoDate(d.date)) + '</small></button></header>' +
      '<div class="feed-carousel" data-feed-carousel="1" data-feed-diary="' + esc(d.id) + '" data-count="' + photos.length + '" data-index="0">' + slides + '</div>' +
      (photos.length > 1 ? '<div class="feed-nav"><button type="button" class="btn btn-xs" data-action="feed-prev" data-id="' + esc(d.id) + '" aria-label="이전 사진">‹</button>' +
        '<span class="feed-count">1 / ' + photos.length + '</span>' +
        '<button type="button" class="btn btn-xs" data-action="feed-next" data-id="' + esc(d.id) + '" aria-label="다음 사진">›</button></div>' : '') +
      dots +
      '<p class="feed-caption">' + esc(snippet(plainOf(d), 120)) + '</p>' +
      '<div class="feed-foot"><button type="button" class="link-btn" data-action="diary-open-entry" data-id="' + esc(d.id) + '">일기 보기 →</button>' +
        ((d.tags && d.tags.length) ? '<span class="feed-tags">' + d.tags.slice(0, 3).map(function (t) { return '#' + esc(t); }).join(' ') + '</span>' : '') + '</div>' +
    '</article>';
  }
  /* v1.3.14: 전체 사진 · 연도별 사진 — 1,800건 이상도 부드럽게(썸네일 loading="lazy" · 연도별 <details> 접기) */
  function diaryAllPhotoGroups() {
    var list = state.data.diaries.filter(function (d) { return diaryAllPhotos(d).length > 0; });
    list.sort(function (a, b) { return a.date < b.date ? 1 : (a.date > b.date ? -1 : (a.id < b.id ? -1 : 1)); });
    var groups = [], map = {};
    list.forEach(function (d) {
      if (!map[d.date]) { map[d.date] = { date: d.date, entries: [] }; groups.push(map[d.date]); }
      map[d.date].entries.push(d);
    });
    return groups;
  }
  function diaryPhotoYearList() {
    var groups = diaryAllPhotoGroups();
    var map = {}, years = [];
    groups.forEach(function (g) {
      var y = g.date.slice(0, 4);
      if (!map[y]) { map[y] = { year: y, groups: [], count: 0, bytes: 0 }; years.push(map[y]); }
      map[y].groups.push(g);
      g.entries.forEach(function (d) {
        diaryAllPhotos(d).forEach(function (pt) { map[y].count += 1; map[y].bytes += photoBytes(pt); });
      });
    });
    years.sort(function (a, b) { return a.year < b.year ? 1 : -1; });
    return years;
  }
  function photoGroupsHtml(groups, feed) {
    if (feed) {
      return '<div class="photo-feed ' + photoSizeCls() + '">' + groups.map(function (g) {
        return '<section class="feed-group"><h3 class="photo-date-label">' + esc(fmtKoDate(g.date)) + '</h3>' +
          g.entries.map(photoFeedCardHtml).join('') + '</section>';
      }).join('') + '</div>';
    }
    return '<div class="photo-grid-wrap ' + photoSizeCls() + '">' + groups.map(function (g) {
      var cards = g.entries.map(function (d) {
        var title = '<button type="button" class="photo-group-title" data-action="diary-open-entry" data-id="' + esc(d.id) + '">' +
          (d.feelEmoji ? '<span aria-hidden="true">' + esc(d.feelEmoji) + '</span> ' : '') + esc(diaryDisplayTitle(d)) + '</button>';
        var thumbs = diaryAllPhotos(d).map(function (p, i) {
          return '<button type="button" class="photo-thumb" data-action="photo-open" data-diary="' + esc(d.id) + '" data-index="' + i + '" aria-label="' + esc(fmtKoDate(d.date)) + ' 일기 사진 ' + (i + 1) + ' 크게 보기"><img src="' + photoSrc(p) + '" alt="일기 사진" loading="lazy"></button>';
        }).join('');
        return '<div class="photo-entry">' + title + '<div class="photo-grid">' + thumbs + '</div></div>';
      }).join('');
      return '<section class="photo-group"><h3 class="photo-date-label">' + esc(fmtKoDate(g.date)) + '</h3>' + cards + '</section>';
    }).join('') + '</div>';
  }
  function diaryPhotosPaneHtml() {
    var ui = state.ui.diary;
    if (!ui.month) ui.month = todayISO().slice(0, 7);
    var ym = ui.month.split('-');
    var year = ym[0], month = parseInt(ym[1], 10);
    var scope = ui.photoScope || 'year';
    var all = scope === 'all';           /* 매년 같은 달 */
    var allPhotos = scope === 'allphotos'; /* 전체 사진 */
    var yearly = scope === 'years';        /* 연도별 */
    var groups = (allPhotos || yearly) ? diaryAllPhotoGroups() : diaryPhotoGroups(all);
    var stats = photoScopeStats(groups);
    var feed = ui.photoView === 'feed';
    var scopeBtns = [['year', '이 해만'], ['all', '매년 같은 달'], ['allphotos', '전체 사진'], ['years', '연도별']].map(function (p) {
      return '<button type="button" class="seg-btn' + (scope === p[0] ? ' is-active' : '') + '" data-action="diary-photo-scope" data-scope="' + p[0] + '">' + p[1] + '</button>';
    }).join('');
    var viewBtns = [['grid', '격자'], ['feed', '크게 보기']].map(function (p) {
      return '<button type="button" class="seg-btn' + ((feed ? 'feed' : 'grid') === p[0] ? ' is-active' : '') + '" data-action="diary-photo-view" data-view="' + p[0] + '">' + p[1] + '</button>';
    }).join('');
    var sizeBtns = [['sm', '작게'], ['md', '보통'], ['lg', '크게']].map(function (p) {
      return '<button type="button" class="seg-btn' + ((ui.photoSize || 'md') === p[0] ? ' is-active' : '') + '" data-action="diary-photo-size" data-size="' + p[0] + '">' + p[1] + '</button>';
    }).join('');
    var headTitle = allPhotos ? ('전체 사진') : (yearly ? '연도별 사진' : (all ? ('매년 ' + month + '월 사진') : (year + '년 ' + month + '월 사진')));
    var head = '<div class="photo-head"><h2 class="pane-title">' + esc(headTitle) + '</h2>' +
      '<div class="seg seg-sm photo-scope" role="group" aria-label="사진 모아보기 범위">' + scopeBtns + '</div></div>' +
      '<div class="photo-controls">' +
        '<div class="seg seg-sm" role="group" aria-label="사진 보기 방식">' + viewBtns + '</div>' +
        '<div class="seg seg-sm" role="group" aria-label="사진 크기">' + sizeBtns + '</div>' +
      '</div>' +
      '<p class="photo-stats">사진 <strong>' + stats.count + '장</strong> · 예상 저장 용량 <strong>' + fmtBytes(stats.bytes) + '</strong> <span class="hint">(백업 파일에도 이 사진들이 함께 저장돼요)</span></p>';
    if (!groups.length) {
      var emptyMsg = allPhotos ? '사진이 있는 일기가 아직 없어요.' : (yearly ? '연도별로 볼 사진이 아직 없어요.' : (all ? '매년 ' + month + '월에 사진이 있는 일기가 없어요.' : year + '년 ' + month + '월에 사진이 있는 일기가 없어요.'));
      return '<div class="photo-pane-inner ' + photoSizeCls() + '">' + head + '<p class="empty-note">' + emptyMsg + '<br>일기 쓰기 화면의 [🖼 사진] 툴바로 글 안에 넣은 사진도 여기에 모여요.</p></div>';
    }
    var html;
    if (yearly) {
      var years = diaryPhotoYearList();
      html = '<div class="photo-years ' + photoSizeCls() + '">' + years.map(function (yr, idx) {
        var openAttr = (ui.photoYearOpen && typeof ui.photoYearOpen[yr.year] === 'boolean') ? (ui.photoYearOpen[yr.year] ? ' open' : '') : (idx === 0 ? ' open' : '');
        return '<details class="photo-year" data-year="' + esc(yr.year) + '"' + openAttr + '>' +
          '<summary class="photo-year-sum"><strong>' + esc(yr.year) + '년</strong> <span class="pane-sub">' + yr.count + '장 · ' + fmtBytes(yr.bytes) + '</span></summary>' +
          '<div class="photo-year-body">' + photoGroupsHtml(yr.groups, feed) + '</div>' +
        '</details>';
      }).join('') + '</div>';
    } else {
      html = photoGroupsHtml(groups, feed);
    }
    return '<div class="photo-pane-inner ' + photoSizeCls() + '">' + head + html + '</div>';
  }

  /* 피드(크게 보기) 사진 좌우 넘기기 — 가로 스크롤 캐러셀 + 이전/다음 버튼 */
  function feedUpdateUi(diaryId, idx, total) {
    if (typeof document.querySelector !== 'function') return;
    var card = document.querySelector('.feed-card[data-feed-diary="' + diaryId + '"]');
    if (!card) return;
    var cnt = card.querySelector ? card.querySelector('.feed-count') : null;
    if (cnt) cnt.textContent = (idx + 1) + ' / ' + total;
    var dots = card.querySelectorAll ? card.querySelectorAll('.feed-dot') : [];
    for (var i = 0; i < dots.length; i++) dots[i].classList.toggle('is-active', i === idx);
  }
  function feedStep(diaryId, dir) {
    var d = findDiary(diaryId);
    if (!d) return 0;
    var photos = diaryAllPhotos(d);
    var n = photos.length;
    if (n <= 1) return 0;
    var box = (typeof document.querySelector === 'function') ? document.querySelector('.feed-carousel[data-feed-diary="' + diaryId + '"]') : null;
    var cur = box ? (parseInt(box.dataset.index, 10) || 0) : 0;
    var ni = (cur + (dir < 0 ? -1 : 1) + n) % n;
    if (box) {
      box.dataset.index = String(ni);
      var w = box.clientWidth || 0;
      if (w > 0) box.scrollLeft = ni * w;
    }
    feedUpdateUi(diaryId, ni, n);
    return ni;
  }
  var feedScrollTimer = null;
  function handleFeedScroll(el) {
    if (!el || !el.dataset || !el.dataset.feedCarousel) return;
    if (feedScrollTimer) clearTimeout(feedScrollTimer);
    feedScrollTimer = setTimeout(function () {
      feedScrollTimer = null;
      var w = el.clientWidth || 0;
      if (w <= 0) return;
      var idx = Math.max(0, Math.min((parseInt(el.dataset.count, 10) || 1) - 1, Math.round((el.scrollLeft || 0) / w)));
      el.dataset.index = String(idx);
      feedUpdateUi(el.dataset.feedDiary, idx, parseInt(el.dataset.count, 10) || 1);
    }, 120);
  }

  function diaryEditorPaneHtml() {
    var ui = state.ui.diary;
    var hasEditor = ui.mode !== 'none' && !!(ui.selectedId || ui.draft);
    var editorHtml;
    var emptyHtml = '<div class="editor-empty"><div class="empty-art">📖</div><p>왼쪽 목록·달력에서 날짜를 고르면<br>그날의 일기가 여기에 열립니다.</p><button type="button" class="btn btn-primary btn-sm" data-action="write-today">오늘 일기 쓰기</button></div>';
    if (ui.mode === 'read') {
      var sel = ui.selectedId ? findDiary(ui.selectedId) : null;
      if (sel) editorHtml = diaryReadHtml(sel);
      else { ui.mode = 'none'; hasEditor = false; editorHtml = emptyHtml; }
    } else if ((ui.mode === 'edit' || ui.mode === 'new') && ui.draft) {
      editorHtml = diaryEditHtml(ui.draft);
    } else {
      editorHtml = emptyHtml;
    }
    var open = hasEditor && (!!ui.editorOpen || state.ui.view === 'calendar');
    return '<div class="pane pane-editor' + (open ? ' is-open' : '') + '">' + editorHtml + '</div>';
  }
  function renderDiary() {
    var ui = state.ui.diary;
    var today = todayISO();
    if (!ui.month) ui.month = today.slice(0, 7);
    if (!ui.calDate && ui.month === today.slice(0, 7)) ui.calDate = today;
    if (!ui.weekAnchor) ui.weekAnchor = ui.calDate || today;
    if (ui.mobileTab !== 'photo') ui.mobileTab = 'list';
    var chips = DIARY_FILTERS.map(function (f) {
      return '<button type="button" class="filter-chip' + (ui.listMode === f[0] ? ' is-active' : '') + '" data-action="diary-list-preset" data-preset="' + f[0] + '">' + f[1] + '</button>';
    }).join('');
    var tab = ui.mobileTab;
    return '<section class="view view-diary">' +
      diaryTopbarHtml() +
      '<div class="pane pane-list' + (tab === 'list' ? '' : ' mobile-hidden') + '">' +
        pendingDraftBannerHtml() +
        '<div class="diary-list-tools">' +
          '<div class="filter-chips" role="group" aria-label="일기 기간 필터">' + chips + '</div>' +
        '</div>' +
        '<div class="list-search">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
          '<input class="input search-input" type="search" placeholder="제목·본문·날씨·기분·#태그 검색" data-input="diary-query" value="' + esc(ui.query) + '" aria-label="일기 검색">' +
        '</div>' +
        '<div class="list-results" id="diary-list-body" data-scroll-key="diary-list">' + diaryListInner() + '</div>' +
      '</div>' +
      '<div class="pane pane-photos' + (tab === 'photo' ? '' : ' mobile-hidden') + '" data-scroll-key="diary-photos">' + diaryPhotosPaneHtml() + '</div>' +
      diaryEditorPaneHtml() +
    '</section>';
  }
  /* v1.3 달력 독립 탭 — 월간/주간 · 제목/기분 달력 · 일기/일정 체크 · 좌우 스와이프 · 기분 통계 */
  function renderCalendar() {
    var ui = state.ui.diary;
    var today = todayISO();
    if (!ui.month) ui.month = today.slice(0, 7);
    if (!ui.weekAnchor) ui.weekAnchor = ui.calDate || today;
    return '<section class="view view-calendar">' +
      '<div class="pane pane-cal-main" data-scroll-key="calendar-main">' + diaryCalHtml() + '</div>' +
      diaryEditorPaneHtml() +
      calDaySheetHtml() +
    '</section>';
  }
  function syncCalDateToMonth() {
    var ui = state.ui.diary;
    if (ui.calDate && ui.calDate.slice(0, 7) !== ui.month) ui.calDate = null;
    if (ui.calView !== 'week' && ui.weekAnchor && ui.weekAnchor.slice(0, 7) !== ui.month) ui.weekAnchor = ui.calDate || (ui.month + '-01');
  }
  /* 달력 날짜 칸 선택: 아래 목록이 그 날짜로 바뀝니다. 일기 상세는 아래 목록의 글 제목을 눌러 열어요. */
  function selectDiaryDate(date) {
    var ui = state.ui.diary;
    ui.month = date.slice(0, 7);
    ui.calDate = date;
    ui.weekAnchor = date;
    render();
  }
  /* 날짜로 달력 탭 열기 */
  function openDiaryDate(date) {
    navMarkCurrent();
    var wasCal = state.ui.view === 'calendar';
    state.ui.view = 'calendar';
    var ui = state.ui.diary;
    if (!ui.calView) ui.calView = 'month';
    ui.month = date.slice(0, 7);
    ui.calDate = date;
    ui.weekAnchor = date;
    if (wasCal) navReplace('view'); else navPush('view');
    render();
  }
  function openDiaryEntry(id, skipMark) {
    var d = findDiary(id);
    if (!d) return;
    if (!skipMark) navMarkCurrent();
    var ui = state.ui.diary;
    var keepView = (state.ui.view === 'calendar');
    if (!keepView) state.ui.view = 'diary';
    ui.selectedId = id;
    ui.mode = 'read';
    ui.draft = null;
    ui.editorOpen = true;
    ui.calDate = d.date;
    ui.month = d.date.slice(0, 7);
    ui.labelEdit = false;
    ui.returnFrom = null;
    if (!skipMark) ui.fromHome = false;
    if (!skipMark || state.ui.view !== 'diary') ui.fromHome = false;
    ui.lastReadId = d.id;
    pushRecent('diary', d.id);
    navPush('editor');
    render();
  }
  function openDiaryEntryEdit(id) {
    var d = findDiary(id);
    if (!d) return;
    navMarkCurrent();
    var ui = state.ui.diary;
    ui.fromHome = false; ui.daySheet = null;
    if (state.ui.view === 'calendar') { /* 달력 위에서 바로 수정 */ }
    ui.selectedId = id;
    ui.draft = draftFromDiary(d);
    ui.mode = 'edit';
    ui.editorOpen = true;
    ui.calDate = d.date;
    ui.month = d.date.slice(0, 7);
    ui.labelEdit = false;
    ui.lastReadId = d.id;
    richStart('diary');
    navPush('editor');
    render();
  }
  /* '오늘은'의 다른 해 같은 날 일기 열기: 지금 작성/조회하던 화면은 히스토리에 그대로 남아 있어 뒤로가기로 정확히 돌아옵니다 (초안 유지). */
  function openDiaryPast(id) {
    var pd = findDiary(id);
    if (!pd) return;
    var ui = state.ui.diary;
    ui.fromHome = false; ui.daySheet = null;
    navMarkCurrent();
    var prevLabel;
    if ((ui.mode === 'edit' || ui.mode === 'new') && ui.draft) {
      prevLabel = '쓰던 일기로 돌아가기 (초안 그대로)';
    } else if (ui.mode === 'read' && ui.selectedId) {
      var cur = findDiary(ui.selectedId);
      prevLabel = '전에 보던 일기로 돌아가기' + (cur ? ' · ' + fmtKoDateShort(cur.date) : '');
    } else {
      prevLabel = '돌아가기';
    }
    /* v1.3.12: 뒤로가기가 히스토리를 되감지 않고 '한 번에 원래 화면'으로 돌아오도록, 직전 화면 스냅숏을
       1단계만 보관한다(이미 다른 해 일기를 펼친 상태였다면 원래 화면 스냅숏을 그대로 이어 받아 중첩을 막는다). */
    var backSnap = null;
    try { backSnap = captureUiSnapshot(); } catch (eSnap) { backSnap = null; }
    if (backSnap && backSnap.diary) backSnap.diary.returnFrom = null;
    if (ui.returnFrom && ui.returnFrom.snap) backSnap = ui.returnFrom.snap;
    ui.returnFrom = { label: prevLabel, fromId: ui.selectedId || null, snap: backSnap };
    ui.selectedId = pd.id;
    ui.draft = null;
    ui.mode = 'read';
    ui.editorOpen = true;
    ui.calDate = pd.date;
    ui.month = pd.date.slice(0, 7);
    ui.labelEdit = false;
    ui.lastReadId = pd.id;
    navPush('editor');
    render();
  }
  function openDiaryNewOnDate(date) {
    navMarkCurrent();
    var ui = state.ui.diary;
    ui.fromHome = false; ui.daySheet = null;
    var keepView = (state.ui.view === 'calendar');
    if (!keepView) state.ui.view = 'diary';
    ui.month = date.slice(0, 7);
    ui.calDate = date;
    ui.weekAnchor = date;
    ui.selectedId = null;
    ui.draft = blankDiary(date);
    ui.mode = 'new';
    ui.editorOpen = true;
    ui.labelEdit = false;
    ui.returnFrom = null;
    richStart('diary');
    navPush('editor');
    render();
  }
  function openWriteToday() {
    if (state.ui.locked) { state.ui.pendingWriteToday = true; return; }
    navMarkCurrent();
    var date = todayISO();
    state.ui.view = 'diary';
    state.ui.diary.mobileTab = 'list';
    var ui = state.ui.diary;
    ui.month = date.slice(0, 7);
    ui.calDate = date; ui.weekAnchor = date;
    /* v1.3.14: ＋ 플로팅 버튼은 그 날짜에 일기가 이미 있어도 항상 '새 일기 쓰기'로 연다 */
    ui.selectedId = null;
    ui.draft = blankDiary(date);
    ui.mode = 'new';
    ui.editorOpen = true;
    ui.labelEdit = false;
    ui.returnFrom = null;
    ui.fromHome = false;
    ui.daySheet = null;
    richStart('diary');
    navPush('editor');
    render();
  }
  /* 연도·월이 바뀌면 아래 '오늘은'(다른 해 같은 날 일기 · 일정 · 기념일 · 공휴일)을 바뀐 날짜 기준으로 즉시 갱신 */
  function refreshDiaryEditExtras() {
    var dr = state.ui.diary.draft;
    if (!dr) return;
    var box = document.getElementById('diary-edit-extra');
    if (box && validDateStr(dr.date)) {
      box.innerHTML = editMonthMemorialsHtml(dr.date) + editTodaySectionHtml(dr.date, dr._new ? null : dr.id);
    }
    var lbl = document.getElementById('editor-date-label');
    if (lbl && validDateStr(dr.date)) lbl.textContent = fmtKoDate(dr.date);
  }
  function saveDiaryDraft() {
    var ui = state.ui.diary;
    var dr = ui.draft;
    if (!dr) return;
    syncRichDraftFromDom();
    if (!validDateStr(dr.date)) { toast('날짜를 올바르게 입력해 주세요.', 'error'); return; }
    var cleanHtml = dr.contentHtml ? sanitizeRichHtml(dr.contentHtml) : '';
    var payload = {
      date: dr.date, title: (dr.title || '').trim(), weather: (dr.weather || '').trim(), feel: (dr.feel || '').trim(),
      feelEmoji: (dr.feelEmoji || '').trim(),
      wakeup: normClock(dr.wakeup), sleep: normClock(dr.sleep), content: dr.content || '',
      contentHtml: hasRichMarkup(cleanHtml) ? cleanHtml : '',
      audios: normalizeAudios(dr.audios),
      location: normalizeLocation(dr.location),
      tags: normalizeTags(dr.tags),
      areas: [dr.areas[0] || '', dr.areas[1] || '', dr.areas[2] || ''],
      photos: (dr.photos || []).map(function (p) { return { id: p.id, mime: p.mime, data: p.data, w: p.w || 0, h: p.h || 0 }; }),
      back: dr.back || null, backColor: (typeof dr.backColor === 'number') ? dr.backColor : 16777215
    };
    if (dr._new) {
      var rec = Object.assign({ id: newId('diary'), legacyId: null, hasRtf: false, contentRtfText: payload.content }, payload);
      state.data.diaries.push(rec);
      ui.selectedId = rec.id;
    } else {
      var ex = findDiary(dr.id);
      if (!ex) { toast('원본 일기를 찾지 못했어요.', 'error'); return; }
      Object.assign(ex, payload, { contentRtfText: payload.content });
      ui.selectedId = ex.id;
    }
    ui.lastReadId = ui.selectedId;
    ui.draft = null;
    ui.mode = 'read';
    ui.editorOpen = state.ui.view === 'calendar';
    ui.labelEdit = false;
    ui.returnFrom = null;
    ui.calDate = payload.date;
    ui.month = payload.date.slice(0, 7);
    ui.weekAnchor = payload.date;
    clearPendingDraft();
    saveData();
    toast('일기를 저장했어요.');
    navReplace('editor');
    render();
  }
  function deleteDiaryCurrent() {
    var ui = state.ui.diary;
    var d = ui.selectedId ? findDiary(ui.selectedId) : null;
    if (!d) return;
    confirmDialog('일기 삭제', '이 일기를 삭제할까요? 삭제한 일기는 되돌릴 수 없습니다.', '삭제', true).then(function (ok) {
      if (!ok) return;
      state.data.diaries = state.data.diaries.filter(function (x) { return x.id !== d.id; });
      if (state.ui.home.memoryId === d.id) state.ui.home.memoryId = null;
      clearPendingDraft();
      ui.selectedId = null; ui.mode = 'none'; ui.draft = null; ui.editorOpen = false; ui.returnFrom = null;
      state.ui.lightbox = null;
      saveData();
      toast('일기를 삭제했어요.');
      navReplace('view');
      render();
    });
  }
  /* 히스토리 스택이 없을 때(예: 복원 직후)의 닫기 동작 — 원래 동작 그대로 */
  function doDiaryCloseDirect() {
    var u = state.ui.diary;
    /* v1.3.14: 쓰기/수정 중 뒤로가기 → 잃지 않게 자동 임시저장(초안) 후 닫기 */
    if ((u.mode === 'edit' || u.mode === 'new') && u.draft) {
      try { syncRichDraftFromDom(); } catch (eSv) { /* noop */ }
      try { savePendingDraft(u.draft); } catch (eSv2) { /* noop */ }
    }
    if (u.mode === 'edit' && u.draft && !u.draft._new && !u.returnFrom) { u.mode = 'read'; u.draft = null; }
    else { u.mode = 'none'; u.draft = null; }
    u.editorOpen = false; u.labelEdit = false;
    /* v1.3.14: 홈 '다시 꺼낸 하루'에서 연 일기는 뒤로가기 → 홈으로 복귀(시작 화면 설정과 무관) */
    if (u.fromHome) {
      u.fromHome = false; u.returnFrom = null;
      state.ui.view = 'home';
      if (typeof markHomeArrived === 'function') markHomeArrived();
    }
    render();
  }

  /* ---------------------------------------------------------------------
   * 14. 손가는 대로 (메모) — 전부 '폴더' 구조로 통일 + 접이식 왼쪽 폴더 레일
   *  · 평소에는 수필/메모/편지 구분 없이 폴더로만 나눕니다.
   *  · 백업 파일을 복원(가져오기)할 때만 수필/메모/편지 항목을 각각 「수필」「메모」「편지」 폴더로 자동 매핑·생성합니다.
   * ------------------------------------------------------------------- */
  function memoFolders() { return (state.data && Array.isArray(state.data.memoFolders)) ? state.data.memoFolders : []; }
  function memoFolderExists(id) {
    var fs = memoFolders();
    for (var i = 0; i < fs.length; i++) if (fs[i].id === id) return true;
    return false;
  }
  function memoFolderName(id) {
    var fs = memoFolders();
    for (var i = 0; i < fs.length; i++) if (fs[i].id === id) return fs[i].name;
    return '';
  }
  function memoFilterLabel(f) {
    if (!f || f === 'all') return '전체';
    if (f === MISC_FOLDER_ID) return '미분류';
    return memoFolderName(f) || '전체';
  }
  /* 폴더 미지정(또는 없는 폴더) 글 → 미분류(__misc__) */
  function memoItemFolderKey(it) {
    var fid = it && it.item ? it.item.folderId : '';
    if (!fid || !memoFolderExists(fid)) return MISC_FOLDER_ID;
    return fid;
  }
  function memoKindLabel(k) { return k === 'letter' ? '편지' : (k === 'memo' ? '메모' : '수필'); }
  function memoAllItems() {
    var items = [];
    state.data.essays.forEach(function (e) {
      items.push({ type: 'essay', kind: e.kind === 'memo' ? 'memo' : 'essay', id: e.id, item: e, date: e.date, title: essayDisplayTitle(e), snippet: plainOf(e), to: '' });
    });
    state.data.letters.forEach(function (l) {
      items.push({ type: 'letter', kind: 'letter', id: l.id, item: l, date: l.date, title: letterDisplayTitle(l), snippet: (l.to ? 'To. ' + l.to + ' · ' : '') + plainOf(l), to: l.to });
    });
    return items;
  }
  function memoMatchesFilter(it, f) {
    if (!f || f === 'all') return true;
    if (f === MISC_FOLDER_ID) return memoItemFolderKey(it) === MISC_FOLDER_ID;
    return memoItemFolderKey(it) === f;
  }
  function memoCounts() {
    var all = memoAllItems();
    var c = { all: all.length };
    c[MISC_FOLDER_ID] = 0;
    memoFolders().forEach(function (f) { c[f.id] = 0; });
    all.forEach(function (it) { var k = memoItemFolderKey(it); if (c[k] != null) c[k]++; });
    return c;
  }
  function memoListData() {
    var ui = state.ui.essay;
    var f = ui.filter || 'all';
    if (f !== 'all' && f !== MISC_FOLDER_ID && !memoFolderExists(f)) f = 'all';
    var q = ui.query.trim().toLowerCase();
    var list = memoAllItems().filter(function (it) {
      if (!memoMatchesFilter(it, f)) return false;
      if (!q) return true;
      var hay = itemSearchText(it.item) + ' ' + str(it.to).toLowerCase() + ' ' + str(it.snippet).toLowerCase();
      return hay.indexOf(q) >= 0;
    });
    list.sort(function (a, b) { return a.date < b.date ? 1 : (a.date > b.date ? -1 : (a.id < b.id ? -1 : 1)); });
    return { list: list, q: q, filter: f, label: memoFilterLabel(f), isUserFolder: memoFolderExists(f), isMiscFolder: f === MISC_FOLDER_ID };
  }
  /* 폴더 이름으로 폴더를 찾고, 없으면 만듭니다 (백업 복원 시 수필/메모/편지 폴더 생성 · 새 글 기본 폴더) */
  function ensureFolderByName(data, name, preferredId) {
    var fs = data.memoFolders || (data.memoFolders = []);
    for (var i = 0; i < fs.length; i++) if (fs[i].name === name) return fs[i].id;
    var id = preferredId || newId('folder');
    var clash = false;
    for (var j = 0; j < fs.length; j++) if (fs[j].id === id) clash = true;
    if (clash) id = newId('folder');
    fs.push({ id: id, name: name });
    return id;
  }
  function ensureKindFolder(kind) {
    var name = kind === 'letter' ? '편지' : (kind === 'memo' ? '메모' : '수필');
    var pref = kind === 'letter' ? 'folder-letter' : (kind === 'memo' ? 'folder-memo' : 'folder-essay');
    return ensureFolderByName(state.data, name, pref);
  }
  /* 백업(내보내기 파일·드라이브·샘플) 복원 시에만: 폴더가 없는 수필/메모/편지 항목을 「수필」「메모」「편지」 폴더로 매핑·생성해 복귀 */
  function restoreMemoKindFolders(d) {
    if (!d) return d;
    var ids = { essay: null, memo: null, letter: null };
    var has = function (fid) {
      if (!fid) return false;
      for (var i = 0; i < d.memoFolders.length; i++) if (d.memoFolders[i].id === fid) return true;
      return false;
    };
    d.essays.forEach(function (e) {
      if (has(e.folderId)) return;
      var kind = e.kind === 'memo' ? 'memo' : 'essay';
      if (!ids[kind]) ids[kind] = ensureFolderByName(d, kind === 'memo' ? '메모' : '수필', kind === 'memo' ? 'folder-memo' : 'folder-essay');
      e.folderId = ids[kind];
    });
    d.letters.forEach(function (l) {
      if (has(l.folderId)) return;
      if (!ids.letter) ids.letter = ensureFolderByName(d, '편지', 'folder-letter');
      l.folderId = ids.letter;
    });
    return d;
  }
  function memoRailHtml() {
    var ui = state.ui.essay;
    var counts = memoCounts();
    var active = ui.filter || 'all';
    if (!ui.railOpen) {
      return '<aside class="memo-rail is-closed" aria-label="메모 폴더">' +
        '<button type="button" class="rail-toggle" data-action="memo-rail-toggle" aria-label="폴더 열기" title="폴더 펼치기">›</button>' +
        '<span class="rail-closed-label">' + esc(memoFilterLabel(active)) + '</span>' +
      '</aside>';
    }
    var allBtn = '<button type="button" class="rail-btn' + (active === 'all' ? ' is-active' : '') + '" data-action="memo-filter" data-filter="all" title="전체">' +
      '<span class="rail-name">전체</span><span class="rail-count">' + (counts.all || 0) + '</span></button>';
    var miscBtn = '<button type="button" class="rail-btn rail-misc' + (active === MISC_FOLDER_ID ? ' is-active' : '') + '" data-action="memo-filter" data-filter="' + MISC_FOLDER_ID + '" title="미분류 (폴더를 정하지 않은 글)">' +
      '<span class="rail-name">미분류</span><span class="rail-count">' + (counts[MISC_FOLDER_ID] || 0) + '</span></button>';
    var folderBtns = memoFolders().map(function (f) {
      return '<button type="button" class="rail-btn rail-user' + (active === f.id ? ' is-active' : '') + '" data-action="memo-filter" data-filter="' + esc(f.id) + '" title="' + esc(f.name) + '">' +
        '<span class="rail-name">' + esc(f.name) + '</span><span class="rail-count">' + (counts[f.id] || 0) + '</span></button>';
    }).join('');
    return '<aside class="memo-rail" aria-label="메모 폴더">' +
      '<button type="button" class="rail-toggle" data-action="memo-rail-toggle" aria-label="폴더 접기" title="폴더 접기">‹</button>' +
      '<div class="rail-list" id="memo-rail-list" data-scroll-key="essay-rail" data-scroll-y="own">' +
        allBtn +
        miscBtn +
        '<div class="rail-sep" aria-hidden="true"></div>' +
        (folderBtns || '<span class="rail-empty">폴더 없음</span>') +
        '<button type="button" class="rail-btn rail-add" data-action="memo-folder-add" title="새 폴더 추가">+ 폴더</button>' +
      '</div>' +
    '</aside>';
  }
  /* v1.3.2 모바일(<1024px) 전용: 왼쪽 좁은 폴더 레일 대신 화면 위쪽 가로 스크롤 폴더 칩 줄 → 목록이 전체 폭을 쓰고 세로 스크롤이 자연스러워짐(데스크톱에서는 CSS로 숨김) */
  function memoChipStripHtml() {
    var ui = state.ui.essay;
    var counts = memoCounts();
    var active = ui.filter || 'all';
    function chip(id, label, count, cls) {
      return '<button type="button" class="memo-chip' + (active === id ? ' is-active' : '') + (cls ? ' ' + cls : '') + '" data-action="memo-filter" data-filter="' + esc(id) + '" role="tab" aria-selected="' + (active === id ? 'true' : 'false') + '">' +
        '<span class="memo-chip-name">' + esc(label) + '</span><span class="memo-chip-count">' + (count || 0) + '</span></button>';
    }
    var html = '<div class="memo-chip-strip" role="tablist" aria-label="메모 폴더">' +
      '<div class="memo-chip-scroll" id="memo-chip-scroll" data-scroll-key="essay-chips">' +
        chip('all', '전체', counts.all) +
        chip(MISC_FOLDER_ID, '미분류', counts[MISC_FOLDER_ID], 'is-misc');
    memoFolders().forEach(function (f) { html += chip(f.id, f.name, counts[f.id], 'is-user'); });
    html += '</div>' +
      '<div class="memo-chip-actions">' +
        (memoFolderExists(active) ? '<button type="button" class="memo-chip-btn" data-action="memo-folder-rename" data-id="' + esc(active) + '" aria-label="폴더 이름 바꾸기" title="폴더 이름 바꾸기">✎</button>' : '') +
        '<button type="button" class="memo-chip-btn memo-chip-add" data-action="memo-folder-add" aria-label="새 폴더 추가" title="새 폴더 추가">＋</button>' +
      '</div>' +
    '</div>';
    return html;
  }
  function memoListInner() {
    var ui = state.ui.essay;
    var data = memoListData();
    var showFolderChip = (data.filter === 'all');
    var heading = data.label + (data.q ? ' · 검색 “' + data.q + '”' : '');
    var rows = data.list.map(function (it) {
      var dt = parseISODate(it.date);
      var mm = dt ? pad2(dt.getMonth() + 1) : it.date.slice(5, 7);
      var dd = dt ? pad2(dt.getDate()) : it.date.slice(8, 10);
      var activeRow = (ui.selectedType === it.type && ui.selectedId === it.id && ui.mode !== 'new');
      var folderName = memoItemFolderKey(it) === MISC_FOLDER_ID ? '미분류' : memoFolderName(it.item.folderId);
      var tagMini = (it.item.tags && it.item.tags.length) ? '<span class="tag-chip-mini">#' + esc(it.item.tags[0]) + (it.item.tags.length > 1 ? ' +' + (it.item.tags.length - 1) : '') + '</span>' : '';
      return '<button type="button" class="entry-row memo-row' + (activeRow ? ' is-active' : '') + '" data-action="memo-open" data-type="' + it.type + '" data-id="' + esc(it.id) + '">' +
        '<span class="entry-date"><strong>' + esc(dd) + '</strong><small>' + esc(mm) + '월</small></span>' +
        '<span class="entry-main"><span class="entry-title">' + esc(it.title) + '</span>' +
        '<span class="entry-snippet">' + esc(it.date.slice(0, 4)) + ' · ' + esc(snippet(it.snippet, 60)) + '</span></span>' +
        tagMini +
        (showFolderChip && folderName ? '<span class="memo-folder-chip' + (folderName === '미분류' ? ' is-misc' : '') + '" title="폴더: ' + esc(folderName) + '">' + esc(folderName) + '</span>' : '') +
        '</button>';
    }).join('');
    if (!rows) rows = '<p class="empty-note">' + (data.q ? '검색 결과가 없어요.' : (data.isMiscFolder ? '미분류에는 아직 글이 없어요. 폴더를 정하지 않은 글은 여기에 모여요.' : (data.isUserFolder ? '이 폴더에는 아직 글이 없어요. 위 [+ 글쓰기]로 적어 보세요.' : '아직 글이 없어요. 위 [+ 글쓰기]로 적어 보세요.'))) + '</p>';
    return '<div class="list-heading"><h2 class="pane-title">' + esc(heading) + '</h2>' +
      '<div class="memo-head-actions">' +
        (data.isUserFolder
          ? '<button type="button" class="btn btn-xs" data-action="memo-folder-rename" data-id="' + esc(data.filter) + '">이름 변경</button>' +
            '<button type="button" class="btn btn-xs btn-danger-ghost" data-action="memo-folder-delete" data-id="' + esc(data.filter) + '">폴더 삭제</button>'
          : '') +
        '<span class="pane-sub">' + data.list.length + '편</span>' +
      '</div></div>' +
      '<div class="entry-list">' + rows + '</div>';
  }
  function refreshEssayList() {
    var el = document.getElementById('essay-list-body');
    if (el) el.innerHTML = memoListInner();
  }
  function blankEssay(kind, folderId) {
    return { _new: true, _type: 'essay', id: null, legacyId: null, kind: kind === 'essay' ? 'essay' : 'memo', folderId: folderId || '', title: '', date: todayISO(), content: '', contentHtml: '', audios: [], location: null, tags: [], back: null, backColor: 16777215, hasRtf: false };
  }
  function draftFromEssay(e) {
    return { _new: false, _type: 'essay', id: e.id, legacyId: e.legacyId, kind: e.kind === 'memo' ? 'memo' : 'essay', folderId: e.folderId || '', title: e.title, date: e.date, content: e.content, contentHtml: e.contentHtml || '',
      audios: (e.audios || []).map(function (a) { return { id: a.id, mime: a.mime, data: a.data, dur: a.dur || 0, name: a.name || '' }; }),
      location: e.location ? { lat: e.location.lat, lng: e.location.lng, label: e.location.label } : null, tags: (e.tags || []).slice(),
      back: e.back ? { mime: e.back.mime, data: e.back.data } : null, backColor: e.backColor, hasRtf: e.hasRtf };
  }
  function memoFolderOptionsHtml(selected) {
    var html = '<option value=""' + (!selected ? ' selected' : '') + '>미분류 (전체에서 보임)</option>';
    memoFolders().forEach(function (f) {
      html += '<option value="' + esc(f.id) + '"' + (selected === f.id ? ' selected' : '') + '>' + esc(f.name) + '</option>';
    });
    return html;
  }
  function essayMetaChipsHtml(x) {
    return readMetaChipsHtml(x);
  }
  function essayReadHtml(e) {
    var tint = colorToCss(e.backColor);
    var bodyStyle = (tint && tint !== 'rgb(255,255,255)' && currentTheme() !== 'dark') ? ' style="background:' + tint + '"' : '';
    var kind = e.kind === 'memo' ? 'memo' : 'essay';
    var folderName = memoItemFolderKey({ item: e }) === MISC_FOLDER_ID ? '미분류' : memoFolderName(e.folderId);
    var meta = essayMetaChipsHtml(e);
    var contentHtml = e.contentHtml ? renderRichHtml(e.contentHtml, e) : esc(e.content);
    return '<div class="editor-head">' +
        '<button type="button" class="icon-btn editor-back" data-action="essay-close" aria-label="뒤로">←</button>' +
        '<div class="editor-head-meta"><span class="editor-date">' + esc(fmtKoDate(e.date)) + '</span><span class="editor-head-title">' + esc(essayDisplayTitle(e)) + '</span></div>' +
        '<div class="editor-head-actions">' +
          '<button type="button" class="btn btn-sm btn-recent" data-action="recent-open" aria-label="최근 본 기록 빠른 전환" title="최근 본 기록">🕘 최근</button>' +
          '<button type="button" class="btn btn-sm" data-action="essay-edit">수정</button>' +
          '<button type="button" class="btn btn-sm btn-danger-ghost" data-action="essay-delete">삭제</button>' +
        '</div>' +
      '</div>' +
      '<div class="editor-scroll">' +
      '<div class="editor-body read-body" data-scroll-key="essay-read"' + bodyStyle + '>' +
        (e.back ? '<div class="back-image"><img src="data:' + esc(e.back.mime) + ';base64,' + esc(e.back.data) + '" alt="배경 이미지"></div>' : '') +
        '<h1 class="read-title">' + esc(essayDisplayTitle(e)) + '</h1>' +
        (meta ? '<div class="read-meta">' + meta + '</div>' : '') +
        '<div class="read-content' + (e.contentHtml ? ' rich-content' : '') + '">' + contentHtml + '</div>' +
      '</div>' +
      cscrollHtml('essay-read') +
      '</div>' +
      '<div class="quickbar"><div class="quickbar-info"><span class="q-chip">폴더 · ' + esc(folderName) + '</span></div>' + fontQuickHtml() + '</div>';
  }
  function essayEditHtml(dr) {
    var kind = dr.kind === 'memo' ? 'memo' : 'essay';
    var swatches = SWATCHES.map(function (c) {
      return '<button type="button" class="swatch' + (colorToHex(dr.backColor) === c ? ' is-active' : '') + '" style="background:' + c + '" data-action="essay-backcolor" data-color="' + c + '" aria-label="배경색 ' + c + '"></button>';
    }).join('');
    return '<div class="editor-head">' +
        '<button type="button" class="icon-btn editor-back" data-action="essay-close" aria-label="취소하고 뒤로">←</button>' +
        '<div class="editor-head-meta"><strong>' + (dr._new ? (kind === 'memo' ? '새 메모' : '새 수필') : (kind === 'memo' ? '메모 수정' : '수필 수정')) + '</strong></div>' +
        '<div class="editor-head-actions"><button type="button" class="btn btn-sm btn-recent" data-action="recent-open" aria-label="최근 본 기록 빠른 전환" title="최근 본 기록">🕘 최근</button><button type="button" class="btn btn-sm btn-primary" data-action="essay-save">저장</button></div>' +
      '</div>' +
      '<div class="editor-scroll">' +
      '<form class="editor-body editor-form" action="javascript:void(0)" data-scroll-key="essay-form">' +
        '<div class="form-row two">' +
          '<div class="field field-date"><span>날짜</span>' + dateInputHtml('essay-field', 'date', dr.date, { aria: '메모 날짜 (년-월-일)' }) + '</div>' +
          '<label class="field grow"><span>제목</span><input class="input" type="text" data-input="essay-field" data-field="title" value="' + esc(dr.title) + '" maxlength="120" placeholder="제목"></label>' +
        '</div>' +
        '<div class="form-row two">' +
          '<label class="field grow"><span>폴더</span><select class="select" data-input="essay-field" data-field="folderId">' + memoFolderOptionsHtml(dr.folderId) + '</select></label>' +
        '</div>' +
        richEditorFieldHtml(dr, '손가는 대로 적어 보세요') +
        '<details class="more-fields"><summary>배경 꾸미기</summary>' +
          '<div class="form-row two">' +
            '<label class="field"><span>배경색</span><input type="color" class="color-input" data-input="essay-backcolor" value="' + esc(colorToHex(dr.backColor)) + '"></label>' +
            '<div class="field"><span>빠른 배경색</span><div class="swatches">' + swatches + '</div></div>' +
          '</div>' +
          '<div class="field"><span>배경 이미지</span><div class="upload-row">' +
            '<label class="btn btn-sm file-btn">이미지 선택<input type="file" accept="image/*" data-change="essay-back-upload" hidden></label>' +
            (dr.back ? '<button type="button" class="btn btn-sm btn-danger-ghost" data-action="essay-back-remove">이미지 제거</button>' : '') + '</div>' +
            (dr.back ? '<img class="upload-preview" src="data:' + esc(dr.back.mime) + ';base64,' + esc(dr.back.data) + '" alt="배경 이미지 미리보기">' : '<span class="hint">배경 이미지 없음</span>') +
          '</div>' +
        '</details>' +
      '</form>' +
      cscrollHtml('essay-form') +
      '</div>' +
      '<div class="quickbar edit-quickbar">' + richBottomBarHtml() + '</div>';
  }
  function blankLetter(folderId) {
    return { _new: true, _type: 'letter', id: null, legacyId: null, title: '', date: todayISO(), to: '', folderId: folderId || '', content: '', contentHtml: '', audios: [], location: null, tags: [], back: null, backColor: 16777215, hasRtf: false };
  }
  function draftFromLetter(l) {
    return { _new: false, _type: 'letter', id: l.id, legacyId: l.legacyId, title: l.title, date: l.date, to: l.to, folderId: l.folderId || '', content: l.content, contentHtml: l.contentHtml || '',
      audios: (l.audios || []).map(function (a) { return { id: a.id, mime: a.mime, data: a.data, dur: a.dur || 0, name: a.name || '' }; }),
      location: l.location ? { lat: l.location.lat, lng: l.location.lng, label: l.location.label } : null, tags: (l.tags || []).slice(),
      back: l.back ? { mime: l.back.mime, data: l.back.data } : null, backColor: l.backColor, hasRtf: l.hasRtf };
  }
  function letterReadHtml(l) {
    var tint = colorToCss(l.backColor);
    var bodyStyle = (tint && tint !== 'rgb(255,255,255)' && currentTheme() !== 'dark') ? ' style="background:' + tint + '"' : '';
    var folderName = memoItemFolderKey({ item: l }) === MISC_FOLDER_ID ? '미분류' : memoFolderName(l.folderId);
    var meta = readMetaChipsHtml(l);
    var contentHtml = l.contentHtml ? renderRichHtml(l.contentHtml, l) : esc(l.content);
    return '<div class="editor-head">' +
        '<button type="button" class="icon-btn editor-back" data-action="letter-close" aria-label="뒤로">←</button>' +
        '<div class="editor-head-meta"><span class="editor-date">' + esc(fmtKoDate(l.date)) + '</span><span class="editor-head-title">' + esc(letterDisplayTitle(l)) + '</span></div>' +
        '<div class="editor-head-actions">' +
          '<button type="button" class="btn btn-sm btn-recent" data-action="recent-open" aria-label="최근 본 기록 빠른 전환" title="최근 본 기록">🕘 최근</button>' +
          '<button type="button" class="btn btn-sm" data-action="letter-edit">수정</button>' +
          '<button type="button" class="btn btn-sm btn-danger-ghost" data-action="letter-delete">삭제</button>' +
        '</div>' +
      '</div>' +
      '<div class="editor-scroll">' +
      '<div class="editor-body read-body letter-body" data-scroll-key="letter-read"' + bodyStyle + '>' +
        (l.back ? '<div class="back-image"><img src="data:' + esc(l.back.mime) + ';base64,' + esc(l.back.data) + '" alt="배경 이미지"></div>' : '') +
        '<div class="letter-to">To. ' + esc(l.to || '누군가에게') + '</div>' +
        '<h1 class="read-title">' + esc(letterDisplayTitle(l)) + '</h1>' +
        (meta ? '<div class="read-meta">' + meta + '</div>' : '') +
        '<div class="read-content' + (l.contentHtml ? ' rich-content' : '') + '">' + contentHtml + '</div>' +
      '</div>' +
      cscrollHtml('letter-read') +
      '</div>' +
      '<div class="quickbar"><div class="quickbar-info"><span class="q-chip">폴더 · ' + esc(folderName) + '</span></div>' + fontQuickHtml() + '</div>';
  }
  function letterEditHtml(dr) {
    return '<div class="editor-head">' +
        '<button type="button" class="icon-btn editor-back" data-action="letter-close" aria-label="취소하고 뒤로">←</button>' +
        '<div class="editor-head-meta"><strong>' + (dr._new ? '새 편지' : '편지 수정') + '</strong></div>' +
        '<div class="editor-head-actions"><button type="button" class="btn btn-sm btn-recent" data-action="recent-open" aria-label="최근 본 기록 빠른 전환" title="최근 본 기록">🕘 최근</button><button type="button" class="btn btn-sm btn-primary" data-action="letter-save">저장</button></div>' +
      '</div>' +
      '<div class="editor-scroll">' +
      '<form class="editor-body editor-form" action="javascript:void(0)" data-scroll-key="letter-form">' +
        '<div class="form-row two">' +
          '<div class="field field-date"><span>날짜</span>' + dateInputHtml('letter-field', 'date', dr.date, { aria: '편지 날짜 (년-월-일)' }) + '</div>' +
          '<label class="field grow"><span>받는 사람</span><input class="input" type="text" data-input="letter-field" data-field="to" value="' + esc(dr.to) + '" maxlength="60" placeholder="누구에게 보내는 편지인가요"></label>' +
        '</div>' +
        '<div class="form-row two">' +
          '<label class="field"><span>제목</span><input class="input" type="text" data-input="letter-field" data-field="title" value="' + esc(dr.title) + '" maxlength="120" placeholder="제목"></label>' +
          '<label class="field"><span>폴더</span><select class="select" data-input="letter-field" data-field="folderId">' + memoFolderOptionsHtml(dr.folderId) + '</select></label>' +
        '</div>' +
        richEditorFieldHtml(dr, '하고 싶은 이야기를 적어 보세요') +
      '</form>' +
      cscrollHtml('letter-form') +
      '</div>' +
      '<div class="quickbar edit-quickbar">' + richBottomBarHtml() + '</div>';
  }
  /* v1.3.3 통합 글쓰기: 폴더 이름으로 새 글 종류 기본값 결정 (편지/수필 폴더면 그 종류, 아니면 메모)
     v1.3.6: 에디터의 '종류' 선택 줄(수필·메모·편지)은 삭제 — 종류는 폴더로 통합합니다. */
  function memoKindForFolder(folderId) {
    if (!folderId || !memoFolderExists(folderId)) return 'memo';
    var nm = memoFolderName(folderId);
    if (folderId === 'folder-letter' || nm === '편지') return 'letter';
    if (folderId === 'folder-essay' || nm === '수필') return 'essay';
    return 'memo';
  }
  /* v1.3.3 [+ 글쓰기]: 활성 폴더(전체·미분류가 아니면)를 미리 고르고, 편지/수필 폴더면 그 종류로 시작 */
  function memoWriteNew() {
    var ui = state.ui.essay;
    var f = ui.filter || 'all';
    var folderId = (f !== 'all' && f !== MISC_FOLDER_ID && memoFolderExists(f)) ? f : '';
    memoNew(memoKindForFolder(folderId), folderId);
  }
  function memoNew(kind, folderOverride) {
    navMarkCurrent();
    var ui = state.ui.essay;
    var folderId;
    if (folderOverride !== undefined) {
      folderId = (folderOverride && memoFolderExists(folderOverride)) ? folderOverride : '';
    } else if (ui.filter === MISC_FOLDER_ID) folderId = '';
    else if (memoFolderExists(ui.filter)) folderId = ui.filter;
    else folderId = ensureKindFolder(kind === 'letter' ? 'letter' : (kind === 'essay' ? 'essay' : 'memo'));
    if (kind === 'letter') {
      ui.draft = blankLetter(folderId);
      ui.selectedType = 'letter';
    } else {
      ui.draft = blankEssay(kind === 'essay' ? 'essay' : 'memo', folderId);
      ui.selectedType = 'essay';
    }
    ui.selectedId = null;
    ui.mode = 'new';
    richStart('essay');
    navPush('editor');
    render();
  }
  function memoOpen(type, id) {
    var ui = state.ui.essay;
    if (type === 'letter') {
      var l = findLetter(id);
      if (!l) return;
      navMarkCurrent();
      ui.selectedType = 'letter'; ui.selectedId = l.id; ui.mode = 'read'; ui.draft = null;
      pushRecent('letter', l.id);
    } else {
      var e = findEssay(id);
      if (!e) return;
      navMarkCurrent();
      ui.selectedType = 'essay'; ui.selectedId = e.id; ui.mode = 'read'; ui.draft = null;
      pushRecent('essay', e.id);
    }
    navPush('editor');
    render();
  }
  function renderEssay() {
    var ui = state.ui.essay;
    if (!ui.filter) ui.filter = 'all';
    if (ui.filter !== 'all' && ui.filter !== MISC_FOLDER_ID && !memoFolderExists(ui.filter)) ui.filter = 'all';
    var hasEditor = ui.mode !== 'none';
    var editorHtml;
    var emptyMemo = '<div class="editor-empty"><div class="empty-art">✒️</div><p>폴더에서 글을 고르거나<br>[+ 글쓰기]로 새로 적어 보세요.</p></div>';
    if (ui.mode === 'read') {
      if (ui.selectedType === 'letter') {
        var l = ui.selectedId ? findLetter(ui.selectedId) : null;
        if (l) editorHtml = letterReadHtml(l);
        else { ui.mode = 'none'; hasEditor = false; editorHtml = emptyMemo; }
      } else {
        var e = ui.selectedId ? findEssay(ui.selectedId) : null;
        if (e) editorHtml = essayReadHtml(e);
        else { ui.mode = 'none'; hasEditor = false; editorHtml = emptyMemo; }
      }
    } else if ((ui.mode === 'edit' || ui.mode === 'new') && ui.draft) {
      editorHtml = ui.draft._type === 'letter' ? letterEditHtml(ui.draft) : essayEditHtml(ui.draft);
    } else {
      editorHtml = emptyMemo;
    }
    var counts = memoCounts();
    var folderCount = memoFolders().length;
    return '<section class="view view-split view-essay view-memo' + (ui.railOpen ? '' : ' rail-closed') + '">' +
      memoRailHtml() +
      memoChipStripHtml() +
      '<div class="pane pane-list memo-list-pane">' +
        '<div class="pane-head"><h1 class="page-title">손가는 대로</h1>' +
          '<div class="head-actions">' +
            '<button type="button" class="btn btn-sm btn-primary memo-write-btn" data-action="memo-write">+ 글쓰기</button>' +
          '</div></div>' +
        '<div class="memo-sub">전체 ' + counts.all + '편 · 미분류 ' + (counts[MISC_FOLDER_ID] || 0) + '편 · 폴더 ' + folderCount + '개</div>' +
        '<div class="list-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
          '<input class="input search-input" type="search" placeholder="제목·내용·#태그 검색" data-input="essay-query" value="' + esc(ui.query) + '" aria-label="손가는 대로 글 검색"></div>' +
        '<div class="list-results memo-list-results" id="essay-list-body" data-scroll-key="essay-list" data-scroll-y="own">' + memoListInner() + '</div>' +
      '</div>' +
      '<div class="pane pane-editor' + (hasEditor ? ' is-open' : '') + '">' + editorHtml + '</div>' +
    '</section>';
  }
  /* 편지함 단독 화면은 메모(손가는 대로)의 '편지' 폴더로 통합됨 */
  function renderLetters() { return renderEssay(); }
  function saveEssayDraft() {
    var ui = state.ui.essay, dr = ui.draft;
    if (!dr || dr._type === 'letter') return;
    syncRichDraftFromDom();
    if (!validDateStr(dr.date)) { toast('날짜를 올바르게 입력해 주세요.', 'error'); return; }
    var kind = dr.kind === 'memo' ? 'memo' : 'essay';
    var folderId = (dr.folderId && memoFolderExists(dr.folderId)) ? dr.folderId : '';
    var cleanHtml = dr.contentHtml ? sanitizeRichHtml(dr.contentHtml) : '';
    var payload = { title: (dr.title || '').trim(), date: dr.date, kind: kind, folderId: folderId, content: dr.content || '', contentHtml: hasRichMarkup(cleanHtml) ? cleanHtml : '',
      audios: normalizeAudios(dr.audios), location: normalizeLocation(dr.location), tags: normalizeTags(dr.tags), back: dr.back || null, backColor: dr.backColor };
    if (dr._new) {
      var rec = Object.assign({ id: newId('essay'), legacyId: null, hasRtf: false }, payload);
      state.data.essays.push(rec);
      ui.selectedId = rec.id; ui.selectedType = 'essay';
    } else {
      var ex = findEssay(dr.id);
      if (!ex) { toast('원본 글을 찾지 못했어요.', 'error'); return; }
      Object.assign(ex, payload);
      ui.selectedId = ex.id; ui.selectedType = 'essay';
    }
    ui.draft = null; ui.mode = 'read';
    if (ui.filter !== 'all' && !memoFolderExists(ui.filter)) ui.filter = 'all';
    saveData(); toast(kind === 'memo' ? '메모를 저장했어요.' : '수필을 저장했어요.'); navReplace('editor'); render();
  }
  function deleteEssayCurrent() {
    var ui = state.ui.essay;
    var e = (ui.selectedId && ui.selectedType !== 'letter') ? findEssay(ui.selectedId) : null;
    if (!e) return;
    confirmDialog('글 삭제', '이 글을 삭제할까요? 되돌릴 수 없습니다.', '삭제', true).then(function (ok) {
      if (!ok) return;
      state.data.essays = state.data.essays.filter(function (x) { return x.id !== e.id; });
      ui.selectedId = null; ui.selectedType = null; ui.mode = 'none'; ui.draft = null;
      saveData(); toast('글을 삭제했어요.'); navReplace('view'); render();
    });
  }
  function saveLetterDraft() {
    var ui = state.ui.essay, dr = ui.draft;
    if (!dr || dr._type !== 'letter') return;
    syncRichDraftFromDom();
    if (!validDateStr(dr.date)) { toast('날짜를 올바르게 입력해 주세요.', 'error'); return; }
    var folderId = (dr.folderId && memoFolderExists(dr.folderId)) ? dr.folderId : '';
    var cleanHtml = dr.contentHtml ? sanitizeRichHtml(dr.contentHtml) : '';
    var payload = { title: (dr.title || '').trim(), date: dr.date, to: (dr.to || '').trim(), folderId: folderId, content: dr.content || '', contentHtml: hasRichMarkup(cleanHtml) ? cleanHtml : '',
      audios: normalizeAudios(dr.audios), location: normalizeLocation(dr.location), tags: normalizeTags(dr.tags), back: dr.back || null, backColor: dr.backColor };
    if (dr._new) {
      var rec = Object.assign({ id: newId('letter'), legacyId: null, hasRtf: false }, payload);
      state.data.letters.push(rec);
      ui.selectedId = rec.id; ui.selectedType = 'letter';
    } else {
      var ex = findLetter(dr.id);
      if (!ex) { toast('원본 편지를 찾지 못했어요.', 'error'); return; }
      Object.assign(ex, payload);
      ui.selectedId = ex.id; ui.selectedType = 'letter';
    }
    ui.draft = null; ui.mode = 'read';
    if (ui.filter !== 'all' && !memoFolderExists(ui.filter)) ui.filter = 'all';
    saveData(); toast('편지를 저장했어요.'); navReplace('editor'); render();
  }
  function deleteLetterCurrent() {
    var ui = state.ui.essay;
    var l = (ui.selectedId && ui.selectedType === 'letter') ? findLetter(ui.selectedId) : null;
    if (!l) return;
    confirmDialog('편지 삭제', '이 편지를 삭제할까요? 되돌릴 수 없습니다.', '삭제', true).then(function (ok) {
      if (!ok) return;
      state.data.letters = state.data.letters.filter(function (x) { return x.id !== l.id; });
      ui.selectedId = null; ui.selectedType = null; ui.mode = 'none'; ui.draft = null;
      saveData(); toast('편지를 삭제했어요.'); navReplace('view'); render();
    });
  }
  function memoFolderAdd() {
    var ui = state.ui.essay;
    openModal({
      title: '새 폴더 추가',
      body: '<p>메모 왼쪽 폴더 탭에 새 폴더를 만듭니다.</p>',
      input: { value: '', placeholder: '폴더 이름 (예: 육아 일기)', maxLength: 30 },
      buttons: [{ label: '취소', value: 'cancel' }, { label: '추가', value: 'ok', kind: 'primary' }]
    }).then(function (v) {
      if (!v) return;
      var name = str(v).trim().slice(0, 30);
      if (!name) return;
      if (memoFolders().some(function (f) { return f.name === name; })) { toast('같은 이름의 폴더가 이미 있어요.', 'error'); return; }
      var f = { id: newId('folder'), name: name };
      state.data.memoFolders.push(f);
      ui.filter = f.id;
      saveData();
      toast('폴더를 만들었어요: ' + name);
      render();
    });
  }
  function memoFolderRename(id) {
    var f = null;
    memoFolders().forEach(function (x) { if (x.id === id) f = x; });
    if (!f) return;
    openModal({
      title: '폴더 이름 변경',
      body: '<p>새 이름을 입력해 주세요.</p>',
      input: { value: f.name, placeholder: '폴더 이름', maxLength: 30 },
      buttons: [{ label: '취소', value: 'cancel' }, { label: '저장', value: 'ok', kind: 'primary' }]
    }).then(function (v) {
      if (!v) return;
      var name = str(v).trim().slice(0, 30);
      if (!name) return;
      if (memoFolders().some(function (x) { return x.id !== id && x.name === name; })) { toast('같은 이름의 폴더가 이미 있어요.', 'error'); return; }
      f.name = name;
      saveData();
      toast('폴더 이름을 바꿨어요: ' + name);
      render();
    });
  }
  function memoFolderDelete(id) {
    var f = null;
    memoFolders().forEach(function (x) { if (x.id === id) f = x; });
    if (!f) return;
    confirmDialog('폴더 삭제', '‘' + f.name + '’ 폴더를 삭제할까요? 폴더 안의 글은 지워지지 않고 ‘미분류’ 폴더와 전체에 그대로 남아 있어요.', '폴더 삭제', true).then(function (ok) {
      if (!ok) return;
      state.data.essays.forEach(function (e) { if (e.folderId === id) e.folderId = ''; });
      state.data.letters.forEach(function (l) { if (l.folderId === id) l.folderId = ''; });
      state.data.memoFolders = memoFolders().filter(function (x) { return x.id !== id; });
      if (state.ui.essay.filter === id) state.ui.essay.filter = 'all';
      saveData();
      toast('폴더를 삭제했어요. 안의 글은 전체에 그대로 남아 있어요.');
      render();
    });
  }

  /* ---------------------------------------------------------------------
   * 16. 기억해줘 (일정·기념일)
   * ------------------------------------------------------------------- */
  var SCHEDULE_TABS = [['goals', '목표'], ['plans', '월계획'], ['ddays', '디데이'], ['events', '일정·기념일']];
  var EVENT_FILTERS = [['all', '전체'], ['schedule', '일정'], ['memorial', '기념일'], ['holiday', '공휴일']];
  function scheduleTabLabel(t) {
    for (var i = 0; i < SCHEDULE_TABS.length; i++) if (SCHEDULE_TABS[i][0] === t) return SCHEDULE_TABS[i][1];
    return '목표';
  }
  function goalFind(id) {
    var gs = state.data.goals || [];
    for (var i = 0; i < gs.length; i++) if (gs[i].id === id) return gs[i];
    return null;
  }
  function planFind(id) {
    var ps = state.data.monthlyPlans || [];
    for (var i = 0; i < ps.length; i++) if (ps[i].id === id) return ps[i];
    return null;
  }
  function ddayFind(id) {
    var ds = state.data.ddays || [];
    for (var i = 0; i < ds.length; i++) if (ds[i].id === id) return ds[i];
    return null;
  }
  function blankGoal() {
    var cur = new Date().getFullYear();
    return { _new: true, _type: 'goal', id: null, title: '', category: 'year', period: cur + '년', desc: '', items: [] };
  }
  function goalDraftFrom(g) {
    return { _new: false, _type: 'goal', id: g.id, title: g.title, category: g.category, period: g.period, desc: g.desc,
      items: (g.items || []).map(function (it) { return { id: it.id, text: it.text, done: !!it.done }; }) };
  }
  function blankDday() {
    return { _new: true, _type: 'dday', id: null, title: '', date: todayISO(), desc: '' };
  }
  function ddayDraftFrom(x) {
    return { _new: false, _type: 'dday', id: x.id, title: x.title, date: x.date, desc: x.desc };
  }
  function goalItemAdd(text) {
    var dr = state.ui.schedule.draft;
    var t = str(text).trim().slice(0, 120);
    if (!dr || dr._type !== 'goal' || !t) return null;
    var item = { id: newId('gi'), text: t, done: false };
    dr.items.push(item);
    return item;
  }
  function goalItemToggle(idx) {
    var dr = state.ui.schedule.draft;
    if (!dr || dr._type !== 'goal' || !dr.items[idx]) return false;
    dr.items[idx].done = !dr.items[idx].done;
    return true;
  }
  function goalItemRemove(idx) {
    var dr = state.ui.schedule.draft;
    if (!dr || dr._type !== 'goal' || !dr.items[idx]) return false;
    dr.items.splice(idx, 1);
    return true;
  }
  function goalReadToggle(goalId, itemId) {
    var g = goalFind(goalId);
    if (!g) return false;
    for (var i = 0; i < g.items.length; i++) if (g.items[i].id === itemId) { g.items[i].done = !g.items[i].done; break; }
    g.updatedAt = new Date().toISOString();
    saveData();
    return true;
  }
  /* ---------- 목록 ---------- */
  function goalsListInner() {
    var ui = state.ui.schedule;
    var q = ui.query.trim().toLowerCase();
    var list = (state.data.goals || []).filter(function (g) {
      if (!q) return true;
      return (g.title + ' ' + g.period + ' ' + g.desc + ' ' + (g.items || []).map(function (it) { return it.text; }).join(' ')).toLowerCase().indexOf(q) >= 0;
    });
    var rows = list.map(function (g) {
      var active = (ui.selectedType === 'goal' && ui.selectedId === g.id && ui.mode !== 'new');
      var pr = goalProgress(g);
      return '<button type="button" class="entry-row goal-list-row' + (active ? ' is-active' : '') + '" data-action="schedule-open" data-type="goal" data-id="' + esc(g.id) + '">' +
        '<span class="entry-main"><span class="entry-title">' + esc(g.title || '(제목 없음)') + '</span>' +
        '<span class="entry-snippet">' + esc(goalCategoryLabel(g.category)) + (g.period ? ' · ' + esc(g.period) : '') + ' · ' + pr.done + '/' + pr.total + ' 완료</span>' +
        progressBarHtml(pr.pct) + '</span>' +
        '<span class="goal-pct-badge">' + pr.pct + '%</span></button>';
    }).join('');
    if (!rows) rows = '<p class="empty-note">' + (q ? '검색 결과가 없어요.' : '아직 목표가 없어요. [+ 목표]로 장기·연간·분기 목표를 세워 보세요.') + '</p>';
    return '<div class="list-heading"><h2 class="pane-title">목표</h2><span class="pane-sub">' + list.length + '개</span></div>' +
      '<div class="entry-list">' + rows + '</div>';
  }
  function planMonthCur() {
    var ui = state.ui.schedule;
    if (!ui.planMonth) ui.planMonth = todayISO().slice(0, 7);
    return ui.planMonth;
  }
  function carryCandidates(month) {
    var prev = prevMonthOf(month);
    var curTexts = {};
    monthPlans(month).forEach(function (p) { if (p.carriedFrom === prev) curTexts[p.text.toLowerCase()] = true; });
    return monthPlans(prev).filter(function (p) { return !p.done && !curTexts[p.text.toLowerCase()]; });
  }
  function plansListInner() {
    var month = planMonthCur();
    var ym = month.split('-');
    var year = parseInt(ym[0], 10), mon = parseInt(ym[1], 10);
    var yr = yearRange();
    var yearOpts = '';
    for (var y = yr.min; y <= yr.max; y++) yearOpts += '<option value="' + y + '"' + (y === year ? ' selected' : '') + '>' + y + '년</option>';
    var monthOpts = '';
    for (var m = 1; m <= 12; m++) monthOpts += '<option value="' + m + '"' + (m === mon ? ' selected' : '') + '>' + m + '월</option>';
    var list = monthPlans(month);
    var pr = monthPlanProgress(month);
    var rows = list.map(function (p) {
      return '<div class="plan-row' + (p.done ? ' is-done' : '') + '">' +
        '<label class="plan-check"><input type="checkbox" data-change="plan-toggle" data-id="' + esc(p.id) + '"' + (p.done ? ' checked' : '') + '><span>' + esc(p.text) + '</span></label>' +
        '<span class="plan-row-actions"><button type="button" class="btn btn-xs" data-action="plan-edit" data-id="' + esc(p.id) + '" aria-label="할 일 이름 바꾸기">✎</button>' +
        '<button type="button" class="btn btn-xs btn-danger-ghost" data-action="plan-delete" data-id="' + esc(p.id) + '" aria-label="할 일 삭제">✕</button></span></div>';
    }).join('');
    var carryN = carryCandidates(month).length;
    var prevLabel = prevMonthOf(month);
    return '<div class="plan-month-nav">' +
        '<button type="button" class="icon-btn" data-action="plan-prev" aria-label="이전 달">‹</button>' +
        '<select class="select" data-change="plan-year" aria-label="계획 연도">' + yearOpts + '</select>' +
        '<select class="select" data-change="plan-month" aria-label="계획 월">' + monthOpts + '</select>' +
        '<button type="button" class="dp-open-btn dp-nav-jump" data-action="dp-open" data-input="date-nav" data-field="plan" aria-label="작은 달력에서 날짜 고르기" title="작은 달력으로 날짜 이동">' + DP_ICON_SVG + '</button>' +
        '<button type="button" class="icon-btn" data-action="plan-next" aria-label="다음 달">›</button>' +
      '</div>' +
      '<div class="list-heading"><h2 class="pane-title">' + year + '년 ' + mon + '월 월계획</h2><span class="pane-sub">' + pr.done + '/' + pr.total + ' · 달성률 ' + pr.pct + '%</span></div>' +
      '<div class="progress-row"><span class="progress-label">달성률 <strong>' + pr.pct + '%</strong></span>' + progressBarHtml(pr.pct) + '</div>' +
      '<div class="plan-add-row"><input class="input" id="plan-new-input" type="text" data-input="plan-new" maxlength="120" placeholder="이 달에 할 일을 적어 주세요" aria-label="새 월계획 항목">' +
        '<button type="button" class="btn btn-sm btn-primary" data-action="plan-add">+ 추가</button></div>' +
      '<div class="plan-list">' + (rows || '<p class="empty-note">이 달의 계획이 아직 없어요. 위 칸에 할 일을 적고 [+ 추가]를 눌러 보세요.</p>') + '</div>' +
      '<div class="plan-carry-row"><button type="button" class="btn btn-sm" data-action="plan-carry"' + (carryN ? '' : ' disabled') + '>↪ 지난 달(' + prevLabel + ') 미완료 ' + carryN + '개 이월</button></div>';
  }
  function eventItemsForFilter() {
    var ui = state.ui.schedule;
    var f = ui.eventFilter || 'all';
    var q = ui.query.trim().toLowerCase();
    var today = todayISO();
    var list = [];
    if (f === 'all' || f === 'schedule') {
      (state.data.schedules || []).forEach(function (s) {
        var nIso = scheduleNextIso(s, today);
        list.push({ type: 'schedule', id: s.id, item: s, days: daysUntilMMDD(s.date, today), dateText: nIso ? fmtKoDateShort(nIso) : fmtMMDD(s.date), sub: '일정' });
      });
    }
    if (f === 'all' || f === 'memorial') {
      (state.data.memorials || []).forEach(function (m) {
        list.push({ type: 'memorial', id: m.id, item: m, days: daysUntilMemorial(m, today), dateText: memorialDateText(m), sub: '기념일' });
      });
    }
    if ((f === 'all' || f === 'holiday') && holidaysEnabled()) {
      Object.keys(KR_HOLIDAYS).sort().forEach(function (iso) {
        var d = daysBetween(today, iso);
        if (d < 0 || d > 400) return;
        list.push({ type: 'holiday', id: iso, item: { title: KR_HOLIDAYS[iso], date: iso.slice(5), desc: '대한민국 법정공휴일' }, days: d, dateText: fmtKoDateShort(iso), sub: iso.slice(0, 4) + '년 법정공휴일' });
      });
    }
    if (q) {
      list = list.filter(function (it) {
        return (it.item.title + ' ' + it.dateText + ' ' + (it.item.content || '') + ' ' + (it.item.desc || '') + ' ' + it.sub).toLowerCase().indexOf(q) >= 0;
      });
    }
    list.sort(function (a, b) {
      var da = a.days == null ? 99999 : a.days, db = b.days == null ? 99999 : b.days;
      if (da !== db) return da - db;
      return String(a.item.title) < String(b.item.title) ? -1 : 1;
    });
    return list;
  }
  function eventsListInner() {
    var ui = state.ui.schedule;
    var items = eventItemsForFilter();
    var rows = items.map(function (it) {
      var x = it.item;
      var active = (ui.selectedType === it.type && ui.selectedId === it.id && ui.mode !== 'new');
      var mark = it.type === 'memorial' ? '★ ' : (it.type === 'holiday' ? '' : '· ');
      var sub = it.dateText + (it.days != null ? ' · ' + dayRelText(it.days) : '') + ' · ' + it.sub;
      return '<button type="button" class="entry-row event-row' + (it.type === 'holiday' ? ' is-holiday' : '') + (active ? ' is-active' : '') + '" data-action="schedule-open" data-type="' + it.type + '" data-id="' + esc(it.id) + '">' +
        '<span class="dday' + (it.days === 0 ? ' is-today' : '') + '">' + esc(ddaysRowLabel(it)) + '</span>' +
        '<span class="entry-main"><span class="entry-title">' + mark + esc(x.title || '(제목 없음)') + '</span>' +
        '<span class="entry-snippet">' + esc(sub) + '</span></span></button>';
    }).join('');
    var fLabel = '전체';
    for (var i2 = 0; i2 < EVENT_FILTERS.length; i2++) if (EVENT_FILTERS[i2][0] === (ui.eventFilter || 'all')) fLabel = EVENT_FILTERS[i2][1];
    if (!rows) rows = '<p class="empty-note">' + (ui.query ? '검색 결과가 없어요.' : fLabel + ' 항목이 없어요. [+ 일정] 또는 [+ 기념일]로 추가해 보세요.') + '</p>';
    return '<div class="list-heading"><h2 class="pane-title">일정·기념일</h2><span class="pane-sub">' + items.length + '건</span></div>' +
      '<div class="entry-list">' + rows + '</div>';
  }
  function ddaysRowLabel(it) {
    if (it.type === 'dday' || it.type === 'holiday') return ddayLabelSigned(it.days);
    if (it.type === 'memorial' && it.item && it.item.repeatYearly === false) return ddayLabelSigned(it.days);
    return ddayLabel(it.days);
  }
  function ddaysListInner() {
    var ui = state.ui.schedule;
    var q = ui.query.trim().toLowerCase();
    var dds = (state.data.ddays || []).filter(function (d) { return !q || (d.title + ' ' + d.desc + ' ' + d.date).toLowerCase().indexOf(q) >= 0; })
      .slice().sort(function (a, b) { return ddayDaysFromDate(a.date) - ddayDaysFromDate(b.date); });
    var ddRows = dds.map(function (d) {
      var days = ddayDaysFromDate(d.date);
      var active = (ui.selectedType === 'dday' && ui.selectedId === d.id && ui.mode !== 'new');
      return '<button type="button" class="entry-row event-row' + (active ? ' is-active' : '') + '" data-action="schedule-open" data-type="dday" data-id="' + esc(d.id) + '">' +
        '<span class="dday' + (days === 0 ? ' is-today' : '') + '">' + esc(ddayLabelSigned(days)) + '</span>' +
        '<span class="entry-main"><span class="entry-title">' + esc(d.title || '(제목 없음)') + '</span>' +
        '<span class="entry-snippet">' + esc(fmtKoDate(d.date)) + (d.desc ? ' · ' + esc(snippet(d.desc, 30)) : '') + '</span></span></button>';
    }).join('');
    var evItems = eventItems().slice().sort(function (a, b) {
      var da = a.days == null ? 99999 : a.days, db = b.days == null ? 99999 : b.days;
      if (da !== db) return da - db;
      return String(a.item.title) < String(b.item.title) ? -1 : 1;
    }).filter(function (it) { return !q || (it.item.title + ' ' + it.item.date).toLowerCase().indexOf(q) >= 0; });
    var evRows = evItems.map(function (it) {
      var x = it.item;
      var active = (ui.selectedType === it.type && ui.selectedId === it.id && ui.mode !== 'new');
      var dateLine = it.type === 'memorial' ? ((memorialFullDate(x) ? '' : '매년 ') + memorialDateText(x)) : scheduleDateText(x);
      return '<button type="button" class="entry-row event-row' + (active ? ' is-active' : '') + '" data-action="schedule-open" data-type="' + it.type + '" data-id="' + esc(it.id) + '">' +
        '<span class="dday' + (it.days === 0 ? ' is-today' : '') + '">' + esc(ddaysRowLabel(it)) + '</span>' +
        '<span class="entry-main"><span class="entry-title">' + (it.type === 'memorial' ? '★ ' : '· ') + esc(x.title || '(제목 없음)') + '</span>' +
        '<span class="entry-snippet">' + esc(dateLine) + (it.days != null ? ' · ' + dayRelText(it.days) : '') + '</span></span></button>';
    }).join('');
    return '<div class="list-heading"><h2 class="pane-title">디데이</h2><span class="pane-sub">' + dds.length + '개 · 일정·기념일 ' + evItems.length + '건</span></div>' +
      '<h3 class="list-sub">내 디데이</h3>' +
      '<div class="entry-list">' + (ddRows || '<p class="empty-note">아직 디데이가 없어요. [+ 디데이]로 날짜를 정해 추가해 보세요.</p>') + '</div>' +
      '<h3 class="list-sub">일정·기념일 D-Day 모아보기</h3>' +
      '<div class="entry-list">' + (evRows || '<p class="empty-note">등록된 일정·기념일이 없어요.</p>') + '</div>';
  }
  function scheduleListInner() {
    var tab = state.ui.schedule.tab;
    if (tab === 'plans') return plansListInner();
    if (tab === 'ddays') return ddaysListInner();
    if (tab === 'events') return eventsListInner();
    return goalsListInner();
  }
  function scheduleListData() { return eventItemsForFilter(); }
  function refreshScheduleList() {
    var el = document.getElementById('schedule-list-body');
    if (el) el.innerHTML = scheduleListInner();
  }
  function blankSchedule() {
    var iso = todayISO();
    return { _new: true, _type: 'schedule', id: null, legacyId: null, date: iso.slice(5), year: parseInt(iso.slice(0, 4), 10), title: '', flag: 0, section: '', content: '' };
  }
  function blankMemorial() {
    var t = todayISO().slice(5);
    return { _new: true, _type: 'memorial', id: null, legacyId: null, title: '', date: t, flag: 0, desc: '', alarm: 0, holiday: 0, section: 1, etc: '', repeatYearly: true, year: null };
  }
  /* ---------- 읽기 ---------- */
  function goalReadHtml(g) {
    var pr = goalProgress(g);
    var items = (g.items || []).map(function (it) {
      return '<label class="plan-check goal-read-item' + (it.done ? ' is-done' : '') + '"><input type="checkbox" data-change="goal-read-toggle" data-goal="' + esc(g.id) + '" data-item="' + esc(it.id) + '"' + (it.done ? ' checked' : '') + '><span>' + esc(it.text) + '</span></label>';
    }).join('');
    return '<div class="editor-head">' +
        '<button type="button" class="icon-btn editor-back" data-action="schedule-close" aria-label="뒤로">←</button>' +
        '<div class="editor-head-meta"><span class="editor-date">' + esc(goalCategoryLabel(g.category)) + (g.period ? ' · ' + esc(g.period) : '') + '</span></div>' +
        '<div class="editor-head-actions"><button type="button" class="btn btn-sm" data-action="schedule-edit">수정</button>' +
          '<button type="button" class="btn btn-sm btn-danger-ghost" data-action="schedule-delete">삭제</button></div>' +
      '</div>' +
      '<div class="editor-scroll">' +
      '<div class="editor-body read-body" data-scroll-key="schedule-read">' +
        '<h1 class="read-title">🎯 ' + esc(g.title || '(제목 없음)') + '</h1>' +
        '<div class="read-meta"><span class="q-chip">' + esc(goalCategoryLabel(g.category)) + '</span>' + (g.period ? '<span class="q-chip">' + esc(g.period) + '</span>' : '') + '</div>' +
        '<div class="progress-row goal-read-progress"><span class="progress-label">진행률 <strong>' + pr.pct + '%</strong> (' + pr.done + '/' + pr.total + ')</span>' + progressBarHtml(pr.pct) + '</div>' +
        (g.desc ? '<div class="read-content">' + esc(g.desc) + '</div>' : '') +
        '<div class="goal-read-items"><h4>세부 체크 항목</h4>' + (items || '<p class="hint">세부 항목이 없어요. [수정]에서 항목을 추가하면 진행률이 자동으로 계산돼요.</p>') + '</div>' +
      '</div>' +
      cscrollHtml('schedule-read') +
      '</div>' +
      '<div class="quickbar"><div class="quickbar-info"><span class="q-chip">체크하면 진행률이 바로 바뀌어요</span></div></div>';
  }
  function ddayReadHtml(x) {
    var days = ddayDaysFromDate(x.date);
    return '<div class="editor-head">' +
        '<button type="button" class="icon-btn editor-back" data-action="schedule-close" aria-label="뒤로">←</button>' +
        '<div class="editor-head-meta"><span class="editor-date">디데이 · ' + esc(fmtKoDate(x.date)) + '</span></div>' +
        '<div class="editor-head-actions"><button type="button" class="btn btn-sm" data-action="schedule-edit">수정</button>' +
          '<button type="button" class="btn btn-sm btn-danger-ghost" data-action="schedule-delete">삭제</button></div>' +
      '</div>' +
      '<div class="editor-scroll">' +
      '<div class="editor-body read-body" data-scroll-key="schedule-read">' +
        '<div class="dday-hero"><span class="dday-big' + (days === 0 ? ' is-today' : '') + '">' + esc(ddayLabelSigned(days)) + '</span>' +
          '<div><h1 class="read-title">' + esc(x.title || '(제목 없음)') + '</h1>' +
          '<p class="read-sub">' + esc(fmtKoDate(x.date)) + ' · ' + (days === 0 ? '오늘!' : (days > 0 ? days + '일 남음' : Math.abs(days) + '일 지남')) + '</p></div></div>' +
        (x.desc ? '<div class="read-content">' + esc(x.desc) + '</div>' : '') +
      '</div>' +
      cscrollHtml('schedule-read') +
      '</div>' +
      '<div class="quickbar"><div class="quickbar-info"><span class="q-chip">' + esc(fmtKoDate(x.date)) + '</span></div></div>';
  }
  function holidayReadHtml(iso) {
    var name = KR_HOLIDAYS[iso] || '';
    var days = daysBetween(todayISO(), iso);
    return '<div class="editor-head">' +
        '<button type="button" class="icon-btn editor-back" data-action="schedule-close" aria-label="뒤로">←</button>' +
        '<div class="editor-head-meta"><span class="editor-date">공휴일 · ' + esc(fmtKoDate(iso)) + '</span></div>' +
      '</div>' +
      '<div class="editor-scroll">' +
      '<div class="editor-body read-body" data-scroll-key="schedule-read">' +
        '<div class="dday-hero"><span class="dday-big' + (days === 0 ? ' is-today' : '') + '">' + esc(ddayLabelSigned(days)) + '</span>' +
          '<div><h1 class="read-title">' + esc(name) + '</h1><p class="read-sub">' + esc(fmtKoDate(iso)) + '</p></div></div>' +
        '<div class="read-meta"><span class="hol-badge">공휴일</span>' + (name.indexOf('대체공휴일') === 0 ? '<span class="q-chip">대체공휴일</span>' : '') + '</div>' +
        '<div class="read-content">대한민국 법정공휴일입니다. (내장 공휴일 목록 기준 · 수정하려면 설정 › 대한민국 최신 공휴일 안내를 참고하세요)</div>' +
      '</div>' +
      cscrollHtml('schedule-read') +
      '</div>' +
      '<div class="quickbar"><div class="quickbar-info"><span class="q-chip">읽기 전용</span></div></div>';
  }
  function scheduleReadHtml(type, x) {
    if (type === 'goal') return goalReadHtml(x);
    if (type === 'dday') return ddayReadHtml(x);
    if (type === 'holiday') return holidayReadHtml(x.id || x.date || '');
    var isMem = type === 'memorial';
    var today = todayISO();
    var full = isMem ? memorialFullDate(x) : null; /* 한 번만 하는 기념일(연도 있음) */
    var nonRep = !!full;
    var days = isMem ? daysUntilMemorial(x, today) : daysUntilMMDD(x.date, today);
    var bigLabel = nonRep ? ddayLabelSigned(days) : ddayLabel(days);
    var sub;
    if (nonRep) {
      sub = esc(fmtKoDate(full)) + (days != null ? ' (' + (days === 0 ? '오늘!' : (days > 0 ? days + '일 남음' : Math.abs(days) + '일 지남')) + ')' : '');
    } else {
      var next = nextMMDD(x.date, today);
      var nextText = next ? (next.getFullYear() + '년 ' + (next.getMonth() + 1) + '월 ' + next.getDate() + '일 ' + '일월화수목금토'[next.getDay()] + '요일') : '';
      sub = '다음 날짜: ' + esc(nextText) + (days != null ? ' (' + (days === 0 ? '오늘!' : days + '일 남음') + ')' : '');
    }
    var headDate = isMem
      ? (nonRep ? ('기념일 · ' + esc(memorialDateText(x))) : ('기념일 · 매년 반복 · ' + esc(fmtMMDD(x.date))))
      : ('일정 · ' + esc(scheduleDateText(x)));
    var quickChip = isMem
      ? (nonRep ? esc(memorialDateText(x)) : (esc(fmtMMDD(x.date)) + ' · 매년 반복'))
      : esc(scheduleDateText(x));
    var content = isMem ? x.desc : x.content;
    return '<div class="editor-head">' +
        '<button type="button" class="icon-btn editor-back" data-action="schedule-close" aria-label="뒤로">←</button>' +
        '<div class="editor-head-meta"><span class="editor-date">' + headDate + '</span></div>' +
        '<div class="editor-head-actions">' +
          '<button type="button" class="btn btn-sm" data-action="schedule-edit">수정</button>' +
          '<button type="button" class="btn btn-sm btn-danger-ghost" data-action="schedule-delete">삭제</button>' +
        '</div>' +
      '</div>' +
      '<div class="editor-scroll">' +
      '<div class="editor-body read-body" data-scroll-key="schedule-read">' +
        '<div class="dday-hero"><span class="dday-big' + (days === 0 ? ' is-today' : '') + '">' + esc(bigLabel) + '</span>' +
          '<div><h1 class="read-title">' + (isMem ? '★ ' : '· ') + esc(x.title || '(제목 없음)') + '</h1>' +
          '<p class="read-sub">' + sub + '</p></div></div>' +
        '<div class="read-content">' + esc(content || '내용이 없어요.') + '</div>' +
      '</div>' +
      cscrollHtml('schedule-read') +
      '</div>' +
      '<div class="quickbar"><div class="quickbar-info"><span class="q-chip">' + quickChip + '</span></div></div>';
  }
  /* ---------- 쓰기 ---------- */
  function goalEditHtml(dr) {
    var catOpts = GOAL_CATEGORIES.map(function (c) {
      return '<option value="' + c[0] + '"' + (dr.category === c[0] ? ' selected' : '') + '>' + c[1] + '</option>';
    }).join('');
    var pr = goalProgress(dr);
    var items = (dr.items || []).map(function (it, i) {
      return '<div class="goal-item-edit-row"><label class="plan-check"><input type="checkbox" data-change="goal-item-toggle" data-idx="' + i + '"' + (it.done ? ' checked' : '') + '><span>' + esc(it.text) + '</span></label>' +
        '<button type="button" class="btn btn-xs btn-danger-ghost" data-action="goal-item-remove" data-idx="' + i + '" aria-label="항목 빼기">✕</button></div>';
    }).join('');
    return '<div class="editor-head">' +
        '<button type="button" class="icon-btn editor-back" data-action="schedule-close" aria-label="취소하고 뒤로">←</button>' +
        '<div class="editor-head-meta"><strong>' + (dr._new ? '새 목표' : '목표 수정') + '</strong></div>' +
        '<div class="editor-head-actions"><button type="button" class="btn btn-sm btn-primary" data-action="schedule-save">저장</button></div>' +
      '</div>' +
      '<div class="editor-scroll">' +
      '<form class="editor-body editor-form" action="javascript:void(0)" data-scroll-key="schedule-form">' +
        '<label class="field"><span>목표</span><input class="input" type="text" data-input="goal-field" data-field="title" value="' + esc(dr.title) + '" maxlength="80" placeholder="예: 2027년 건강한 한 해"></label>' +
        '<div class="form-row two">' +
          '<label class="field"><span>구분</span><select class="select" data-input="goal-field" data-field="category">' + catOpts + '</select></label>' +
          '<label class="field"><span>기간</span><input class="input" type="text" data-input="goal-field" data-field="period" value="' + esc(dr.period) + '" maxlength="40" placeholder="예: 2027년 · 2027 Q1 · 장기"></label>' +
        '</div>' +
        '<label class="field"><span>목표 설명</span><textarea class="input small-ta" data-input="goal-field" data-field="desc" rows="3" placeholder="왜 이 목표를 세웠나요?">' + esc(dr.desc) + '</textarea></label>' +
        '<div class="goal-items-edit">' +
          '<div class="area-edit-head"><strong>세부 체크 항목</strong><span class="pane-sub">진행률 ' + pr.pct + '% (' + pr.done + '/' + pr.total + ')</span></div>' +
          '<div class="goal-item-add-row"><input class="input" id="goal-item-input" type="text" data-input="goal-new-item" maxlength="120" placeholder="세부 체크 항목을 적고 [+ 추가]">' +
            '<button type="button" class="btn btn-sm" data-action="goal-item-add">+ 추가</button></div>' +
          '<div class="goal-items-list">' + (items || '<p class="hint">아직 세부 항목이 없어요.</p>') + '</div>' +
        '</div>' +
      '</form>' +
      cscrollHtml('schedule-form') +
      '</div>' +
      '<div class="quickbar"><div class="quickbar-info"><span class="q-chip">항목을 체크하면 진행률이 자동으로 계산돼요</span></div></div>';
  }
  function ddayEditHtml(dr) {
    var days = validDateStr(dr.date) ? ddayDaysFromDate(dr.date) : null;
    return '<div class="editor-head">' +
        '<button type="button" class="icon-btn editor-back" data-action="schedule-close" aria-label="취소하고 뒤로">←</button>' +
        '<div class="editor-head-meta"><strong>' + (dr._new ? '새 디데이' : '디데이 수정') + '</strong></div>' +
        '<div class="editor-head-actions"><button type="button" class="btn btn-sm btn-primary" data-action="schedule-save">저장</button></div>' +
      '</div>' +
      '<div class="editor-scroll">' +
      '<form class="editor-body editor-form" action="javascript:void(0)" data-scroll-key="schedule-form">' +
        '<label class="field"><span>디데이 이름</span><input class="input" type="text" data-input="dday-field" data-field="title" value="' + esc(dr.title) + '" maxlength="80" placeholder="예: 아기 첫돌 · 여행 출발"></label>' +
        '<div class="form-row two">' +
          '<div class="field"><span>날짜</span>' + dateInputHtml('dday-field', 'date', dr.date, { aria: '디데이 날짜 (년-월-일)' }) + '</div>' +
          '<div class="field"><span>D-Day 미리보기</span><div class="dday-preview" id="dday-preview">' + esc(ddaysRowLabel({ type: 'dday', days: days })) + '</div></div>' +
        '</div>' +
        '<label class="field"><span>메모</span><textarea class="input small-ta" data-input="dday-field" data-field="desc" rows="3" placeholder="무슨 날인지 적어 두세요">' + esc(dr.desc) + '</textarea></label>' +
      '</form>' +
      cscrollHtml('schedule-form') +
      '</div>' +
      '<div class="quickbar"><div class="quickbar-info"><span class="q-chip">디데이는 날짜가 지나면 D+로 바뀌어요</span></div></div>';
  }
  function scheduleEditHtml(dr) {
    if (dr._type === 'goal') return goalEditHtml(dr);
    if (dr._type === 'dday') return ddayEditHtml(dr);
    var isMem = dr._type === 'memorial';
    var rep = !isMem || dr.repeatYearly !== false; /* 매년 반복(기본 켬) */
    /* v1.3.8: 일정·기념일 모두 날짜를 YYYY-MM-DD 한 줄 입력 + 작은 달력 버튼 하나로 고른다 */
    var dateFields = '<div class="field field-date"><span>날짜</span>' + dateInputHtml('schedule-date-full', 'fullDate', scheduleEditDateValue(dr), { aria: isMem ? '기념일 날짜 (년-월-일)' : '일정 날짜 (년-월-일)' }) + '</div>';
    var nameRow = isMem
      ? '<div class="form-row wrap">' +
          '<label class="field grow"><span>기념일 이름</span><input class="input" type="text" data-input="schedule-field" data-field="title" value="' + esc(dr.title) + '" maxlength="80" placeholder="예: 가족 생일"></label>' +
          '<label class="check-chip rep-check"><input type="checkbox" data-change="schedule-repeat-yearly"' + (rep ? ' checked' : '') + '><span>매년 반복</span></label>' +
        '</div>'
      : '<div class="form-row wrap">' +
          '<label class="field grow"><span>일정 제목</span><input class="input" type="text" data-input="schedule-field" data-field="title" value="' + esc(dr.title) + '" maxlength="80" placeholder="일정 제목"></label>' +
        '</div>';
    var contentField = isMem
      ? '<label class="field content-field"><span>메모</span><textarea class="input editor-textarea" data-input="schedule-field" data-field="desc" rows="10" placeholder="기억하고 싶은 이야기">' + esc(dr.desc) + '</textarea></label>'
      : '<label class="field content-field"><span>내용</span><textarea class="input editor-textarea" data-input="schedule-field" data-field="content" rows="10" placeholder="일정 내용">' + esc(dr.content) + '</textarea></label>';
    return '<div class="editor-head">' +
        '<button type="button" class="icon-btn editor-back" data-action="schedule-close" aria-label="취소하고 뒤로">←</button>' +
        '<div class="editor-head-meta"><strong>' + (isMem ? '기념일' : '일정') + (dr._new ? ' 추가' : ' 수정') + '</strong></div>' +
        '<div class="editor-head-actions"><button type="button" class="btn btn-sm btn-primary" data-action="schedule-save">저장</button></div>' +
      '</div>' +
      '<div class="editor-scroll">' +
      '<form class="editor-body editor-form" action="javascript:void(0)" data-scroll-key="schedule-form">' +
        nameRow +
        dateFields +
        contentField +
      '</form>' +
      cscrollHtml('schedule-form') +
      '</div>';
  }
  function renderSchedule() {
    var ui = state.ui.schedule;
    if (!ui.tab) ui.tab = 'goals';
    var tab = ui.tab;
    var hasEditor = ui.mode !== 'none';
    var editorHtml;
    var emptyByTab = {
      goals: '<div class="editor-empty"><div class="empty-art">🎯</div><p>목표를 고르면 진행률과 체크 항목이<br>여기에 보입니다. [+ 목표]로 새로 세워 보세요.</p></div>',
      plans: '<div class="editor-empty"><div class="empty-art">🗒️</div><p>월계획은 왼쪽에서 바로 추가·체크하고<br>달성률을 확인해요.</p></div>',
      ddays: '<div class="editor-empty"><div class="empty-art">⏳</div><p>디데이를 고르면 남은 날짜와 메모가<br>여기에 보입니다.</p></div>',
      events: '<div class="editor-empty"><div class="empty-art">📅</div><p>일정·기념일을 고르면<br>D-Day와 내용이 여기에 보입니다.</p></div>'
    };
    if (ui.mode === 'read' && ui.selectedId) {
      var x = null;
      if (ui.selectedType === 'goal') x = goalFind(ui.selectedId);
      else if (ui.selectedType === 'dday') x = ddayFind(ui.selectedId);
      else if (ui.selectedType === 'holiday') x = { id: ui.selectedId, title: KR_HOLIDAYS[ui.selectedId] || '', date: ui.selectedId.slice(5) };
      else if (ui.selectedType === 'memorial') x = findMemorial(ui.selectedId);
      else x = findSchedule(ui.selectedId);
      if (x) editorHtml = scheduleReadHtml(ui.selectedType, x);
      else { ui.mode = 'none'; hasEditor = false; editorHtml = emptyByTab[tab]; }
    } else if ((ui.mode === 'edit' || ui.mode === 'new') && ui.draft) {
      editorHtml = scheduleEditHtml(ui.draft);
    } else {
      editorHtml = emptyByTab[tab];
    }
    var tabs = SCHEDULE_TABS.map(function (t) {
      return '<button type="button" class="seg-btn' + (tab === t[0] ? ' is-active' : '') + '" data-action="schedule-tab" data-tab="' + t[0] + '">' + t[1] + '</button>';
    }).join('');
    var headActions = '';
    if (tab === 'goals') headActions = '<button type="button" class="btn btn-sm btn-primary" data-action="schedule-new" data-type="goal">+ 목표</button>';
    else if (tab === 'ddays') headActions = '<button type="button" class="btn btn-sm btn-primary" data-action="schedule-new" data-type="dday">+ 디데이</button>';
    else if (tab === 'events') headActions = '<button type="button" class="btn btn-sm btn-primary" data-action="schedule-new" data-type="schedule">+ 일정</button><button type="button" class="btn btn-sm" data-action="schedule-new" data-type="memorial">+ 기념일</button>';
    var eventFilterHtml = '';
    if (tab === 'events') {
      eventFilterHtml = '<div class="seg seg-sm seg-wrap event-filter-seg" role="group" aria-label="일정·기념일·공휴일 필터">' + EVENT_FILTERS.map(function (f) {
        return '<button type="button" class="seg-btn' + ((ui.eventFilter || 'all') === f[0] ? ' is-active' : '') + '" data-action="event-filter" data-filter="' + f[0] + '">' + f[1] + '</button>';
      }).join('') + '</div>';
    }
    var searchHtml = tab === 'plans' ? '' :
      '<div class="list-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
        '<input class="input search-input" type="search" placeholder="' + (tab === 'events' ? '일정·기념일·공휴일 검색' : (tab === 'goals' ? '목표 검색' : '디데이 검색')) + '" data-input="schedule-query" value="' + esc(ui.query) + '" aria-label="일정 검색"></div>';
    return '<section class="view view-split view-schedule">' +
      '<div class="pane pane-list">' +
        '<div class="pane-head"><h1 class="page-title">기억해줘</h1>' +
          '<div class="head-actions">' + headActions + '</div></div>' +
        '<div class="seg seg-wrap sched-sub-tabs" role="group" aria-label="일정 소메뉴">' + tabs + '</div>' +
        eventFilterHtml +
        searchHtml +
        '<div class="list-results" id="schedule-list-body" data-scroll-key="schedule-list">' + scheduleListInner() + '</div>' +
      '</div>' +
      '<div class="pane pane-editor' + (hasEditor ? ' is-open' : '') + '">' + editorHtml + '</div>' +
    '</section>';
  }
  function saveGoalDraft() {
    var ui = state.ui.schedule, dr = ui.draft;
    if (!dr) return;
    var title = str(dr.title).trim().slice(0, 80);
    if (!title) { toast('목표 이름을 적어 주세요.', 'error'); return; }
    var items = (dr.items || []).filter(function (it) { return str(it.text).trim(); }).map(function (it) { return { id: it.id || newId('gi'), text: str(it.text).trim().slice(0, 120), done: !!it.done }; });
    var payload = { title: title, category: dr.category === 'long' || dr.category === 'quarter' ? dr.category : 'year', period: str(dr.period).trim().slice(0, 40), desc: str(dr.desc), items: items, updatedAt: new Date().toISOString() };
    if (dr._new) {
      var rec = Object.assign({ id: newId('goal'), createdAt: new Date().toISOString() }, payload);
      state.data.goals.push(rec);
      ui.selectedType = 'goal'; ui.selectedId = rec.id;
    } else {
      var ex = goalFind(dr.id);
      if (!ex) { toast('원본 목표를 찾지 못했어요.', 'error'); return; }
      Object.assign(ex, payload);
      ui.selectedType = 'goal'; ui.selectedId = ex.id;
    }
    ui.draft = null; ui.mode = 'read';
    saveData(); toast('목표를 저장했어요.'); navReplace('editor'); render();
  }
  function saveDdayDraft() {
    var ui = state.ui.schedule, dr = ui.draft;
    if (!dr) return;
    var title = str(dr.title).trim().slice(0, 80);
    if (!title) { toast('디데이 이름을 적어 주세요.', 'error'); return; }
    if (!validDateStr(dr.date)) { toast('날짜를 올바르게 입력해 주세요.', 'error'); return; }
    var payload = { title: title, date: dr.date, desc: str(dr.desc) };
    if (dr._new) {
      var rec = Object.assign({ id: newId('dday'), createdAt: new Date().toISOString() }, payload);
      state.data.ddays.push(rec);
      ui.selectedType = 'dday'; ui.selectedId = rec.id;
    } else {
      var ex = ddayFind(dr.id);
      if (!ex) { toast('원본 디데이를 찾지 못했어요.', 'error'); return; }
      Object.assign(ex, payload);
      ui.selectedType = 'dday'; ui.selectedId = ex.id;
    }
    ui.draft = null; ui.mode = 'read';
    saveData(); toast('디데이를 저장했어요.'); navReplace('editor'); render();
  }
  function saveScheduleDraft() {
    var ui = state.ui.schedule, dr = ui.draft;
    if (!dr) return;
    if (dr._type === 'goal') { saveGoalDraft(); return; }
    if (dr._type === 'dday') { saveDdayDraft(); return; }
    if (!/^\d{2}-\d{2}$/.test(dr.date)) { toast('날짜를 확인해 주세요.', 'error'); return; }
    if (dr._type === 'memorial') {
      var repeatYearly = dr.repeatYearly !== false;
      var yearNum = null;
      if (!repeatYearly) {
        var yv = parseInt(dr.year, 10);
        if (!(isFinite(yv) && yv >= 1900 && yv <= 2999) || !validDateStr(yv + '-' + dr.date)) { toast('날짜를 확인해 주세요.', 'error'); return; }
        yearNum = yv;
      }
      var payloadM = { title: (dr.title || '').trim(), date: dr.date, flag: dr.flag ? 1 : 0, desc: dr.desc || '', alarm: parseInt(dr.alarm, 10) || 0, holiday: dr.holiday ? 1 : 0, section: parseInt(dr.section, 10) || 0, etc: (dr.etc || '').trim(), repeatYearly: repeatYearly, year: repeatYearly ? null : yearNum };
      if (dr._new) {
        var rm = Object.assign({ id: newId('memorial'), legacyId: null }, payloadM);
        state.data.memorials.push(rm);
        ui.selectedType = 'memorial'; ui.selectedId = rm.id;
      } else {
        var em = findMemorial(dr.id);
        if (!em) { toast('원본 기념일을 찾지 못했어요.', 'error'); return; }
        Object.assign(em, payloadM);
      }
    } else {
      var sYear = null;
      var syv = parseInt(dr.year, 10);
      if (isFinite(syv) && syv >= 1900 && syv <= 2999) sYear = syv;
      if (sYear == null) sYear = parseInt(todayISO().slice(0, 4), 10);
      var payloadS = { date: dr.date, year: sYear, title: (dr.title || '').trim(), flag: parseInt(dr.flag, 10) || 0, section: (dr.section || '').trim(), content: dr.content || '' };
      if (dr._new) {
        var rs = Object.assign({ id: newId('schedule'), legacyId: null }, payloadS);
        state.data.schedules.push(rs);
        ui.selectedType = 'schedule'; ui.selectedId = rs.id;
      } else {
        var es = findSchedule(dr.id);
        if (!es) { toast('원본 일정을 찾지 못했어요.', 'error'); return; }
        Object.assign(es, payloadS);
      }
    }
    ui.draft = null; ui.mode = 'read';
    saveData(); toast('저장했어요.'); navReplace('editor'); render();
  }
  function deleteGoalCurrent() {
    var ui = state.ui.schedule;
    var g = goalFind(ui.selectedId);
    if (!g) return;
    confirmDialog('목표 삭제', '이 목표를 삭제할까요? 되돌릴 수 없습니다.', '삭제', true).then(function (ok) {
      if (!ok) return;
      state.data.goals = state.data.goals.filter(function (x) { return x.id !== g.id; });
      ui.selectedId = null; ui.selectedType = null; ui.mode = 'none'; ui.draft = null;
      saveData(); toast('목표를 삭제했어요.'); navReplace('view'); render();
    });
  }
  function deleteDdayCurrent() {
    var ui = state.ui.schedule;
    var x = ddayFind(ui.selectedId);
    if (!x) return;
    confirmDialog('디데이 삭제', '이 디데이를 삭제할까요? 되돌릴 수 없습니다.', '삭제', true).then(function (ok) {
      if (!ok) return;
      state.data.ddays = state.data.ddays.filter(function (d) { return d.id !== x.id; });
      ui.selectedId = null; ui.selectedType = null; ui.mode = 'none'; ui.draft = null;
      saveData(); toast('디데이를 삭제했어요.'); navReplace('view'); render();
    });
  }
  function deleteScheduleCurrent() {
    var ui = state.ui.schedule;
    if (!ui.selectedId) return;
    if (ui.selectedType === 'goal') { deleteGoalCurrent(); return; }
    if (ui.selectedType === 'dday') { deleteDdayCurrent(); return; }
    if (ui.selectedType === 'holiday') { toast('내장 공휴일은 삭제할 수 없어요.'); return; }
    var isMem = ui.selectedType === 'memorial';
    confirmDialog(isMem ? '기념일 삭제' : '일정 삭제', '이 항목을 삭제할까요? 되돌릴 수 없습니다.', '삭제', true).then(function (ok) {
      if (!ok) return;
      if (isMem) state.data.memorials = state.data.memorials.filter(function (x) { return x.id !== ui.selectedId; });
      else state.data.schedules = state.data.schedules.filter(function (x) { return x.id !== ui.selectedId; });
      ui.selectedId = null; ui.selectedType = null; ui.mode = 'none'; ui.draft = null;
      saveData(); toast('삭제했어요.'); navReplace('view'); render();
    });
  }
  /* ---------- 월계획 동작 ---------- */
  function planAdd(text) {
    var month = planMonthCur();
    var t = str(text).trim().slice(0, 120);
    if (!t) { toast('할 일을 적어 주세요.', 'error'); return null; }
    var rec = { id: newId('plan'), month: month, text: t, done: false, carriedFrom: '', createdAt: new Date().toISOString() };
    if (!state.data.monthlyPlans) state.data.monthlyPlans = [];
    state.data.monthlyPlans.push(rec);
    saveData();
    return rec;
  }
  function planToggle(id) {
    var p = planFind(id);
    if (!p) return false;
    p.done = !p.done;
    saveData();
    return true;
  }
  function planRename(id, text) {
    var p = planFind(id);
    var t = str(text).trim().slice(0, 120);
    if (!p || !t) return false;
    p.text = t;
    saveData();
    return true;
  }
  function planDelete(id) {
    state.data.monthlyPlans = (state.data.monthlyPlans || []).filter(function (p) { return p.id !== id; });
    saveData();
  }
  /* 지난 달 미완료 항목을 이번 달로 이월 (중복 제외, carriedFrom 기록) */
  function planCarryOver() {
    var month = planMonthCur();
    var prev = prevMonthOf(month);
    var cand = carryCandidates(month);
    if (!cand.length) { toast('지난 달(' + prev + ')에 이월할 미완료 항목이 없어요.'); return 0; }
    cand.forEach(function (p) {
      state.data.monthlyPlans.push({ id: newId('plan'), month: month, text: p.text, done: false, carriedFrom: prev, createdAt: new Date().toISOString() });
    });
    saveData();
    toast('지난 달(' + prev + ') 미완료 ' + cand.length + '개를 ' + month + '로 이월했어요.');
    return cand.length;
  }
  /* 히스토리 스택이 없을 때의 닫기 동작 */
  function doEssayCloseDirect() {
    var eu2 = state.ui.essay;
    if (eu2.mode === 'edit' && eu2.draft && !eu2.draft._new) { eu2.mode = 'read'; eu2.draft = null; }
    else { eu2.mode = 'none'; eu2.draft = null; eu2.selectedType = null; eu2.selectedId = null; }
    render();
  }
  function doScheduleCloseDirect() {
    var su2 = state.ui.schedule;
    if (su2.mode === 'edit' && su2.draft && !su2.draft._new) { su2.mode = 'read'; su2.draft = null; }
    else { su2.mode = 'none'; su2.draft = null; }
    render();
  }

  /* ---------------------------------------------------------------------
   * 17. 더보기 (모바일)
   * ------------------------------------------------------------------- */
  function renderMore() {
    var d = state.data;
    var s = state.settings;
    return '<section class="view view-more view-scroll"><div class="more-wrap">' +
      '<h1 class="page-title">더보기</h1>' +
      (d.sample ? '<div class="banner banner-sample">지금은 <strong>샘플 데이터</strong>를 보고 있어요. 실제 일기는 설정 › 데이터에서 withme_data.json을 가져오세요.</div>' : '') +
      '<div class="more-grid">' +
        '<button type="button" class="more-card" data-action="nav" data-view="settings"><span class="more-ico">⚙️</span><span class="more-txt"><strong>설정 · 동기화</strong><small>글씨체·크기, 메모 3칸 이름, 최신 공휴일 표시, 일기쓰기 알림, 앱 잠금, 암호화 백업, Google Drive</small></span><span class="more-arrow">›</span></button>' +
        '<button type="button" class="more-card" data-action="nav" data-view="legacy"><span class="more-ico">🗂️</span><span class="more-txt"><strong>원래 위드미 기록</strong><small>옛 설정·검색어·표 구조 보기</small></span><span class="more-arrow">›</span></button>' +
        '<button type="button" class="more-card" data-action="write-today"><span class="more-ico">✏️</span><span class="more-txt"><strong>오늘 일기 쓰기</strong><small>' + esc(fmtKoDate(todayISO())) + '</small></span><span class="more-arrow">›</span></button>' +
      '</div>' +
      '<div class="card quick-status">' +
        '<div class="status-line"><span>글씨체</span><strong>' + esc(FONT_LABELS[s.fontFamily] || '고딕') + ' · ' + (parseInt(s.fontSize, 10) || 16) + 'px</strong></div>' +
        '<div class="status-line"><span>일기쓰기 알림</span><strong>' + (s.remindEnabled ? ('매일 ' + esc(s.remindTime)) : '꺼짐') + '</strong></div>' +
        '<div class="status-line"><span>앱 잠금</span><strong>' + (s.lockEnabled ? '켜짐' : '꺼짐') + '</strong></div>' +
        '<div class="status-line"><span>최신 공휴일 표시</span><strong>' + ((s.showHolidays !== false) ? '켜짐 · 2025~2028 대체공휴일 포함' : '꺼짐') + '</strong></div>' +
        '<div class="status-line"><span>일기 메모 3칸</span><strong>' + esc(areaLabels().join(' · ')) + '</strong></div>' +
        '<div class="status-line"><span>Google Drive</span><strong>' + (s.gdriveLastSyncAt ? '동기화됨' : '연결 안 됨') + '</strong></div>' +
      '</div>' +
      '<p class="note">일기 데이터는 이 브라우저(IndexedDB)에만 저장되며, Google Drive를 연결했을 때만 본인 드라이브의 withme_data.json으로 올라갑니다.</p>' +
      '</div></section>';
  }

  /* ---------------------------------------------------------------------
   * 18. 설정 · 동기화
   * ------------------------------------------------------------------- */
  /* ---------------------------------------------------------------------
   * 17-b. v1.3.8 설정 › 업데이트 내역 (버전별 변경 사항 · 최신순 · v1.3.9에서 최신 항목 추가)
   * ------------------------------------------------------------------- */
  var APP_CHANGELOG = [
    { version: '1.3.14', date: '2027-01-02', title: '달력 · 에디터 · 홈 대개편 — 바텀시트 · 명언/자유 카드 · 편집 툴바', items: [
      '월간 달력이 아래 탭바까지 꽉 차게 커졌고, 날짜를 누르면 그 날의 일기가 바텀시트로 열려요(✕·빈 곳·아래로 내리기로 닫기, 안에 "+ 이 날 쓰기").',
      '달력 위의 쓰기 버튼을 없애고 오른쪽 아래 + 버튼만 남겼어요. + 버튼은 항상 새 일기 쓰기로 열립니다.',
      '주간 달력 칸이 더 커지고(월 150px · 화~일 135px) 일기가 많은 날은 칸이 더 높아져요. 한 날짜에 글이 여러 개면 1~2줄씩 공평하게 나누고 +N건으로 표시해요.',
      '주간 달력 좌우 스와이프가 안 되던 원인을 고쳤어요(touch-action: pan-y·가로 드래그 직접 처리).',
      '작은 달력 날짜 팝업도 좌우로 밀어 달을 넘기고, 일요일·공휴일은 빨간 날로 표시해요.',
      '달력·목록 상단에 ‹ › 화살표를 달력 버튼 오른쪽에 나란히 두고, 목록도 좌우 스와이프로 월/연도를 넘겨요. 상단에 "2027년 1월" 같은 기간을 크게 표시해요.',
      '목록에서 날짜를 고르면 그 날짜 일기로 부드럽게 스크롤하고 잠깐 강조해요.',
      '상단 헤더를 46px로 줄이고 달력 툴바 여백을 줄였어요(.seg-btn 크기는 그대로).',
      '쓰기 화면 아래 툴바 아이콘을 예전의 작은 크기로 되돌리고 글씨 크기 A-/A+ 방식을 유지해요. 글 오른쪽 여백을 줄여 글창을 더 넓혔어요.',
      '일기 쓰기 중 뒤로가기·앱 종료 → 자동 임시저장! 홈·일기의 [이어서 쓰기] 배너로 복구하고 [버리기]로 지울 수 있어요.',
      '일기 보기 화면 본문을 두 번 톡 치면 바로 수정 모드로 들어가요(사진·버튼은 제외).',
      '글 안 사진을 길게 눌러(또는 ⋮⋮ 손잡이를 잡고) 문단 사이로 끌어 옮길 수 있어요.',
      '네이버 블로그풍 인용구 블록(가운데 큰 따옴표 “ 내용을 입력하세요. ”)을 추가했어요.',
      '코드·들여쓰기·내어쓰기 버튼을 지우고, 글자색은 A 밑줄·배경색은 형광펜 아이콘으로 바꿨어요.',
      '툴바를 ＋ 팝업 대신 한 줄 전환형(기본 → 서식 → 편집)으로 바꿨어요. 편집 모드에는 모두 선택 A·잘라내기 X·복사 C·붙여넣기 V·▲▼◀▶·최상단·최하단이 들어 있어요.',
      '최근 본 기록 🕘 버튼으로 최근 5개 일기·메모를 바로 오가요. 쓰기 중이면 초안을 자동 임시저장해요.',
      '홈의 다시 꺼낸 하루을 "다시 꺼낸 하루"로 이름을 바꿨고, 다시 꺼낸 하루에서 연 일기는 뒤로가기 → 홈으로 돌아와요.',
      '홈에 오늘의 명언(기본 문구 내장)과 자유 카드 2개(책 속 문장 등)를 추가했어요. 카드 오른쪽 위 ✎ 또는 설정 › 홈 화면 구성에서 추가·수정·삭제·제목 변경·랜덤 보기가 돼요.',
      '설정 › 홈 화면 구성에서 ▲▼로 카드 순서를 바꾸고 카드별 표시를 켜고 끌 수 있어요. 디데이는 내 디데이와 일정·기념일·공휴일을 나눠 먼저 보여 줘요.',
      '사진 탭에 전체 사진·연도별 보기를 추가했어요(썸네일 지연 로딩 · 연도별 접기).',
      '전체 검색에 실제 저장된 태그·기분 칩(개수순)과 사진/녹음/위치/종류/연도 필터를 추가했어요.',
      '하단 탭을 다시 누르면 홈은 맨 위로, 일기는 목록↔사진, 달력은 월간↔주간, 일정은 분류 순환, 메모는 폴더 순환으로 바뀌어요.',
      '뒤로가기는 어느 탭에서든 홈으로 가고, 홈 도착 후 2초 동안은 실수 뒤로가기를 무시해요. 그 뒤 한 번 더 누르면 종료 안내(화면 위) → 2초 안에 한 번 더 누르면 종료.',
      '뒤로 나올 때 보던 스크롤 위치를 그대로 복원하고, 스크롤이 길면 작은 ↑ 맨 위로 버튼이 나타나요.',
      '설정의 모든 옵션을 목록 행 → 하위 화면 구조로 정리했어요.'
    ] },
    { version: '1.3.13', date: '2026-12-31', title: 'UX 8종 개편 — 글씨체 · 설정 메뉴 · 달력 · 사진', items: [
      '글씨체 4종을 실제 이름(노토 산스·고운돋움·나눔명조·개구체)으로 바꿨습니다.',
      '고른 글씨체는 일기·수필·메모·편지의 제목과 본문에만 적용되고, 앱 화면은 기본 고딕으로 유지됩니다.',
      '설정 순서를 시작 화면 → 화면 테마 → 글씨체·글씨 크기로 바꿨습니다.',
      '데이터 가져오기·내보내기 / Google Drive 동기화 / PDF 내보내기를 한 목록으로 묶어 눌러서 들어가게 했습니다.',
      '업데이트 내역과 앱 설치 안내의 버전 설명을 짧은 한 줄 목록으로 정리했습니다.',
      '주간 달력 스와이프를 손가락을 따라 실시간으로 움직이게 고쳤습니다.',
      '주간 달력에서 일기가 1개면 월 4줄·화~일 3줄, 2개면 각 2줄, 3개 이상이면 각 1줄로 본문을 줄입니다.',
      '월간 달력에서 날짜를 누르면 아래 목록에 본문 미리보기·태그·사진 표시가 함께 나옵니다.',
      '월간 달력에서 일기가 2개 이상인 날은 개수 배지(2, 3…)로 구분됩니다.',
      '월간 달력 날짜 칸의 제목 글자 수를 늘렸습니다(1개면 3줄까지).',
      '뒤로가기를 누를 때 앱이 바로 닫히지 않고 「한 번 더 누르면 종료됩니다.」 안내가 뜨도록 가드를 보강했습니다.',
      '글쓰기 토스트를 키보드 위쪽에 띄워 잘 보이게 했습니다.',
      '쓰기 화면 하단 툴바를 아이콘만으로 정리하고 글씨 크기(A-·A+) 버튼을 되살렸습니다.',
      '사진·카메라로 고른 사진이 커서 위치에 블로그형 사진 블록으로 바로 들어가고, 그 아래에 이어 쓸 빈 줄이 생깁니다.',
      '설정 › 업데이트 내역에 v1.3.13을 추가했습니다(v1.3.13~v1.0.0).'
    ] },
    { version: '1.3.12', date: '2026-12-31', title: 'UX 패치 — 시작 화면 · 자동 PIN · 웹폰트 · 기간 PDF', items: [
      '설정에서 시작 화면(홈·일기·달력·일정·메모)을 고를 수 있습니다.',
      'PIN은 정해진 자리(4~6자리)까지 넣으면 확인 버튼 없이 바로 열립니다.',
      '뒤로가기는 지나온 화면을 되감지 않고 상위 화면으로 바로 올라갑니다.',
      '글씨체 4종에 무료 한글 웹폰트를 연결했습니다.',
      '일기쓰기 알림의 상태바 아이콘(badge)을 추가했습니다.',
      'PDF 내보내기에 올해·기간 직접 지정을 넣었습니다.',
      '앱 설치 안내의 헌정 문구 한 줄을 지웠습니다.',
      '모바일 일기 보기·쓰기 화면의 좌우 여백을 줄였습니다.',
      '쓰기 툴바와 위 바 사이의 빈 공백을 없앴습니다.',
      '서식 툴바를 두 줄로 재배치하고 버튼 이름 토스트를 넣었습니다.',
      '일기 목록 태그는 1개만 보여 주고 나머지는 +N으로 표시합니다.',
      '다시 꺼낸 하루에 사진 썸네일을, Drive 동기화에 마지막 동기화 요약을 넣었습니다.'
    ] },
    { version: '1.3.11', date: '2026-12-31', title: '주간 달력 좌우 스와이프', items: [
      '주간 달력도 좌우로 밀어 이전 주·다음 주로 넘길 수 있습니다.',
      '주간 달력의 꽉 채우기와 세로 스크롤은 그대로입니다.'
    ] },
    { version: '1.3.10', date: '2026-12-31', title: '주간 달력 꽉 채우기 · 직접 끄는 스크롤바', items: [
      '주간 달력이 화면 아래까지 꽉 차게 늘어났습니다.',
      '보기·쓰기 화면 오른쪽에 직접 잡고 끄는 스크롤바를 넣었습니다.',
      '스크롤할 내용이 없으면 스크롤바는 숨겨집니다.'
    ] },
    { version: '1.3.9', date: '2026-12-31', title: '뒤로가기 토스트 종료', items: [
      '메인 화면에서 뒤로가기를 누르면 종료 안내 토스트가 뜨고, 2초 안에 한 번 더 누르면 종료됩니다.',
      '종료 확인 팝업을 없앴습니다.',
      '모달·작은 달력·사진 보기·검색이 열려 있으면 그것부터 닫습니다.'
    ] },
    { version: '1.3.8', date: '2026-12-31', title: '날짜 입력 · 작은 달력 팝업 · 업데이트 내역', items: [
      '날짜 입력을 YYYY-MM-DD 한 줄로 통일하고 작은 달력 팝업을 넣었습니다.',
      '일정·기념일 날짜를 년-월-일 한 줄로 바꿨습니다(옛 MM-DD 일정도 호환).',
      '설정 › 업데이트 내역에서 버전별 변경 사항을 볼 수 있습니다.'
    ] },
    { version: '1.3.7', date: '2026-12-29', title: '주간 달력 높이 확대 · 기념일 매년 반복', items: [
      '주간 달력 세로 높이를 늘렸습니다(월 116px · 화~일 104px).',
      '기념일마다 매년 반복을 켜고 끌 수 있습니다.',
      '일정·기념일 화면의 군더더기를 숨겼습니다(데이터는 보존).'
    ] },
    { version: '1.3.6', date: '2026-12-29', title: '주간 달력 컴팩트 · 메모 폴더 중심', items: [
      '주간 달력을 월요일 전체 폭 + 화~일 2×3으로 줄였습니다.',
      '공휴일의 휴 접두어와 예전 구분을 숨겼습니다.',
      '메모 종류 선택을 폴더로 통합했습니다.'
    ] },
    { version: '1.3.5', date: '2026-12-29', title: '달력 월간 + 쓰기 버튼', items: [
      '월간 달력 아래 일기 쓰기 버튼을 + 쓰기로 줄였습니다.'
    ] },
    { version: '1.3.4', date: '2026-12-29', title: '홈 정리 · 다크 테마 대비', items: [
      '홈의 최근 일기·지난번 카드를 지우고 다시 꺼낸 하루을 한 줄로 정리했습니다.',
      '달력 공휴일의 휴 배지를 없앴습니다.',
      '다크 테마에서 안 보이던 글자를 고쳤습니다.'
    ] },
    { version: '1.3.3', date: '2026-12-29', title: '메모 글쓰기 버튼 통합', items: [
      '메모 목록의 + 수필·+ 메모·+ 편지 버튼을 + 글쓰기 하나로 합쳤습니다.',
      '모바일은 가로 폴더 칩, 데스크톱은 3단을 유지합니다.'
    ] },
    { version: '1.3.2', date: '2026-12-29', title: 'UI 정리', items: [
      '일기 목록의 이모티콘 태그를 지우고 제목·본문을 키웠습니다.',
      '쓰기 화면의 날씨·기상·취침을 한 줄로, 기분은 접이식으로 정리했습니다.',
      '리치 툴바를 기본 줄 + ＋ 더 보기 줄로 나눴습니다.',
      '달력의 이전/다음 버튼을 지우고 주간 월요일을 크게 했습니다.',
      '메모 스크롤을 고치고 모바일 가로 폴더 칩을 넣었습니다.'
    ] },
    { version: '1.3.1', date: '2026-12-27', title: '디데이 박스 · 다크 테마 · 서식 도구', items: [
      '홈 디데이 박스, 주간 2×3+1, 월간 칸 확대를 넣었습니다.',
      '다크(검정) 테마와 빠른 토글을 넣었습니다.',
      '블로그형 사진 블록(캡션·삭제)과 Aa 접이식 툴바를 넣었습니다.',
      '코드·인용구·들여쓰기·링크 도구를 추가했습니다.'
    ] },
    { version: '1.3.0', date: '2026-12-27', title: '5탭 개편 · 리치 에디터 · 일정', items: [
      '5탭(홈·일기·달력·일정·메모) + ⚙️ 설정으로 개편했습니다.',
      '일정 탭에 목표·월계획·디데이·일정·기념일을 넣었습니다.',
      '리치 에디터, 사진 탭, 기분 통계, PDF 내보내기를 넣었습니다.',
      '메모 미분류 폴더와 독립 스크롤을 넣었습니다.'
    ] },
    { version: '1.2.0', date: '2026-12-26', title: '암호화 백업 · 사진 탭 · 뒤로가기', items: [
      '비밀번호 암호화 백업/복원(PBKDF2 + AES-256-GCM)을 넣었습니다.',
      '잡아서 끄는 스크롤바와 뒤로가기 스택을 넣었습니다.',
      '사진 첨부·사진 탭(격자/크게 보기·용량 표시)을 넣었습니다.',
      '블루투스 키보드 스크롤과 메모 폴더를 넣었습니다.'
    ] },
    { version: '1.1.0', date: '2026-12-25', title: '일기 탭 · 공휴일 · 기분 달력', items: [
      '일기 탭 목록과 기간 필터 8종, 연도·월 선택을 넣었습니다.',
      '편지를 메모 폴더로 합치고 접이식 폴더 레일을 넣었습니다.',
      '날씨·기분 이모티콘·기상/취침·메모 3칸·오늘은을 넣었습니다.',
      '제목/기분 달력, 주간·넓은 달력, 2025~2028 공휴일을 넣었습니다.',
      '설정에 글씨체·글씨 크기를 넣었습니다.'
    ] },
    { version: '1.0.0', date: '2026-12-22', title: '첫 전달 — 위드미일기장 PWA + .mdw 변환기', items: [
      '.mdw 백업을 withme_data.json으로 바꾸는 변환기와 PWA 일기장을 처음 전달했습니다.',
      '일기·일정·기념일·수필·편지·설정 복원과 달력 제목 표시를 넣었습니다.',
      '사진·배경, Drive 동기화, 잠금, 알림, 글씨체·크기를 넣었습니다.'
    ] }
  ];
  function changelogHtml() {
    return '<div class="changelog-list">' + APP_CHANGELOG.map(function (ver) {
      return '<details class="changelog-item"' + (ver.version === APP_VERSION ? ' open' : '') + '>' +
        '<summary class="changelog-sum"><strong class="changelog-ver">v' + esc(ver.version) + '</strong>' +
          '<span class="changelog-title">' + esc(ver.title) + '</span>' +
          '<span class="changelog-date">' + esc(ver.date) + '</span></summary>' +
        '<ul class="changelog-items">' + ver.items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('') + '</ul>' +
      '</details>';
    }).join('') + '</div>';
  }
  function openChangelog() {
    openModal({
      title: '업데이트 내역 · 현재 v' + APP_VERSION,
      wide: true,
      body: changelogHtml(),
      buttons: [{ label: '닫기', value: 'close', kind: 'primary' }]
    });
  }
  /* ---- v1.3.14: 설정 목록형 개편 — 모든 옵션을 눌러서 들어가는 하위 화면으로 정리 ---- */
  var SETTINGS_SECTIONS = {
    home: '홈 화면 구성', theme: '화면 테마', start: '시작 화면 (첫 화면)', font: '글씨체 · 글씨 크기',
    data: '데이터 가져오기 · 내보내기', drive: 'Google Drive 동기화', pdf: 'PDF 내보내기',
    areas: '일기 메모 3칸 이름', holidays: '대한민국 최신 공휴일', remind: '일기쓰기 알림', lock: '앱 잠금',
    changelog: '업데이트 내역', about: '앱 설치 · 안내'
  };
  function settingsSectionValue() {
    var sec = state.ui && state.ui.settingsSection;
    return (sec && SETTINGS_SECTIONS[sec]) ? sec : '';
  }
  function settingsRowHtml(section, ico, title, sub) {
    return '<button type="button" class="settings-menu-row" id="set-' + section + '" data-action="settings-section" data-section="' + section + '">' +
      '<span class="settings-menu-ico" aria-hidden="true">' + ico + '</span>' +
      '<span class="settings-menu-txt"><strong>' + title + '</strong><small>' + esc(sub || '') + '</small></span>' +
      '<span class="settings-menu-arrow" aria-hidden="true">›</span></button>';
  }
  function settingsGroupHtml(id, title, rowsHtml) {
    return '<section class="card setting-card settings-group" id="' + id + '">' +
      '<div class="card-head"><h2>' + title + '</h2><span class="pane-sub">눌러서 들어가기</span></div>' +
      '<div class="settings-menu" role="group" aria-label="' + title + '">' + rowsHtml + '</div>' +
    '</section>';
  }
  function settingsDataMenuHtml() {
    var d = state.data;
    var dataSub = '일기 ' + d.diaries.length + '편 · 수필·메모·편지 ' + (d.essays.length + d.letters.length) + '편 · 마지막 저장 ' + fmtDateTime(d.updatedAt);
    var driveSub = driveSyncSummaryText();
    var pdfSub = '전체 · 올해 · 이번 달 · 기간 직접 지정 → 브라우저 인쇄/PDF 저장';
    return '<section class="card setting-card" id="set-data-menu">' +
      '<div class="card-head"><h2>데이터 · 동기화 · PDF</h2><span class="pane-sub">목록을 눌러 들어가기</span></div>' +
      '<div class="settings-menu" role="group" aria-label="데이터 관리 메뉴">' +
        settingsRowHtml('data', '💾', '데이터 가져오기 · 내보내기', dataSub) +
        settingsRowHtml('drive', '☁️', 'Google Drive 동기화', driveSub) +
        settingsRowHtml('pdf', '🖨️', 'PDF 내보내기', pdfSub) +
      '</div>' +
    '</section>';
  }
  function settingsHomeCardHtml() {
    var lay = homeLayout();
    var rows = lay.order.map(function (id, idx) {
      var vis = !lay.hidden[id];
      return '<li class="home-layout-row' + (vis ? '' : ' is-hidden') + '">' +
        '<span class="hl-order">' + (idx + 1) + '</span>' +
        '<span class="hl-name">' + esc(homeCardTitle(id)) + '</span>' +
        '<span class="hl-actions">' +
          '<button type="button" class="hc-btn" data-action="home-card-move" data-card="' + esc(id) + '" data-dir="up" aria-label="위로 옮기기" title="위로"' + (idx === 0 ? ' disabled' : '') + '>▲</button>' +
          '<button type="button" class="hc-btn" data-action="home-card-move" data-card="' + esc(id) + '" data-dir="down" aria-label="아래로 옮기기" title="아래로"' + (idx === lay.order.length - 1 ? ' disabled' : '') + '>▼</button>' +
          '<button type="button" class="hc-btn hl-eye' + (vis ? ' is-on' : '') + '" data-action="home-card-visible-toggle" data-card="' + esc(id) + '" aria-pressed="' + (vis ? 'true' : 'false') + '" title="홈에 표시/숨김">' + (vis ? '표시 중' : '숨김') + '</button>' +
        '</span></li>';
    }).join('');
    var qn = homeQuotes().length;
    var f1 = homeFreeCard('free1') || { items: [] }, f2 = homeFreeCard('free2') || { items: [] };
    return '<section class="card setting-card" id="set-home">' +
      '<div class="card-head"><h2>홈 카드 순서 · 표시</h2><span class="pane-sub">▲▼로 순서 바꾸기</span></div>' +
      '<p class="hint">홈 화면에 보이는 카드의 순서와 표시 여부를 정해요. 기본 순서: 오늘의 명언 → 자유 카드 1·2 → 다시 꺼낸 하루 → 디데이 → 오늘의 일정·기념일·공휴일 → 이번 달 계획·진행 중 목표.</p>' +
      '<ol class="home-layout-list" id="home-layout-list">' + rows + '</ol>' +
      '<div class="card-head home-manage-head"><h2>명언 · 자유 카드 관리</h2><span class="pane-sub">홈에서 숨겨도 여기서 관리</span></div>' +
      '<div class="settings-menu" role="group" aria-label="명언 자유 카드 관리">' +
        '<button type="button" class="settings-menu-row" data-action="home-card-edit" data-type="quotes"><span class="settings-menu-ico" aria-hidden="true">💬</span><span class="settings-menu-txt"><strong>오늘의 명언</strong><small>' + qn + '개 · 추가·수정·삭제·기본 명언 복원</small></span><span class="settings-menu-arrow" aria-hidden="true">✎</span></button>' +
        '<button type="button" class="settings-menu-row" data-action="home-card-edit" data-type="free1"><span class="settings-menu-ico" aria-hidden="true">📖</span><span class="settings-menu-txt"><strong>' + esc((homeFreeCard('free1') || {}).title || '책 속 문장 1') + '</strong><small>자유 카드 1 · 문장 ' + f1.items.length + '개 · 제목·문장 추가·수정·삭제</small></span><span class="settings-menu-arrow" aria-hidden="true">✎</span></button>' +
        '<button type="button" class="settings-menu-row" data-action="home-card-edit" data-type="free2"><span class="settings-menu-ico" aria-hidden="true">📖</span><span class="settings-menu-txt"><strong>' + esc((homeFreeCard('free2') || {}).title || '책 속 문장 2') + '</strong><small>자유 카드 2 · 문장 ' + f2.items.length + '개 · 제목·문장 추가·수정·삭제</small></span><span class="settings-menu-arrow" aria-hidden="true">✎</span></button>' +
      '</div>' +
    '</section>';
  }
  function settingsStartCardHtml() {
    return '<section class="card setting-card" id="set-start">' +
      '<div class="card-head"><h2>시작 화면 (첫 화면)</h2><span class="pane-sub">지금: ' + esc(startTabLabel(startTabValue())) + '</span></div>' +
      '<p class="hint">앱을 처음 열거나 새로고침할 때 이 화면부터 열려요. (기본값: 홈)</p>' +
      '<div class="theme-options start-tab-options" role="group" aria-label="시작 화면 선택">' +
        START_TABS.map(function (stt) {
          var on = startTabValue() === stt[0];
          return '<button type="button" class="theme-option' + (on ? ' is-active' : '') + '" data-action="start-tab-set" data-tab="' + stt[0] + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(stt[1]) + '</button>';
        }).join('') +
      '</div>' +
    '</section>';
  }
  function settingsThemeCardHtml() {
    return '<section class="card setting-card" id="set-theme">' +
      '<div class="card-head"><h2>화면 테마</h2><span class="pane-sub">' + (currentTheme() === 'dark' ? '다크(검정)' : '라이트(종이색)') + '</span></div>' +
      '<p class="hint">라이트는 기존의 따뜻한 종이색, 다크는 검정 배경에 흰 글씨로 눈이 편해요. 달력의 일정·기념일·공휴일 막대 바도 다크에서 또렷하게 보여요.</p>' +
      '<div class="theme-options" role="group" aria-label="화면 테마">' +
        '<button type="button" class="theme-option' + (currentTheme() === 'light' ? ' is-active' : '') + '" data-action="theme-set" data-theme="light">☀️ 라이트 (종이색)</button>' +
        '<button type="button" class="theme-option' + (currentTheme() === 'dark' ? ' is-active' : '') + '" data-action="theme-set" data-theme="dark">🌙 다크 (검정)</button>' +
      '</div>' +
      '<p class="hint">빠른 토글: 오른쪽 위 🌙/☀️ 버튼(또는 데스크톱 왼쪽 메뉴 아래 테마 버튼)을 눌러도 바로 바뀌어요.</p>' +
    '</section>';
  }
  function settingsFontCardHtml() {
    var s = state.settings;
    var fontOpts = Object.keys(FONT_STACKS).map(function (k) {
      return '<button type="button" class="font-option' + (s.fontFamily === k ? ' is-active' : '') + '" data-action="font-preset" data-font="' + k + '" style="font-family:' + FONT_STACKS[k].replace(/"/g, '&quot;') + '">' +
        '<span class="font-option-name">' + FONT_LABELS[k] + '</span>' +
        '<span class="font-option-sample">가나다 Aa 일기</span></button>';
    }).join('');
    var size = parseInt(s.fontSize, 10) || 16;
    var sizePresets = [['작게', 14], ['보통', 16], ['크게', 19], ['아주 크게', 22]].map(function (p) {
      return '<button type="button" class="btn btn-sm' + (size === p[1] ? ' btn-primary' : '') + '" data-action="font-size-preset" data-size="' + p[1] + '">' + p[0] + ' <small>' + p[1] + 'px</small></button>';
    }).join('');
    return '<section class="card setting-card" id="set-font">' +
      '<div class="card-head"><h2>글씨체 · 글씨 크기</h2><span class="pane-sub">무료 한글 웹폰트 4종</span></div>' +
      '<p class="hint">고른 글씨체는 <strong>일기·수필·메모·편지의 제목과 본문에만</strong> 적용돼요. 앱 화면(버튼·탭·설정)은 기본 고딕으로 유지돼요. 웹폰트(온라인에서 1회 캐시) · 오프라인일 때는 기기 글꼴.</p>' +
      '<div class="font-options">' + fontOpts + '</div>' +
      '<div class="range-row">' +
        '<label for="font-size-range">글씨 크기</label>' +
        '<input id="font-size-range" type="range" min="13" max="24" step="1" data-input="font-size" value="' + size + '" aria-label="글씨 크기">' +
        '<span class="range-value" id="font-size-value">' + size + 'px</span>' +
      '</div>' +
      '<div class="size-presets">' + sizePresets + '</div>' +
      '<div class="font-preview" aria-label="미리보기">오늘 하루를 기록해 볼까요? 가나다라마바사 아자차카타파하</div>' +
    '</section>';
  }
  function settingsAreasCardHtml() {
    return '<section class="card setting-card" id="set-areas">' +
      '<div class="card-head"><h2>일기 메모 3칸 이름</h2><span class="pane-sub">area_c0 · area_c1 · area_c2</span></div>' +
      '<p class="hint">일기 쓰기 화면 아래 3칸의 이름을 바꿔요. 바꾸면 바로 저장되고 읽기 화면에도 적용돼요. (기본값: 잊지말아요 · 참잘했어요 · 왜그랬을까)</p>' +
      '<div class="form-row three area-setting-row">' +
        '<label class="field"><span>1번 칸</span><input class="input" type="text" maxlength="24" data-change="area-label-setting" data-idx="0" value="' + esc(areaLabels()[0]) + '" placeholder="잊지말아요"></label>' +
        '<label class="field"><span>2번 칸</span><input class="input" type="text" maxlength="24" data-change="area-label-setting" data-idx="1" value="' + esc(areaLabels()[1]) + '" placeholder="참잘했어요"></label>' +
        '<label class="field"><span>3번 칸</span><input class="input" type="text" maxlength="24" data-change="area-label-setting" data-idx="2" value="' + esc(areaLabels()[2]) + '" placeholder="왜그랬을까"></label>' +
      '</div>' +
      '<div class="btn-row"><button type="button" class="btn btn-sm" data-action="reset-area-labels">기본 이름(잊지말아요 · 참잘했어요 · 왜그랬을까)으로 되돌리기</button></div>' +
    '</section>';
  }
  function settingsHolidaysCardHtml() {
    var s = state.settings;
    return '<section class="card setting-card" id="set-holidays">' +
      '<div class="card-head"><h2>대한민국 최신 공휴일</h2><span class="pane-sub">2025~2028 · 대체공휴일 포함</span></div>' +
      '<div class="toggle-row">' +
        '<label class="switch"><input type="checkbox" data-change="holidays-toggle"' + (s.showHolidays !== false ? ' checked' : '') + '><span class="switch-ui"></span><span class="switch-label">대한민국 최신 공휴일 표시 (달력 · 이달의 기념일 · 오늘은)</span></label>' +
      '</div>' +
      '<p class="hint">관공서의 공휴일에 관한 규정(대통령령 제36290호, 2026-04-30 개정 · 2026-05-01 시행)과 한국천문연구원 월력요항을 기준으로 정리했어요. 2026년부터 <strong>노동절(5월 1일)</strong>과 <strong>제헌절(7월 17일)</strong>이 공휴일로 새로 들어갔고, 두 날 모두 대체공휴일 대상이에요. · 내장 데이터 확인일 ' + KR_HOLIDAYS_UPDATED + '</p>' +
      '<details class="help"><summary>내장 공휴일 목록 보기 (2025~2028년)</summary><div class="holiday-years">' + holidaysByYearHtml() + '</div>' +
        '<p class="hint">임시공휴일·선거일은 정부 공고에 따라 새로 생길 수 있어 앱을 업데이트할 때 다시 채워 넣어요. 예전 위드미 백업의 개인 기념일·일정은 지우거나 덮어쓰지 않고 그대로 두며, 같은 날 같은 이름(예: 성탄절·크리스마스·삼일절)은 중복 없이 한 번만 보여 줘요.</p>' +
      '</details>' +
    '</section>';
  }
  function settingsRemindCardHtml() {
    var s = state.settings;
    return '<section class="card setting-card" id="set-remind">' +
      '<div class="card-head"><h2>일기쓰기 알림</h2></div>' +
      '<div class="toggle-row">' +
        '<label class="switch"><input type="checkbox" data-change="remind-toggle"' + (s.remindEnabled ? ' checked' : '') + '><span class="switch-ui"></span><span class="switch-label">매일 지정한 시각에 “오늘 하루를 기록해 볼까요?” 알림 보내기</span></label>' +
      '</div>' +
      '<div class="form-row two">' +
        '<label class="field"><span>알림 시각</span><input class="input" type="time" data-change="remind-time" value="' + esc(s.remindTime || '22:00') + '"></label>' +
        '<div class="field"><span>알림 권한</span><div class="perm-line"><span class="perm-text">' + esc(reminderPermissionLabel()) + '</span>' +
          '<button type="button" class="btn btn-sm" data-action="remind-permission">권한 요청</button>' +
          '<button type="button" class="btn btn-sm" data-action="remind-test">미리 보내 보기</button></div></div>' +
      '</div>' +
      (s.lastRemindDate ? '<p class="hint">마지막으로 보낸 날: ' + esc(s.lastRemindDate) + '</p>' : '') +
      '<div class="notice-box">' +
        '<strong>꼭 알아 두세요</strong>' +
        '<p>웹앱(PWA) 알림은 이 앱이 <strong>열려 있거나 백그라운드 탭</strong>으로 살아 있을 때 정시에 울려요. 안드로이드에서 브라우저/앱을 <strong>완전히 종료(강제 종료)</strong>하면 OS 수준의 정시 푸시가 누락될 수 있어요.</p>' +
        '<p>정시 알림을 놓치지 않으려면 온라인 푸시 서버를 붙인 별도 버전이 필요하거나, <strong>피클의 매일 아침 알림</strong>과 함께 쓰는 방법이 있어요. (알림을 받으면 앱을 열어 오늘 일기 쓰기로 바로 이동합니다.)</p>' +
      '</div>' +
    '</section>';
  }
  function settingsLockCardHtml() {
    var s = state.settings;
    var autolock = s.autoLock || '1';
    return '<section class="card setting-card" id="set-lock">' +
      '<div class="card-head"><h2>앱 잠금</h2><span class="pane-sub">' + (s.lockEnabled ? '켜짐 · ' + (s.lockType === 'password' ? '비밀번호' : 'PIN 4~6자리') : '꺼짐') + '</span></div>' +
      '<p class="hint">비밀번호는 <strong>SHA-256 해시 + 무작위 솔트</strong>로만 이 기기에 저장해요. (평문 저장 안 함) 잠금은 이 기기의 브라우저 잠금이며, 기기 자체의 생체 인증을 대신하지 않아요.</p>' +
      '<div class="btn-row">' +
        '<button type="button" class="btn btn-sm" data-action="lock-setup" data-kind="pin">' + (s.lockEnabled ? 'PIN 다시 설정' : '숫자 PIN 4~6자리로 잠금 켜기') + '</button>' +
        '<button type="button" class="btn btn-sm" data-action="lock-setup" data-kind="password">' + (s.lockEnabled ? '비밀번호 다시 설정' : '일반 비밀번호로 잠금 켜기') + '</button>' +
        (s.lockEnabled ? '<button type="button" class="btn btn-sm" data-action="lock-now">지금 잠그기</button>' : '') +
        (s.lockEnabled ? '<button type="button" class="btn btn-sm btn-danger-ghost" data-action="lock-disable">잠금 끄기</button>' : '') +
      '</div>' +
      '<div class="form-row two">' +
        '<label class="field"><span>백그라운드에 갔다가 돌아오면 자동으로 잠그기</span>' +
          '<select class="select" data-change="autolock">' +
            '<option value="immediate"' + (autolock === 'immediate' ? ' selected' : '') + '>즉시</option>' +
            '<option value="1"' + (autolock === '1' ? ' selected' : '') + '>1분 후</option>' +
            '<option value="5"' + (autolock === '5' ? ' selected' : '') + '>5분 후</option>' +
            '<option value="none"' + (autolock === 'none' ? ' selected' : '') + '>사용 안 함</option>' +
          '</select></label>' +
      '</div>' +
    '</section>';
  }
  function settingsChangelogCardHtml() {
    return '<section class="card setting-card" id="set-changelog">' +
      '<div class="card-head"><h2>업데이트 내역</h2><span class="pane-sub">현재 버전 v' + esc(APP_VERSION) + '</span></div>' +
      '<p class="hint">버전마다 무엇이 바뀌었는지 최신순(v' + esc(APP_VERSION) + ' → v1.0.0)으로 짧게 볼 수 있어요.</p>' +
      '<div class="btn-row"><button type="button" class="btn btn-sm btn-primary changelog-open-btn" data-action="open-changelog">📋 업데이트 내역 보기 <span class="changelog-cur">v' + esc(APP_VERSION) + '</span></button></div>' +
    '</section>';
  }
  function settingsAboutCardHtml() {
    return '<section class="card setting-card" id="set-about">' +
      '<div class="card-head"><h2>앱 설치 · 안내</h2><span class="pane-sub">버전 ' + esc(APP_VERSION) + '</span></div>' +
      '<ul class="about-version" aria-label="이 버전에 들어 있는 기능">' +
        '<li>5탭(홈·일기·달력·일정·메모) + ⚙️ 설정</li>' +
        '<li>글씨체 4종(노토 산스·고운돋움·나눔명조·개구체) · 일기·글 본문에만 적용</li>' +
        '<li>월간·주간·기분 달력 · 일정(목표·월계획·디데이·기념일) · 손가는 대로 메모</li>' +
        '<li>리치 에디터 · 글 안 사진(블로그형) · 사진 전체·연도별 · PDF 내보내기</li>' +
        '<li>암호화 백업 · Google Drive 동기화 · 앱 잠금(PIN 4~6자리) · 일기쓰기 알림</li>' +
      '</ul>' +
      '<div class="btn-row"><button type="button" class="btn btn-sm" data-action="nav" data-view="legacy">🗂️ 원래 위드미 기록 보기</button></div>' +
      '<div class="help-cols">' +
        '<div><h3>윈도우 (Chrome · Edge)</h3><p>주소창 오른쪽의 <strong>설치</strong> 아이콘(⊕ 모니터 모양) 또는 메뉴 › <strong>앱으로 설치</strong>를 누르면 바탕화면·시작 메뉴에 앱처럼 설치됩니다.</p></div>' +
        '<div><h3>안드로이드 (Chrome)</h3><p>브라우저 메뉴 ⋮ › <strong>홈 화면에 추가</strong> › <strong>설치</strong>를 누르면 홈 화면 아이콘과 함께 전체 화면 앱으로 열립니다.</p></div>' +
        '<div><h3>오프라인</h3><p>한 번 열어 두면 앱 화면은 오프라인에서도 열리고, 일기는 이 기기 IndexedDB에 자동 저장돼요. (구글 드라이브 동기화·폰트 설치는 인터넷 필요)</p></div>' +
        '<div><h3>개인정보</h3><p>일기 데이터는 피클이나 다른 서버로 보내지 않아요. Google Drive를 연결했을 때만 본인 드라이브의 <code>withme_data.json</code>으로 오르내립니다.</p></div>' +
      '</div>' +
      '<p class="hint">위드미 원본 백업(.mdw)은 <code>converter/withme_mdw_to_json.py</code>(또는 <code>convert_withme.bat</code>)로 변환합니다. 원본에 있던 비밀번호 필드는 보안상 내보내지 않습니다.</p>' +
    '</section>';
  }
  function settingsDataCardHtml() {
    var s = state.settings;
    var d = state.data;
    var sourceDesc = '';
    if (d.source && d.source.fileName) {
      sourceDesc = '<p class="hint">원본: ' + esc(d.source.fileName) + ' · ' + esc(d.source.engine || '') + ' · 코드페이지 ' + esc(d.source.codepage != null ? d.source.codepage : '') + '</p>';
    }
    var goalsN = (d.goals || []).length, plansN = (d.monthlyPlans || []).length, ddaysN = (d.ddays || []).length;
    return '<section class="card setting-card" id="set-data">' +
      '<div class="card-head"><h2>데이터 가져오기 · 내보내기</h2></div>' +
      '<div class="data-summary">' +
        '<span class="stat-pill">일기 <strong>' + d.diaries.length + '</strong></span>' +
        '<span class="stat-pill">수필·메모·편지 <strong>' + d.essays.length + '+' + d.letters.length + '</strong></span>' +
        '<span class="stat-pill">일정 <strong>' + d.schedules.length + '</strong></span>' +
        '<span class="stat-pill">기념일 <strong>' + d.memorials.length + '</strong></span>' +
        '<span class="stat-pill">목표·월계획·디데이 <strong>' + goalsN + '/' + plansN + '/' + ddaysN + '</strong></span>' +
        '<span class="stat-pill">기분/날씨 목록 <strong>' + d.moods.length + '/' + d.weathers.length + '</strong></span>' +
      '</div>' +
      sourceDesc +
      '<div class="btn-row">' +
        '<button type="button" class="btn btn-sm btn-primary" data-action="import-trigger">백업 가져오기 (JSON · 암호화)</button>' +
        '<button type="button" class="btn btn-sm" data-action="export-json">암호화 백업 내보내기</button>' +
        '<button type="button" class="btn btn-sm" data-action="load-sample">샘플 데이터 불러오기</button>' +
        '<button type="button" class="btn btn-sm btn-danger-ghost" data-action="clear-data">모두 지우기</button>' +
      '</div>' +
      '<p class="hint">마지막 저장: ' + esc(fmtDateTime(d.updatedAt)) + (s.lastBackupAt ? ' · 직전 자동 백업: ' + esc(fmtDateTime(s.lastBackupAt)) : '') + '</p>' +
      '<p class="hint"><strong>암호화 백업</strong>: 내보낼 때 비밀번호를 정하면 <code>withme_data_날짜_encrypted.json</code>으로 저장해요. (PBKDF2-SHA256 210,000회 + AES-256-GCM 256비트 · Web Crypto API · 외부 라이브러리 없음) 비밀번호는 앱·파일에 저장하지 않으며, <strong>비밀번호를 잊으면 복구할 수 없어요.</strong></p>' +
      '<p class="hint">암호화하지 않고 일반 <code>withme_data_날짜.json</code>으로 내보낼 수도 있어요(내보내기 창에서 [비밀번호로 암호화하기] 해제). 일반 JSON과 예전 <code>withme_data.json</code> · <code>.mdw</code> 변환 JSON · 암호화 백업 모두 그대로 가져올 수 있어요.</p>' +
      '<p class="hint">내보낸 파일에는 개인 일기·사진 내용이 들어 있어요. 남에게 보내지 말고 본인만 볼 수 있는 곳에 보관하세요.</p>' +
    '</section>';
  }
  function settingsDriveCardHtml() {
    var s = state.settings;
    var installHtml = state.ui.installPrompt
      ? '<button type="button" class="btn btn-sm btn-primary" data-action="install-app">앱으로 설치</button>'
      : '';
    return '<section class="card setting-card" id="set-drive">' +
      '<div class="card-head"><h2>Google Drive 동기화</h2><span class="pane-sub">withme_data.json' + (s.gdriveEncrypt ? ' · 암호화' : '') + '</span></div>' +
      '<p class="hint">본인의 Google Cloud OAuth 클라이언트 ID를 입력해 연결하면, 내 드라이브에 <code>withme_data.json</code>을 올리고 <strong>안드로이드·윈도우에서 같은 일기</strong>를 쓸 수 있어요. (권한 범위: <code>drive.file</code> — 이 앱이 만든/연 파일만 접근)</p>' +
      '<div class="field"><label for="drive-client-id">Google OAuth 클라이언트 ID</label>' +
        '<input class="input" id="drive-client-id" type="text" data-input="drive-client-id" value="' + esc(s.gdriveClientId || '') + '" placeholder="1234567890-abcxyz.apps.googleusercontent.com" spellcheck="false" autocomplete="off"></div>' +
      '<div class="btn-row">' +
        '<button type="button" class="btn btn-sm btn-primary" data-action="drive-connect">' + (state.ui.drive.token ? '연결 상태 확인(다시 인증)' : 'Google Drive 연결') + '</button>' +
        (state.ui.drive.token || s.gdriveFileId ? '<button type="button" class="btn btn-sm" data-action="drive-disconnect">연결 해제</button>' : '') +
        installHtml +
      '</div>' +
      '<div class="drive-status' + (state.ui.drive.busy ? ' is-busy' : '') + '" id="drive-status">' + esc(state.ui.drive.message || driveStatusText()) + '</div>' +
      '<p class="hint drive-sync-summary" id="drive-sync-summary">' + esc(driveSyncSummaryText()) + '</p>' +
      '<div class="btn-row">' +
        '<button type="button" class="btn btn-sm" data-action="drive-sync" aria-label="지금 동기화">지금 동기화</button>' +
        '<button type="button" class="btn btn-sm" data-action="drive-upload">드라이브에 올리기</button>' +
        '<button type="button" class="btn btn-sm" data-action="drive-download">드라이브에서 가져오기</button>' +
      '</div>' +
      '<label class="check-line"><input type="checkbox" data-change="drive-auto"' + (s.gdriveAutoUpload ? ' checked' : '') + '><span>저장할 때마다 자동으로 드라이브에 올리기</span></label>' +
      '<label class="check-line"><input type="checkbox" data-change="drive-encrypt"' + (s.gdriveEncrypt ? ' checked' : '') + '><span>드라이브 파일도 비밀번호로 암호화 (AES-256-GCM)</span></label>' +
      '<p class="hint">암호화를 켜면 올리거나 가져올 때 비밀번호를 물어요. 비밀번호는 저장하지 않고 이 화면에서만 기억하며, 잠그거나 새로 열면 지워져요. 자동 업로드는 비밀번호를 한 번 입력한 동안만 동작해요. 다른 기기에서도 같은 비밀번호로 [드라이브에서 가져오기]를 누르면 풀려요.</p>' +
      '<details class="help"><summary>Google Cloud OAuth 클라이언트 ID 5분 발급 가이드</summary>' +
        '<ol class="steps">' +
          '<li><code>https://console.cloud.google.com/</code> 접속 → 위쪽 프로젝트 선택 → <strong>새 프로젝트</strong> 만들기 (이름 예: withme)</li>' +
          '<li><strong>API 및 서비스 › 라이브러리</strong> → <code>Google Drive API</code> 검색 → <strong>사용 설정</strong></li>' +
          '<li><strong>API 및 서비스 › OAuth 동의 화면</strong> → User Type <strong>외부(External)</strong> → 앱 이름 “위드미일기장”, 사용자 지원 이메일, 개발자 이메일(본인) 입력 → 저장. <strong>테스트 사용자</strong>에 본인 Google 계정 추가(또는 게시 상태를 “프로덕션”으로 게시)</li>' +
          '<li><strong>API 및 서비스 › 사용자 인증 정보 › 사용자 인증 정보 만들기 › OAuth 클라이언트 ID</strong> → 애플리케이션 유형 <strong>웹 애플리케이션</strong></li>' +
          '<li><strong>승인된 JavaScript 원본</strong>에 이 앱을 여는 주소를 추가: 예 <code>https://내아이디.github.io</code> (경로 없이 origin만) 와 테스트용 <code>http://localhost:8000</code></li>' +
          '<li>만들어지면 <strong>클라이언트 ID</strong>(<code>….apps.googleusercontent.com</code>)를 복사해 위 입력칸에 붙여넣고 <strong>[Google Drive 연결]</strong> → Google 계정으로 허용</li>' +
          '<li>다른 기기(안드로이드 등)에서도 같은 클라이언트 ID를 넣고 <strong>[드라이브에서 가져오기]</strong>를 누르면 같은 일기를 봅니다.</li>' +
        '</ol>' +
        '<p class="hint">주의: <code>drive.file</code> 권한은 이 앱이 만든/연 파일만 볼 수 있어요. 다른 방법으로 드라이브에 올린 <code>withme_data.json</code>은 목록에 보이지 않을 수 있으니, 한 기기에서 [드라이브에 올리기]를 한 뒤 다른 기기에서 가져오세요.</p>' +
      '</details>' +
    '</section>';
  }
  function settingsPdfCardHtml() {
    var pScope = state.ui.print.scope || 'all';
    var pRange = printRangeBounds();
    var scopeOpts = PRINT_SCOPES.map(function (p2) {
      return '<option value="' + p2[0] + '"' + (pScope === p2[0] ? ' selected' : '') + '>' + p2[1] + '</option>';
    }).join('');
    return '<section class="card setting-card" id="set-pdf">' +
      '<div class="card-head"><h2>PDF 내보내기</h2><span class="pane-sub">브라우저 인쇄 · PDF로 저장</span></div>' +
      '<p class="hint">브라우저의 인쇄 창을 열어요. 인쇄 대상을 <strong>‘PDF로 저장’</strong>으로 고르면 한글 깨짐 없이 PDF 파일로 저장돼요. (인쇄 전용 화면으로 일기만 깔끔하게 나와요)</p>' +
      '<div class="form-row two">' +
        '<label class="field"><span>내보낼 범위</span><select class="select" id="print-scope-select" data-change="print-scope">' + scopeOpts + '</select></label>' +
        '<div class="field"><span>최근에 본 일기</span><div class="perm-line"><span class="perm-text">' + (state.ui.diary.lastReadId && findDiary(state.ui.diary.lastReadId) ? esc(fmtKoDate(findDiary(state.ui.diary.lastReadId).date) + ' · ' + diaryDisplayTitle(findDiary(state.ui.diary.lastReadId))) : '아직 읽은 일기가 없어요 (최근 일기를 내보내요)') + '</span></div></div>' +
      '</div>' +
      '<div class="form-row two print-range-row"' + (pScope === 'range' ? '' : ' hidden') + '>' +
        '<label class="field"><span>시작일</span>' + dateInputHtml('print-from', 'from', pRange.from, { id: 'print-range-from', aria: 'PDF 내보내기 시작일 (년-월-일)' }) + '</label>' +
        '<label class="field"><span>종료일</span>' + dateInputHtml('print-to', 'to', pRange.to, { id: 'print-range-to', aria: 'PDF 내보내기 종료일 (년-월-일)' }) + '</label>' +
      '</div>' +
      '<p class="hint print-count-preview" id="print-scope-preview">' + printPreviewHtml() + '</p>' +
      '<div class="btn-row"><button type="button" class="btn btn-sm btn-primary" data-action="print-pdf">🖨 PDF로 저장 (인쇄 창 열기)</button></div>' +
      '<p class="hint">범위: <strong>전체 일기</strong>(일기 + 수필·메모·편지) · <strong>올해 일기</strong> · <strong>이번 달 일기</strong> · <strong>기간 직접 지정</strong>(시작일 ~ 종료일, YYYY-MM-DD 직접 입력 또는 작은 달력) · <strong>최근에 본 일기</strong>(마지막으로 읽은 일기 한 편)</p>' +
    '</section>';
  }
  function settingsSectionCardHtml(section) {
    if (section === 'home') return settingsHomeCardHtml();
    if (section === 'theme') return settingsThemeCardHtml();
    if (section === 'start') return settingsStartCardHtml();
    if (section === 'font') return settingsFontCardHtml();
    if (section === 'data') return settingsDataCardHtml();
    if (section === 'drive') return settingsDriveCardHtml();
    if (section === 'pdf') return settingsPdfCardHtml();
    if (section === 'areas') return settingsAreasCardHtml();
    if (section === 'holidays') return settingsHolidaysCardHtml();
    if (section === 'remind') return settingsRemindCardHtml();
    if (section === 'lock') return settingsLockCardHtml();
    if (section === 'changelog') return settingsChangelogCardHtml();
    if (section === 'about') return settingsAboutCardHtml();
    return '';
  }
  function renderSettings() {
    var s = state.settings;
    var d = state.data;
    var section = settingsSectionValue();
    if (section) {
      return '<section class="view view-settings view-scroll view-settings-sub"><div class="settings-wrap">' +
        '<div class="settings-sub-head"><button type="button" class="btn btn-sm settings-back-btn" data-action="settings-section-back" aria-label="설정으로 돌아가기">← 설정</button>' +
          '<h1 class="page-title">' + esc(SETTINGS_SECTIONS[section]) + '</h1></div>' +
        settingsSectionCardHtml(section) +
      '</div></section>';
    }
    var lay = homeLayout();
    var visibleCount = HOME_CARD_IDS.filter(function (id) { return !lay.hidden[id]; }).length;
    var fontSub = (FONT_LABELS[s.fontFamily] || '노토 산스') + ' · ' + (parseInt(s.fontSize, 10) || 16) + 'px';
    var rowsDisplay = settingsRowHtml('home', '🏠', '홈 화면 구성', '카드 순서·표시 · 명언·자유 카드 관리 (' + visibleCount + '/' + HOME_CARD_IDS.length + ' 표시)') +
      settingsRowHtml('theme', '🎨', '화면 테마', currentTheme() === 'dark' ? '다크(검정)' : '라이트(종이색)') +
      settingsRowHtml('start', '🚪', '시작 화면 (첫 화면)', '지금: ' + esc(startTabLabel(startTabValue()))) +
      settingsRowHtml('font', '🔤', '글씨체 · 글씨 크기', fontSub);
    var rowsRecord = settingsRowHtml('areas', '📝', '일기 메모 3칸 이름', areaLabels().join(' · ')) +
      settingsRowHtml('holidays', '📅', '대한민국 최신 공휴일', (s.showHolidays !== false ? '표시 켜짐' : '표시 꺼짐') + ' · 2025~2028 대체공휴일 포함') +
      settingsRowHtml('remind', '⏰', '일기쓰기 알림', s.remindEnabled ? ('매일 ' + s.remindTime) : '꺼짐') +
      settingsRowHtml('lock', '🔒', '앱 잠금', s.lockEnabled ? ('켜짐 · ' + (s.lockType === 'password' ? '비밀번호' : 'PIN 4~6자리')) : '꺼짐');
    var rowsInfo = settingsRowHtml('changelog', '📋', '업데이트 내역', '현재 버전 v' + APP_VERSION + ' · v' + APP_VERSION + ' → v1.0.0') +
      settingsRowHtml('about', '📲', '앱 설치 · 안내', '버전 ' + APP_VERSION) +
      '<button type="button" class="settings-menu-row" data-action="nav" data-view="legacy"><span class="settings-menu-ico" aria-hidden="true">🗂️</span><span class="settings-menu-txt"><strong>원래 위드미 기록 보기</strong><small>옛 설정·검색어·표 구조 보기</small></span><span class="settings-menu-arrow" aria-hidden="true">›</span></button>';
    return '<section class="view view-settings view-scroll"><div class="settings-wrap">' +
      '<h1 class="page-title">설정 · 동기화</h1>' +
      '<section class="card setting-card about-intro" id="set-intro">' +
        '<div class="about-intro-mark" aria-hidden="true">📔</div>' +
        '<div class="about-intro-text">' +
          '<h2>' + esc(APP_TITLE) + ' <span class="pane-sub">v' + esc(APP_VERSION) + '</span></h2>' +
          '<p class="hint">옛 윈도우 위드미 일기장의 기록·달력·다시 꺼낸 하루를 그대로 이어 쓰도록 만든 개인 일기 앱이에요. 일기·사진·녹음은 이 기기(IndexedDB)에만 저장되고, 비밀번호로 암호화한 백업과 Google Drive 동기화를 쓸 수 있어요.</p>' +
        '</div>' +
      '</section>' +
      (d.sample ? '<div class="banner banner-sample">지금은 <strong>샘플 데이터</strong>를 보고 있어요. ⚠️ 아래 “내보내기”를 하면 샘플이 저장됩니다. 실제 데이터를 먼저 가져오세요.</div>' : '') +
      settingsGroupHtml('set-group-display', '화면', rowsDisplay) +
      settingsDataMenuHtml() +
      settingsGroupHtml('set-group-record', '기록 설정', rowsRecord) +
      settingsGroupHtml('set-group-info', '정보', rowsInfo) +
      '</div></section>';
  }

  /* ---------------------------------------------------------------------
   * 18-b. PDF 내보내기 — window.print() + 전용 @media print 스타일
   * ------------------------------------------------------------------- */
  function printScopeLabel(scope) {
    for (var i = 0; i < PRINT_SCOPES.length; i++) if (PRINT_SCOPES[i][0] === scope) return PRINT_SCOPES[i][1];
    return '전체 일기';
  }
  /* v1.3.12: PDF 날짜·기간 지정 — 시작일·종료일(YYYY-MM-DD)을 정리(없으면 이번 달 1일 ~ 오늘, 뒤집히면 맞바꿈) */
  function printRangeBounds(optsFrom, optsTo) {
    var today = todayISO();
    var pf = (state.ui.print && validDateStr(state.ui.print.from)) ? state.ui.print.from : '';
    var pt = (state.ui.print && validDateStr(state.ui.print.to)) ? state.ui.print.to : '';
    var f = validDateStr(optsFrom) ? optsFrom : (pf || (today.slice(0, 7) + '-01'));
    var t = validDateStr(optsTo) ? optsTo : (pt || today);
    if (f > t) { var tmp = f; f = t; t = tmp; }
    return { from: f, to: t };
  }
  /* 범위별 일기 목록 (PDF 내보내기·건수 미리보기 공용) */
  function diariesInPrintScope(scope, opts) {
    opts = opts || {};
    var today = todayISO();
    var list = (state.data && state.data.diaries) || [];
    function asc(a, b) { return a.date < b.date ? -1 : (a.date > b.date ? 1 : (a.id < b.id ? -1 : 1)); }
    if (scope === 'year') {
      var yr = String(opts.year || today.slice(0, 4));
      return list.filter(function (d) { return String(d.date || '').slice(0, 4) === yr; }).sort(asc);
    }
    if (scope === 'month') {
      var mo = opts.month || today.slice(0, 7);
      return list.filter(function (d) { return String(d.date || '').slice(0, 7) === mo; }).sort(asc);
    }
    if (scope === 'range') {
      var b = printRangeBounds(opts.from, opts.to);
      return list.filter(function (d) { return d.date && d.date >= b.from && d.date <= b.to; }).sort(asc);
    }
    if (scope === 'current') {
      var id = opts.diaryId || (state.ui.diary && state.ui.diary.lastReadId);
      var cur = id ? findDiary(id) : null;
      if (!cur) cur = list.slice().sort(function (a, b2) { return a.date < b2.date ? 1 : -1; })[0] || null;
      return cur ? [cur] : [];
    }
    return list.slice();
  }
  function printPreviewHtml() {
    var scope = state.ui.print.scope || 'all';
    var n = diariesInPrintScope(scope).length;
    var label = printScopeLabel(scope);
    if (scope === 'range') { var b = printRangeBounds(); label = b.from + ' ~ ' + b.to; }
    return '선택한 범위: <strong>' + esc(label) + '</strong> · 일기 <strong>' + n + '</strong>편';
  }
  function printDiaryHtml(d) {
    var pl = plainOf(d);
    var meta = [];
    meta.push(fmtKoDate(d.date));
    if (d.weather) meta.push('날씨 ' + d.weather);
    if (d.feel || d.feelEmoji) meta.push('기분 ' + (d.feelEmoji ? d.feelEmoji + ' ' : '') + d.feel);
    if (d.wakeup) meta.push('기상 ' + d.wakeup);
    if (d.sleep) meta.push('취침 ' + d.sleep);
    if (d.location) meta.push('위치 ' + d.location.label);
    if (d.tags && d.tags.length) meta.push(d.tags.map(function (t) { return '#' + t; }).join(' '));
    var content = d.contentHtml ? renderRichHtml(d.contentHtml, d) : esc(d.content || '');
    var areas = '';
    var labels = areaLabels();
    for (var i = 0; i < 3; i++) {
      if (d.areas && d.areas[i] && d.areas[i].trim()) areas += '<div class="print-area"><strong>' + esc(labels[i]) + '</strong> ' + esc(d.areas[i]) + '</div>';
    }
    return '<article class="print-entry"><h2>' + esc(diaryDisplayTitle(d)) + '</h2>' +
      '<p class="print-meta">' + esc(meta.join(' · ')) + '</p>' +
      '<div class="print-content' + (d.contentHtml ? ' rich-content' : '') + '">' + content + '</div>' +
      areas + '</article>';
  }
  function printMemoHtml(kindLabel, x) {
    var title = kindLabel === '편지' ? letterDisplayTitle(x) : essayDisplayTitle(x);
    var content = x.contentHtml ? renderRichHtml(x.contentHtml, x) : esc(x.content || '');
    var meta = [fmtKoDate(x.date)];
    if (x.to) meta.push('To. ' + x.to);
    if (x.tags && x.tags.length) meta.push(x.tags.map(function (t) { return '#' + t; }).join(' '));
    return '<article class="print-entry"><h2>[' + esc(kindLabel) + '] ' + esc(title) + '</h2>' +
      '<p class="print-meta">' + esc(meta.join(' · ')) + '</p>' +
      '<div class="print-content' + (x.contentHtml ? ' rich-content' : '') + '">' + content + '</div></article>';
  }
  function buildPrintHtml(scope, opts) {
    opts = opts || {};
    scope = scope || 'all';
    var today = todayISO();
    var monthStr = opts.month || today.slice(0, 7);
    var blocks = [], subtitle = '';
    if (scope === 'current') {
      var id = opts.diaryId || state.ui.diary.lastReadId;
      var cur = id ? findDiary(id) : null;
      if (!cur) {
        var sorted = state.data.diaries.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
        cur = sorted[0] || null;
      }
      if (cur) { blocks.push(printDiaryHtml(cur)); subtitle = '최근에 본 일기 1편'; }
      else subtitle = '내보낼 일기가 없어요';
    } else if (scope === 'year') {
      var yStr = String(opts.year || today.slice(0, 4));
      var yd = diariesInPrintScope('year', { year: yStr });
      yd.forEach(function (d) { blocks.push(printDiaryHtml(d)); });
      subtitle = yStr + '년 일기 ' + yd.length + '편';
    } else if (scope === 'range') {
      var rb = printRangeBounds(opts.from, opts.to);
      var rd = diariesInPrintScope('range', { from: rb.from, to: rb.to });
      rd.forEach(function (d) { blocks.push(printDiaryHtml(d)); });
      subtitle = rb.from + ' ~ ' + rb.to + ' 기간 일기 ' + rd.length + '편';
    } else if (scope === 'month') {
      var md = state.data.diaries.filter(function (d) { return d.date.slice(0, 7) === monthStr; })
        .sort(function (a, b) { return a.date < b.date ? -1 : (a.date > b.date ? 1 : (a.id < b.id ? -1 : 1)); });
      md.forEach(function (d) { blocks.push(printDiaryHtml(d)); });
      subtitle = monthStr.slice(0, 4) + '년 ' + (+monthStr.slice(5, 7)) + '월 일기 ' + md.length + '편';
    } else {
      var ds = state.data.diaries.slice().sort(function (a, b) { return a.date < b.date ? -1 : (a.date > b.date ? 1 : (a.id < b.id ? -1 : 1)); });
      ds.forEach(function (d) { blocks.push(printDiaryHtml(d)); });
      var ms = state.data.essays.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
      ms.forEach(function (e) { blocks.push(printMemoHtml(e.kind === 'memo' ? '메모' : '수필', e)); });
      var ls = state.data.letters.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
      ls.forEach(function (l) { blocks.push(printMemoHtml('편지', l)); });
      subtitle = '전체 일기 ' + ds.length + '편 · 수필·메모 ' + ms.length + '편 · 편지 ' + ls.length + '통';
    }
    return '<div class="print-doc">' +
      '<header class="print-header"><h1>' + esc(APP_TITLE) + '</h1><p>' + esc(subtitle) + ' · 인쇄일 ' + esc(today) + '</p></header>' +
      (blocks.length ? blocks.join('') : '<p class="print-empty">내보낼 내용이 없어요.</p>') +
      '<footer class="print-footer">' + esc(APP_TITLE) + ' v' + esc(APP_VERSION) + '</footer>' +
    '</div>';
  }
  /* 인쇄 전용 화면(#print-root)에 범위별 내용을 채우고 window.print() 호출 → 브라우저 ‘PDF로 저장’ */
  function doPrintPdf(scope) {
    scope = scope || state.ui.print.scope || 'all';
    state.ui.print.scope = scope;
    var el = document.getElementById('print-root');
    if (el) { el.innerHTML = buildPrintHtml(scope); el.setAttribute('aria-hidden', 'false'); }
    if (document.body && document.body.classList) document.body.classList.add('printing');
    toast('인쇄 창에서 대상을 ‘PDF로 저장’으로 고르면 PDF 파일로 저장돼요.');
    if (typeof window.print === 'function') {
      try { window.print(); } catch (e) { /* noop */ }
      return true;
    }
    return false;
  }
  function afterPrintCleanup() {
    if (document.body && document.body.classList) document.body.classList.remove('printing');
    var el = document.getElementById('print-root');
    if (el) { el.innerHTML = ''; el.setAttribute('aria-hidden', 'true'); }
  }

  /* ---------------------------------------------------------------------
   * 19. 원래 위드미 기록
   * ------------------------------------------------------------------- */
  function renderLegacy() {
    var d = state.data;
    var lg = d.legacy || {};
    var info = lg.info || {};
    var option = lg.option || {};
    var searches = lg.searches || [];
    var user = lg.user || {};
    var src = d.source;

    function kvList(obj, redacted) {
      var keys = Object.keys(obj || {});
      if (!keys.length) return '<p class="empty-note">저장된 값이 없어요.</p>';
      var rows = keys.map(function (k) {
        if (k === '_redactedFields') return '';
        var v = obj[k];
        var valHtml;
        if (redacted && redacted.indexOf(k) >= 0) valHtml = '<span class="masked">🔒 보안상 내보내지 않음</span>';
        else if (v == null || v === '') valHtml = '<span class="hint">(비어 있음)</span>';
        else valHtml = esc(typeof v === 'object' ? JSON.stringify(v) : String(v));
        return '<div class="kv-row"><dt>' + esc(k) + '</dt><dd>' + valHtml + '</dd></div>';
      }).join('');
      return '<dl class="kv-list">' + rows + '</dl>';
    }
    var optionChips = Object.keys(option).map(function (k) {
      var v = option[k];
      return '<span class="chip ' + (v === true || v === 1 ? 'chip-feel' : '') + '">' + esc(k) + ' ' + (v === true || v === 1 ? '켜짐' : (v === false || v === 0 ? '꺼짐' : esc(String(v)))) + '</span>';
    }).join('');
    var searchChips = searches.map(function (q) { return '<span class="chip">' + esc(q) + '</span>'; }).join('');

    var tablesHtml = '';
    if (src && Array.isArray(src.tables) && src.tables.length) {
      tablesHtml = '<div class="table-scroll" data-scroll-key="legacy-tables"><table class="schema-table"><thead><tr><th>표 이름</th><th>TDEF 페이지</th><th>행 수</th><th>종류</th><th>열 (필드)</th></tr></thead><tbody>' +
        src.tables.map(function (t) {
          var cols = (t.columns || []).map(function (c) { return '<span class="col-chip">' + esc(c.name) + ' <small>' + esc(c.type || '') + (c.fixed ? '' : '·가변') + '</small></span>'; }).join(' ');
          return '<tr><td><strong>' + esc(t.name) + '</strong></td><td>' + esc(t.tdefPage) + '</td><td>' + esc(t.declaredRows) + '</td><td>' + (t.system ? '시스템' : '사용자') + '</td><td class="col-cell">' + cols + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    } else {
      tablesHtml = '<p class="empty-note">표 구조 정보가 없어요. (변환기로 만든 withme_data.json에는 포함됩니다)</p>';
    }

    var rawHtml = '';
    var rawKeys = Object.keys(d.rawTables || {});
    if (rawKeys.length) {
      rawHtml = rawKeys.map(function (name) {
        var rows = d.rawTables[name] || [];
        var isUser = name === 'user_tbl';
        var pretty = JSON.stringify(rows, function (k, v) {
          if (isUser && (k === 'Pwd' || k === 'Pwd_q' || k === 'Pwd_a')) return null;
          return v;
        }, 1);
        return '<details class="raw-table"><summary><strong>' + esc(name) + '</strong> <span class="pane-sub">' + rows.length + '행</span></summary>' +
          '<pre class="raw-pre" data-scroll-key="raw-' + esc(name) + '">' + esc(pretty) + '</pre></details>';
      }).join('');
    } else {
      rawHtml = '<p class="empty-note">추가 원본 표 데이터가 없어요.</p>';
    }

    return '<section class="view view-legacy view-scroll"><div class="settings-wrap">' +
      '<div class="btn-row"><button type="button" class="btn btn-sm" data-action="nav" data-view="settings">← 설정으로</button></div>' +
      '<h1 class="page-title">원래 위드미 기록</h1>' +
      '<p class="page-sub">옛 위드미(.mdw)에 들어 있던 설정 · 검색어 기록 · 사용자 정보 · 표 구조를 그대로 보여 줍니다.</p>' +
      (src && src.stats ? '<div class="stat-strip">' +
        '<span class="stat-pill">변환 문자열 <strong>' + esc(src.stats.decodedStrings) + '</strong></span>' +
        '<span class="stat-pill">깨짐 <strong>' + esc(src.stats.replacementChars) + '</strong></span>' +
        '<span class="stat-pill">서식(RTF) 복원 <strong>' + esc(src.stats.rtfMatchedPlain) + '/' + esc(src.stats.rtfFields) + '</strong></span>' +
        '<span class="stat-pill">메모 길이 불일치 <strong>' + esc(src.stats.memoLengthMismatch) + '</strong></span>' +
      '</div>' : '') +
      '<section class="card setting-card"><div class="card-head"><h2>지난번에 보던 기록 <span class="pane-sub">Info_TBL</span></h2></div>' + kvList(info) + '</section>' +
      '<section class="card setting-card"><div class="card-head"><h2>메뉴 표시 설정 <span class="pane-sub">Option_TBL</span></h2></div>' +
        (optionChips ? '<div class="chip-wrap">' + optionChips + '</div>' : '<p class="empty-note">저장된 값이 없어요.</p>') + '</section>' +
      '<section class="card setting-card"><div class="card-head"><h2>최근 검색어 <span class="pane-sub">Search_TBL · ' + searches.length + '개</span></h2></div>' +
        (searchChips ? '<div class="chip-wrap">' + searchChips + '</div>' : '<p class="empty-note">저장된 검색어가 없어요.</p>') + '</section>' +
      '<section class="card setting-card"><div class="card-head"><h2>사용자 정보 <span class="pane-sub">user_tbl</span></h2></div>' + kvList(user, lg.redacted || ['Pwd', 'Pwd_q', 'Pwd_a']) + '</section>' +
      '<section class="card setting-card"><div class="card-head"><h2>원본 표 구조 <span class="pane-sub">' + (src && src.tables ? src.tables.length : 0) + '개 표</span></h2></div>' + tablesHtml + '</section>' +
      '<section class="card setting-card"><div class="card-head"><h2>원본 표 데이터 <span class="pane-sub">rawTables</span></h2></div><p class="hint">설정·검색어·사용자 표의 원본 행입니다. 비밀번호 관련 값은 표시·보관하지 않아요.</p>' + rawHtml + '</section>' +
      '</div></section>';
  }

  /* ---------------------------------------------------------------------
   * 19-b. v1.3.14 최근 본 기록 빠른 전환(멀티탭 느낌) — 최근 5개 일기·메모·편지
   *   글쓰기/수정 중에 다른 기록을 미리 볼 때는 쓰던 초안을 자동 임시저장해 잃지 않는다.
   * ------------------------------------------------------------------- */
  function pushRecent(kind, id) {
    if (!kind || !id) return false;
    var rec = null;
    if (kind === 'diary') {
      var d = findDiary(id);
      if (!d) return false;
      rec = { kind: 'diary', id: d.id, title: diaryDisplayTitle(d), date: d.date };
    } else if (kind === 'essay') {
      var e = findEssay(id);
      if (!e) return false;
      rec = { kind: 'essay', id: e.id, title: essayDisplayTitle(e), date: e.date };
    } else if (kind === 'letter') {
      var l = findLetter(id);
      if (!l) return false;
      rec = { kind: 'letter', id: l.id, title: letterDisplayTitle(l), date: l.date };
    }
    if (!rec) return false;
    var items = (state.ui.recent && Array.isArray(state.ui.recent.items)) ? state.ui.recent.items : [];
    items = items.filter(function (x) { return !(x.kind === rec.kind && x.id === rec.id); });
    items.unshift(rec);
    state.ui.recent.items = items.slice(0, 5);
    return true;
  }
  function openRecentSwitcher() {
    state.ui.recent.open = true;
    render();
    return true;
  }
  function closeRecentSwitcher() {
    state.ui.recent.open = false;
    render();
    return true;
  }
  function recentSwitcherHtml() {
    if (!(state.ui.recent && state.ui.recent.open)) return '';
    var items = state.ui.recent.items || [];
    var rows = items.length ? items.map(function (it) {
      var kindLabel = it.kind === 'diary' ? '일기' : (it.kind === 'letter' ? '편지' : '메모');
      return '<button type="button" class="recent-item" data-action="recent-switch" data-kind="' + esc(it.kind) + '" data-id="' + esc(it.id) + '">' +
        '<span class="recent-kind">' + kindLabel + '</span>' +
        '<span class="recent-main"><strong>' + esc(it.title || '(제목 없음)') + '</strong><small>' + esc(validDateStr(it.date) ? fmtKoDateShort(it.date) : '') + '</small></span>' +
        '<span class="recent-go">열기 ›</span></button>';
    }).join('') : '<p class="hint recent-empty">아직 읽은 기록이 없어요. 일기·메모를 열면 여기에 최근 5개가 쌓여요.</p>';
    return '<div class="recent-overlay" id="recent-overlay">' +
      '<div class="recent-backdrop" data-action="recent-close" aria-hidden="true"></div>' +
      '<section class="recent-sheet" role="dialog" aria-modal="true" aria-label="최근 본 기록">' +
        '<div class="recent-head"><h3>🕘 최근 본 기록</h3><span class="pane-sub">최근 5개 · 눌러서 바로 열기</span>' +
          '<button type="button" class="icon-btn" data-action="recent-close" aria-label="닫기" title="닫기">✕</button></div>' +
        '<div class="recent-list">' + rows + '</div>' +
        '<p class="hint recent-note">글을 쓰거나 고치는 중이면 지금 초안을 자동으로 임시저장한 뒤 옮겨 가요. 초안은 홈·일기의 [이어서 쓰기] 배너로 돌아올 수 있어요.</p>' +
      '</section>' +
    '</div>';
  }
  function recentSwitch(kind, id) {
    state.ui.recent.open = false;
    /* 글쓰기 중에 다른 기록으로 옮겨 갈 때 초안 자동 임시저장 */
    var du = state.ui.diary;
    if ((du.mode === 'edit' || du.mode === 'new') && du.draft) {
      try { syncRichDraftFromDom(); } catch (e0) { /* noop */ }
      try { savePendingDraft(du.draft); } catch (e1) { /* noop */ }
    }
    if (kind === 'diary') {
      var d = findDiary(id);
      if (!d) { render(); return false; }
      navMarkCurrent();
      state.ui.view = 'diary';
      state.ui.diary.mobileTab = 'list';
      state.ui.diary.fromHome = false;
      openDiaryEntry(d.id, true);
      return true;
    }
    if (kind === 'essay' || kind === 'letter') {
      var ok = kind === 'letter' ? !!findLetter(id) : !!findEssay(id);
      if (!ok) { render(); return false; }
      navMarkCurrent();
      state.ui.view = 'essay';
      state.ui.essay.query = ''; state.ui.essay.filter = 'all';
      var eui = state.ui.essay;
      eui.selectedType = kind; eui.selectedId = id; eui.mode = 'read'; eui.draft = null;
      pushRecent(kind, id);
      navPush('editor');
      render();
      return true;
    }
    render();
    return false;
  }

  /* ---------------------------------------------------------------------
   * 20. 전체 검색
   * ------------------------------------------------------------------- */
  function openSearch() {
    state.ui.search.open = true;
    var ov = document.getElementById('search-overlay');
    if (ov) ov.hidden = false;
    var inp = document.getElementById('global-search-input');
    if (inp) { inp.value = state.ui.search.query || ''; setTimeout(function () { try { inp.focus(); } catch (e) { /* noop */ } }, 30); }
    renderSearchResults();
  }
  function closeSearch() {
    state.ui.search.open = false;
    var ov = document.getElementById('search-overlay');
    if (ov) ov.hidden = true;
  }
  /* v1.3.14: 검색 필터 — 저장된 일기·메모에서 실제 쓰인 태그·기분을 개수순으로 자동 추출 + 사진/녹음/위치/종류/연도 필터 */
  function searchFacets() {
    var tagCount = {}, moodCount = {}, yearCount = {};
    function addTag(t) {
      var v = String(t == null ? '' : t).trim();
      if (!v) return;
      tagCount[v] = (tagCount[v] || 0) + 1;
    }
    function addYear(date) { if (validDateStr(date)) { var y = date.slice(0, 4); yearCount[y] = (yearCount[y] || 0) + 1; } }
    (state.data.diaries || []).forEach(function (d) {
      (d.tags || []).forEach(addTag);
      var mood = (d.feelEmoji || '') + ' ' + (d.feel || '');
      if (String(mood).trim()) {
        var mlabel = d.feelEmoji ? (d.feel || d.feelEmoji).trim() : (d.feel || '').trim();
        if (d.feelEmoji && d.feel) mlabel = d.feelEmoji + ' ' + d.feel;
        else if (d.feelEmoji) mlabel = d.feelEmoji;
        moodCount[mlabel] = (moodCount[mlabel] || 0) + 1;
      }
      addYear(d.date);
    });
    (state.data.essays || []).forEach(function (e) { (e.tags || []).forEach(addTag); addYear(e.date); });
    (state.data.letters || []).forEach(function (l) { (l.tags || []).forEach(addTag); addYear(l.date); });
    function toSorted(obj, limit) {
      var arr = Object.keys(obj).map(function (k) { return { name: k, count: obj[k] }; });
      arr.sort(function (a, b) { return b.count - a.count || (a.name < b.name ? -1 : 1); });
      return limit ? arr.slice(0, limit) : arr;
    }
    return { tags: toSorted(tagCount, 24), moods: toSorted(moodCount, 16), years: toSorted(yearCount).map(function (x) { return x.name; }) };
  }
  function searchFilterActive() {
    var f = state.ui.search || {};
    return !!(f.tag || f.mood || f.hasPhoto || f.hasAudio || f.hasLoc || f.kind || f.year);
  }
  function searchFilterBarHtml() {
    var f = state.ui.search || {};
    var fac = searchFacets();
    function chip(kind, value, label, active, title) {
      return '<button type="button" class="search-chip' + (active ? ' is-active' : '') + '" data-action="search-filter" data-kind="' + esc(kind) + '" data-value="' + esc(value) + '"' + (title ? ' title="' + esc(title) + '"' : '') + '>' + label + '</button>';
    }
    var tagsHtml = fac.tags.length ? fac.tags.map(function (t) { return chip('tag', t.name, '#' + esc(t.name) + ' <small>' + t.count + '</small>', f.tag === t.name, '태그로 거르기'); }).join('') : '<span class="hint">저장된 태그가 아직 없어요.</span>';
    var moodsHtml = fac.moods.length ? fac.moods.map(function (m) { return chip('mood', m.name, esc(m.name) + ' <small>' + m.count + '</small>', f.mood === m.name, '기분으로 거르기'); }).join('') : '<span class="hint">저장된 기분이 아직 없어요.</span>';
    var kinds = [['diary', '일기'], ['essay', '손가는 대로'], ['letter', '편지'], ['schedule', '일정'], ['memorial', '기념일'], ['goal', '목표'], ['dday', '디데이']];
    var kindHtml = kinds.map(function (k) { return chip('kind', k[0], k[1], f.kind === k[0], '종류로 거르기'); }).join('');
    var yearOpts = '<option value="">모든 연도</option>' + fac.years.map(function (y) { return '<option value="' + esc(y) + '"' + (f.year === y ? ' selected' : '') + '>' + esc(y) + '년</option>'; }).join('');
    return '<div class="search-filters" id="search-filters" aria-label="검색 필터">' +
      '<div class="search-filter-row"><span class="search-filter-label">태그</span><div class="chip-wrap">' + tagsHtml + '</div></div>' +
      '<div class="search-filter-row"><span class="search-filter-label">기분</span><div class="chip-wrap">' + moodsHtml + '</div></div>' +
      '<div class="search-filter-row"><span class="search-filter-label">빠른 필터</span><div class="chip-wrap">' +
        chip('hasPhoto', '1', '📷 사진 있음', !!f.hasPhoto, '사진이 있는 기록만') +
        chip('hasAudio', '1', '🎙 녹음 있음', !!f.hasAudio, '녹음이 있는 기록만') +
        chip('hasLoc', '1', '📍 위치 있음', !!f.hasLoc, '위치가 있는 기록만') +
        '<select class="select search-year-select" data-change="search-year" aria-label="연도 필터">' + yearOpts + '</select>' +
      '</div></div>' +
      '<div class="search-filter-row"><span class="search-filter-label">종류</span><div class="chip-wrap">' + kindHtml + '</div></div>' +
      (searchFilterActive() ? '<div class="search-filter-foot"><button type="button" class="btn btn-xs" data-action="search-filter-clear">필터 지우기</button></div>' : '') +
    '</div>';
  }
  function searchHtml(q) {
    q = (q || '').trim();
    var f = state.ui.search || {};
    var filterBar = searchFilterBarHtml();
    if (!q && !searchFilterActive()) {
      var recent = (state.data.legacy.searches || []);
      return filterBar + '<p class="search-hint">검색어를 입력하거나 위 태그·기분·빠른 필터를 눌러 보세요. 일기 · 메모 · 편지 · 일정 · 기념일에서 찾아요. <strong>#태그</strong>로도 찾을 수 있어요.</p>' +
        (recent.length ? '<div class="search-recent"><h3>옛 위드미 검색어</h3><div class="chip-wrap">' +
          recent.map(function (t) { return '<button type="button" class="chip chip-btn" data-action="search-term" data-q="' + esc(t) + '">' + esc(t) + '</button>'; }).join('') + '</div></div>' : '');
    }
    var lq = q.toLowerCase();
    var groups = [];
    var kind = f.kind || '';
    function textOk(txt) { return !lq || String(txt || '').indexOf(lq) >= 0; }
    function tagOk(x) { return !f.tag || (x.tags || []).indexOf(f.tag) >= 0; }
    function yearOk(x) { return !f.year || String(x.date || '').slice(0, 4) === f.year; }
    function moodOk(d) {
      if (!f.mood) return true;
      var parts = [d.feelEmoji, d.feel].filter(function (v) { return v != null && String(v).trim() !== ''; });
      return parts.join(' ').indexOf(f.mood) >= 0 || (parts.length ? (parts.join(' ') === f.mood) : false);
    }
    function hasPhotoOk(d) { return !f.hasPhoto || diaryAllPhotos(d).length > 0; }
    function hasAudioOk(x) { return !f.hasAudio || (x.audios && x.audios.length) || String(x.contentHtml || '').indexOf('data-audio-id') >= 0; }
    function hasLocOk(x) { return !f.hasLoc || !!x.location; }
    /* #태그 검색: 검색어가 #으로 시작해도, 태그 글자만 써도 태그가 붙은 일기·메모를 찾음 */
    var diaries = (!kind || kind === 'diary') ? state.data.diaries.filter(function (d) {
      return itemSearchText(d).indexOf(lq) >= 0 && tagOk(d) && moodOk(d) && yearOk(d) && hasPhotoOk(d) && hasAudioOk(d) && hasLocOk(d);
    }) : [];
    var essays = (!kind || kind === 'essay') ? state.data.essays.filter(function (e) {
      return itemSearchText(e).indexOf(lq) >= 0 && tagOk(e) && yearOk(e) && hasAudioOk(e) && hasLocOk(e) && (!f.hasPhoto || false);
    }) : [];
    var letters = (!kind || kind === 'letter') ? state.data.letters.filter(function (l) {
      return (itemSearchText(l) + ' ' + str(l.to).toLowerCase()).indexOf(lq) >= 0 && tagOk(l) && yearOk(l) && hasAudioOk(l) && hasLocOk(l) && (!f.hasPhoto || false);
    }) : [];
    var sched = (!kind || kind === 'schedule') && !f.tag && !f.mood && !f.hasPhoto && !f.hasAudio && !f.hasLoc ? state.data.schedules.filter(function (s) {
      return (s.title + ' ' + s.content + ' ' + s.section + ' ' + s.date).toLowerCase().indexOf(lq) >= 0;
    }) : [];
    var memo = (!kind || kind === 'memorial') && !f.tag && !f.mood && !f.hasPhoto && !f.hasAudio && !f.hasLoc ? state.data.memorials.filter(function (m) {
      return (m.title + ' ' + m.desc + ' ' + m.date + ' ' + (m.year != null ? m.year : '') + ' ' + (memorialFullDate(m) || '')).toLowerCase().indexOf(lq) >= 0 && (!f.year || (memorialFullDate(m) || '').slice(0, 4) === f.year);
    }) : [];

    function group(title, arr, k, render) {
      if (!arr.length) return '';
      var limited = arr.slice(0, 20);
      return '<section class="search-group"><h3>' + title + ' <span class="pane-sub">' + arr.length + '건</span></h3><div class="search-list">' +
        limited.map(render).join('') + (arr.length > limited.length ? '<p class="hint">상위 ' + limited.length + '건만 보여요. 검색어를 좁혀 보세요.</p>' : '') + '</section>';
    }
    groups.push(group('일기', diaries.sort(function (a, b) { return a.date < b.date ? 1 : -1; }), 'diary', function (d) {
      return '<button type="button" class="search-item" data-action="search-open" data-kind="diary" data-id="' + esc(d.id) + '"><span class="search-date">' + esc(fmtKoDateShort(d.date)) + '</span><span class="search-main"><strong>' + esc(diaryDisplayTitle(d)) + '</strong><small>' + esc(snippet(plainOf(d), 80)) + ((d.tags && d.tags.length) ? ' ' + d.tags.map(function (t) { return '#' + esc(t); }).join(' ') : '') + '</small></span></button>';
    }));
    groups.push(group('손가는 대로 (수필·메모)', essays, 'essay', function (e) {
      return '<button type="button" class="search-item" data-action="search-open" data-kind="essay" data-id="' + esc(e.id) + '"><span class="search-date">' + esc(fmtKoDateShort(e.date)) + '</span><span class="search-main"><strong>[' + memoKindLabel(e.kind) + '] ' + esc(essayDisplayTitle(e)) + '</strong><small>' + esc(snippet(plainOf(e), 80)) + ((e.tags && e.tags.length) ? ' ' + e.tags.map(function (t) { return '#' + esc(t); }).join(' ') : '') + '</small></span></button>';
    }));
    groups.push(group('편지', letters, 'letter', function (l) {
      return '<button type="button" class="search-item" data-action="search-open" data-kind="letter" data-id="' + esc(l.id) + '"><span class="search-date">' + esc(fmtKoDateShort(l.date)) + '</span><span class="search-main"><strong>' + esc(letterDisplayTitle(l)) + '</strong><small>' + esc(snippet(plainOf(l), 80)) + '</small></span></button>';
    }));
    groups.push(group('일정', sched, 'schedule', function (s) {
      return '<button type="button" class="search-item" data-action="search-open" data-kind="schedule" data-id="' + esc(s.id) + '"><span class="search-date">' + esc(fmtMMDD(s.date)) + '</span><span class="search-main"><strong>' + esc(s.title) + '</strong><small>' + esc(snippet(s.content, 80)) + '</small></span></button>';
    }));
    groups.push(group('기념일', memo, 'memorial', function (m) {
      return '<button type="button" class="search-item" data-action="search-open" data-kind="memorial" data-id="' + esc(m.id) + '"><span class="search-date">' + esc(memorialDateText(m)) + '</span><span class="search-main"><strong>' + esc(m.title) + '</strong><small>' + esc(snippet(m.desc, 80)) + '</small></span></button>';
    }));
    var goalHits = (!kind || kind === 'goal') && !f.tag && !f.mood && !f.hasPhoto && !f.hasAudio && !f.hasLoc ? (state.data.goals || []).filter(function (g) { return (g.title + ' ' + g.period + ' ' + g.desc + ' ' + (g.items || []).map(function (it) { return it.text; }).join(' ')).toLowerCase().indexOf(lq) >= 0; }) : [];
    groups.push(group('목표', goalHits, 'goal', function (g) {
      return '<button type="button" class="search-item" data-action="search-open" data-kind="goal" data-id="' + esc(g.id) + '"><span class="search-date">' + esc(goalCategoryLabel(g.category)) + '</span><span class="search-main"><strong>' + esc(g.title) + '</strong><small>' + esc(snippet(g.desc, 80)) + '</small></span></button>';
    }));
    var ddayHits = (!kind || kind === 'dday') && !f.tag && !f.mood && !f.hasPhoto && !f.hasAudio && !f.hasLoc ? (state.data.ddays || []).filter(function (d) { return (d.title + ' ' + d.desc + ' ' + d.date).toLowerCase().indexOf(lq) >= 0 && (!f.year || String(d.date || '').slice(0, 4) === f.year); }) : [];
    groups.push(group('디데이', ddayHits, 'dday', function (d) {
      return '<button type="button" class="search-item" data-action="search-open" data-kind="dday" data-id="' + esc(d.id) + '"><span class="search-date">' + esc(fmtKoDateShort(d.date)) + '</span><span class="search-main"><strong>' + esc(d.title) + '</strong><small>' + esc(snippet(d.desc, 80)) + '</small></span></button>';
    }));
    var found = groups.filter(Boolean).join('');
    if (!found) return filterBar + '<p class="search-hint">' + (q ? '“‘' + esc(q) + '’에 해당하는 기록이 없어요.' : '선택한 필터에 해당하는 기록이 없어요.') + '</p>';
    return filterBar + found;
  }
  function renderSearchResults() {
    var el = document.getElementById('search-results');
    if (!el) return;
    try { el.innerHTML = searchHtml(state.ui.search.query); }
    catch (err) { el.innerHTML = '<p class="search-hint">검색 중 문제가 생겼어요.</p>'; }
  }

  /* ---------------------------------------------------------------------
   * 21. 가져오기 / 내보내기 / 초기화
   * ------------------------------------------------------------------- */
  function createImportInput() {
    if (document.getElementById('import-file-input')) return;
    var inp = document.createElement('input');
    inp.type = 'file';
    inp.id = 'import-file-input';
    inp.accept = '.json,application/json';
    inp.hidden = true;
    inp.setAttribute('data-change', 'import-file');
    document.body.appendChild(inp);
  }
  function triggerImport() {
    var inp = document.getElementById('import-file-input');
    if (inp) { inp.value = ''; inp.click(); }
  }
  function importFromText(text, opts) {
    opts = opts || {};
    var raw;
    try { raw = JSON.parse(text); } catch (e) { toast('JSON 파일을 읽지 못했어요: ' + e.message, 'error'); return; }
    if (isEncryptedEnvelope(raw)) { promptEncryptedImport(raw, '', opts); return; }
    importFromObject(raw, opts);
  }
  /* 암호화 백업 가져오기: 비밀번호 모달 → 복호화 성공한 뒤에만 기존 데이터를 바꿉니다.
     틀린 비밀번호·손상된 파일이면 기존 데이터는 그대로 두고 오류 메시지를 보여 주며 다시 입력받아요. */
  function promptEncryptedImport(env, errorMsg, opts) {
    opts = opts || {};
    var bad = validateEncryptedEnvelope(env);
    if (bad) { toast('암호화 백업 파일을 열 수 없어요: ' + bad, 'error'); return; }
    if (!cryptoAvailable()) { toast('이 브라우저에서는 암호화 백업을 풀 수 없어요. HTTPS 주소로 열어 주세요.', 'error'); return; }
    openImportModal(errorMsg).then(function (res) {
      if (!res || typeof res !== 'object' || !res.password) return;
      decryptBackupText(env, res.password).then(function (plainText) {
        var plain;
        try { plain = JSON.parse(plainText); } catch (e) { var e2 = new Error(ENC_BAD_MESSAGE); e2.code = 'ENCRYPTED_BAD_PASSWORD'; throw e2; }
        importFromObject(plain, { skipConfirm: opts.skipConfirm, sourceName: '암호화 백업' });
      }).catch(function (err) {
        if (err && err.code === 'ENCRYPTED_BAD_PASSWORD') {
          promptEncryptedImport(env, ENC_BAD_MESSAGE, opts);
        } else {
          toast(err && err.message ? err.message : '암호화 파일을 풀지 못했어요.', 'error');
        }
      });
    });
  }
  function openImportModal(errorMsg) {
    var body = '<p>비밀번호로 암호화된 백업 파일이에요. 백업할 때 정한 비밀번호를 입력해 주세요.</p>' +
      '<label class="field crypto-field"><span>백업 비밀번호</span><input class="input" id="crypto-pw" type="password" autocomplete="off" placeholder="백업할 때 정한 비밀번호" maxlength="200"></label>' +
      '<p class="hint crypto-note">비밀번호가 다르면 <strong>지금 이 기기의 데이터는 바뀌지 않아요.</strong> 오류가 나면 다시 입력하거나 취소할 수 있어요.</p>' +
      '<p class="crypto-error" id="crypto-error" role="alert">' + esc(errorMsg || '') + '</p>';
    return openModal({
      kind: 'crypto-import', title: '암호화 백업 가져오기', body: body, focusId: 'crypto-pw',
      buttons: [{ label: '취소', value: 'cancel' }, { label: '풀어서 가져오기', value: 'ok', kind: 'primary' }]
    });
  }
  /* 가져온 데이터(정규화된 incoming)를 기존 데이터를 백업한 뒤 적용. 수필/메모/편지 → 폴더 복귀 처리 */
  function applyIncomingData(incoming, opts) {
    opts = opts || {};
    restoreMemoKindFolders(incoming);
    return saveBackup(opts.backupReason || '가져오기 전').then(function () {
      state.data = incoming;
      state.data.updatedAt = new Date().toISOString();
      resetUiAfterDataChange();
      return saveData();
    });
  }
  function importFromObject(raw, opts) {
    opts = opts || {};
    var incoming;
    try { incoming = normalizeData(raw); } catch (e) { toast(e.message, 'error'); return; }
    restoreMemoKindFolders(incoming);
    var msg = '일기 ' + incoming.diaries.length + '편, 수필·메모 ' + incoming.essays.length + '편, 편지 ' + incoming.letters.length + '통, 일정 ' + incoming.schedules.length + '건, 기념일 ' + incoming.memorials.length + '건을 가져옵니다.';
    var doIt = function () {
      saveBackup('가져오기 전').then(function () {
        state.data = incoming;
        state.data.updatedAt = new Date().toISOString();
        resetUiAfterDataChange();
        saveData().then(function () {
          toast((opts.sourceName || 'withme_data.json') + '을 가져왔어요. (' + msg + ')');
          applyTypography();
          state.ui.view = 'home';
          navReplace('data');
          render();
        });
      });
    };
    if (opts.skipConfirm || !hasAnyData()) { doIt(); return; }
    openModal({
      title: '데이터 가져오기',
      body: '<p>' + esc(msg) + '</p><p>지금 이 기기에 있는 데이터는 자동 백업한 뒤 바뀝니다. 계속할까요?</p>',
      buttons: [{ label: '취소', value: 'cancel' }, { label: '가져오기', value: 'ok', kind: 'primary' }]
    }).then(function (v) { if (v === 'ok') doIt(); });
  }
  function downloadTextFile(text, filename, mime) {
    var blob = new Blob([text], { type: mime || 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }
  function exportJson() {
    try {
      var name = 'withme_data_' + todayISO().replace(/-/g, '') + '.json';
      downloadTextFile(buildBackupJson(), name, 'application/json');
      toast(name + ' 파일로 내보냈어요. (암호화 안 함)' + ' 남에게 보내지 마세요.');
    } catch (err) {
      toast('내보내기에 실패했어요: ' + (err && err.message ? err.message : ''), 'error');
    }
  }
  /* 암호화 내보내기 모달: 비밀번호 + 비밀번호 확인, [비밀번호로 암호화하기] 기본 체크 ON */
  function openExportModal() {
    var canEnc = cryptoAvailable();
    var checked = canEnc && state.ui.cryptEncryptDefault !== false;
    var body = '<p>내보낼 일기 데이터(사진 포함)를 <strong>비밀번호로 암호화</strong>해 저장할 수 있어요. <span class="crypto-spec">PBKDF2-SHA256 210,000회 · AES-256-GCM 256비트</span></p>' +
      (canEnc ? '' : '<p class="crypto-warn">지금 주소에서는 암호화(Web Crypto)를 쓸 수 없어요. HTTPS 주소로 열거나 암호화를 끄고 일반 JSON으로 내보내 주세요.</p>') +
      '<label class="check-line crypto-toggle"><input type="checkbox" id="crypto-encrypt-check" data-change="crypto-encrypt-toggle"' + (checked ? ' checked' : '') + (canEnc ? '' : ' disabled') + '><span>비밀번호로 암호화하기</span></label>' +
      '<div id="crypto-fields"' + (checked ? '' : ' hidden') + '>' +
        '<label class="field crypto-field"><span>비밀번호 (' + ENC_MIN_PASSWORD + '자 이상)</span><input class="input" id="crypto-pw" type="password" autocomplete="new-password" placeholder="백업 파일을 풀 때 쓸 비밀번호" maxlength="200"></label>' +
        '<label class="field crypto-field"><span>비밀번호 확인</span><input class="input" id="crypto-pw2" type="password" autocomplete="new-password" placeholder="한 번 더 입력" maxlength="200"></label>' +
        '<p class="hint crypto-note">비밀번호는 앱과 백업 파일 어디에도 저장되지 않아요. <strong>비밀번호를 잊으면 이 백업 파일은 복구할 수 없어요.</strong></p>' +
      '</div>' +
      '<p class="crypto-error" id="crypto-error" role="alert"></p>';
    return openModal({
      kind: 'crypto-export', title: '암호화 백업 내보내기', body: body, focusId: checked ? 'crypto-pw' : '',
      buttons: [{ label: '취소', value: 'cancel' }, { label: '내보내기', value: 'ok', kind: 'primary' }]
    });
  }
  function startExportFlow() {
    openExportModal().then(function (res) {
      if (!res || typeof res !== 'object') return;
      if (!res.encrypt) { exportJson(); return; }
      exportEncryptedJson(res.password);
    });
  }
  function exportEncryptedJson(password) {
    if (!cryptoAvailable()) { toast('이 브라우저에서는 암호화를 쓸 수 없어요. HTTPS 주소로 열어 주세요.', 'error'); return; }
    var name = 'withme_data_' + todayISO().replace(/-/g, '') + '_encrypted.json';
    toast('비밀번호로 암호화하는 중...');
    encryptBackupText(buildBackupJson(), password).then(function (env) {
      downloadTextFile(JSON.stringify(env), name, 'application/json');
      toast(name + ' 파일로 암호화해 내보냈어요. 비밀번호는 꼭 따로 기억해 두세요.');
    }).catch(function (err) {
      toast('암호화 내보내기에 실패했어요: ' + (err && err.message ? err.message : ''), 'error');
    });
  }
  function embeddedSample() {
    return (typeof window !== 'undefined' && window.__WITHME_SAMPLE__ && typeof window.__WITHME_SAMPLE__ === 'object') ? window.__WITHME_SAMPLE__ : null;
  }
  function loadSampleData() {
    var emb = embeddedSample();
    var p = emb ? Promise.resolve(JSON.stringify(emb)) : fetch('sample/withme_data.sample.json').then(function (res) {
      if (!res.ok) throw new Error('샘플 파일을 불러오지 못했습니다 (' + res.status + ')');
      return res.text();
    });
    p.then(function (text) {
      var raw = JSON.parse(text);
      raw.sample = true;
      var incoming = normalizeData(raw);
      var countMsg = '지금 데이터가 샘플(가짜 일기 ' + incoming.diaries.length + '건)로 바뀝니다. 지금 데이터는 자동 백업됩니다. 계속할까요?';
      if (hasAnyData()) {
        return confirmDialog('샘플 데이터 불러오기', countMsg, '샘플 불러오기').then(function (ok) {
          if (!ok) return;
          saveBackup('샘플 불러오기 전').then(function () {
            state.data = incoming; resetUiAfterDataChange(); saveData(); toast('샘플 데이터를 불러왔어요.'); state.ui.view = 'home'; navReplace('data'); render();
          });
        });
      }
      state.data = incoming; resetUiAfterDataChange(); saveData(); toast('샘플 데이터를 불러왔어요.'); state.ui.view = 'home'; navReplace('data'); render();
      return undefined;
    }).catch(function (err) { toast(err && err.message ? err.message : '샘플 데이터를 불러오지 못했어요.', 'error'); });
  }
  function clearAllData() {
    confirmDialog('모두 지우기', '이 기기에 저장된 위드미 데이터를 모두 지웁니다. (드라이브 파일은 그대로) 자동 백업은 남습니다. 계속할까요?', '모두 지우기', true).then(function (ok) {
      if (!ok) return;
      saveBackup('모두 지우기 전').then(function () {
        state.data = emptyData();
        resetUiAfterDataChange();
        saveData();
        toast('이 기기의 데이터를 비웠어요.');
        state.ui.view = 'home';
        navReplace('data');
        render();
      });
    });
  }

  /* ---------------------------------------------------------------------
   * 22. 이미지 업로드 도우미
   * ------------------------------------------------------------------- */
  function readFileAsDataUrl(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { resolve(String(reader.result || '')); };
      reader.onerror = function () { reject(new Error('파일을 읽지 못했어요.')); };
      reader.readAsDataURL(file);
    });
  }
  function handleBackUpload(which, input) {
    var file = input && input.files && input.files[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) { toast('이미지는 3MB 이하로 골라 주세요.', 'error'); input.value = ''; return; }
    readFileAsDataUrl(file).then(function (dataUrl) {
      var m = /^data:([^;]+);base64,(.*)$/.exec(dataUrl);
      if (!m) throw new Error('이미지 형식을 읽지 못했어요.');
      var ui = which === 'diary' ? state.ui.diary : state.ui.essay;
      if (!ui.draft) return;
      ui.draft.back = { mime: m[1], data: m[2] };
      render();
      toast('배경 이미지를 넣었어요. [저장]을 눌러 주세요.');
    }).catch(function (err) { toast(err && err.message ? err.message : '이미지를 읽지 못했어요.', 'error'); });
  }

  /* ---------------------------------------------------------------------
   * 22-b. 일기 사진 첨부 (canvas 자동 리사이즈·압축) + 라이트박스
   * ------------------------------------------------------------------- */
  function loadImageElement(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error('이미지를 읽지 못했어요.')); };
      img.src = src;
    });
  }
  /* 사진 파일 → 긴 변 maxSide 이하로 줄여 JPEG(quality)로 바꿔 base64 저장 */
  function compressPhotoFile(file, opts) {
    opts = opts || {};
    var maxSide = opts.maxSide || PHOTO_MAX_SIDE;
    var quality = opts.quality || PHOTO_JPEG_QUALITY;
    return readFileAsDataUrl(file).then(function (dataUrl) {
      var dm = /^data:([^;]+);base64,(.*)$/.exec(dataUrl);
      if (!dm) throw new Error('이미지 형식을 읽지 못했어요.');
      var type = String((file && file.type) || dm[1] || '').toLowerCase();
      if (type === 'image/svg+xml' || type === 'image/gif') {
        if (dm[2].length > PHOTO_MAX_ONE_B64) throw new Error('용량이 너무 커요');
        return { mime: dm[1], data: dm[2], w: 0, h: 0 };
      }
      return loadImageElement(dataUrl).then(function (img) {
        var w = img.naturalWidth || img.width || 0, h = img.naturalHeight || img.height || 0;
        if (!w || !h) throw new Error('이미지 크기를 읽지 못했어요.');
        var scale = Math.min(1, maxSide / Math.max(w, h));
        var tw = Math.max(1, Math.round(w * scale)), th = Math.max(1, Math.round(h * scale));
        var canvas = document.createElement('canvas');
        canvas.width = tw; canvas.height = th;
        var ctx = canvas.getContext && canvas.getContext('2d');
        if (!ctx) throw new Error('이 브라우저에서는 사진을 줄일 수 없어요.');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, tw, th);
        ctx.drawImage(img, 0, 0, tw, th);
        var outUrl = canvas.toDataURL('image/jpeg', quality);
        var om = /^data:([^;]+);base64,(.*)$/.exec(outUrl);
        if (!om || !om[2]) throw new Error('사진을 변환하지 못했어요.');
        return { mime: om[1], data: om[2], w: tw, h: th };
      });
    });
  }
  function handleDiaryPhotoUpload(input) {
    var files = input && input.files ? Array.prototype.slice.call(input.files) : [];
    if (!files.length) return;
    var draft = state.ui.diary.draft;
    if (!draft) { input.value = ''; return; }
    if (!draft.photos) draft.photos = [];
    var room = PHOTO_MAX_PER_DIARY - draft.photos.length;
    if (room <= 0) { toast('사진은 일기 한 편에 ' + PHOTO_MAX_PER_DIARY + '장까지 넣을 수 있어요.', 'error'); input.value = ''; return; }
    var accepted = files.slice(0, room);
    var skipped = files.length - accepted.length;
    var failed = 0;
    toast('사진을 줄이는 중... (' + accepted.length + '장)');
    accepted.reduce(function (chain, file) {
      return chain.then(function () {
        return compressPhotoFile(file).then(function (ph) {
          if (ph.data.length > PHOTO_MAX_ONE_B64) {
            return compressPhotoFile(file, { maxSide: 1024, quality: 0.68 }).then(function (ph2) {
              if (ph2.data.length > PHOTO_MAX_ONE_B64) throw new Error('용량이 너무 커요');
              draft.photos.push({ id: newId('photo'), mime: ph2.mime, data: ph2.data, w: ph2.w, h: ph2.h });
            });
          }
          draft.photos.push({ id: newId('photo'), mime: ph.mime, data: ph.data, w: ph.w, h: ph.h });
        }).catch(function () { failed += 1; });
      });
    }, Promise.resolve()).then(function () {
      try { input.value = ''; } catch (e) { /* noop */ }
      render();
      var added = accepted.length - failed;
      if (failed) toast(failed + '장은 넣지 못했어요. (지원하지 않는 형식이거나 용량 초과)' + (added ? ' ' + added + '장은 넣었어요.' : ''), 'error');
      else if (skipped) toast(added + '장을 넣었어요. 한 편에 ' + PHOTO_MAX_PER_DIARY + '장까지만 넣을 수 있어 ' + skipped + '장은 건너뛰었어요. [저장]을 눌러 주세요.');
      else toast('사진 ' + added + '장을 넣었어요. [저장]을 눌러 주세요.');
    });
  }
  function renderLightbox() {
    var root = document.getElementById('lightbox-root');
    if (!root) return;
    var lb = state.ui.lightbox;
    var d = lb ? findDiary(lb.diaryId) : null;
    var photos = d ? diaryAllPhotos(d) : [];
    if (!d || !photos.length) { state.ui.lightbox = null; root.innerHTML = ''; if (document.body) document.body.classList.remove('lightbox-open'); return; }
    var idx = Math.max(0, Math.min(photos.length - 1, parseInt(lb.index, 10) || 0));
    state.ui.lightbox.index = idx;
    var p = photos[idx];
    root.innerHTML = '<div class="lightbox-overlay" role="dialog" aria-modal="true" aria-label="일기 사진 크게 보기" data-action="photo-close-bg">' +
      '<div class="lightbox-inner">' +
        '<div class="lightbox-top"><span class="lightbox-caption">' + esc(fmtKoDate(d.date)) + ' · ' + esc(diaryDisplayTitle(d)) + '</span>' +
          '<button type="button" class="lightbox-btn lightbox-close" data-action="photo-close" aria-label="사진 닫기">✕</button></div>' +
        '<div class="lightbox-stage">' +
          (photos.length > 1 ? '<button type="button" class="lightbox-btn lightbox-nav lightbox-prev" data-action="photo-prev" aria-label="이전 사진">‹</button>' : '') +
          '<img class="lightbox-img" src="' + photoSrc(p) + '" alt="일기 사진 ' + (idx + 1) + '">' +
          (photos.length > 1 ? '<button type="button" class="lightbox-btn lightbox-nav lightbox-next" data-action="photo-next" aria-label="다음 사진">›</button>' : '') +
        '</div>' +
        '<div class="lightbox-foot"><span class="lightbox-count">' + (idx + 1) + ' / ' + photos.length + (photos.length > 1 ? ' · ← → 키로 넘기기' : '') + '</span>' +
          '<button type="button" class="btn btn-sm" data-action="photo-close">닫기</button></div>' +
      '</div>' +
    '</div>';
    if (document.body) document.body.classList.add('lightbox-open');
  }

  /* ---------------------------------------------------------------------
   * 22-c. 뒤로가기 — 논리적 '상위 화면' 이동 + 시작 화면 토스트 종료 (v1.3.12 개편)
   *   v1.3.11까지는 화면을 옮길 때마다 히스토리 항목을 쌓아 두어, 탭·날짜·일기를 여러 번 오간 뒤에는
   *   뒤로가기가 지나온 화면을 하나씩 되감느라 닫기까지 여러 번 눌러야 했다.
   *   v1.3.12부터는 쌓지 않는다(항상 가드 1칸 + 현재 앱 항목 1칸). 뒤로가기 1번 = 논리적 상위로 1단계:
   *     ① 모달 → 작은 달력 → 라이트박스 → 검색 (열려 있으면 그것부터 닫기)
   *     ② 하위 화면(일기·메모·수필·편지·일정·기념일 상세/작성/수정) → 소속 탭 목록으로 한 번에
   *        (단, '오늘은'의 다른 해 일기는 초안을 지키도록 안전한 1단계 복귀만, 중첩 없음)
   *     ③ 시작 탭이 아닌 탭·설정·원래 위드미 기록 → 시작 화면(설정 › 시작 화면)으로 한 번에
   *     ④ 시작 화면 바닥 → 「뒤로가기를 한 번 더 누르면 종료됩니다.」 토스트, 2초 안 한 번 더 → 종료
   *   따라서 아무리 많은 화면을 오갔어도 뒤로가기 최대 2~3번(상위 화면 → 시작 화면 → 토스트 → 종료) 안에 닫힌다.
   *   · popstate 처리 중에는 가드 항목을 replaceState로 덮지 않도록 nav.suppress를 켜고, 마지막에 navRearm()으로
   *     현재 항목을 가드 위에 새로 push한다. · 첫 사용자 제스처 때 가드 위에 현재 항목이 없으면 navArmOnce()가 보강.
   *   [v1.3.13] Chrome Back Button Intervention 보강 — v1.3.12처럼 replaceState만 쓰면 사용자 제스처로 만든 히스토리 항목이
   *     없어 안드로이드 Chrome이 뒤로가기 한 번에 앱을 바로 닫아 버렸다. 이제 실제 사용자 탭/클릭(포인터·키보드 제스처)이
   *     일어나면 pushState로 '사용자 제스처 항목'을 확실히 한 칸 올리고(가드 포함 최대 3칸으로 제한), popstate가 바닥에서
   *     들어오면 즉시 토스트 + 재무장한다. (앱을 열자마자 아무 터치도 없이 뒤로가기를 누르는 경우는 Chrome 정책상
   *     어떤 웹앱도 막을 수 없다 — 첫 터치 전까지는 브라우저가 가드를 건너뛸 수 있음)
   * ------------------------------------------------------------------- */
  var NAV_EXIT_WINDOW_MS = 2000;
  var NAV_HOME_COOLDOWN_MS = 2000; /* v1.3.14: 홈에 도착한 직후 2초 동안은 실수로 누른 뒤로가기를 무시 */
  var NAV_EXIT_TOAST = '뒤로가기를 한 번 더 누르면 종료됩니다.';
  var NAV_MAX_APP_ENTRIES = 2; /* 가드 위에 둘 수 있는 앱 항목 최대 수(가드 포함 최대 3칸) */
  var nav = { seq: 0, currentId: 0, depth: 0, snaps: {}, started: false, exiting: false, lastBackAt: 0, suppress: false, entries: 1, homeArrivedAt: 0 };
  function markHomeArrived() { nav.homeArrivedAt = Date.now(); nav.lastBackAt = 0; }
  function homeCooldownRemaining() {
    if (!nav.homeArrivedAt) return 0;
    var left = NAV_HOME_COOLDOWN_MS - (Date.now() - nav.homeArrivedAt);
    return left > 0 ? left : 0;
  }
  function captureUiSnapshot() {
    var ui = state.ui;
    return JSON.parse(JSON.stringify({
      view: ui.view, home: ui.home, diary: ui.diary, essay: ui.essay, schedule: ui.schedule, lightbox: ui.lightbox || null
    }));
  }
  function restoreUiSnapshot(snap) {
    if (!snap) return false;
    var c = JSON.parse(JSON.stringify(snap));
    state.ui.view = c.view || 'home';
    if (c.home) Object.assign(state.ui.home, c.home);
    state.ui.diary = Object.assign({}, state.ui.diary, c.diary || {});
    state.ui.essay = Object.assign({}, state.ui.essay, c.essay || {});
    state.ui.schedule = Object.assign({}, state.ui.schedule, c.schedule || {});
    state.ui.lightbox = c.lightbox || null;
    state.ui.modal = null;
    state.ui.search.open = false;
    var ov = document.getElementById('search-overlay'); if (ov) ov.hidden = true;
    if (state.ui.view === 'home') markHomeArrived();
    renderModal();
    render();
    return true;
  }
  function navInitHistory() {
    if (nav.started) return;
    nav.started = true;
    nav.seq = 0; nav.currentId = 0; nav.depth = 0; nav.snaps = {}; nav.entries = 1;
    nav.exiting = false; nav.lastBackAt = 0; nav.suppress = false;
    try { nav.snaps[0] = captureUiSnapshot(); } catch (e) { nav.snaps[0] = null; }
    try {
      history.replaceState({ wmId: -1, wmGuard: true }, '');
      /* 앱을 여는 순간의 첫 항목은 사용자 제스처 없이 만들어지므로 armed:false — 첫 터치 때 navArmOnce가 사용자 제스처 항목으로 올린다 */
      history.pushState({ wmId: 0, depth: 0, armed: false }, '');
    } catch (e) { /* noop */ }
  }
  function navMarkCurrent() {
    if (!nav.started) return;
    try { nav.snaps[nav.currentId] = captureUiSnapshot(); } catch (e) { /* noop */ }
  }
  /* v1.3.13: 사용자 탭/클릭(사용자 제스처)으로 들어온 화면 이동은 실제 pushState 항목으로 남긴다.
     · Chrome Back Button Intervention은 '사용자 제스처 없이 push된 항목'을 뒤로가기에서 건너뛰고 앱을 바로 닫아 버린다.
     · 그래서 가드 위 앱 항목은 최대 2칸(가드 포함 3칸)까지만 쌓고, 그 이상은 replaceState로 현재 항목만 갱신한다.
     · 항목을 쌓지 않으므로 '뒤로가기 1번 = 논리적 상위로 1단계'(v1.3.12) 구조는 그대로 유지된다. */
  function navPush(kind) {
    if (!nav.started) return;
    nav.seq += 1; nav.currentId = nav.seq; nav.depth += 1;
    try { nav.snaps[nav.currentId] = captureUiSnapshot(); } catch (e) { nav.snaps[nav.currentId] = null; }
    if (nav.suppress) return;
    try {
      if (nav.entries < NAV_MAX_APP_ENTRIES) {
        history.pushState({ wmId: nav.currentId, depth: nav.depth, kind: kind || '', armed: true }, '');
        nav.entries += 1;
      } else {
        history.replaceState({ wmId: nav.currentId, depth: nav.depth, kind: kind || '', armed: true }, '');
      }
    } catch (e) { /* noop */ }
  }
  function navReplace(kind) {
    if (!nav.started) return;
    try { nav.snaps[nav.currentId] = captureUiSnapshot(); } catch (e) { /* noop */ }
    if (nav.suppress) return;
    try {
      var prev = history.state || {};
      history.replaceState({ wmId: nav.currentId, depth: nav.depth, kind: kind || '', armed: !!prev.armed }, '');
    } catch (e) { /* noop */ }
  }
  function navRearm() {
    try {
      history.pushState({ wmId: nav.currentId, depth: nav.depth, armed: true }, '');
      nav.entries = Math.min(NAV_MAX_APP_ENTRIES, (nav.entries || 0) + 1);
    } catch (e) { /* noop */ }
  }
  /* v1.3.9→v1.3.13: Chrome Back Button Intervention 대응 — 첫 사용자 제스처(pointerdown/keydown/click) 때
     현재 항목이 가드이거나 '사용자 제스처 없이 만들어진 항목(armed !== true)'이면,
     사용자 제스처 항목을 pushState로 한 번 올려, 앱을 만진 뒤에는 뒤로가기 1번에 종료 안내 토스트가 확실히 뜨게 한다. */
  function navArmOnce() {
    if (!nav.started || nav.exiting) return false;
    var st = null;
    try { st = history.state || null; } catch (e) { st = null; }
    var atGuard = !st || st.wmId === -1 || st.wmId == null;
    if (!atGuard && st.armed === true) return false;
    /* 이미 가드 위 앱 항목이 2칸까지 차 있으면 더 쌓지 않고 현재 항목만 사용자 제스처 항목으로 표시 */
    if (!atGuard && nav.entries >= NAV_MAX_APP_ENTRIES) {
      try { history.replaceState({ wmId: st.wmId, depth: st.depth, kind: st.kind || '', armed: true }, ''); } catch (e2) { /* noop */ }
      return true;
    }
    navRearm();
    return true;
  }
  function navOnUserGesture() {
    try { navArmOnce(); } catch (e) { /* noop */ }
  }
  /* v1.3.9: 시작 화면 바닥에서 뒤로가기 — 토스트 종료(기존 종료 확인 모달 대체)
     · 첫 뒤로가기: nav.lastBackAt 기록 + 「뒤로가기를 한 번 더 누르면 종료됩니다.」 토스트 + navRearm()
     · 2초 안에 다시 뒤로가기: nav.exiting = true, 재무장하지 않고 한 칸 더 물러나 브라우저/PWA 종료로 넘김
     · 2초가 지나면 다시 첫 뒤로가기로 취급 */
  function navBottomBack() {
    if (nav.exiting) return 'exiting';
    var now = Date.now();
    /* v1.3.14: 홈 도착 2초 쿨타임 — 도착 직후의 실수 뒤로가기는 무시하고 가드만 다시 무장 */
    if (nav.homeArrivedAt && (now - nav.homeArrivedAt) < NAV_HOME_COOLDOWN_MS) {
      navRearm();
      return 'cooldown';
    }
    if (nav.lastBackAt && (now - nav.lastBackAt) <= NAV_EXIT_WINDOW_MS) {
      nav.exiting = true;
      nav.lastBackAt = 0;
      try { history.back(); } catch (e) { /* noop */ }
      return 'exit';
    }
    nav.lastBackAt = now;
    /* 토스트는 화면 위/가운데 고정(toast-root--top)이라 키보드·탭바·긴 화면에서도 놓치지 않는다 */
    toast(NAV_EXIT_TOAST, 'info', { top: true, duration: NAV_EXIT_WINDOW_MS });
    navRearm();
    return 'toast';
  }
  /* 지금 열려 있는 '하위 화면' 종류 — 일기/달력의 일기 상세·작성·수정, 메모·수필·편지, 일정·기념일 상세/작성/수정 */
  function navLayerKind() {
    var v = state.ui.view;
    if (v === 'diary' || v === 'calendar') {
      if (state.ui.diary.mode !== 'none' || state.ui.diary.editorOpen) return 'diary';
    } else if (v === 'essay' || v === 'letters') {
      if (state.ui.essay.mode !== 'none') return 'essay';
    } else if (v === 'schedule') {
      if (state.ui.schedule.mode !== 'none') return 'schedule';
    }
    return '';
  }
  function navSetLogicalDepth() {
    nav.depth = navLayerKind() ? 1 : 0;
  }
  /* 논리적 상위로 1단계 이동. 실제로 이동했으면 true, 시작 화면 바닥이면 false.
     needRearm=true(브라우저 뒤로가기 popstate에서 호출)이면 이동 후 가드 위에 현재 항목을 다시 push한다. */
  function navLogicalBack(needRearm) {
    var v = state.ui.view;
    nav.suppress = true;
    var moved = false;
    try {
      var kind = navLayerKind();
      if (kind === 'diary') {
        var rf = state.ui.diary.returnFrom;
        if (rf && rf.snap) {
          /* '오늘은'의 다른 해 일기에서 돌아오기 — 쓰던 초안·보던 일기로 안전한 1단계 복귀(중첩 없음) */
          try { if ((state.ui.diary.mode === 'edit' || state.ui.diary.mode === 'new') && state.ui.diary.draft) savePendingDraft(state.ui.diary.draft); } catch (eSv3) { /* noop */ }
          try { restoreUiSnapshot(rf.snap); } catch (e) { /* noop */ }
        } else {
          doDiaryCloseDirect();
        }
        moved = true;
      } else if (kind === 'essay') {
        doEssayCloseDirect();
        moved = true;
      } else if (kind === 'schedule') {
        doScheduleCloseDirect();
        moved = true;
      } else if (v === 'settings' && settingsSectionValue()) {
        /* v1.3.13: 설정 › 데이터 메뉴 하위 화면(데이터/Drive/PDF)에서 뒤로가기 → 설정 첫 화면 */
        state.ui.settingsSection = '';
        render();
        moved = true;
      } else if (v !== 'home') {
        /* v1.3.14: 홈이 아닌 모든 탭(설정·원래 위드미 기록 포함) → 뒤로가기는 홈으로 */
        navigate('home');
        moved = true;
      }
      if (moved) navSetLogicalDepth();
    } finally {
      nav.suppress = false;
    }
    if (moved && needRearm) navRearm();
    return moved;
  }
  /* 앱 안의 ← 닫기 버튼: 상위로 1단계(히스토리 재무장은 필요 없음) */
  function navBack(fallback) {
    if (navLogicalBack(false)) return;
    if (typeof fallback === 'function') fallback();
    else render();
  }
  function handlePopState(ev) {
    var st = (ev && ev.state) || {};
    if (nav.exiting) return; /* 두 번째 뒤로가기로 종료 진행 중 — 추가 처리 없음 */
    if (nav.entries > 1) nav.entries -= 1;
    /* 1) 모달·작은 달력·라이트박스·검색이 열려 있으면 그것부터 닫고, 브라우저 위치는 현재 화면 항목으로 되돌림 */
    if (state.ui.modal) { resolveModal(null, true); navRearm(); return; }
    if (state.ui.datePicker) { closeDatePicker(); navRearm(); return; }
    if (state.ui.lightbox) { state.ui.lightbox = null; render(); navRearm(); return; }
    if (state.ui.search.open) { closeSearch(); navRearm(); return; }
    if (state.ui.recent && state.ui.recent.open) { state.ui.recent.open = false; render(); navRearm(); return; }
    if (state.ui.home && state.ui.home.cardEdit) { state.ui.home.cardEdit = null; render(); navRearm(); return; }
    if (state.ui.diary.daySheet) { state.ui.diary.daySheet = null; render(); navRearm(); return; }
    /* 2) v1.3.12: 논리적 상위 1단계 (되감기 없음) — 하위 화면 → 소속 탭 목록 → 설정 하위 → 시작 화면 */
    nav.exiting = false;
    if (navLogicalBack(true)) return;
    /* 3) v1.3.13: 바닥(시작 화면)에서 들어온 popstate는 즉시 안내 토스트 + 재무장(2초 안 두 번째는 종료) */
    navBottomBack();
  }

  /* ---------------------------------------------------------------------
   * 22-d. 블루투스 키보드 스크롤 — Arrow / Page / Home / End
   *   입력창에 포커스가 없을 때만: 모달 내부 → 상세/편집 본문 → 현재 화면의 스크롤 영역 순
   * ------------------------------------------------------------------- */
  function isTypingTarget(t) {
    if (!t) return false;
    var tag = String(t.tagName || '').toUpperCase();
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || t.isContentEditable) return true;
    return false;
  }
  function isVisibleEl(el) {
    if (!el || el.hidden) return false;
    try { var cs = window.getComputedStyle(el); if (cs && (cs.display === 'none' || cs.visibility === 'hidden')) return false; } catch (e) { /* noop */ }
    if (typeof el.getClientRects === 'function' && el.getClientRects().length === 0) return false;
    return true;
  }
  function canScrollEl(el) {
    if (!el) return false;
    return (el.scrollHeight || 0) > (el.clientHeight || 0) + 4;
  }
  function keyboardScrollTarget() {
    if (state.ui.modal) {
      var mb = document.querySelector('#modal-root .modal-body');
      if (canScrollEl(mb)) return mb;
      return document.querySelector('#modal-root .modal-overlay');
    }
    if (state.ui.search.open) {
      var sr = document.getElementById('search-results');
      if (sr) return sr;
    }
    var editors = document.querySelectorAll('.pane-editor .editor-body');
    for (var i = 0; i < editors.length; i++) if (isVisibleEl(editors[i]) && canScrollEl(editors[i])) return editors[i];
    var areas = document.querySelectorAll('#view-root [data-scroll-key]');
    for (var j = 0; j < areas.length; j++) if (isVisibleEl(areas[j]) && canScrollEl(areas[j])) return areas[j];
    return document.scrollingElement || document.documentElement || document.body;
  }
  function handleKeyboardScroll(ev) {
    var key = ev.key;
    if (key !== 'ArrowUp' && key !== 'ArrowDown' && key !== 'PageUp' && key !== 'PageDown' && key !== 'Home' && key !== 'End') return false;
    if (ev.ctrlKey || ev.altKey || ev.metaKey) return false;
    if (isTypingTarget(ev.target)) return false;
    if (state.ui.locked) return false;
    if (state.ui.lightbox) return false;
    var target = keyboardScrollTarget();
    if (!target) return false;
    var vh = target.clientHeight || window.innerHeight || 600;
    var step = Math.max(48, Math.round(vh * 0.14));
    if (key === 'ArrowDown') target.scrollTop = (target.scrollTop || 0) + step;
    else if (key === 'ArrowUp') target.scrollTop = Math.max(0, (target.scrollTop || 0) - step);
    else if (key === 'PageDown') target.scrollTop = (target.scrollTop || 0) + Math.round(vh * 0.9);
    else if (key === 'PageUp') target.scrollTop = Math.max(0, (target.scrollTop || 0) - Math.round(vh * 0.9));
    else if (key === 'Home') target.scrollTop = 0;
    else if (key === 'End') target.scrollTop = (target.scrollHeight || 1e9);
    ev.preventDefault();
    return true;
  }

  /* ---------------------------------------------------------------------
   * 23. 내비게이션 · 글씨 크기
   * ------------------------------------------------------------------- */
  /* v1.3.14: 하단 탭 다시 누르기 — 홈: 맨 위로 · 일기: 목록↔사진 · 달력: 월간↔주간 · 일정: 분류 순환 · 메모: 폴더 순환 */
  function reTapNav(view) {
    var v = view || state.ui.view;
    if (v === 'home') {
      scrollCurrentToTop();
      return 'home-top';
    }
    if (v === 'diary') {
      var du = state.ui.diary;
      du.mobileTab = du.mobileTab === 'photo' ? 'list' : 'photo';
      render();
      return du.mobileTab;
    }
    if (v === 'calendar') {
      var dc = state.ui.diary;
      dc.calView = dc.calView === 'week' ? 'month' : 'week';
      dc.daySheet = null;
      if (dc.calView === 'week' && !dc.weekAnchor) dc.weekAnchor = dc.calDate || todayISO();
      render();
      return dc.calView;
    }
    if (v === 'schedule') {
      var sc = state.ui.schedule;
      var ids = SCHEDULE_TABS.map(function (t) { return t[0]; });
      var idx = ids.indexOf(sc.tab);
      sc.tab = ids[(idx + 1) % ids.length];
      sc.selectedType = null; sc.selectedId = null; sc.mode = 'none'; sc.draft = null; sc.query = '';
      render();
      return sc.tab;
    }
    if (v === 'essay') {
      var es = state.ui.essay;
      var filters = ['all'].concat(memoFolders().map(function (f) { return f.id; }));
      if (filters.indexOf(MISC_FOLDER_ID) < 0) filters.push(MISC_FOLDER_ID);
      var fi = filters.indexOf(es.filter || 'all');
      es.filter = filters[(fi + 1) % filters.length];
      es.mode = 'none'; es.draft = null; es.selectedType = null; es.selectedId = null;
      render();
      return es.filter;
    }
    return false;
  }
  /* v1.3.14: 스크롤 위치 기억·복원 + 맨 위로(↑) 버튼 */
  function scrollKeyId(el) {
    if (!el || !el.dataset) return '';
    return (state.ui.view || '') + ':' + (el.dataset.scrollKey || '');
  }
  function rememberScrollPos(el) {
    if (!el || !el.dataset || !el.dataset.scrollKey) return;
    var key = scrollKeyId(el);
    if (!key) return;
    if (!state.ui.scrollPos) state.ui.scrollPos = {};
    state.ui.scrollPos[key] = el.scrollTop || 0;
    state.ui.lastScroller = el;
  }
  function applySavedScrollPos(el) {
    if (!el || !el.dataset || !el.dataset.scrollKey) return;
    var key = scrollKeyId(el);
    var pos = state.ui.scrollPos && state.ui.scrollPos[key];
    if (typeof pos === 'number' && pos > 0) { el.scrollTop = pos; }
  }
  function currentScrollHost() {
    var v = state.ui && state.ui.view;
    var root = document.getElementById('view-root');
    if (v === 'diary' && state.ui.diary.mobileTab === 'photo') {
      var ph = document.querySelector ? document.querySelector('.pane-photos') : null;
      if (ph) return ph;
    }
    if (v === 'diary') {
      var lst = document.getElementById('diary-list-body');
      if (lst) return lst;
    }
    if (v === 'calendar') {
      var cm = document.querySelector ? document.querySelector('#view-root [data-scroll-key="calendar-main"]') : null;
      if (cm) return cm;
    }
    if (v === 'essay') {
      var ms = document.querySelector ? document.querySelector('.memo-list-results') : null;
      if (ms) return ms;
    }
    return root || (document.scrollingElement || document.body || null);
  }
  /* 화면의 '지금 스크롤되는 곳'을 중심으로 맨 위로 — 홈은 view-root(또는 문서)도 함께 */
  function scrollCurrentToTop() {
    var targets = [];
    var ls = state.ui.lastScroller;
    if (ls && ls.scrollTop > 0) targets.push(ls);
    var host = currentScrollHost();
    if (host && targets.indexOf(host) < 0) targets.push(host);
    if (state.ui.view === 'home') {
      var root = document.getElementById('view-root');
      if (root && targets.indexOf(root) < 0 && root.scrollTop > 0) targets.push(root);
      var se = document.scrollingElement || document.documentElement;
      if (se && targets.indexOf(se) < 0 && (se.scrollTop || 0) > 0) targets.push(se);
    }
    targets.forEach(function (el) {
      try { if (typeof el.scrollTo === 'function') el.scrollTo({ top: 0, behavior: 'smooth' }); else el.scrollTop = 0; }
      catch (e) { el.scrollTop = 0; }
    });
    state.ui.lastScroller = null;
    try { updateScrollTopBtn(); } catch (e2) { /* noop */ }
    return targets.length;
  }
  function updateScrollTopBtn() {
    var btn = document.getElementById('scroll-top-btn');
    if (!btn) return false;
    var y = 0;
    var ls = state.ui.lastScroller;
    if (ls && ls.scrollTop) y = Math.max(y, ls.scrollTop);
    var host = currentScrollHost();
    if (host && host.scrollTop) y = Math.max(y, host.scrollTop);
    var se = document.scrollingElement || document.documentElement;
    if (se && se.scrollTop && state.ui.view === 'home') y = Math.max(y, se.scrollTop);
    var show = y > 220;
    if (btn.hidden === show) btn.hidden = !show;
    if (btn.classList) btn.classList.toggle('is-visible', show);
    return show;
  }
  function navigate(view) {
    if (NAV_VIEWS.indexOf(view) < 0) return;
    if (view === 'letters') view = 'essay';
    var cur = state.ui.view;
    var hadLayer = ((cur === 'diary' || cur === 'calendar') && (state.ui.diary.mode !== 'none' || state.ui.diary.editorOpen)) ||
      ((cur === 'essay' || cur === 'letters') && state.ui.essay.mode !== 'none') ||
      (cur === 'schedule' && state.ui.schedule.mode !== 'none');
    var changed = (cur !== view) || hadLayer;
    if (changed) navMarkCurrent();
    if ((cur === 'diary' || cur === 'calendar') && view !== cur) {
      if ((state.ui.diary.mode === 'edit' || state.ui.diary.mode === 'new') && state.ui.diary.draft) { try { syncRichDraftFromDom(); savePendingDraft(state.ui.diary.draft); } catch (eNavSv) { /* noop */ } }
      state.ui.diary.mode = 'none'; state.ui.diary.draft = null; state.ui.diary.editorOpen = false; state.ui.diary.returnFrom = null; state.ui.diary.daySheet = null; state.ui.diary.fromHome = false;
    }
    if ((cur === 'essay' || cur === 'letters') && view !== 'essay') { state.ui.essay.mode = 'none'; state.ui.essay.draft = null; state.ui.essay.selectedType = null; }
    if (cur === 'schedule' && view !== 'schedule') { state.ui.schedule.mode = 'none'; state.ui.schedule.draft = null; }
    if (view !== 'settings') state.ui.settingsSection = '';
    if (view !== 'calendar') state.ui.diary.daySheet = null;
    state.ui.view = view;
    if (view === 'essay') {
      /* 메뉴로 손가는 대로에 들어오면 전체 폴더로 */
      state.ui.essay.filter = 'all';
      state.ui.essay.mode = 'none'; state.ui.essay.draft = null; state.ui.essay.selectedType = null; state.ui.essay.selectedId = null;
    }
    if (changed) navPush('view'); else navReplace('view');
    if (view === 'home') markHomeArrived();
    render();
    var root = document.getElementById('view-root');
    if (root && typeof root.scrollTo === 'function') { try { root.scrollTo(0, 0); } catch (e) { /* noop */ } }
  }
  function changeFontSize(delta) {
    var size = Math.min(24, Math.max(13, (parseInt(state.settings.fontSize, 10) || 16) + delta));
    state.settings.fontSize = size;
    saveSettings();
    applyTypography();
    var range = document.getElementById('font-size-range');
    if (range) range.value = String(size);
    cscrollSyncAll();
  }

  /* ---------------------------------------------------------------------
   * 24. 이벤트 처리 — click / change / input
   * ------------------------------------------------------------------- */
  function handleAction(action, el, ev) {
    var ds = el.dataset || {};
    /* v1.3.12: 툴바 버튼을 누르면 버튼 이름을 짧게 토스트로 (기능 토스트가 뜨면 바로 치워짐) */
    var toolNm = rtToolName(action, ds);
    if (toolNm) toolNameToast(toolNm);
    /* 리치 에디터가 떠 있으면 버튼을 누르기 전에 입력 내용을 초안으로 옮겨 둠 (탭 이동·태그·위치 등에서 내용 손실 방지) */
    if (action.indexOf('rt-') !== 0 && action !== 'diary-save' && action !== 'essay-save' && action !== 'letter-save') {
      try { syncRichDraftFromDom(); } catch (eSync) { /* noop */ }
    }
    switch (action) {
      /* --- v1.3.8 작은 달력 팝업 · 업데이트 내역 --- */
      case 'dp-open': openDatePicker(ds.input || '', ds.field || ''); break;
      case 'settings-section': {
        var sec = String(ds.section || '');
        state.ui.settingsSection = SETTINGS_SECTIONS[sec] ? sec : '';
        render();
        var vr = document.getElementById('view-root');
        if (vr && typeof vr.scrollTo === 'function') { try { vr.scrollTo(0, 0); } catch (eSec) { /* noop */ } }
        break;
      }
      case 'settings-section-back': {
        state.ui.settingsSection = '';
        render();
        break;
      }
      case 'dp-close': closeDatePicker(); break;
      case 'dp-prev': datePickerShift(-1); break;
      case 'dp-next': datePickerShift(1); break;
      case 'dp-pick': datePickerPick(ds.date || ''); break;
      case 'dp-today': datePickerPick(todayISO()); break;
      case 'open-changelog': openChangelog(); break;
      /* --- 내비게이션 · 검색 · 잠금 --- */
      case 'nav': {
        var nv = ds.view;
        if (nv === state.ui.view && !navLayerKind() && !state.ui.settingsSection) {
          if (reTapNav(nv) !== false) break;
        }
        navigate(nv);
        break;
      }
      case 'open-search': openSearch(); break;
      case 'close-search': closeSearch(); break;
      case 'search-filter': {
        var sf = state.ui.search;
        var sk = ds.kind, sv = ds.value || '';
        if (sk === 'tag') sf.tag = (sf.tag === sv) ? '' : sv;
        else if (sk === 'mood') sf.mood = (sf.mood === sv) ? '' : sv;
        else if (sk === 'hasPhoto') sf.hasPhoto = !sf.hasPhoto;
        else if (sk === 'hasAudio') sf.hasAudio = !sf.hasAudio;
        else if (sk === 'hasLoc') sf.hasLoc = !sf.hasLoc;
        else if (sk === 'kind') sf.kind = (sf.kind === sv) ? '' : sv;
        renderSearchResults();
        break;
      }
      case 'search-filter-clear': {
        var sf0 = state.ui.search;
        sf0.tag = ''; sf0.mood = ''; sf0.hasPhoto = false; sf0.hasAudio = false; sf0.hasLoc = false; sf0.kind = ''; sf0.year = '';
        renderSearchResults();
        break;
      }
      case 'search-term': {
        var inp = document.getElementById('global-search-input');
        if (inp) inp.value = ds.q || '';
        state.ui.search.query = ds.q || '';
        renderSearchResults();
        break;
      }
      case 'search-open': {
        var kind = ds.kind, id = ds.id;
        closeSearch();
        navMarkCurrent();
        var found = false;
        if (kind === 'diary') {
          var dd = findDiary(id);
          if (dd) { found = true; state.ui.view = 'diary'; state.ui.diary.query = ''; state.ui.diary.mobileTab = 'list'; openDiaryEntry(dd.id, true); }
        } else if (kind === 'essay') {
          var ee = findEssay(id);
          if (ee) { found = true; state.ui.view = 'essay'; state.ui.essay.filter = 'all'; state.ui.essay.query = ''; state.ui.essay.selectedType = 'essay'; state.ui.essay.selectedId = ee.id; state.ui.essay.mode = 'read'; state.ui.essay.draft = null; navPush('editor'); render(); }
        } else if (kind === 'letter') {
          var ll = findLetter(id);
          if (ll) { found = true; state.ui.view = 'essay'; state.ui.essay.filter = 'all'; state.ui.essay.query = ''; state.ui.essay.selectedType = 'letter'; state.ui.essay.selectedId = ll.id; state.ui.essay.mode = 'read'; state.ui.essay.draft = null; navPush('editor'); render(); }
        } else if (kind === 'schedule' || kind === 'memorial') {
          var it = kind === 'memorial' ? findMemorial(id) : findSchedule(id);
          if (it) { found = true; state.ui.view = 'schedule'; state.ui.schedule.tab = 'events'; state.ui.schedule.eventFilter = 'all'; state.ui.schedule.selectedType = kind; state.ui.schedule.selectedId = it.id; state.ui.schedule.mode = 'read'; state.ui.schedule.draft = null; navPush('editor'); render(); }
        } else if (kind === 'goal') {
          var gg = goalFind(id);
          if (gg) { found = true; state.ui.view = 'schedule'; state.ui.schedule.tab = 'goals'; state.ui.schedule.selectedType = 'goal'; state.ui.schedule.selectedId = gg.id; state.ui.schedule.mode = 'read'; state.ui.schedule.draft = null; navPush('editor'); render(); }
        } else if (kind === 'dday') {
          var ddx = ddayFind(id);
          if (ddx) { found = true; state.ui.view = 'schedule'; state.ui.schedule.tab = 'ddays'; state.ui.schedule.selectedType = 'dday'; state.ui.schedule.selectedId = ddx.id; state.ui.schedule.mode = 'read'; state.ui.schedule.draft = null; navPush('editor'); render(); }
        }
        if (!found) render();
        break;
      }
      case 'lock-now': lockNow(); break;
      case 'lock-key': {
        var l = state.ui.lock;
        if (l.kind !== 'pin') break;
        if (l.buffer.length < 6) l.buffer += (ds.key || '');
        updateLockScreen();
        /* v1.3.12: PIN이 저장된 길이에 도달하면 확인 버튼 없이 즉시 검증·해제 */
        if (lockAutoSubmitReady(l)) submitLock();
        break;
      }
      case 'lock-cancel-entry': {
        var l2 = state.ui.lock;
        l2.buffer = l2.buffer.slice(0, -1);
        updateLockScreen();
        break;
      }
      case 'lock-submit': submitLock(); break;
      case 'lock-cancel': finishLockScreen(); render(); break;
      case 'lock-forgot': {
        confirmDialog('잠금 초기화', '잠금 비밀번호를 지우고 잠금을 끕니다. 저장된 일기 데이터는 그대로 남아요. 계속할까요?', '잠금 초기화', true).then(function (ok) {
          if (!ok) return;
          state.settings.lockEnabled = false; state.settings.lockSalt = ''; state.settings.lockHash = ''; state.settings.lockType = 'pin';
          saveSettings();
          state.ui.locked = false;
          finishLockScreen();
          toast('잠금을 초기화했어요. 데이터는 그대로입니다.');
          render();
        });
        break;
      }
      case 'lock-setup': startLockSetup(ds.kind || 'pin'); break;
      case 'lock-disable': {
        confirmDialog('잠금 끄기', '앱 잠금을 끌까요? 저장된 일기 데이터는 그대로 남습니다.', '잠금 끄기', true).then(function (ok) {
          if (!ok) return;
          state.settings.lockEnabled = false; state.settings.lockSalt = ''; state.settings.lockHash = '';
          saveSettings(); toast('앱 잠금을 껐어요.'); if (state.ui.view === 'settings') render();
        });
        break;
      }

      /* --- 오늘 일기 쓰기 (FAB · 알림 · 홈) --- */
      case 'write-today': openWriteToday(); break;
      case 'scroll-top': scrollCurrentToTop(); break;
      case 'recent-open': openRecentSwitcher(); break;
      case 'recent-close': closeRecentSwitcher(); break;
      case 'recent-switch': recentSwitch(ds.kind, ds.id); break;
      /* --- v1.3.14 홈: 명언 · 자유 카드 · 홈 화면 구성 --- */
      case 'home-quote-shuffle': {
        var ql = homeQuotes();
        if (!ql.length) { toast('명언이 없어요. ✎로 추가해 보세요.'); break; }
        var curQ = homeQuoteCurrent();
        var ci = curQ ? ql.indexOf(curQ) : 0;
        state.ui.home.quoteIdx = (ci + 1 + ql.length) % ql.length;
        if (ql.length === 1) state.ui.home.quoteIdx = 0;
        render();
        break;
      }
      case 'home-free-shuffle': {
        var fcid = ds.type === 'free2' ? 'free2' : 'free1';
        var fc = homeFreeCard(fcid);
        if (!fc || !fc.items || fc.items.length < 2) { if (!fc || !fc.items || !fc.items.length) toast('아직 적어 둔 문장이 없어요.'); break; }
        if (!state.ui.home.freeIdx) state.ui.home.freeIdx = { free1: 0, free2: 0 };
        state.ui.home.freeIdx[fcid] = (((state.ui.home.freeIdx[fcid] || 0) + 1) % fc.items.length);
        render();
        break;
      }
      case 'home-card-edit': {
        var ctype = ds.type === 'free1' || ds.type === 'free2' ? ds.type : 'quotes';
        state.ui.home.cardEdit = { type: ctype };
        render();
        break;
      }
      case 'home-card-edit-close': state.ui.home.cardEdit = null; render(); break;
      case 'home-card-add': {
        var atype = ds.type === 'free1' || ds.type === 'free2' ? ds.type : 'quotes';
        var tinp = document.getElementById('home-card-new-text');
        var atxt = tinp ? String(tinp.value || '').trim().slice(0, atype === 'quotes' ? 300 : 400) : '';
        if (!atxt) { toast('문장을 입력해 주세요.', 'error'); break; }
        if (atype === 'quotes') {
          var ainp = document.getElementById('home-card-new-author');
          var aut = ainp ? String(ainp.value || '').trim().slice(0, 60) : '';
          if (!Array.isArray(state.data.quotes)) state.data.quotes = defaultQuotes();
          state.data.quotes.push({ id: newId('q'), text: atxt, author: aut });
          state.ui.home.quoteIdx = state.data.quotes.length - 1;
          if (tinp) tinp.value = '';
          if (ainp) ainp.value = '';
          saveData(); toast('명언을 추가했어요.');
        } else {
          var fcard = homeFreeCard(atype);
          if (!fcard) break;
          fcard.items.push({ id: newId(atype), text: atxt });
          state.ui.home.freeIdx = state.ui.home.freeIdx || {};
          state.ui.home.freeIdx[atype] = fcard.items.length - 1;
          if (tinp) tinp.value = '';
          saveData(); toast('문장을 추가했어요.');
        }
        render();
        break;
      }
      case 'home-card-item-edit': {
        var etype = ds.type === 'free1' || ds.type === 'free2' ? ds.type : 'quotes';
        var eid = ds.id;
        var curItem = etype === 'quotes' ? findQuote(eid) : findFreeItem(etype, eid);
        if (!curItem) break;
        (function (it, tp, iid) {
          openModal({
            title: tp === 'quotes' ? '명언 수정' : '문장 수정', body: '<p>내용을 고쳐 주세요.</p>',
            input: { value: it.text, placeholder: '문장', maxLength: tp === 'quotes' ? 300 : 400 },
            buttons: [{ label: '취소', value: 'cancel' }, { label: '저장', value: 'ok', kind: 'primary' }]
          }).then(function (v) {
            if (v == null || v === 'cancel') return;
            var nt = String(v).trim().slice(0, tp === 'quotes' ? 300 : 400);
            if (!nt) return;
            var target = tp === 'quotes' ? findQuote(iid) : findFreeItem(tp, iid);
            if (!target) return;
            target.text = nt;
            saveData(); toast('고쳤어요.'); render();
          });
        })(curItem, etype, eid);
        break;
      }
      case 'home-card-item-delete': {
        var dtype = ds.type === 'free1' || ds.type === 'free2' ? ds.type : 'quotes';
        var did = ds.id;
        if (dtype === 'quotes') {
          state.data.quotes = homeQuotes().filter(function (q) { return q.id !== did; });
          state.ui.home.quoteIdx = null;
        } else {
          var dcard = homeFreeCard(dtype);
          if (dcard) {
            dcard.items = dcard.items.filter(function (it) { return it.id !== did; });
            if (state.ui.home.freeIdx) state.ui.home.freeIdx[dtype] = 0;
          }
        }
        saveData(); toast('삭제했어요.'); render();
        break;
      }
      case 'home-card-reset': {
        state.data.quotes = defaultQuotes();
        state.ui.home.quoteIdx = null;
        saveData(); toast('기본 명언으로 되돌렸어요.'); render();
        break;
      }
      case 'home-card-move': {
        var lay = homeLayout();
        var mcard = ds.card, mdir = ds.dir === 'down' ? 1 : -1;
        var mi = lay.order.indexOf(mcard);
        var mj = mi + mdir;
        if (mi >= 0 && mj >= 0 && mj < lay.order.length) {
          var tmpC = lay.order[mi]; lay.order[mi] = lay.order[mj]; lay.order[mj] = tmpC;
          saveHomeLayout(lay);
          render();
        }
        break;
      }
      case 'home-card-visible-toggle': {
        var lay2 = homeLayout();
        var hcard = ds.card;
        if (HOME_CARD_IDS.indexOf(hcard) >= 0) {
          if (lay2.hidden[hcard]) delete lay2.hidden[hcard]; else lay2.hidden[hcard] = true;
          saveHomeLayout(lay2);
          render();
        }
        break;
      }
      case 'draft-resume': resumePendingDraft(); break;
      case 'draft-discard': {
        confirmDialog('임시저장 초안 버리기', '임시저장한 초안을 버릴까요? 버린 초안은 되돌릴 수 없어요.', '버리기', true).then(function (ok) {
          if (ok) discardPendingDraft();
        });
        break;
      }

      /* --- 화면 테마 (라이트 종이색 / 다크 검정) --- */
      case 'theme-toggle': {
        var nt = setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
        toast(nt === 'dark' ? '다크(검정) 테마로 바꿨어요.' : '라이트(종이색) 테마로 바꿨어요.');
        if (state.ui.view === 'settings') render();
        break;
      }
      case 'start-tab-set': {
        var stv = ds.tab;
        if (!startTabValid(stv)) stv = 'home';
        state.settings.startTab = stv;
        saveSettings();
        toast('앱을 열면 ' + startTabLabel(stv) + ' 화면부터 열려요.');
        render();
        break;
      }
      case 'theme-set': {
        var nt2 = setTheme(ds.theme === 'dark' ? 'dark' : 'light');
        toast(nt2 === 'dark' ? '다크(검정) 테마로 바꿨어요.' : '라이트(종이색) 테마로 바꿨어요.');
        if (state.ui.view === 'settings') render();
        break;
      }

      /* --- 홈 --- */
      case 'memory-mode': {
        state.ui.home.memoryMode = ds.mode === 'random' ? 'random' : 'today';
        var picked = randomMemory();
        state.ui.home.memoryId = picked ? picked.id : null;
        render();
        break;
      }
      case 'memory-shuffle': {
        var p2 = randomMemory();
        state.ui.home.memoryId = p2 ? p2.id : null;
        render();
        break;
      }
      case 'home-open-dday': {
        navMarkCurrent();
        state.ui.view = 'schedule';
        var sh = state.ui.schedule;
        sh.tab = 'ddays'; sh.query = ''; sh.selectedType = null; sh.selectedId = null; sh.mode = 'none'; sh.draft = null;
        if (ds.type === 'dday' || ds.type === 'schedule' || ds.type === 'memorial') {
          var hit = ds.type === 'dday' ? ddayFind(ds.id) : (ds.type === 'memorial' ? findMemorial(ds.id) : findSchedule(ds.id));
          if (hit) { sh.selectedType = ds.type; sh.selectedId = hit.id; sh.mode = 'read'; }
        } else if (ds.type === 'holiday') {
          sh.tab = 'events'; sh.eventFilter = 'holiday';
        }
        navPush('view');
        render();
        break;
      }
      case 'home-open-goal': {
        var gHome = goalFind(ds.id);
        if (!gHome) break;
        navMarkCurrent();
        state.ui.view = 'schedule';
        var sg = state.ui.schedule;
        sg.tab = 'goals'; sg.query = ''; sg.selectedType = 'goal'; sg.selectedId = gHome.id; sg.mode = 'read'; sg.draft = null;
        navPush('editor');
        render();
        break;
      }
      case 'goto-schedule-tab': {
        navMarkCurrent();
        state.ui.view = 'schedule';
        var stab = state.ui.schedule;
        stab.tab = (ds.tab === 'plans' || ds.tab === 'ddays' || ds.tab === 'events') ? ds.tab : 'goals';
        stab.selectedType = null; stab.selectedId = null; stab.mode = 'none'; stab.draft = null; stab.query = '';
        navPush('view');
        render();
        break;
      }
      case 'open-diary-from-home': {
        var dHome = findDiary(ds.id);
        if (!dHome) break;
        navMarkCurrent();
        state.ui.view = 'diary'; state.ui.diary.query = ''; state.ui.diary.mobileTab = 'list';
        openDiaryEntry(dHome.id, true);
        /* v1.3.14: 홈 '다시 꺼낸 하루'에서 열었으면 시작 화면 설정과 무관하게 뒤로가기 → 홈 */
        state.ui.diary.fromHome = true;
        break;
      }
      case 'open-essay-from-home': {
        var eHome = findEssay(ds.id);
        if (!eHome) break;
        navMarkCurrent();
        state.ui.view = 'essay'; state.ui.essay.query = ''; state.ui.essay.filter = 'all'; state.ui.essay.selectedType = 'essay'; state.ui.essay.selectedId = eHome.id; state.ui.essay.mode = 'read'; state.ui.essay.draft = null;
        navPush('editor');
        render();
        break;
      }
      case 'home-month-prev':
      case 'home-month-next': {
        var cur = state.ui.home.month || todayISO().slice(0, 7);
        var yy = parseInt(cur.slice(0, 4), 10), mm2 = parseInt(cur.slice(5, 7), 10);
        if (action === 'home-month-prev') { mm2 -= 1; if (mm2 < 1) { mm2 = 12; yy -= 1; } }
        else { mm2 += 1; if (mm2 > 12) { mm2 = 1; yy += 1; } }
        state.ui.home.month = yy + '-' + pad2(mm2);
        render();
        break;
      }
      case 'goto-diary-month': {
        navMarkCurrent();
        state.ui.view = 'calendar'; state.ui.diary.month = ds.month || todayISO().slice(0, 7);
        state.ui.diary.mode = 'none'; state.ui.diary.draft = null; state.ui.diary.query = '';
        state.ui.diary.calDate = null; state.ui.diary.weekAnchor = state.ui.diary.month + '-01'; state.ui.diary.editorOpen = false;
        state.ui.diary.returnFrom = null;
        navPush('view');
        render();
        break;
      }
      case 'goto-diary-date': {
        if (state.ui.locked) break;
        openDiaryDate(ds.date);
        break;
      }

      /* --- 일기장 --- */
      case 'diary-prev':
      case 'diary-next':
      case 'cal-prev':
      case 'cal-next': {
        var du = state.ui.diary;
        var step = (action === 'diary-prev' || action === 'cal-prev') ? -1 : 1;
        if (state.ui.view === 'calendar' || action === 'cal-prev' || action === 'cal-next') {
          calStep(step);
          break;
        }
        /* v1.3.14: 목록 보기 방식(월/년)에 맞춰 화살표 이동 */
        if (state.ui.view === 'diary' && du.mobileTab !== 'photo') {
          if (diaryListShift(step) !== '') break;
        }
        var ym = (du.month || todayISO().slice(0, 7)).split('-');
        var y2 = parseInt(ym[0], 10), m2 = parseInt(ym[1], 10);
        m2 += step;
        if (m2 < 1) { m2 = 12; y2 -= 1; }
        if (m2 > 12) { m2 = 1; y2 += 1; }
        du.month = y2 + '-' + pad2(m2);
        syncCalDateToMonth();
        render();
        break;
      }
      case 'diary-today': {
        var t = todayISO();
        state.ui.diary.calView = state.ui.diary.calView || 'month';
        state.ui.diary.month = t.slice(0, 7);
        state.ui.diary.calDate = t;
        state.ui.diary.weekAnchor = t;
        render();
        break;
      }
      case 'diary-tab': state.ui.diary.mobileTab = (ds.tab === 'photo') ? 'photo' : 'list'; render(); break;
      case 'diary-photo-scope': {
        var psc = ds.scope;
        state.ui.diary.photoScope = (psc === 'all' || psc === 'allphotos' || psc === 'years') ? psc : 'year';
        render();
        break;
      }
      case 'diary-photo-view': state.ui.diary.photoView = ds.view === 'feed' ? 'feed' : 'grid'; render(); break;
      case 'diary-photo-size': state.ui.diary.photoSize = (ds.size === 'sm' || ds.size === 'lg') ? ds.size : 'md'; render(); break;
      case 'feed-prev': feedStep(ds.id, -1); break;
      case 'feed-next': feedStep(ds.id, 1); break;
      case 'feel-stats': openFeelStats(); break;
      case 'print-pdf': doPrintPdf(ds.scope || state.ui.print.scope || 'all'); break;
      case 'diary-cal-select': {
        /* v1.3.14: 월간 달력은 날짜 바텀시트, 주간 달력은 선택만 */
        if (state.ui.diary.calView === 'week') selectDiaryDate(ds.date);
        else openCalDaySheet(ds.date);
        break;
      }
      case 'cal-sheet-close': closeCalDaySheet(); break;
      case 'diary-cal-entry': {
        var uiCe = state.ui.diary;
        navMarkCurrent();
        uiCe.calDate = ds.date; uiCe.month = ds.date.slice(0, 7); uiCe.weekAnchor = ds.date; uiCe.labelEdit = false;
        openDiaryEntry(ds.id, true);
        break;
      }
      case 'diary-open-past': openDiaryPast(ds.id); break;
      case 'diary-cal-mode': state.ui.diary.calMode = ds.mode === 'feel' ? 'feel' : 'title'; render(); break;
      case 'diary-cal-view': {
        var uiCv = state.ui.diary;
        uiCv.calView = (ds.view === 'week') ? 'week' : 'month';
        if (uiCv.calView === 'week' && !uiCv.weekAnchor) uiCv.weekAnchor = uiCv.calDate || todayISO();
        render();
        break;
      }
      case 'diary-list-preset': {
        var uiP = state.ui.diary;
        var validPreset = false;
        for (var pi = 0; pi < DIARY_FILTERS.length; pi++) if (DIARY_FILTERS[pi][0] === ds.preset) validPreset = true;
        uiP.listMode = validPreset ? ds.preset : 'month';
        if (uiP.listMode === 'thisYear') uiP.listYear = todayISO().slice(0, 4);
        render();
        break;
      }
      case 'diary-list-prev':
      case 'diary-list-next': {
        var uiLm = state.ui.diary;
        var lym = (uiLm.month || todayISO().slice(0, 7)).split('-');
        var ly = parseInt(lym[0], 10), lm = parseInt(lym[1], 10) + (action === 'diary-list-prev' ? -1 : 1);
        if (lm < 1) { lm = 12; ly -= 1; }
        if (lm > 12) { lm = 1; ly += 1; }
        uiLm.month = ly + '-' + pad2(lm);
        uiLm.listMode = 'month';
        render();
        break;
      }
      case 'diary-open-date': openDiaryDate(ds.date); break;
      case 'diary-open-entry': openDiaryEntry(ds.id); break;
      case 'diary-open-entry-edit': openDiaryEntryEdit(ds.id); break;
      case 'diary-write-date': openDiaryNewOnDate(ds.date); break;
      case 'diary-edit': {
        var ui = state.ui.diary;
        var curD = ui.selectedId ? findDiary(ui.selectedId) : null;
        if (!curD) break;
        navMarkCurrent();
        ui.draft = draftFromDiary(curD); ui.mode = 'edit'; ui.editorOpen = true; ui.labelEdit = false;
        richStart('diary');
        navPush('editor');
        render();
        break;
      }
      case 'diary-emoji': {
        var uiEm = state.ui.diary;
        if (!uiEm.draft) break;
        var em = ds.emoji || '';
        uiEm.draft.feelEmoji = (uiEm.draft.feelEmoji === em) ? '' : em;
        render();
        break;
      }
      case 'diary-mood-toggle': diaryToggleMood(); break;
      case 'diary-sec-toggle': diarySecToggle(ds.sec || ''); break;
      case 'toggle-area-labels': state.ui.diary.labelEdit = !state.ui.diary.labelEdit; render(); break;
      case 'reset-area-labels': {
        state.settings.areaLabels = DEFAULT_AREA_LABELS.slice(); saveSettings(); toast('메모 3칸 이름을 기본값으로 되돌렸어요.'); render();
        break;
      }
      case 'diary-save': saveDiaryDraft(); break;
      case 'diary-delete': deleteDiaryCurrent(); break;
      case 'diary-close': navBack(doDiaryCloseDirect); break;
      case 'diary-photo-remove': {
        var udp = state.ui.diary.draft;
        if (udp && udp.photos) { udp.photos = udp.photos.filter(function (p) { return p.id !== ds.id; }); render(); }
        break;
      }
      case 'photo-open': {
        state.ui.lightbox = { diaryId: ds.diary, index: parseInt(ds.index, 10) || 0 };
        renderLightbox();
        break;
      }
      case 'photo-close': {
        state.ui.lightbox = null;
        renderLightbox();
        break;
      }
      case 'photo-close-bg': {
        /* 빈 배경(오버레이 바깥)을 누를 때만 닫기 — 사진 자체를 눌렀을 때는 유지 */
        if (ev && ev.target === el) { state.ui.lightbox = null; renderLightbox(); }
        break;
      }
      case 'photo-prev':
      case 'photo-next': {
        var lb = state.ui.lightbox;
        if (lb) {
          var lbd = findDiary(lb.diaryId);
          var lph = lbd ? diaryAllPhotos(lbd) : [];
          if (lph.length) {
            var ni = (lb.index + (action === 'photo-next' ? 1 : -1) + lph.length) % lph.length;
            state.ui.lightbox = { diaryId: lb.diaryId, index: ni };
            renderLightbox();
          }
        }
        break;
      }
      case 'diary-backcolor': {
        var ud = state.ui.diary.draft;
        if (ud) { ud.backColor = hexToAccessColor(ds.color); render(); }
        break;
      }
      case 'diary-back-remove': {
        var ud2 = state.ui.diary.draft;
        if (ud2) { ud2.back = null; render(); }
        break;
      }

      /* --- 글씨체·크기 --- */
      case 'font-dec': changeFontSize(-1); break;
      case 'font-inc': changeFontSize(1); break;
      case 'font-preset': state.settings.fontFamily = normalizeFontFamily(ds.font); saveSettings(); applyTypography(); render(); break;
      case 'font-size-preset': state.settings.fontSize = Math.min(24, Math.max(13, parseInt(ds.size, 10) || 16)); saveSettings(); applyTypography(); render(); break;

      /* --- 손가는 대로 (수필·메모·편지 통합 + 접이식 폴더 레일) --- */
      case 'memo-open': memoOpen(ds.type === 'letter' ? 'letter' : 'essay', ds.id); break;
      case 'memo-rail-toggle': state.ui.essay.railOpen = !state.ui.essay.railOpen; render(); break;
      case 'memo-filter':
        state.ui.essay.filter = ds.filter || 'all';
        state.ui.essay.mode = 'none'; state.ui.essay.draft = null; state.ui.essay.selectedType = null; state.ui.essay.selectedId = null;
        render();
        break;
      case 'open-memo-folder': {
        state.ui.view = 'essay';
        state.ui.essay.filter = ds.folder || 'all';
        state.ui.essay.mode = 'none'; state.ui.essay.draft = null; state.ui.essay.selectedType = null; state.ui.essay.selectedId = null;
        render();
        break;
      }
      case 'memo-folder-add': memoFolderAdd(); break;
      case 'memo-folder-rename': memoFolderRename(ds.id); break;
      case 'memo-folder-delete': memoFolderDelete(ds.id); break;
      case 'memo-write': memoWriteNew(); break;
      case 'essay-new': memoNew(ds.kind || 'memo'); break;
      case 'essay-open': memoOpen('essay', ds.id); break;
      case 'essay-edit': {
        var eu = state.ui.essay; var ce = (eu.selectedId && eu.selectedType !== 'letter') ? findEssay(eu.selectedId) : null; if (!ce) break;
        navMarkCurrent();
        eu.draft = draftFromEssay(ce); eu.mode = 'edit'; richStart('essay'); navPush('editor'); render();
        break;
      }
      case 'essay-save': saveEssayDraft(); break;
      case 'essay-delete': deleteEssayCurrent(); break;
      case 'essay-close': navBack(doEssayCloseDirect); break;
      case 'essay-backcolor': {
        var ed = state.ui.essay.draft; if (ed) { ed.backColor = hexToAccessColor(ds.color); render(); }
        break;
      }
      case 'essay-back-remove': {
        var ed2 = state.ui.essay.draft; if (ed2) { ed2.back = null; render(); }
        break;
      }
      case 'letter-backcolor': {
        var lbc = state.ui.essay.draft; if (lbc) { lbc.backColor = hexToAccessColor(ds.color); render(); }
        break;
      }
      case 'letter-back-remove': {
        var lbr = state.ui.essay.draft; if (lbr) { lbr.back = null; render(); }
        break;
      }

      /* --- 편지 (손가는 대로의 편지 폴더) --- */
      case 'letter-new': memoNew('letter'); break;
      case 'letter-open': memoOpen('letter', ds.id); break;
      case 'letter-edit': {
        var lu = state.ui.essay; var cl = (lu.selectedId && lu.selectedType === 'letter') ? findLetter(lu.selectedId) : null; if (!cl) break;
        navMarkCurrent();
        lu.draft = draftFromLetter(cl); lu.mode = 'edit'; richStart('essay'); navPush('editor'); render();
        break;
      }
      case 'letter-save': saveLetterDraft(); break;
      case 'letter-delete': deleteLetterCurrent(); break;
      case 'letter-close': navBack(doEssayCloseDirect); break;

      /* --- 일정: 목표 · 월계획 · 디데이 · 일정·기념일 --- */
      case 'schedule-tab': {
        var st0 = state.ui.schedule;
        var okTab = false;
        for (var ti = 0; ti < SCHEDULE_TABS.length; ti++) if (SCHEDULE_TABS[ti][0] === ds.tab) okTab = true;
        st0.tab = okTab ? ds.tab : 'goals';
        st0.selectedId = null; st0.selectedType = null; st0.mode = 'none'; st0.draft = null; st0.query = '';
        render();
        break;
      }
      case 'event-filter': {
        var ef = ds.filter || 'all';
        var okF = false;
        for (var fi = 0; fi < EVENT_FILTERS.length; fi++) if (EVENT_FILTERS[fi][0] === ef) okF = true;
        state.ui.schedule.eventFilter = okF ? ef : 'all';
        render();
        break;
      }
      case 'schedule-new': {
        var su0 = state.ui.schedule;
        navMarkCurrent();
        var tp0 = ds.type === 'goal' || ds.type === 'dday' || ds.type === 'memorial' ? ds.type : 'schedule';
        su0.draft = tp0 === 'goal' ? blankGoal() : (tp0 === 'dday' ? blankDday() : (tp0 === 'memorial' ? blankMemorial() : blankSchedule()));
        su0.mode = 'new'; su0.selectedId = null; su0.selectedType = tp0;
        navPush('editor');
        render();
        break;
      }
      case 'schedule-open': {
        var st = ds.type === 'goal' || ds.type === 'dday' || ds.type === 'holiday' || ds.type === 'memorial' ? ds.type : 'schedule';
        var it;
        if (st === 'goal') it = goalFind(ds.id);
        else if (st === 'dday') it = ddayFind(ds.id);
        else if (st === 'holiday') it = KR_HOLIDAYS[ds.id] ? { id: ds.id, title: KR_HOLIDAYS[ds.id], date: ds.id.slice(5) } : null;
        else if (st === 'memorial') it = findMemorial(ds.id);
        else it = findSchedule(ds.id);
        if (!it) break;
        navMarkCurrent();
        state.ui.schedule.selectedType = st; state.ui.schedule.selectedId = st === 'holiday' ? ds.id : it.id; state.ui.schedule.mode = 'read'; state.ui.schedule.draft = null;
        navPush('editor');
        render();
        break;
      }
      case 'schedule-edit': {
        var su = state.ui.schedule;
        var suDraft = null;
        var st2 = su.selectedType;
        if (st2 === 'holiday') { toast('내장 공휴일은 수정할 수 없어요.'); break; }
        if (st2 === 'goal') {
          var cg = goalFind(su.selectedId); if (!cg) break;
          suDraft = goalDraftFrom(cg);
        } else if (st2 === 'dday') {
          var cd = ddayFind(su.selectedId); if (!cd) break;
          suDraft = ddayDraftFrom(cd);
        } else if (st2 === 'memorial') {
          var cm = findMemorial(su.selectedId); if (!cm) break;
          suDraft = Object.assign({ _new: false, _type: 'memorial' }, cm);
        } else {
          var cs = findSchedule(su.selectedId); if (!cs) break;
          suDraft = Object.assign({ _new: false, _type: 'schedule' }, cs);
        }
        navMarkCurrent();
        su.draft = suDraft; su.mode = 'edit'; navPush('editor'); render();
        break;
      }
      case 'schedule-save': saveScheduleDraft(); break;
      case 'schedule-delete': deleteScheduleCurrent(); break;
      case 'schedule-close': navBack(doScheduleCloseDirect); break;
      case 'goal-item-add': {
        var gi = document.getElementById('goal-item-input');
        var gtxt = gi ? gi.value : '';
        if (goalItemAdd(gtxt)) { render(); }
        else toast('세부 체크 항목을 적어 주세요.', 'error');
        break;
      }
      case 'goal-item-remove': {
        var gidx = parseInt(ds.idx, 10);
        if (goalItemRemove(gidx)) render();
        break;
      }
      case 'plan-add': {
        var pi = document.getElementById('plan-new-input');
        var ptxt = pi ? pi.value : '';
        if (planAdd(ptxt)) { toast('월계획에 추가했어요.'); render(); }
        break;
      }
      case 'plan-edit': {
        var pe = planFind(ds.id);
        if (!pe) break;
        (function (item) {
          openModal({
            title: '월계획 할 일 바꾸기', body: '<p>할 일 내용을 바꿔요.</p>',
            input: { value: item.text, placeholder: '할 일', maxLength: 120 },
            buttons: [{ label: '취소', value: 'cancel' }, { label: '저장', value: 'ok', kind: 'primary' }]
          }).then(function (v) {
            if (v == null || v === 'cancel') return;
            if (planRename(item.id, v)) { toast('바꿨어요.'); render(); }
          });
        })(pe);
        break;
      }
      case 'plan-delete': {
        var pd = planFind(ds.id);
        if (!pd) break;
        (function (item) {
          confirmDialog('월계획 삭제', '‘' + item.text + '’ 항목을 삭제할까요?', '삭제', true).then(function (ok) {
            if (!ok) return;
            planDelete(item.id);
            toast('삭제했어요.');
            render();
          });
        })(pd);
        break;
      }
      case 'plan-carry': { planCarryOver(); render(); break; }
      case 'plan-prev': state.ui.schedule.planMonth = prevMonthOf(planMonthCur()); render(); break;
      case 'plan-next': state.ui.schedule.planMonth = nextMonthOf(planMonthCur()); render(); break;

      /* --- 리치 텍스트 에디터 --- */
      case 'rt-undo': rtUndo(); break;
      case 'rt-redo': rtRedo(); break;
      case 'rt-format-toggle': rtToggleFormat(); break;
      case 'rt-tb-mode': rtCycleTbMode(ds.mode || ''); break;
      case 'rt-code': rtWrapCode(); break;
      case 'rt-quote': rtToggleBlockquote(); break;
      case 'rt-quote-block': rtInsertQuoteBlock(); break;
      case 'rt-link': rtLinkInsert(); break;
      case 'rt-select-all': rtSelectAll(); break;
      case 'rt-cut': rtCut(); break;
      case 'rt-copy': rtCopy(); break;
      case 'rt-paste': rtPaste(); break;
      case 'rt-move-block': rtMoveCurrentBlock(ds.dir === 'down' ? 'down' : 'up'); break;
      case 'rt-move-caret': rtMoveCaret(ds.dir === 'right' ? 'right' : 'left'); break;
      case 'rt-block-top': rtMoveCurrentBlock('top'); break;
      case 'rt-block-bottom': rtMoveCurrentBlock('bottom'); break;
      case 'rt-photo-remove': rtPhotoRemove(ds.photoId || ds.id); break;
      case 'rt-cmd': rtExec(ds.cmd, null); break;
      case 'rt-record': if (state.ui.rec.state === 'idle') rtRecordStart(); else rtRecordStop(); break;
      case 'rt-rec-start': rtRecordStart(); break;
      case 'rt-rec-pause': rtRecordPause(); break;
      case 'rt-rec-resume': rtRecordResume(); break;
      case 'rt-rec-stop': rtRecordStop(); break;
      case 'rt-location': rtGeoLocate(); break;
      case 'rt-location-edit': rtLocationEdit(); break;
      case 'rt-location-remove': rtLocationRemove(); break;
      case 'rt-tag-add': rtTagAdd(); break;
      case 'rt-tag-remove': rtTagRemove(ds.tag); break;
      case 'rt-audio-remove': rtAudioRemove(ds.id); break;

      /* --- 설정: 알림 --- */
      case 'remind-permission': {
        if (!('Notification' in window)) { toast('이 브라우저는 알림을 지원하지 않아요.'); break; }
        Notification.requestPermission().then(function () {
          toast('알림 권한: ' + Notification.permission);
          scheduleReminder();
          if (state.ui.view === 'settings') render();
        });
        break;
      }
      case 'remind-test': {
        if (!('Notification' in window) || Notification.permission !== 'granted') { toast('먼저 [권한 요청]을 눌러 알림을 허용해 주세요.'); break; }
        sendWriteReminder(todayISO());
        break;
      }

      /* --- 설정: 데이터 --- */
      case 'import-trigger': triggerImport(); break;
      case 'export-json': startExportFlow(); break;
      case 'load-sample': loadSampleData(); break;
      case 'clear-data': clearAllData(); break;

      /* --- 설정: Google Drive --- */
      case 'drive-connect': {
        state.ui.drive.message = 'Google 로그인 창을 여는 중...';
        if (state.ui.view === 'settings') render();
        requestToken(false).then(function () {
          state.ui.drive.message = 'Google Drive에 연결되었어요. [지금 동기화]를 눌러 보세요.';
          toast('Google Drive에 연결되었어요.');
          if (state.ui.view === 'settings') render();
        }).catch(function (err) {
          state.ui.drive.message = '연결 실패: ' + (err && err.message ? err.message : '');
          toast(state.ui.drive.message, 'error');
          if (state.ui.view === 'settings') render();
        });
        break;
      }
      case 'drive-disconnect': {
        state.ui.drive.token = null; state.ui.drive.expiresAt = 0; state.ui.drive.cryptPassword = '';
        state.settings.gdriveFileId = ''; state.settings.gdriveLastSyncAt = ''; state.settings.gdriveRemoteModified = '';
        saveSettings();
        saveDriveSyncMeta({});
        state.ui.drive.message = '연결을 해제했어요. (드라이브의 파일은 그대로 남습니다)';
        toast('연결을 해제했어요.');
        if (state.ui.view === 'settings') render();
        break;
      }
      case 'drive-sync': driveSync('sync'); break;
      case 'drive-upload': driveSync('upload'); break;
      case 'drive-download': driveSync('download'); break;

      /* --- 설치 --- */
      case 'install-app': {
        var ip = state.ui.installPrompt;
        if (ip && ip.prompt) {
          ip.prompt();
          ip.userChoice.then(function (choice) {
            state.ui.installPrompt = null;
            if (choice && choice.outcome === 'accepted') toast('앱을 설치했어요.');
            render();
          }).catch(function () { render(); });
        }
        break;
      }

      /* --- 모달 --- */
      case 'modal-btn': {
        var mv = ds.value;
        if (handleCryptoModalButton(mv)) break;
        if (state.ui.modal && state.ui.modal.input && mv === 'ok') {
          var mi = document.getElementById('modal-text-input');
          var mtext = mi ? mi.value.trim() : '';
          if (!mtext) { toast('이름을 입력해 주세요.', 'error'); break; }
          resolveModal(mtext);
        } else {
          resolveModal(mv);
        }
        break;
      }
      case 'modal-overlay': if (ev && ev.target === el) resolveModal(null); break;

      default: break;
    }
  }

  function handleChange(el, ev) {
    var kind = el.dataset.change;
    switch (kind) {
      case 'diary-year': {
        var duy = state.ui.diary;
        var cur = (duy.month || todayISO().slice(0, 7)).split('-');
        duy.month = (el.value || cur[0]) + '-' + cur[1];
        if (duy.calView === 'week') duy.weekAnchor = duy.month + '-01';
        syncCalDateToMonth();
        render();
        break;
      }
      case 'diary-month': {
        var dum = state.ui.diary;
        var cur2 = (dum.month || todayISO().slice(0, 7)).split('-');
        dum.month = cur2[0] + '-' + pad2(parseInt(el.value, 10) || 1);
        if (dum.calView === 'week') dum.weekAnchor = dum.month + '-01';
        syncCalDateToMonth();
        render();
        break;
      }
      case 'diary-list-year': {
        var dly = state.ui.diary;
        var lc = (dly.month || todayISO().slice(0, 7)).split('-');
        dly.month = (el.value || lc[0]) + '-' + lc[1];
        dly.listMode = 'month';
        render();
        break;
      }
      case 'diary-list-month': {
        var dlm = state.ui.diary;
        var lc2 = (dlm.month || todayISO().slice(0, 7)).split('-');
        dlm.month = lc2[0] + '-' + pad2(parseInt(el.value, 10) || 1);
        dlm.listMode = 'month';
        render();
        break;
      }
      case 'diary-filter': state.ui.diary.onlyWithDiary = !!el.checked; render(); break;
      case 'search-year': state.ui.search.year = el.value || ''; renderSearchResults(); break;
      case 'home-free-title': {
        var ftp = el.dataset.type === 'free2' ? 'free2' : 'free1';
        var ftc = homeFreeCard(ftp);
        if (!ftc) break;
        var ntitle = str(el.value).trim().slice(0, 40) || FREE_CARD_DEFAULT_TITLES[ftp];
        ftc.title = ntitle;
        saveData();
        toast('카드 제목을 ‘' + ntitle + '’(으)로 바꿨어요.');
        render();
        break;
      }
      case 'area-label': {
        var ali = parseInt(el.dataset.idx, 10);
        if (isNaN(ali) || ali < 0 || ali > 2) break;
        var alv = str(el.value).trim().slice(0, 24) || DEFAULT_AREA_LABELS[ali];
        el.value = alv;
        var arr = areaLabels(); arr[ali] = alv; state.settings.areaLabels = arr; saveSettings();
        var lblEl = document.querySelector('[data-area-label="' + ali + '"]');
        if (lblEl) lblEl.textContent = alv;
        var ta = document.querySelector('textarea[data-field="area' + ali + '"]');
        if (ta) ta.setAttribute('placeholder', alv);
        toast('메모 ' + (ali + 1) + '번 칸 이름을 ‘' + alv + '’로 바꿨어요.');
        break;
      }
      case 'area-label-setting': {
        var asi = parseInt(el.dataset.idx, 10);
        if (isNaN(asi) || asi < 0 || asi > 2) break;
        var asv = str(el.value).trim().slice(0, 24) || DEFAULT_AREA_LABELS[asi];
        el.value = asv;
        var asarr = areaLabels(); asarr[asi] = asv; state.settings.areaLabels = asarr; saveSettings();
        toast('메모 ' + (asi + 1) + '번 칸 이름을 ‘' + asv + '’로 바꿨어요.');
        break;
      }
      case 'holidays-toggle': {
        state.settings.showHolidays = !!el.checked; saveSettings();
        toast(state.settings.showHolidays ? '대한민국 최신 공휴일을 달력·기념일·오늘은에 표시해요.' : '공휴일 표시를 껐어요. (개인 기념일·일정은 그대로 보여요)');
        render();
        break;
      }
      case 'diary-back-upload': handleBackUpload('diary', el); break;
      case 'essay-back-upload': handleBackUpload('essay', el); break;
      case 'import-file': {
        var file = el.files && el.files[0];
        if (!file) break;
        var reader = new FileReader();
        reader.onload = function () { importFromText(String(reader.result || '')); };
        reader.onerror = function () { toast('파일을 읽지 못했어요.', 'error'); };
        reader.readAsText(file, 'utf-8');
        break;
      }
      case 'remind-toggle': {
        if (el.checked) {
          if (!('Notification' in window)) { toast('이 브라우저는 알림을 지원하지 않아요.', 'error'); state.settings.remindEnabled = false; saveSettings(); render(); break; }
          var enable = function (perm) {
            if (perm === 'granted') {
              state.settings.remindEnabled = true;
              /* 오늘 알림 시각이 이미 지났다면 오늘은 건너뛰고 내일부터 */
              var p = (state.settings.remindTime || '22:00').split(':');
              var now = new Date();
              var due = new Date(now.getFullYear(), now.getMonth(), now.getDate(), parseInt(p[0], 10) || 0, parseInt(p[1], 10) || 0, 0, 0);
              if (now.getTime() >= due.getTime()) state.settings.lastRemindDate = todayISO();
              saveSettings(); scheduleReminder();
              toast('매일 ' + (state.settings.remindTime || '22:00') + '에 알려 드릴게요.');
            } else {
              state.settings.remindEnabled = false; saveSettings();
              toast('알림 권한이 필요해요. 브라우저 설정에서 알림을 허용해 주세요.', 'error');
            }
            render();
          };
          if (Notification.permission === 'granted') enable('granted');
          else Notification.requestPermission().then(enable).catch(function () { enable('denied'); });
        } else {
          state.settings.remindEnabled = false; saveSettings(); scheduleReminder(); render();
          toast('일기쓰기 알림을 껐어요.');
        }
        break;
      }
      case 'remind-time': {
        state.settings.remindTime = el.value || '22:00';
        if (state.settings.lastRemindDate === todayISO()) state.settings.lastRemindDate = '';
        saveSettings(); scheduleReminder();
        toast('알림 시각을 ' + state.settings.remindTime + '로 바꿨어요.');
        break;
      }
      case 'autolock': state.settings.autoLock = el.value || '1'; saveSettings(); toast('자동 잠금: ' + (el.options && el.selectedIndex >= 0 ? el.options[el.selectedIndex].text : el.value)); break;
      case 'drive-auto': state.settings.gdriveAutoUpload = !!el.checked; saveSettings(); toast(state.settings.gdriveAutoUpload ? '저장할 때 자동으로 드라이브에 올려요.' : '자동 업로드를 껐어요.'); break;
      case 'drive-encrypt': {
        state.settings.gdriveEncrypt = !!el.checked;
        if (!el.checked) state.ui.drive.cryptPassword = '';
        saveSettings();
        toast(el.checked ? '드라이브 파일도 비밀번호로 암호화해 올려요. 올리거나 가져올 때 비밀번호를 물어요.' : '드라이브 암호화를 껐어요. (드라이브 파일은 그대로)');
        if (state.ui.view === 'settings') render();
        break;
      }
      case 'crypto-encrypt-toggle': {
        var cbox = document.getElementById('crypto-fields');
        if (cbox) cbox.hidden = !el.checked;
        var cerr = document.getElementById('crypto-error');
        if (cerr) cerr.textContent = '';
        break;
      }
      case 'diary-photo-upload': handleDiaryPhotoUpload(el); break;
      case 'cal-filter-diary': state.ui.diary.calFilterDiary = !!el.checked; render(); break;
      case 'cal-filter-event': state.ui.diary.calFilterEvent = !!el.checked; render(); break;
      case 'schedule-repeat-yearly': {
        var srep = state.ui.schedule.draft;
        if (!srep || srep._type !== 'memorial') break;
        srep.repeatYearly = !!el.checked;
        if (!srep.repeatYearly && (srep.year == null || !(Number(srep.year) >= 1900))) srep.year = parseInt(todayISO().slice(0, 4), 10);
        render();
        break;
      }
      case 'home-plan-check': { planToggle(el.dataset.id); render(); break; }
      case 'goal-item-toggle': { if (goalItemToggle(parseInt(el.dataset.idx, 10))) render(); break; }
      case 'goal-read-toggle': { if (goalReadToggle(el.dataset.goal, el.dataset.item)) render(); break; }
      case 'plan-toggle': { planToggle(el.dataset.id); render(); break; }
      case 'plan-year': {
        var pmc = planMonthCur().split('-');
        state.ui.schedule.planMonth = (el.value || pmc[0]) + '-' + pmc[1];
        render();
        break;
      }
      case 'plan-month': {
        var pmc2 = planMonthCur().split('-');
        state.ui.schedule.planMonth = pmc2[0] + '-' + pad2(parseInt(el.value, 10) || 1);
        render();
        break;
      }
      case 'rt-camera-input':
      case 'rt-photo-input': handleRichPhotoInput(el); break;
      case 'rt-color': {
        var ck = el.dataset.kind === 'back' ? 'hiliteColor' : 'foreColor';
        var cok = rtExec(ck, el.value);
        if (!cok && el.dataset.kind === 'back') rtExec('backColor', el.value);
        break;
      }
      case 'print-scope': {
        var ps = el.value || 'all';
        var psOk = false;
        for (var psi = 0; psi < PRINT_SCOPES.length; psi++) if (PRINT_SCOPES[psi][0] === ps) psOk = true;
        state.ui.print.scope = psOk ? ps : 'all';
        /* v1.3.12: '기간 직접 지정'이면 시작일·종료일 입력 줄을 보여 주려고 설정 화면을 다시 그림 */
        if (state.ui.print.scope === 'range') {
          var rb0 = printRangeBounds();
          if (!validDateStr(state.ui.print.from)) state.ui.print.from = rb0.from;
          if (!validDateStr(state.ui.print.to)) state.ui.print.to = rb0.to;
        }
        if (state.ui.view === 'settings') render();
        break;
      }
      default: break;
    }
  }

  var diaryAutosaveTimer = null;
  function queueDiaryDraftAutosave() {
    var du = state.ui.diary;
    if (!du || !du.draft || (du.mode !== 'edit' && du.mode !== 'new')) return;
    if (diaryAutosaveTimer) { try { clearTimeout(diaryAutosaveTimer); } catch (e0) { /* noop */ } }
    diaryAutosaveTimer = setTimeout(function () {
      diaryAutosaveTimer = null;
      try { syncRichDraftFromDom(); if (state.ui.diary.draft) savePendingDraft(state.ui.diary.draft); } catch (e1) { /* noop */ }
    }, 700);
  }
  function handleInput(el, ev) {
    var kind = el.dataset.input;
    /* v1.3.8: 날짜 한 줄 입력 — 타이핑 중 자동 하이픈 + 유효한 날짜면 바로 반영 */
    if (el.dataset && el.dataset.dateText) { handleDateTextInput(el); return; }
    switch (kind) {
      case 'diary-query': state.ui.diary.query = el.value; refreshDiaryList(); break;
      case 'essay-query': state.ui.essay.query = el.value; refreshEssayList(); break;
      case 'letter-query': state.ui.essay.query = el.value; refreshEssayList(); break;
      case 'schedule-query': state.ui.schedule.query = el.value; refreshScheduleList(); break;
      case 'diary-field': {
        var d = state.ui.diary.draft; if (!d) break;
        var f = el.dataset.field;
        if (f === 'area0' || f === 'area1' || f === 'area2') d.areas[parseInt(f.slice(4), 10)] = el.value;
        else if (f === 'wakeup' || f === 'sleep') d[f] = el.value;
        else d[f] = el.value;
        if (f === 'feel') refreshFeelToggleText();
        if (f === 'date') refreshDiaryEditExtras();  /* 날짜 변경 → 아래 '오늘은' 즉시 갱신 */
        if (currentRichKind() === 'diary') queueDiaryDraftAutosave();
        break;
      }
      case 'rt-editor': {
        syncRichDraftFromDom();
        richPushHistory();
        if (currentRichKind() === 'diary') queueDiaryDraftAutosave();
        break;
      }
      case 'goal-field': {
        var gd = state.ui.schedule.draft; if (!gd || gd._type !== 'goal') break;
        gd[el.dataset.field] = el.value;
        break;
      }
      case 'dday-field': {
        var ddR = state.ui.schedule.draft; if (!ddR || ddR._type !== 'dday') break;
        ddR[el.dataset.field] = el.value;
        if (el.dataset.field === 'date') {
          var prevEl = document.getElementById('dday-preview');
          if (prevEl) prevEl.textContent = ddaysRowLabel({ type: 'dday', days: validDateStr(ddR.date) ? ddayDaysFromDate(ddR.date) : null });
        }
        break;
      }
      case 'goal-new-item':
      case 'plan-new':
        break;
      case 'diary-backcolor': {
        var d2 = state.ui.diary.draft; if (!d2) break;
        d2.backColor = hexToAccessColor(el.value);
        break;
      }
      case 'essay-field': {
        var e = state.ui.essay.draft; if (!e) break;
        e[el.dataset.field] = el.value;
        break;
      }
      case 'essay-backcolor': { var e2 = state.ui.essay.draft; if (e2) e2.backColor = hexToAccessColor(el.value); break; }
      case 'letter-field': {
        var l = state.ui.essay.draft; if (!l) break;
        l[el.dataset.field] = el.value;
        break;
      }
      case 'schedule-field': {
        var s = state.ui.schedule.draft; if (!s) break;
        var f2 = el.dataset.field;
        if (el.type === 'checkbox') s[f2] = el.checked ? 1 : 0;
        else if (f2 === 'flag' || f2 === 'alarm' || f2 === 'section') s[f2] = el.value === '' ? 0 : el.value;
        else s[f2] = el.value;
        break;
      }
      case 'schedule-date-full': {
        var s3 = state.ui.schedule.draft; if (!s3) break;
        var dv = str(el.value);
        if (!validDateStr(dv)) break;
        s3.date = dv.slice(5);
        s3.year = parseInt(dv.slice(0, 4), 10);
        break;
      }
      case 'font-size': {
        var size = parseInt(el.value, 10) || 16;
        state.settings.fontSize = size; saveSettings(); applyTypography();
        break;
      }
      case 'drive-client-id': {
        state.settings.gdriveClientId = (el.value || '').trim();
        saveSettings();
        break;
      }
      default: break;
    }
  }

  /* ---------------------------------------------------------------------
   * 25. 초기화
   * ------------------------------------------------------------------- */
  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').then(function (reg) {
        reg.addEventListener('updatefound', function () {
          var nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', function () {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              try { nw.postMessage({ type: 'SKIP_WAITING' }); } catch (e) { /* noop */ }
            }
          });
        });
      }).catch(function (err) {
        try { console.warn('[withme] 서비스 워커 등록 실패', err); } catch (e) { /* noop */ }
      });
    });
  }

  /* v1.3.14: 보기(읽기) 화면 본문 더블탭 → 수정 모드 (사진·라이트박스·버튼·링크는 제외) */
  function readDblTapAllowed(target) {
    if (!target || typeof target.closest !== 'function') return false;
    if (!target.closest('.read-content')) return false;
    if (state.ui.view !== 'diary' || state.ui.diary.mode !== 'read') return false;
    if (state.ui.lightbox) return false;
    if (target.closest('img, figure, .rt-photo-block, .rt-photo, .rt-photo-del, .read-photo, .read-photos, button, a, audio, video, input, textarea, select, [data-action], #lightbox-root')) return false;
    return true;
  }
  function handleReadDoubleTapEvent(ev) {
    var t = ev && ev.target;
    if (!readDblTapAllowed(t)) { state.ui.lastReadTap = null; return false; }
    var now = Date.now();
    var last = state.ui.lastReadTap;
    if (last && (now - last.t) <= 340 && last.el && (t === last.el || (last.el.contains && last.el.contains(t)) || (t.contains && t.contains(last.el)))) {
      state.ui.lastReadTap = null;
      handleAction('diary-edit', { dataset: {} }, ev);
      return true;
    }
    state.ui.lastReadTap = { t: now, el: t };
    return false;
  }
  var rtPhotoPress = null;
  function bindRichPhotoDrag() {
    document.addEventListener('pointerdown', function (ev) {
      if (!ev || !ev.target || typeof ev.target.closest !== 'function') return;
      var v = state.ui.view;
      if (v !== 'diary' && v !== 'calendar' && v !== 'essay') return;
      var fig = ev.target.closest('#rt-editor figure.rt-photo-block');
      if (!fig) return;
      if (ev.target.closest('.rt-photo-del') || ev.target.closest('.rt-photo-cap')) return;
      var pid = fig.getAttribute ? fig.getAttribute('data-photo-id') : '';
      if (!pid) return;
      var startX = ev.clientX, startY = ev.clientY;
      var isHandle = !!ev.target.closest('.rt-photo-drag');
      if (isHandle) {
        if (ev.cancelable && typeof ev.preventDefault === 'function') { try { ev.preventDefault(); } catch (eH) { /* noop */ } }
        rtPhotoBeginDrag(pid);
        return;
      }
      if (rtPhotoPress) { try { clearTimeout(rtPhotoPress.t); } catch (eT) { /* noop */ } }
      rtPhotoPress = { pid: pid, x: startX, y: startY, t: setTimeout(function () { rtPhotoPress = null; rtPhotoBeginDrag(pid); }, RT_DRAG_DELAY_MS) };
    }, { passive: false });
    document.addEventListener('pointermove', function (ev) {
      if (rtPhotoPress) {
        if (Math.abs(ev.clientX - rtPhotoPress.x) > 8 || Math.abs(ev.clientY - rtPhotoPress.y) > 8) {
          try { clearTimeout(rtPhotoPress.t); } catch (eT2) { /* noop */ }
          rtPhotoPress = null;
        }
        return;
      }
      if (!(state.ui.rich && state.ui.rich.dragPhoto)) return;
      if (ev.cancelable && typeof ev.preventDefault === 'function') { try { ev.preventDefault(); } catch (eM) { /* noop */ } }
      rtPhotoDragToPoint(ev.clientX, ev.clientY);
    }, { passive: false });
    var endPress = function () {
      if (rtPhotoPress) { try { clearTimeout(rtPhotoPress.t); } catch (eT3) { /* noop */ } rtPhotoPress = null; }
      if (state.ui.rich && state.ui.rich.dragPhoto) rtPhotoEndDrag();
    };
    document.addEventListener('pointerup', endPress, { passive: true });
    document.addEventListener('pointercancel', endPress, { passive: true });
    document.addEventListener('touchmove', function (ev) {
      if (state.ui.rich && state.ui.rich.dragPhoto && ev.cancelable && typeof ev.preventDefault === 'function') { try { ev.preventDefault(); } catch (eTM) { /* noop */ } }
    }, { passive: false });
  }
  function bindEvents() {
    document.addEventListener('click', function (ev) {
      try { if (handleReadDoubleTapEvent(ev)) return; } catch (eDbl) { /* noop */ }
    });
    document.addEventListener('dblclick', function (ev) {
      if (readDblTapAllowed(ev && ev.target)) { state.ui.lastReadTap = null; handleAction('diary-edit', { dataset: {} }, ev); }
    });
    bindRichPhotoDrag();
    document.addEventListener('click', function (ev) {
      /* v1.3.12: 파일 선택·색상처럼 label로 감싼 툴바 버튼도 누르는 순간 이름 토스트 */
      var lb = ev.target && ev.target.closest ? ev.target.closest('.rt-toolbar label.rt-btn[data-toast], #rt-bottom-bar label.rt-btn[data-toast]') : null;
      if (lb) toolNameToast(lb.dataset.toast || '');
      var el = ev.target && ev.target.closest ? ev.target.closest('[data-action]') : null;
      if (!el) return;
      var action = el.dataset.action;
      if (el.tagName === 'A' || (el.tagName === 'BUTTON' && !el.getAttribute('type'))) ev.preventDefault();
      handleAction(action, el, ev);
    });
    document.addEventListener('change', function (ev) {
      var el = ev.target && ev.target.closest ? ev.target.closest('[data-change]') : null;
      if (el) { handleChange(el, ev); return; }
      var sel = ev.target && ev.target.closest ? ev.target.closest('select[data-input]') : null;
      if (sel) handleInput(sel, ev);
      var dateInp = ev.target && ev.target.matches && ev.target.matches('input[type="date"][data-input]') ? ev.target : null;
      if (dateInp) handleInput(dateInp, ev);
      var dateTextInp = ev.target && ev.target.matches && ev.target.matches('input[data-date-text][data-input]') ? ev.target : null;
      if (dateTextInp) handleDateTextCommit(dateTextInp);
      if (ev.target && ev.target.matches && ev.target.matches('input[type="color"][data-input]')) handleInput(ev.target, ev);
    });
    document.addEventListener('input', function (ev) {
      var el = ev.target && ev.target.closest ? ev.target.closest('[data-input]') : null;
      if (!el) return;
      handleInput(el, ev);
    });
    document.addEventListener('keydown', function (ev) {
      if (state.ui.lightbox) {
        if (ev.key === 'Escape') { state.ui.lightbox = null; renderLightbox(); return; }
        if (ev.key === 'ArrowLeft') { handleAction('photo-prev', { dataset: {} }, ev); ev.preventDefault(); return; }
        if (ev.key === 'ArrowRight') { handleAction('photo-next', { dataset: {} }, ev); ev.preventDefault(); return; }
      }
      if (ev.key === 'Escape') {
        if (state.ui.datePicker) { closeDatePicker(); ev.preventDefault(); return; }
        if (state.ui.modal) { resolveModal(null); return; }
        if (state.ui.search.open) { closeSearch(); return; }
        if (state.ui.lock.visible && state.ui.lock.flow === 'setup') { finishLockScreen(); render(); return; }
        var v = state.ui.view;
        if ((v === 'diary' || v === 'calendar') && state.ui.diary.mode !== 'none' && state.ui.diary.editorOpen) { handleAction('diary-close', { dataset: {} }, ev); }
        else if (v === 'essay' && state.ui.essay.mode !== 'none') { handleAction(state.ui.essay.selectedType === 'letter' ? 'letter-close' : 'essay-close', { dataset: {} }, ev); }
        else if (v === 'schedule' && state.ui.schedule.mode !== 'none') { handleAction('schedule-close', { dataset: {} }, ev); }
      }
      /* 리치 에디터 실행취소·다시실행 (Ctrl/⌘+Z, Ctrl/⌘+Shift+Z, Ctrl+Y) */
      var et = ev.target;
      if (et && et.id === 'rt-editor' && (ev.ctrlKey || ev.metaKey) && String(ev.key).toLowerCase() === 'z') {
        ev.preventDefault();
        if (ev.shiftKey) rtRedo(); else rtUndo();
        return;
      }
      if (et && et.id === 'rt-editor' && (ev.ctrlKey || ev.metaKey) && String(ev.key).toLowerCase() === 'y') {
        ev.preventDefault(); rtRedo(); return;
      }
      /* 블루투스 키보드 스크롤: 입력창에 포커스가 없을 때 Arrow / Page / Home / End */
      if (handleKeyboardScroll(ev)) return;
      if (ev.key === 'Enter') {
        var t = ev.target;
        if (t && t.id === 'lock-password-input') { ev.preventDefault(); submitLock(); }
        if (t && t.id === 'modal-text-input') {
          ev.preventDefault();
          var mb = document.querySelector('#modal-root .modal-actions .btn-primary');
          if (mb) mb.click();
        }
        if (t && t.id && String(t.id).indexOf('crypto-pw') === 0) {
          ev.preventDefault();
          var mbc = document.querySelector('#modal-root .modal-actions .btn-primary');
          if (mbc) mbc.click();
        }
        if (t && t.id === 'goal-item-input') { ev.preventDefault(); handleAction('goal-item-add', { dataset: {} }, ev); }
        if (t && t.id === 'plan-new-input') { ev.preventDefault(); handleAction('plan-add', { dataset: {} }, ev); }
      }
      /* 달력 캐러셀에 포커스가 있을 때 ← → 키로 월/주 이동 */
      if ((ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') && et && et.id === 'cal-carousel') {
        ev.preventDefault(); calStep(ev.key === 'ArrowLeft' ? -1 : 1); return;
      }
    });
    /* 달력 캐러셀(좌우 스와이프)·피드 사진 가로 스크롤 */
    document.addEventListener('scroll', function (ev) {
      var st = ev.target;
      if (!st || !st.dataset) return;
      if (st.dataset.calCarousel) handleCalCarouselScroll(st);
      else if (st.dataset.feedCarousel) handleFeedScroll(st);
      if (st.dataset.scrollKey) { rememberScrollPos(st); try { updateScrollTopBtn(); } catch (eSct) { /* noop */ } }
    }, true);
    window.addEventListener('scroll', function () { try { updateScrollTopBtn(); } catch (eSct2) { /* noop */ } }, { passive: true });
    /* v1.3.10: 직접 잡고 끄는 스크롤바 — 드래그(pointer) · 스크롤 · 입력 · 리사이즈 동기화 */
    document.addEventListener('scroll', cscrollOnScroll, true);
    document.addEventListener('input', cscrollOnInput, true);
    document.addEventListener('pointerdown', cscrollOnPointerDown, { passive: false });
    window.addEventListener('pointermove', cscrollOnPointerMove, { passive: false });
    window.addEventListener('pointerup', cscrollOnPointerUp, { passive: true });
    window.addEventListener('pointercancel', cscrollOnPointerUp, { passive: true });
    window.addEventListener('resize', cscrollSyncAll);
    /* 툴바 버튼을 눌러도 에디터 선택 영역이 풀리지 않게 */
    document.addEventListener('mousedown', function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest('#rt-toolbar .rt-btn') : null;
      if (b && b.tagName === 'BUTTON' && ev.target && ev.target.tagName !== 'INPUT') ev.preventDefault();
    });
    /* 선택 영역 기억 (사진·녹음 삽입 위치) */
    document.addEventListener('keyup', saveRichSelection);
    document.addEventListener('mouseup', saveRichSelection);
    document.addEventListener('touchend', saveRichSelection);
    document.addEventListener('selectionchange', function () { try { saveRichSelection(); } catch (e) { /* noop */ } });
    /* 터치 스와이프 보조(가로 스크롤이 없는 환경에서도 좌우 스와이프로 월/주 이동)
     * v1.3.11: 주간 보기는 안쪽 세로 스크롤 격자 때문에 네이티브 가로 스크롤이 막히므로
     * calTouchStart/calTouchEnd가 직접 받아 이전 주/다음 주 슬라이드로 넘긴다(touch-action: pan-y). */
    document.addEventListener('touchstart', calTouchStart, { passive: true });
    document.addEventListener('touchmove', calTouchMove, { passive: false });
    document.addEventListener('touchend', calTouchEnd, { passive: true });
    document.addEventListener('touchcancel', calTouchEnd, { passive: true });
    window.addEventListener('afterprint', afterPrintCleanup);
    window.addEventListener('pagehide', function () {
      try {
        var duPh = state.ui.diary;
        if ((duPh.mode === 'edit' || duPh.mode === 'new') && duPh.draft) { syncRichDraftFromDom(); savePendingDraft(duPh.draft); }
      } catch (ePh) { /* noop */ }
    });
    window.addEventListener('popstate', handlePopState);
    /* v1.3.9: 첫 사용자 제스처 때 가드 위에 현재 항목이 없으면 한 번 재무장(Chrome Back Button Intervention 대응) */
    document.addEventListener('pointerdown', navOnUserGesture, { passive: true, capture: true });
    document.addEventListener('keydown', navOnUserGesture, true);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') {
        state.ui.hiddenAt = Date.now();
        try {
          var duSv = state.ui.diary;
          if ((duSv.mode === 'edit' || duSv.mode === 'new') && duSv.draft) { syncRichDraftFromDom(); savePendingDraft(duSv.draft); }
        } catch (eHid) { /* noop */ }
        return;
      }
      var hiddenAt = state.ui.hiddenAt || 0;
      if (state.settings.lockEnabled && !state.ui.locked && state.ui.lock.flow !== 'setup' && state.ui.lock.flow !== 'unlock') {
        var mode = state.settings.autoLock || '1';
        var mins = mode === 'immediate' ? 0 : (mode === 'none' ? -1 : (parseInt(mode, 10) || 0));
        if (mins >= 0 && hiddenAt && (Date.now() - hiddenAt) >= mins * 60000) lockNow();
      }
      reminderTick();
    });
    var lockForm = document.getElementById('lock-password-wrap');
    if (lockForm) {
      lockForm.addEventListener('submit', function (ev) { ev.preventDefault(); submitLock(); });
    }
    var gsi = document.getElementById('global-search-input');
    if (gsi) {
      gsi.addEventListener('input', function () {
        state.ui.search.query = gsi.value;
        renderSearchResults();
      });
    }
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      state.ui.installPrompt = e;
      if (state.ui.view === 'settings' || state.ui.view === 'more') render();
    });
    window.addEventListener('appinstalled', function () {
      state.ui.installPrompt = null;
      toast('앱이 설치되었습니다.');
      render();
    });
    /* 홈 화면 아이콘의 바로가기 링크(#write) 지원 */
    window.addEventListener('hashchange', function () {
      if (location.hash === '#write-today') openWriteToday();
    });
  }

  function init() {
    state.settings = loadSettings();
    applyTypography();
    createImportInput();
    bindEvents();
    registerServiceWorker();

    idbGet('withme-data').then(function (saved) {
      if (saved && typeof saved === 'object' && Array.isArray(saved.diaries)) state.data = normalizeData(saved);
      else if (embeddedSample()) { state.data = normalizeData(embeddedSample()); state.data.sample = true; }
      bootAfterData();
    }).catch(function () {
      if (!state.data && embeddedSample()) { state.data = normalizeData(embeddedSample()); state.data.sample = true; }
      bootAfterData();
    });
  }

  function bootAfterData() {
    if (!state.data) state.data = emptyData();
    state.ui.home.month = todayISO().slice(0, 7);
    state.ui.diary.month = todayISO().slice(0, 7);
    state.ui.diary.mobileTab = 'list';
    state.ui.diary.calDate = todayISO();
    state.ui.diary.weekAnchor = todayISO();
    /* v1.3.12: 설정 › 시작 화면(첫 화면)에서 고른 탭으로 앱을 연다 */
    var startV = startTabValue();
    if (NAV_VIEWS.indexOf(startV) >= 0) state.ui.view = startV;

    navInitHistory();

    if (state.settings.lockEnabled && state.settings.lockHash) {
      state.ui.locked = true;
      state.ui.lock = { visible: true, flow: 'unlock', kind: state.settings.lockType || 'pin', step: 1, first: '', buffer: '', message: '', failed: false, verifying: false };
    }
    if (state.ui.view === 'home') markHomeArrived();
    render();
    updateLockScreen();
    scheduleReminder();

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', function (ev) {
        if (ev.data && ev.data.type === 'open-write-today') openWriteToday();
      });
    }

    /* URL 파라미터: 홈 화면 바로가기 · 알림 클릭 */
    var params = {};
    try {
      var sp = new URLSearchParams(location.search);
      params.write = sp.get('write');
      params.view = sp.get('view');
    } catch (e) { /* noop */ }
    if (params.write === 'today') {
      if (state.ui.locked) state.ui.pendingWriteToday = true;
      else openWriteToday();
    } else if (params.view && NAV_VIEWS.indexOf(params.view) >= 0) {
      state.ui.view = params.view;
      render();
    }
    if (location.hash === '#write-today') {
      if (state.ui.locked) state.ui.pendingWriteToday = true;
      else openWriteToday();
    }
    /* 첫 진입 후 잠시 뒤 알림 시각 확인 (놓친 알림 따라잡기) */
    setTimeout(function () { try { reminderTick(); } catch (e) { /* noop */ } }, 4000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* 진단용(선택): 페이지에서 window.__WITHME_DEBUG__ = true 를 미리 지정한 경우에만 내부 도구를 노출합니다. */
  if (typeof window !== 'undefined' && window.__WITHME_DEBUG__) {
    window.__withme = {
      state: state, render: render, handleAction: handleAction, handleChange: handleChange, handleInput: handleInput,
      normalizeData: normalizeData, serializeData: serializeData, importFromText: importFromText,
      openDiaryDate: openDiaryDate, openDiaryEntry: openDiaryEntry, openWriteToday: openWriteToday,
      diaryEditHtml: diaryEditHtml, diaryReadHtml: diaryReadHtml, sha256Hex: sha256Hex,
      sha256HexFallback: sha256HexFallback, daysUntilMMDD: daysUntilMMDD, fmtKoDate: fmtKoDate,
      colorToCss: colorToCss, updateLockScreen: updateLockScreen, applyTypography: applyTypography,
      renderSearchResults: renderSearchResults, searchHtml: searchHtml, reminderTick: reminderTick,
      scheduleListData: scheduleListData, eventItems: eventItems,
      diaryListData: diaryListData, diaryInScope: diaryInScope, diaryWeekDates: diaryWeekDates, diaryFeelEmoji: diaryFeelEmoji,
      FEEL_EMOJIS: FEEL_EMOJIS, FEEL_KEYWORD_RULES: FEEL_KEYWORD_RULES, DEFAULT_AREA_LABELS: DEFAULT_AREA_LABELS,
      KR_HOLIDAYS: KR_HOLIDAYS, KR_HOLIDAY_YEARS: KR_HOLIDAY_YEARS, KR_HOLIDAYS_UPDATED: KR_HOLIDAYS_UPDATED,
      holidayOn: holidayOn, holidaysInMonth: holidaysInMonth, holidayListInYear: holidayListInYear, holidaySameName: holidaySameName,
      dayEvents: dayEvents, monthEventsFor: monthEventsFor, memorialFullDate: memorialFullDate, memorialMatchesDate: memorialMatchesDate, daysUntilMemorial: daysUntilMemorial, memorialDateText: memorialDateText, memorialDateLabel: memorialDateLabel, dayRelText: dayRelText,
      memoAllItems: memoAllItems, memoListData: memoListData, memoFolders: memoFolders, memoFilterLabel: memoFilterLabel,
      memoFolderAdd: memoFolderAdd, memoFolderRename: memoFolderRename, memoFolderDelete: memoFolderDelete,
      memoNew: memoNew, memoOpen: memoOpen, saveEssayDraft: saveEssayDraft, saveLetterDraft: saveLetterDraft,
      blankEssay: blankEssay, blankLetter: blankLetter, draftFromEssay: draftFromEssay, draftFromLetter: draftFromLetter, draftFromDiary: draftFromDiary, blankDiary: blankDiary, saveDiaryDraft: saveDiaryDraft,
      editMonthMemorialsHtml: editMonthMemorialsHtml, editTodaySectionHtml: editTodaySectionHtml,
      renderHome: renderHome, renderDiary: renderDiary, renderEssay: renderEssay, renderSettings: renderSettings, renderMore: renderMore, renderLegacy: renderLegacy,
      diaryEditHtml: diaryEditHtml, diaryCalHtml: diaryCalHtml, essayReadHtml: essayReadHtml, essayEditHtml: essayEditHtml, letterReadHtml: letterReadHtml, letterEditHtml: letterEditHtml,
      /* v1.2 진단용 */
      openModal: openModal, resolveModal: resolveModal, renderModal: renderModal, handleCryptoModalButton: handleCryptoModalButton,
      openExportModal: openExportModal, openImportModal: openImportModal, askDrivePassword: askDrivePassword,
      startExportFlow: startExportFlow, exportJson: exportJson, exportEncryptedJson: exportEncryptedJson,
      importFromObject: importFromObject, promptEncryptedImport: promptEncryptedImport, applyIncomingData: applyIncomingData,
      cryptoAvailable: cryptoAvailable, bytesToBase64: bytesToBase64, base64ToBytes: base64ToBytes,
      isEncryptedEnvelope: isEncryptedEnvelope, validateEncryptedEnvelope: validateEncryptedEnvelope,
      encryptBackupText: encryptBackupText, decryptBackupText: decryptBackupText, buildBackupJson: buildBackupJson,
      encodeBackupPayload: encodeBackupPayload, decodeBackupPayload: decodeBackupPayload,
      ENC_FORMAT: ENC_FORMAT, ENC_ITERATIONS: ENC_ITERATIONS, ENC_KDF: ENC_KDF, ENC_CIPHER: ENC_CIPHER, ENC_BAD_MESSAGE: ENC_BAD_MESSAGE,
      restoreMemoKindFolders: restoreMemoKindFolders, ensureKindFolder: ensureKindFolder, ensureFolderByName: ensureFolderByName,
      memoCounts: memoCounts, memoListInner: memoListInner, memoRailHtml: memoRailHtml, renderLetters: renderLetters,
      diaryTopbarHtml: diaryTopbarHtml, diaryPhotosPaneHtml: diaryPhotosPaneHtml, diaryPhotoGroups: diaryPhotoGroups,
      photoScopeStats: photoScopeStats, photoSrc: photoSrc, photoBytes: photoBytes, fmtBytes: fmtBytes,
      compressPhotoFile: compressPhotoFile, handleDiaryPhotoUpload: handleDiaryPhotoUpload, renderLightbox: renderLightbox,
      diaryPhotoEditHtml: diaryPhotoEditHtml, diaryReadPhotosHtml: diaryReadPhotosHtml,
      nav: nav, navInitHistory: navInitHistory, navMarkCurrent: navMarkCurrent, navPush: navPush, navReplace: navReplace,
      navBack: navBack, navRearm: navRearm, captureUiSnapshot: captureUiSnapshot, restoreUiSnapshot: restoreUiSnapshot,
      handlePopState: handlePopState, navBottomBack: navBottomBack, navArmOnce: navArmOnce, navOnUserGesture: navOnUserGesture, NAV_EXIT_TOAST: NAV_EXIT_TOAST, NAV_EXIT_WINDOW_MS: NAV_EXIT_WINDOW_MS, navLogicalBack: navLogicalBack, navLayerKind: navLayerKind, navSetLogicalDepth: navSetLogicalDepth, openDiaryPast: openDiaryPast, doDriveUpload: doDriveUpload, doDriveDownload: doDriveDownload,
      uploadDriveFile: uploadDriveFile, keyboardScrollTarget: keyboardScrollTarget, handleKeyboardScroll: handleKeyboardScroll, isTypingTarget: isTypingTarget,
      bindEvents: bindEvents, initNavForTest: navInitHistory, navigate: navigate,
      openDiaryEntry: openDiaryEntry, openDiaryEntryEdit: openDiaryEntryEdit, openDiaryNewOnDate: openDiaryNewOnDate, selectDiaryDate: selectDiaryDate, openDiaryDate: openDiaryDate,
      /* v1.3 진단용 */
      APP_VERSION: APP_VERSION, APP_TITLE: APP_TITLE, MISC_FOLDER_ID: MISC_FOLDER_ID, GOAL_CATEGORIES: GOAL_CATEGORIES, PRINT_SCOPES: PRINT_SCOPES, SCHEDULE_TABS: SCHEDULE_TABS, EVENT_FILTERS: EVENT_FILTERS, DIARY_FILTERS: DIARY_FILTERS,
      START_TABS: START_TABS, startTabValid: startTabValid, startTabValue: startTabValue, startTabLabel: startTabLabel, FONT_STACKS: FONT_STACKS, FONT_LABELS: FONT_LABELS, lockPinTargetLength: lockPinTargetLength, lockAutoSubmitReady: lockAutoSubmitReady, printRangeBounds: printRangeBounds, diariesInPrintScope: diariesInPrintScope, printPreviewHtml: printPreviewHtml, bootAfterData: bootAfterData, sendWriteReminder: sendWriteReminder,
      /* v1.3.1 진단용 */
      applyTheme: applyTheme, currentTheme: currentTheme, setTheme: setTheme, loadSettings: loadSettings, saveSettings: saveSettings,
      richEditHtml: richEditHtml, photoBlockHtml: photoBlockHtml, rtToggleFormat: rtToggleFormat, rtPhotoRemove: rtPhotoRemove,
      rtWrapCode: rtWrapCode, rtToggleBlockquote: rtToggleBlockquote, normalizeLinkUrl: normalizeLinkUrl, rtLinkInsert: rtLinkInsert, richSafeHref: richSafeHref, placeCaretAfterPhotoBlock: placeCaretAfterPhotoBlock,
      sanitizeRichHtml: sanitizeRichHtml, plainToRichHtml: plainToRichHtml, richToPlain: richToPlain, hasRichMarkup: hasRichMarkup, renderRichHtml: renderRichHtml,
      normalizeTags: normalizeTags, normalizeAudios: normalizeAudios, normalizeLocation: normalizeLocation, geoAutoLabel: geoAutoLabel, fmtDuration: fmtDuration, ddayLabelSigned: ddayLabelSigned, ddayDaysFromDate: ddayDaysFromDate, prevMonthOf: prevMonthOf, nextMonthOf: nextMonthOf,
      inlinePhotosFromHtml: inlinePhotosFromHtml, diaryAllPhotos: diaryAllPhotos, audioPlayHtml: audioPlayHtml,
      richToolbarHtml: richToolbarHtml, richEditorFieldHtml: richEditorFieldHtml, richMetaChipsHtml: richMetaChipsHtml, richStart: richStart, richPushHistory: richPushHistory, syncRichDraftFromDom: syncRichDraftFromDom,
      rtUndo: rtUndo, rtRedo: rtRedo, rtExec: rtExec, rtInsertHtml: rtInsertHtml, inlinePhotoHtml: inlinePhotoHtml, handleRichPhotoInput: handleRichPhotoInput,
      rtAttachAudio: rtAttachAudio, rtAudioRemove: rtAudioRemove, rtRecordStart: rtRecordStart, rtRecordPause: rtRecordPause, rtRecordResume: rtRecordResume, rtRecordStop: rtRecordStop, recSupported: recSupported,
      rtGeoLocate: rtGeoLocate, setRichLocation: setRichLocation, rtLocationRemove: rtLocationRemove, addRichTags: addRichTags, rtTagRemove: rtTagRemove,
      goalProgress: goalProgress, monthPlans: monthPlans, monthPlanProgress: monthPlanProgress, allDdayItems: allDdayItems, imminentDdays: imminentDdays, feelStatsFor: feelStatsFor, feelStatsHtml: feelStatsHtml, openFeelStats: openFeelStats,
      goalFind: goalFind, planFind: planFind, ddayFind: ddayFind, blankGoal: blankGoal, goalDraftFrom: goalDraftFrom, blankDday: blankDday, ddayDraftFrom: ddayDraftFrom,
      goalItemAdd: goalItemAdd, goalItemToggle: goalItemToggle, goalItemRemove: goalItemRemove, goalReadToggle: goalReadToggle, saveGoalDraft: saveGoalDraft, saveDdayDraft: saveDdayDraft, deleteGoalCurrent: deleteGoalCurrent, deleteDdayCurrent: deleteDdayCurrent,
      planMonthCur: planMonthCur, carryCandidates: carryCandidates, planAdd: planAdd, planToggle: planToggle, planRename: planRename, planDelete: planDelete, planCarryOver: planCarryOver,
      goalsListInner: goalsListInner, plansListInner: plansListInner, ddaysListInner: ddaysListInner, eventsListInner: eventsListInner, scheduleListInner: scheduleListInner, eventItemsForFilter: eventItemsForFilter, scheduleReadHtml: scheduleReadHtml, scheduleEditHtml: scheduleEditHtml, renderSchedule: renderSchedule,
      calCellHtml: calCellHtml, calMonthGridHtml: calMonthGridHtml, calWeekGridHtml: calWeekGridHtml, calCarouselHtml: calCarouselHtml, calSwipePage: calSwipePage, calSwipeDirection: calSwipeDirection, calStep: calStep, finishCalCarouselSwipe: finishCalCarouselSwipe, centerCalCarousel: centerCalCarousel, calTopbarHtml: calTopbarHtml, calDayListHtml: calDayListHtml,
      renderCalendar: renderCalendar, diaryEditorPaneHtml: diaryEditorPaneHtml, refreshDiaryEditExtras: refreshDiaryEditExtras, feedStep: feedStep, feedUpdateUi: feedUpdateUi, handleFeedScroll: handleFeedScroll, readMetaChipsHtml: readMetaChipsHtml, fontQuickHtml: fontQuickHtml,
      buildPrintHtml: buildPrintHtml, doPrintPdf: doPrintPdf, afterPrintCleanup: afterPrintCleanup, printDiaryHtml: printDiaryHtml, diaryListTagsHtml: diaryListTagsHtml, loadDriveSyncMeta: loadDriveSyncMeta, saveDriveSyncMeta: saveDriveSyncMeta, recordDriveSync: recordDriveSync, driveSyncSummaryText: driveSyncSummaryText, DRIVE_SYNC_KEY: DRIVE_SYNC_KEY, rtToolName: rtToolName, toolNameToast: toolNameToast, RT_TOOL_NAMES: RT_TOOL_NAMES, RT_CMD_NAMES: RT_CMD_NAMES, richBottomBarHtml: richBottomBarHtml, RT_TOOL_TOAST_MS: RT_TOOL_TOAST_MS,
      itemSearchText: itemSearchText, plainOf: plainOf, memoItemFolderKey: memoItemFolderKey, progressBarHtml: progressBarHtml,
      mhTabs: function () { return Array.prototype.map.call(document.querySelectorAll('.tabbar .tab-item'), function (el) { return el.dataset.view; }); },
      /* v1.3.2 진단용 */
      diaryToggleMood: diaryToggleMood, diarySecToggle: diarySecToggle, diarySecIsOpen: diarySecIsOpen, diaryFeelToggleText: diaryFeelToggleText, refreshFeelToggleText: refreshFeelToggleText,
      memoChipStripHtml: memoChipStripHtml,
      /* v1.3.3 진단용 */
      memoWriteNew: memoWriteNew, memoKindForFolder: memoKindForFolder,
      /* v1.3.8 진단용 */
      normalizeDateTyping: normalizeDateTyping, dateInputHtml: dateInputHtml, datePickerHtml: datePickerHtml, openDatePicker: openDatePicker, closeDatePicker: closeDatePicker, datePickerShift: datePickerShift, datePickerPick: datePickerPick, applyDateValue: applyDateValue, datePickerTargetValue: datePickerTargetValue, renderDatePicker: renderDatePicker, handleDateTextInput: handleDateTextInput, handleDateTextCommit: handleDateTextCommit, scheduleEditDateValue: scheduleEditDateValue, scheduleDateText: scheduleDateText, scheduleDisplayYear: scheduleDisplayYear, scheduleNextIso: scheduleNextIso,
      APP_CHANGELOG: APP_CHANGELOG, changelogHtml: changelogHtml, openChangelog: openChangelog,
      /* v1.3.10 진단용 */
      cscrollHtml: cscrollHtml, cscrollMetrics: cscrollMetrics, cscrollScrollTopForThumb: cscrollScrollTopForThumb, cscrollThumbTopFromDrag: cscrollThumbTopFromDrag,
      cscrollParts: cscrollParts, cscrollSyncEl: cscrollSyncEl, cscrollBindAll: cscrollBindAll, cscrollSyncAll: cscrollSyncAll,
      cscrollOnPointerDown: cscrollOnPointerDown, cscrollOnPointerMove: cscrollOnPointerMove, cscrollOnPointerUp: cscrollOnPointerUp, cscrollOnScroll: cscrollOnScroll, cscrollOnInput: cscrollOnInput,
      CSCROLL_MIN_THUMB: CSCROLL_MIN_THUMB, cscrollDragState: function () { return cscrollDrag; },
      /* v1.3.11 진단용 */
      calSwipeNeedsJs: calSwipeNeedsJs, calSwipeTargetScrollLeft: calSwipeTargetScrollLeft, calSwipeCommit: calSwipeCommit, calSwipeFinish: calSwipeFinish,
      calTouchStart: calTouchStart, calTouchEnd: calTouchEnd, CAL_SWIPE_ANIM_MS: CAL_SWIPE_ANIM_MS, handleCalCarouselScroll: handleCalCarouselScroll,
      calTouchState: function () { return calTouch; }, calSwipeAnimPending: function () { return calSwipeAnimTimer !== null; },
      /* v1.3.13 진단용 */
      FONT_UI_STACK: FONT_UI_STACK, FONT_MIGRATE: FONT_MIGRATE, normalizeFontFamily: normalizeFontFamily,
      SETTINGS_SECTIONS: SETTINGS_SECTIONS, settingsSectionValue: settingsSectionValue, settingsDataMenuHtml: settingsDataMenuHtml, settingsDataCardHtml: settingsDataCardHtml, settingsDriveCardHtml: settingsDriveCardHtml, settingsPdfCardHtml: settingsPdfCardHtml,
      toast: toast, toastUsesTop: toastUsesTop, toastTopPx: toastTopPx,
      NAV_MAX_APP_ENTRIES: NAV_MAX_APP_ENTRIES,
      calTouchMove: calTouchMove, calWeekIsWeek: calWeekIsWeek, calWeekSlides: calWeekSlides, calWeekSlideTransform: calWeekSlideTransform, calWeekSlideCommit: calWeekSlideCommit, calWeekSlideFinish: calWeekSlideFinish,
      CAL_WEEK_SLIDE_MS: CAL_WEEK_SLIDE_MS, CAL_WEEK_SLIDE_EASE: CAL_WEEK_SLIDE_EASE, CAL_WEEK_COMMIT_RATIO: CAL_WEEK_COMMIT_RATIO, CAL_WEEK_COMMIT_MIN: CAL_WEEK_COMMIT_MIN, CAL_WEEK_FLICK_V: CAL_WEEK_FLICK_V, CAL_WEEK_AXIS_MIN: CAL_WEEK_AXIS_MIN,
      RICH_BLOCK_TAGS: RICH_BLOCK_TAGS, rtCaretRangeInEditor: rtCaretRangeInEditor, rtClosestBlock: rtClosestBlock, rtInsertAtRange: rtInsertAtRange, rtSetCaretInside: rtSetCaretInside, rtSetCaretAfterNode: rtSetCaretAfterNode, restoreRichSelection: restoreRichSelection,
      /* v1.3.14 진단용 */
      DEFAULT_QUOTES: DEFAULT_QUOTES, FREE_CARD_IDS: FREE_CARD_IDS, HOME_CARD_IDS: HOME_CARD_IDS, HOME_LAYOUT_DEFAULT: HOME_LAYOUT_DEFAULT, homeLayout: homeLayout, saveHomeLayout: saveHomeLayout, homeCardVisible: homeCardVisible, homeCardTitle: homeCardTitle,
      defaultQuotes: defaultQuotes, defaultFreeCards: defaultFreeCards, normalizeQuotes: normalizeQuotes, normalizeFreeCards: normalizeFreeCards,
      homeQuotes: homeQuotes, homeQuoteCurrent: homeQuoteCurrent, homeFreeCard: homeFreeCard, homeFreeCurrent: homeFreeCurrent, homeQuotesCardHtml: homeQuotesCardHtml, homeFreeCardHtml: homeFreeCardHtml, homeCardEditOverlayHtml: homeCardEditOverlayHtml, homeDdaySectionHtml: homeDdaySectionHtml,
      readPendingDraft: readPendingDraft, writePendingDraft: writePendingDraft, hasPendingDraft: hasPendingDraft, diaryDraftDirty: diaryDraftDirty, savePendingDraft: savePendingDraft, clearPendingDraft: clearPendingDraft, pendingDraftBannerHtml: pendingDraftBannerHtml, resumePendingDraft: resumePendingDraft, discardPendingDraft: discardPendingDraft, PENDING_DRAFT_KEY: PENDING_DRAFT_KEY, queueDiaryDraftAutosave: queueDiaryDraftAutosave,
      calWeekCellHeight: calWeekCellHeight, openCalDaySheet: openCalDaySheet, closeCalDaySheet: closeCalDaySheet, calDaySheetHtml: calDaySheetHtml, diaryListPeriodLabel: diaryListPeriodLabel, diaryListShift: diaryListShift, scrollDiaryListToDate: scrollDiaryListToDate,
      diaryAllPhotoGroups: diaryAllPhotoGroups, diaryPhotoYearList: diaryPhotoYearList, photoGroupsHtml: photoGroupsHtml,
      searchFacets: searchFacets, searchFilterActive: searchFilterActive, searchFilterBarHtml: searchFilterBarHtml,
      reTapNav: reTapNav, markHomeArrived: markHomeArrived, homeCooldownRemaining: homeCooldownRemaining, NAV_HOME_COOLDOWN_MS: NAV_HOME_COOLDOWN_MS,
      rememberScrollPos: rememberScrollPos, applySavedScrollPos: applySavedScrollPos, scrollKeyId: scrollKeyId, scrollCurrentToTop: scrollCurrentToTop, updateScrollTopBtn: updateScrollTopBtn, currentScrollHost: currentScrollHost,
      rtTbMode: rtTbMode, rtCycleTbMode: rtCycleTbMode, RT_TB_MODES: RT_TB_MODES, rtQuoteBlockHtml: rtQuoteBlockHtml, rtInsertQuoteBlock: rtInsertQuoteBlock,
      rtSelectAll: rtSelectAll, rtCopy: rtCopy, rtCut: rtCut, rtPaste: rtPaste, rtPasteInsert: rtPasteInsert, rtCopyText: rtCopyText, rtMoveCurrentBlock: rtMoveCurrentBlock, rtMoveCaret: rtMoveCaret,
      rtPhotoBeginDrag: rtPhotoBeginDrag, rtPhotoDragToPoint: rtPhotoDragToPoint, rtPhotoEndDrag: rtPhotoEndDrag, rtReorderPhotoByDirection: rtReorderPhotoByDirection, rtPhotoFigureById: rtPhotoFigureById, RT_DRAG_DELAY_MS: RT_DRAG_DELAY_MS,
      readDblTapAllowed: readDblTapAllowed, handleReadDoubleTapEvent: handleReadDoubleTapEvent,
      pushRecent: pushRecent, openRecentSwitcher: openRecentSwitcher, closeRecentSwitcher: closeRecentSwitcher, recentSwitcherHtml: recentSwitcherHtml, recentSwitch: recentSwitch,
      settingsHomeCardHtml: settingsHomeCardHtml, settingsSectionCardHtml: settingsSectionCardHtml, settingsRowHtml: settingsRowHtml, settingsGroupHtml: settingsGroupHtml,
      settingsThemeCardHtml: settingsThemeCardHtml, settingsStartCardHtml: settingsStartCardHtml, settingsFontCardHtml: settingsFontCardHtml, settingsAreasCardHtml: settingsAreasCardHtml, settingsHolidaysCardHtml: settingsHolidaysCardHtml, settingsRemindCardHtml: settingsRemindCardHtml, settingsLockCardHtml: settingsLockCardHtml, settingsChangelogCardHtml: settingsChangelogCardHtml, settingsAboutCardHtml: settingsAboutCardHtml
    };
  }

})();

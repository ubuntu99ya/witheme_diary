#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
위드미(WithMe) .mdw 백업 → withme_data.json 변환기
====================================================

옛날 윈도우용 위드미(WithMe) 일기장이 저장하던 ``.mdw`` 파일
(Microsoft Access 97 / Jet 3 데이터베이스)을 읽어서, 위드미 PWA가 바로
불러올 수 있는 ``withme_data.json`` 으로 변환합니다.

* 외부 패키지 없이 **Python 3.8+ 표준 라이브러리만** 사용합니다.
* 원본 파일은 읽기만 하며 절대 수정하지 않습니다.
* 변환 결과(JSON)에는 일기 본문 등 개인 내용이 들어가 있으므로,
  이 스크립트는 변환 중 **본문/제목/비밀번호 값을 콘솔에 출력하지 않습니다.**
  콘솔에는 표 이름·행 수·날짜 범위·인코딩 오류 건수 같은 통계만 표시됩니다.

사용 예 (윈도우):

    python withme_mdw_to_json.py 내백업.mdw -o withme_data.json
    py -3 withme_mdw_to_json.py 내백업.mdw

사용 예 (맥/리눅스):

    python3 withme_mdw_to_json.py 내백업.mdw -o withme_data.json

옵션:
    --stats-only       파일을 쓰지 않고 구조·건수 통계만 확인
    --include-rtf      원본 서식(RTF) 문자열도 contentRtf/essayRtf에 함께 저장
    --pretty           사람이 읽기 좋게 들여쓰기된 JSON으로 저장
    --encoding ENC     텍스트 인코딩 강제 지정 (기본: 파일 헤더의 코드페이지, 보통 949)
"""

from __future__ import annotations

import argparse
import base64
import datetime as _dt
import json
import os
import re
import struct
import sys

# ---------------------------------------------------------------------------
# 상수
# ---------------------------------------------------------------------------

PAGE_SIZE = 2048                     # Jet 3 페이지 크기
JET3_HEADER_KEY = bytes.fromhex("c7da396b")   # Jet 3 헤더 마스크용 RC4 키

TYPE_NAMES = {
    1: "BOOL", 2: "BYTE", 3: "INT", 4: "LONG", 5: "MONEY", 6: "FLOAT",
    7: "DOUBLE", 8: "DATETIME", 9: "BINARY", 10: "TEXT", 11: "OLE",
    12: "MEMO", 15: "GUID", 16: "NUMERIC",
}

CODEPAGE_MAP = {
    874: "cp874", 932: "cp932", 936: "gbk", 949: "cp949", 950: "cp950",
    1250: "cp1250", 1251: "cp1251", 1252: "cp1252", 1253: "cp1253",
    1254: "cp1254", 1255: "cp1255", 1256: "cp1256", 1257: "cp1257",
    1258: "cp1258", 1361: "johab", 65001: "utf-8", 1200: "utf-16-le",
}

# 원본 user_tbl에 평문으로 들어 있는 비밀번호 관련 필드는
# 결과 JSON에도 넣지 않습니다(값 대신 null).
REDACT_FIELDS = ("Pwd", "Pwd_q", "Pwd_a")

DEFAULT_MAIN_TABLES = {
    "diary_tbl": 27, "diaryday": 36, "기분_TBL": 19, "날씨_TBL": 22,
    "essay_tbl": 351, "letter_tbl": 368, "memorial_tbl": 374,
    "Info_TBL": 365, "Option_TBL": 448, "Search_TBL": 451, "user_tbl": 454,
}

# RTF에서 내용이 아닌(건너뛰어야 하는) 목적지 그룹
RTF_SKIP_DESTS = {
    "fonttbl", "colortbl", "stylesheet", "info", "pict", "object", "header",
    "headerl", "headerr", "headerf", "footer", "footerl", "footerr", "footerf",
    "listtable", "listoverridetable", "listpicture", "listtext", "revtbl",
    "rsidtbl", "generator", "datastore", "themedata", "colorschememapping",
    "latentstyles", "xmlnstbl", "mmathPict", "nonshppict", "shpinst",
}

RTF_SYMBOLS = {
    "emdash": "\u2014", "endash": "\u2013", "bullet": "\u00b7",
    "lquote": "\u2018", "rquote": "\u2019", "ldblquote": "\u201c",
    "rdblquote": "\u201d", "tab": "\t", "par": "\n", "line": "\n", "sect": "\n",
}


# ---------------------------------------------------------------------------
# 유틸
# ---------------------------------------------------------------------------

def rc4(key: bytes, data: bytes) -> bytes:
    """순수 파이썬 RC4 (Jet 3 헤더/페이지 복호화용)."""
    s = list(range(256))
    j = 0
    klen = len(key)
    for i in range(256):
        j = (j + s[i] + key[i % klen]) & 255
        s[i], s[j] = s[j], s[i]
    i = j = 0
    out = bytearray(len(data))
    for pos, b in enumerate(data):
        i = (i + 1) & 255
        j = (j + s[i]) & 255
        s[i], s[j] = s[j], s[i]
        out[pos] = b ^ s[(s[i] + s[j]) & 255]
    return bytes(out)


def codec_for(codepage: int) -> str:
    return CODEPAGE_MAP.get(codepage, "cp%d" % codepage)


class DecodeStats:
    """디코딩 오류(깨짐) 통계만 모읍니다. 값은 저장하지 않습니다."""

    def __init__(self):
        self.strings = 0
        self.replacement_chars = 0
        self.memo_mismatch = 0
        self.rtf_fallback = 0
        self.rtf_ok = 0
        self.rtf_differs = 0

    def count_text(self, text: str) -> str:
        self.strings += 1
        if "\ufffd" in text:
            self.replacement_chars += text.count("\ufffd")
        return text


# ---------------------------------------------------------------------------
# Jet 3 리더
# ---------------------------------------------------------------------------

class Column:
    __slots__ = ("name", "ctype", "col_num", "var_num", "col_id", "flags",
                 "fixed_off", "size", "misc", "sort_order")

    def __init__(self, name, ctype, col_num, var_num, col_id, flags, fixed_off, size, misc, sort_order):
        self.name = name
        self.ctype = ctype
        self.col_num = col_num
        self.var_num = var_num
        self.col_id = col_id
        self.flags = flags
        self.fixed_off = fixed_off
        self.size = size
        self.misc = misc
        self.sort_order = sort_order

    @property
    def is_fixed(self) -> bool:
        return bool(self.flags & 0x01)

    @property
    def type_name(self) -> str:
        return TYPE_NAMES.get(self.ctype, "T%d" % self.ctype)


class TableDef:
    def __init__(self, page: int, num_rows: int, cols):
        self.page = page
        self.num_rows = num_rows
        self.cols = cols
        self.name = ""
        self.num_var_cols = sum(1 for c in cols if not c.is_fixed)

    def col(self, name):
        for c in self.cols:
            if c.name == name:
                return c
        return None


class MDWError(Exception):
    pass


class Jet3Database:
    """Access 97(Jet 3) .mdw 읽기 전용 리더."""

    def __init__(self, path: str, force_encoding: str | None = None):
        with open(path, "rb") as f:
            self.data = f.read()
        if len(self.data) < PAGE_SIZE or len(self.data) % PAGE_SIZE != 0:
            raise MDWError("파일 크기가 2048바이트 페이지 단위가 아닙니다. 위드미 .mdw 백업 파일이 맞는지 확인해 주세요.")
        head = self.data[:PAGE_SIZE]
        if b"Standard Jet DB" not in head[:0x20]:
            raise MDWError("Access 97(.mdw) Jet 데이터베이스 파일이 아닙니다.")
        self.format_byte = head[0x14]
        if self.format_byte != 0:
            raise MDWError("Access 97(Jet 3) 형식이 아닙니다(format=%d). 이 변환기는 Jet 3 전용입니다." % self.format_byte)

        dec = rc4(JET3_HEADER_KEY, head[0x18:0x98])
        self.sort_order = struct.unpack_from("<H", dec, 0x3A - 0x18)[0]
        self.codepage = struct.unpack_from("<H", dec, 0x3C - 0x18)[0]
        self.db_key = struct.unpack_from("<I", dec, 0x3E - 0x18)[0]
        self.encoding = force_encoding or codec_for(self.codepage or 949)
        try:
            "".encode(self.encoding)
        except LookupError:
            raise MDWError("알 수 없는 코드페이지입니다: %s" % self.codepage)

        self.npages = len(self.data) // PAGE_SIZE
        self.tdefs: dict[int, TableDef] = {}
        self.data_pages: dict[int, list[int]] = {}
        self.lval_pages: set[int] = set()
        self.stats = DecodeStats()
        self._scan_tdefs()
        self._scan_data_pages()

    # -- 페이지 ---------------------------------------------------------
    def page(self, n: int) -> bytes:
        if n < 0 or n >= self.npages:
            return b""
        raw = self.data[n * PAGE_SIZE:(n + 1) * PAGE_SIZE]
        if self.db_key:
            key = struct.pack("<I", (self.db_key ^ n) & 0xFFFFFFFF)
            raw = rc4(key, raw)
        return raw

    # -- TDEF ----------------------------------------------------------
    def _scan_tdefs(self):
        for n in range(1, self.npages):
            pg = self.page(n)
            if pg and pg[0] == 0x02:
                try:
                    self.tdefs[n] = self._parse_tdef(n)
                except Exception as exc:  # noqa: BLE001 - 손상된 정의 페이지는 건너뜀
                    sys.stderr.write("[경고] 표 정의 페이지 %d 를 읽지 못했습니다 (%s)\n" % (n, type(exc).__name__))

    def _tdef_buffer(self, start: int) -> bytes:
        buf = bytearray()
        cur = start
        seen = set()
        while cur and cur not in seen:
            seen.add(cur)
            pg = self.page(cur)
            if not pg or pg[0] != 0x02:
                break
            nxt = struct.unpack_from("<I", pg, 4)[0]
            if not buf:
                buf.extend(pg)
            else:
                buf.extend(pg[8:])   # 이어지는 TDEF 페이지는 8바이트 헤더를 건너뜀
            cur = nxt
        return bytes(buf)

    def _parse_tdef(self, start: int) -> TableDef:
        buf = self._tdef_buffer(start)
        num_rows = struct.unpack_from("<I", buf, 0x0C)[0]
        num_cols = struct.unpack_from("<H", buf, 0x19)[0]
        num_ridx = struct.unpack_from("<I", buf, 0x1F)[0]

        cols = None
        # 표준 위치: 35바이트 표 블록(0x08~0x2A) + 물리 인덱스 통계(8바이트×num_ridx)
        for pos0 in (0x2B + num_ridx * 8, 0x2B + num_ridx * 8 + 8):
            try:
                pos = pos0
                raw_cols = []
                for _ in range(num_cols):
                    ctype = buf[pos]
                    if ctype not in TYPE_NAMES:
                        raise ValueError("column type")
                    col_num, var_num, col_id = struct.unpack_from("<HHH", buf, pos + 1)
                    _file_flag, sort_order, misc = struct.unpack_from("<HHH", buf, pos + 7)
                    flags = buf[pos + 0x0D]
                    fixed_off, size = struct.unpack_from("<HH", buf, pos + 0x0E)
                    raw_cols.append((ctype, col_num, var_num, col_id, flags, fixed_off, size, misc, sort_order))
                    pos += 18
                names = []
                for _ in range(num_cols):
                    nlen = buf[pos]
                    pos += 1
                    names.append(buf[pos:pos + nlen].decode(self.encoding, errors="replace"))
                    pos += nlen
                cols = [
                    Column(name=nm, ctype=t[0], col_num=t[1], var_num=t[2], col_id=t[3],
                           flags=t[4], fixed_off=t[5], size=t[6], misc=t[7], sort_order=t[8])
                    for t, nm in zip(raw_cols, names)
                ]
                break
            except Exception:  # noqa: BLE001
                cols = None
                continue
        if cols is None:
            raise ValueError("TDEF column definitions")
        return TableDef(start, num_rows, cols)

    # -- 데이터 페이지 ---------------------------------------------------
    def _scan_data_pages(self):
        for n in range(1, self.npages):
            pg = self.page(n)
            if not pg or pg[0] != 0x01:
                continue
            if pg[4:8] == b"LVAL":
                self.lval_pages.add(n)
                continue
            tdef = struct.unpack_from("<I", pg, 4)[0]
            self.data_pages.setdefault(tdef, []).append(n)

    def find_pg_row(self, pg_row: int):
        """pg_row = (페이지 번호 << 8) | 행 번호 → 해당 행의 원시 바이트."""
        pg_n = pg_row >> 8
        row = pg_row & 0xFF
        pg = self.page(pg_n)
        if not pg or pg[0] != 0x01:
            return None
        num_rows = struct.unpack_from("<H", pg, 8)[0]
        if row >= num_rows:
            return None
        start = struct.unpack_from("<H", pg, 10 + row * 2)[0] & 0x1FFF
        if row == 0:
            end = PAGE_SIZE
        else:
            end = struct.unpack_from("<H", pg, 10 + (row - 1) * 2)[0] & 0x1FFF
        if start >= PAGE_SIZE or end < start or end > PAGE_SIZE:
            return None
        return pg[start:end]

    def iter_raw_rows(self, tdef_page: int):
        """표의 모든 살아있는 행(원시 바이트)을 순서대로 돌려줍니다."""
        for pg_n in self.data_pages.get(tdef_page, []):
            pg = self.page(pg_n)
            num_rows = struct.unpack_from("<H", pg, 8)[0]
            for i in range(num_rows):
                raw = struct.unpack_from("<H", pg, 10 + i * 2)[0]
                if raw & 0x8000:
                    # 삭제된 슬롯 (0x4000이 함께 있으면 죽은 오버플로 포인터)
                    continue
                start = raw & 0x1FFF
                if raw & 0x4000:
                    # 오버플로 페이지/행을 가리키는 슬롯
                    if start + 4 > PAGE_SIZE:
                        continue
                    pg_row = struct.unpack_from("<I", pg, start)[0]
                    chunk = self.find_pg_row(pg_row)
                    if chunk:
                        yield chunk
                    continue
                if i == 0:
                    end = PAGE_SIZE
                else:
                    end = struct.unpack_from("<H", pg, 10 + (i - 1) * 2)[0] & 0x1FFF
                if end < start or end > PAGE_SIZE:
                    end = PAGE_SIZE
                yield pg[start:end]

    # -- 행 해독 ---------------------------------------------------------
    def crack_row(self, td: TableDef, row: bytes):
        row_len = len(row)
        if row_len < 3:
            return None
        row_end = row_len - 1
        row_cols = row[0]
        bitmask_sz = (row_cols + 7) // 8
        if bitmask_sz + 1 > row_len:
            return None
        nullmask_off = row_end - bitmask_sz + 1

        var_offsets = []
        row_var_cols = 0
        if td.num_var_cols > 0:
            row_var_cols = row[row_end - bitmask_sz]
            num_jumps = (row_len - 1) // 256
            col_ptr = row_end - bitmask_sz - num_jumps - 1
            if (col_ptr - row_var_cols) // 256 < num_jumps:
                num_jumps -= 1
            if bitmask_sz + num_jumps + 1 > row_end or col_ptr >= PAGE_SIZE or col_ptr < row_var_cols:
                return None
            jumps_used = 0
            for i in range(row_var_cols + 1):
                while (jumps_used < num_jumps and
                       i == row[row_end - bitmask_sz - jumps_used - 1]):
                    jumps_used += 1
                var_offsets.append(row[col_ptr - i] + jumps_used * 256)

        row_fixed_cols = row_cols - row_var_cols
        if row_fixed_cols < 0:
            return None

        out = {}
        fixed_found = 0
        for c in td.cols:
            idx = nullmask_off + c.col_num // 8
            is_null = True if idx >= row_len else not (row[idx] & (1 << (c.col_num % 8)))
            if c.ctype == 1:            # BOOL: 값 자체가 null 비트에 저장됨(1=true)
                out[c.name] = (not is_null)
                continue
            if is_null:
                out[c.name] = None
                continue
            if c.is_fixed and fixed_found < row_fixed_cols:
                st = 1 + c.fixed_off
                val = row[st:st + c.size]
                fixed_found += 1
                out[c.name] = self._decode_value(c, val)
            elif (not c.is_fixed) and c.var_num < row_var_cols:
                st = var_offsets[c.var_num]
                en = var_offsets[c.var_num + 1]
                if st > en or en > row_len:
                    out[c.name] = None
                    continue
                out[c.name] = self._decode_value(c, row[st:en])
            else:
                out[c.name] = None
        return out

    def _decode_value(self, c: Column, val: bytes):
        t = c.ctype
        try:
            if t == 2:
                return val[0] if val else None
            if t == 3:
                return struct.unpack_from("<h", val)[0] if len(val) >= 2 else None
            if t == 4:
                return struct.unpack_from("<i", val)[0] if len(val) >= 4 else None
            if t == 5:
                return (struct.unpack_from("<q", val)[0] / 10000.0) if len(val) >= 8 else None
            if t == 6:
                return struct.unpack_from("<f", val)[0] if len(val) >= 4 else None
            if t == 7:
                return struct.unpack_from("<d", val)[0] if len(val) >= 8 else None
            if t == 8:
                return self._ole_date(struct.unpack_from("<d", val)[0]) if len(val) >= 8 else None
            if t == 9:
                return bytes(val)
            if t == 10:
                return self._decode_text(bytes(val))
            if t == 11:
                return self._read_memo(val, binary=True)
            if t == 12:
                return self._read_memo(val, binary=False)
            if t == 15:
                return self._guid(val)
            if t == 16:
                return self._numeric(val)
        except Exception:  # noqa: BLE001 - 필드 하나가 깨져도 전체를 멈추지 않음
            return None
        return bytes(val)

    def _decode_text(self, raw: bytes) -> str:
        raw = raw.rstrip(b"\x00")
        text = raw.decode(self.encoding, errors="replace").replace("\r\n", "\n").replace("\r", "\n")
        return self.stats.count_text(text)

    def _read_memo(self, val: bytes, binary: bool):
        if len(val) < 12:
            return b"" if binary else ""
        length_flags = struct.unpack_from("<I", val, 0)[0]
        kind = length_flags & 0xC0000000
        mlen = length_flags & 0x3FFFFFFF
        lval_dp = struct.unpack_from("<I", val, 4)[0]

        if kind & 0x80000000:                       # 행 안에 인라인
            data = bytes(val[12:12 + mlen]) if mlen <= len(val) - 12 else bytes(val[12:])
        elif kind & 0x40000000:                     # 단일 LVAL 페이지 (type 1)
            data = self.find_pg_row(lval_dp) or b""
            if mlen and len(data) >= mlen:
                data = data[:mlen]
        else:                                       # 여러 LVAL 페이지 체인 (type 2)
            parts = []
            cur = lval_dp
            guard = 0
            total = 0
            while cur and guard < 100000:
                guard += 1
                chunk = self.find_pg_row(cur)
                if chunk is None or len(chunk) < 4:
                    break
                nxt = struct.unpack_from("<I", chunk, 0)[0]
                piece = bytes(chunk[4:])
                parts.append(piece)
                total += len(piece)
                if mlen and total >= mlen:
                    break
                cur = nxt
            data = b"".join(parts)
            if mlen and len(data) > mlen:
                data = data[:mlen]

        if len(data) != mlen and mlen:
            self.stats.memo_mismatch += 1
        if binary:
            return data
        text = data.decode(self.encoding, errors="replace").replace("\r\n", "\n").replace("\r", "\n")
        return self.stats.count_text(text)

    @staticmethod
    def _guid(val: bytes) -> str:
        if len(val) < 16:
            return val.hex()
        a = struct.unpack_from("<I", val, 0)[0]
        b = struct.unpack_from("<H", val, 4)[0]
        c = struct.unpack_from("<H", val, 6)[0]
        return "{%08X-%04X-%04X-%s-%s}" % (a, b, c, val[8:10].hex().upper(), val[10:16].hex().upper())

    @staticmethod
    def _numeric(val: bytes):
        # 17바이트 10진수 (첫 바이트: 부호/배율) — 원본 바이트를 hex로 보존
        return {"$numericHex": bytes(val).hex()}

    @staticmethod
    def _ole_date(d: float):
        if d != d or d < -693593 or d >= 2958466:
            return None
        try:
            base = _dt.datetime(1899, 12, 30)
            t = base + _dt.timedelta(days=d)
            if abs(d - round(d)) < 1e-9:
                return t.strftime("%Y-%m-%d")
            return t.strftime("%Y-%m-%d %H:%M:%S")
        except Exception:  # noqa: BLE001
            return None

    # -- 표 읽기 ---------------------------------------------------------
    def read_table(self, tdef_page: int):
        td = self.tdefs.get(tdef_page)
        if td is None:
            return [], 0
        rows = []
        failed = 0
        for raw in self.iter_raw_rows(tdef_page):
            r = self.crack_row(td, raw)
            if r is None:
                failed += 1
            else:
                rows.append(r)
        return rows, failed

    def table_name_map(self):
        """MSysObjects(페이지 2)에서 표 이름 → TDEF 페이지 번호 맵을 만듭니다."""
        result = {}
        if 2 in self.tdefs:
            try:
                rows, _ = self.read_table(2)
                for r in rows:
                    if r.get("Type") == 1 and isinstance(r.get("Name"), str) and isinstance(r.get("Id"), int):
                        result[r["Id"]] = r["Name"]
            except Exception:  # noqa: BLE001
                pass
        return result


# ---------------------------------------------------------------------------
# RTF → 평문
# ---------------------------------------------------------------------------

def rtf_to_text(rtf_bytes: bytes, encoding: str = "cp949") -> str:
    """위드미의 서식(RTF, \\ansicpg949) 필드에서 순수 텍스트만 꺼냅니다."""
    s = bytes(rtf_bytes).decode("latin-1")
    n = len(s)
    out = []
    buf = bytearray()
    stack = []
    ignoring = 0
    i = 0
    uc = 1
    pending_skip = 0
    started = False

    def flush():
        if buf:
            out.append(buf.decode(encoding, errors="replace"))
            buf.clear()

    while i < n:
        ch = s[i]
        if ch == "{":
            flush()
            stack.append(False)
            i += 1
            started = True
            m = re.match(r"\\([a-zA-Z]+)", s[i:i + 40])
            if m and m.group(1) in RTF_SKIP_DESTS:
                stack[-1] = True
                ignoring += 1
            continue
        if ch == "}":
            flush()
            if stack:
                if stack.pop():
                    ignoring -= 1
            i += 1
            if started and not stack:
                break                      # 루트 그룹 끝. 뒤따르는 CP949 원본 조각은 무시
            continue
        if ch == "\\":
            if i + 1 < n and s[i + 1] == "'":
                if not ignoring and pending_skip == 0:
                    try:
                        buf.append(int(s[i + 2:i + 4], 16))
                    except ValueError:
                        pass
                elif pending_skip > 0 and not ignoring:
                    pending_skip -= 1
                i += 4
                continue
            m = re.match(r"\\([a-zA-Z]+)(-?\d+)? ?", s[i:i + 48])
            if m:
                word = m.group(1)
                num = m.group(2)
                i += len(m.group(0))
                if ignoring:
                    continue
                if word == "uc" and num is not None:
                    uc = int(num)
                elif word == "u" and num is not None:
                    flush()
                    out.append(chr(int(num) % 65536))
                    pending_skip = uc
                elif word in RTF_SYMBOLS:
                    flush()
                    out.append(RTF_SYMBOLS[word])
                continue
            c2 = s[i + 1] if i + 1 < n else ""
            i += 2
            if ignoring:
                continue
            if c2 in "\\{}":
                flush()
                out.append(c2)
            elif c2 == "~":
                flush()
                out.append(" ")
            continue
        if ch in "\r\n":
            i += 1
            continue
        if ignoring:
            i += 1
            continue
        if pending_skip > 0:
            pending_skip -= 1
            i += 1
            continue
        buf.extend(ch.encode(encoding, errors="replace"))
        i += 1
    flush()
    return "".join(out).replace("\r", "").replace("\r\n", "\n")


# ---------------------------------------------------------------------------
# 값 정리
# ---------------------------------------------------------------------------

def norm_clock(v: str) -> str:
    """기상/취침 시각. 원본의 '__:__' 자리표시자는 빈 값으로 처리."""
    if not v:
        return ""
    v = v.strip()
    if not v or re.fullmatch(r"[_:.\-\s]+", v):
        return ""
    m = re.fullmatch(r"(\d{1,2}):(\d{2})", v)
    if m:
        return "%02d:%s" % (int(m.group(1)), m.group(2))
    return v


def norm_text(v) -> str:
    if not isinstance(v, str):
        return ""
    return v.replace("\r\n", "\n").replace("\r", "\n")


def image_object(blob: bytes | None):
    """OLE(back) 필드의 이미지 바이트를 {mime, data(base64)} 로 변환."""
    if not blob:
        return None
    b = bytes(blob)
    mime = "application/octet-stream"
    if b[:3] == b"\xff\xd8\xff":
        mime = "image/jpeg"
    elif b[:8] == b"\x89PNG\r\n\x1a\n":
        mime = "image/png"
    elif b[:6] in (b"GIF87a", b"GIF89a"):
        mime = "image/gif"
    elif b[:2] == b"BM":
        mime = "image/bmp"
    elif b[:4] == b"RIFF" and b[8:12] == b"WEBP":
        mime = "image/webp"
    elif b[:8] == b"\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1":
        mime = "application/x-ole-storage"
    return {"mime": mime, "data": base64.b64encode(b).decode("ascii")}


def json_safe(v):
    """rawTables용: bytes는 {$binary: base64}, 날짜 등은 그대로."""
    if isinstance(v, bytes):
        return {"$binary": base64.b64encode(v).decode("ascii")}
    if isinstance(v, dict):
        return {k: json_safe(x) for k, x in v.items()}
    if isinstance(v, list):
        return [json_safe(x) for x in v]
    return v


# ---------------------------------------------------------------------------
# 변환
# ---------------------------------------------------------------------------

def col_names(td: TableDef):
    return [c.name for c in td.cols]


def pick(r: dict, name: str, td: TableDef):
    """원본 열 이름(대소문자/별칭)에 맞춰 값을 찾음."""
    if name in r:
        return r[name]
    lower = {k.lower(): k for k in r}
    key = lower.get(name.lower())
    return r.get(key) if key is not None else None


def convert(path: str, include_rtf: bool = False, force_encoding: str | None = None):
    db = Jet3Database(path, force_encoding=force_encoding)
    stats = db.stats
    name_map = db.table_name_map()

    def tdef_page_for(name: str):
        for pg, nm in name_map.items():
            if nm == name and pg in db.tdefs:
                return pg
        pg = DEFAULT_MAIN_TABLES.get(name)
        return pg if pg in db.tdefs else None

    def find_page_by_columns(names_sig):
        for pg, td in db.tdefs.items():
            have = set(c.name for c in td.cols)
            if set(names_sig).issubset(have):
                return pg
        return None

    # 표 이름 붙이기 (이름 맵이 없으면 대표 열 구성으로 추정)
    aliases = {
        "diary_tbl": ["date", "content1", "wakeup", "sleep", "backColor"],
        "diaryday": ["date", "title", "section", "content"],
        "기분_TBL": ["기분"], "날씨_TBL": ["날씨"],
        "essay_tbl": ["title", "date", "essay", "backcolor"],
        "letter_tbl": ["title", "date", "to", "content1"],
        "memorial_tbl": ["title", "date", "desc", "holiday"],
        "Info_TBL": ["DiaryDate", "EssayDate"],
        "Option_TBL": ["선택메뉴보이기"],
        "Search_TBL": ["iNo", "찾을문자열"],
        "user_tbl": ["username", "Pwd"],
    }
    pages = {}
    for nm in aliases:
        pg = tdef_page_for(nm)
        if pg is None:
            pg = find_page_by_columns(aliases[nm])
        if pg is not None:
            pages[nm] = pg

    table_meta = []
    for pg in sorted(db.tdefs):
        td = db.tdefs[pg]
        nm = name_map.get(pg, "(이름 없음)")
        table_meta.append({
            "name": nm, "tdefPage": pg, "declaredRows": td.num_rows,
            "system": nm.startswith("MSys") or pg in (2, 3, 4, 5, 438, 440),
            "columns": [{"name": c.name, "type": c.type_name, "size": c.size,
                         "fixed": c.is_fixed, "flags": c.flags} for c in td.cols],
        })

    # --- 일기장 ---------------------------------------------------------
    diaries = []
    rtf_total = 0
    if "diary_tbl" in pages:
        rows, failed = db.read_table(pages["diary_tbl"])
        for r in rows:
            plain = norm_text(pick(r, "content1", db.tdefs[pages["diary_tbl"]]))
            rtf_bytes = pick(r, "content", db.tdefs[pages["diary_tbl"]])
            rtf_text = ""
            if rtf_bytes:
                rtf_total += 1
                rtf_text = rtf_to_text(rtf_bytes, db.encoding)
                if rtf_text.strip():
                    if " ".join(rtf_text.split()) == " ".join(plain.split()):
                        stats.rtf_ok += 1
                    else:
                        stats.rtf_differs += 1
                else:
                    rtf_text = plain
                    stats.rtf_fallback += 1
            else:
                stats.rtf_fallback += 1
            if not plain and rtf_text:
                plain = rtf_text
            rec = {
                "id": pick(r, "id", db.tdefs[pages["diary_tbl"]]),
                "date": norm_text(pick(r, "date", db.tdefs[pages["diary_tbl"]])),
                "title": norm_text(pick(r, "title", db.tdefs[pages["diary_tbl"]])).strip(),
                "weather": norm_text(pick(r, "weather", db.tdefs[pages["diary_tbl"]])).strip(),
                "feel": norm_text(pick(r, "feel", db.tdefs[pages["diary_tbl"]])).strip(),
                "wakeup": norm_clock(pick(r, "wakeup", db.tdefs[pages["diary_tbl"]]) or ""),
                "sleep": norm_clock(pick(r, "sleep", db.tdefs[pages["diary_tbl"]]) or ""),
                "content1": plain,
                "content": rtf_text if rtf_text else plain,
                "hasRtf": bool(rtf_bytes),
                "area_c0": norm_text(pick(r, "area_c0", db.tdefs[pages["diary_tbl"]])),
                "area_c1": norm_text(pick(r, "area_c1", db.tdefs[pages["diary_tbl"]])),
                "area_c2": norm_text(pick(r, "area_c2", db.tdefs[pages["diary_tbl"]])),
                "back": image_object(pick(r, "back", db.tdefs[pages["diary_tbl"]])),
                "backColor": pick(r, "backColor", db.tdefs[pages["diary_tbl"]]),
            }
            if include_rtf and rtf_bytes:
                rec["contentRtf"] = bytes(rtf_bytes).decode(db.encoding, errors="replace")
            diaries.append(rec)

    # --- 일정(diaryday) ---------------------------------------------------
    schedules = []
    if "diaryday" in pages:
        td = db.tdefs[pages["diaryday"]]
        rows, failed = db.read_table(pages["diaryday"])
        for r in rows:
            schedules.append({
                "id": pick(r, "id", td), "date": norm_text(pick(r, "date", td)),
                "title": norm_text(pick(r, "title", td)).strip(),
                "flag": pick(r, "flag", td), "section": norm_text(pick(r, "section", td)).strip(),
                "content": norm_text(pick(r, "content", td)),
            })

    # --- 기념일(memorial_tbl) ---------------------------------------------
    memorials = []
    if "memorial_tbl" in pages:
        td = db.tdefs[pages["memorial_tbl"]]
        rows, failed = db.read_table(pages["memorial_tbl"])
        for r in rows:
            memorials.append({
                "id": pick(r, "id", td), "title": norm_text(pick(r, "title", td)).strip(),
                "date": norm_text(pick(r, "date", td)), "flag": pick(r, "flag", td),
                "desc": norm_text(pick(r, "desc", td)), "alarm": pick(r, "alarm", td),
                "holiday": pick(r, "holiday", td), "section": pick(r, "section", td),
                "etc": norm_text(pick(r, "etc", td)).strip(),
            })

    # --- 수필(essay_tbl) ---------------------------------------------------
    essays = []
    if "essay_tbl" in pages:
        td = db.tdefs[pages["essay_tbl"]]
        rows, failed = db.read_table(pages["essay_tbl"])
        for r in rows:
            plain = norm_text(pick(r, "content1", td))
            rtf_bytes = pick(r, "essay", td)
            rtf_text = rtf_to_text(rtf_bytes, db.encoding) if rtf_bytes else ""
            if rtf_bytes:
                if rtf_text.strip():
                    if " ".join(rtf_text.split()) == " ".join(plain.split()):
                        stats.rtf_ok += 1
                    else:
                        stats.rtf_differs += 1
                else:
                    rtf_text = plain
                    stats.rtf_fallback += 1
            if not plain and rtf_text:
                plain = rtf_text
            rec = {
                "id": pick(r, "id", td), "title": norm_text(pick(r, "title", td)).strip(),
                "date": norm_text(pick(r, "date", td)), "content1": plain,
                "essay": rtf_text if rtf_text else plain, "hasRtf": bool(rtf_bytes),
                "back": image_object(pick(r, "back", td)),
                "backcolor": pick(r, "backcolor", td),
            }
            if include_rtf and rtf_bytes:
                rec["essayRtf"] = bytes(rtf_bytes).decode(db.encoding, errors="replace")
            essays.append(rec)

    # --- 편지(letter_tbl) ---------------------------------------------------
    letters = []
    if "letter_tbl" in pages:
        td = db.tdefs[pages["letter_tbl"]]
        rows, failed = db.read_table(pages["letter_tbl"])
        for r in rows:
            plain = norm_text(pick(r, "content1", td))
            rtf_bytes = pick(r, "content", td)
            rtf_text = rtf_to_text(rtf_bytes, db.encoding) if rtf_bytes else ""
            if rtf_bytes:
                if rtf_text.strip():
                    if " ".join(rtf_text.split()) == " ".join(plain.split()):
                        stats.rtf_ok += 1
                    else:
                        stats.rtf_differs += 1
                else:
                    rtf_text = plain
                    stats.rtf_fallback += 1
            if not plain and rtf_text:
                plain = rtf_text
            rec = {
                "id": pick(r, "id", td), "title": norm_text(pick(r, "title", td)).strip(),
                "date": norm_text(pick(r, "date", td)), "to": norm_text(pick(r, "to", td)).strip(),
                "content1": plain, "content": rtf_text if rtf_text else plain,
                "hasRtf": bool(rtf_bytes), "back": image_object(pick(r, "back", td)),
                "backcolor": pick(r, "backcolor", td),
            }
            if include_rtf and rtf_bytes:
                rec["contentRtf"] = bytes(rtf_bytes).decode(db.encoding, errors="replace")
            letters.append(rec)

    # --- 기분/날씨 목록 -----------------------------------------------------
    moods, weathers = [], []
    if "기분_TBL" in pages:
        rows, _ = db.read_table(pages["기분_TBL"])
        moods = [v.strip() for v in (r.get("기분") for r in rows) if isinstance(v, str) and v.strip()]
    if "날씨_TBL" in pages:
        rows, _ = db.read_table(pages["날씨_TBL"])
        weathers = [v.strip() for v in (r.get("날씨") for r in rows) if isinstance(v, str) and v.strip()]

    # --- 기타(설정·검색어·사용자) 표 ---------------------------------------
    def raw_rows_of(nm):
        if nm not in pages:
            return []
        rows, _ = db.read_table(pages[nm])
        return rows

    info_rows = raw_rows_of("Info_TBL")
    option_rows = raw_rows_of("Option_TBL")
    search_rows = raw_rows_of("Search_TBL")
    user_rows = raw_rows_of("user_tbl")

    info = info_rows[0] if info_rows else {}
    option = option_rows[0] if option_rows else {}
    searches = []
    for r in sorted(search_rows, key=lambda x: (x.get("iNo") if isinstance(x.get("iNo"), int) else 0)):
        v = r.get("찾을문자열")
        if isinstance(v, str) and v.strip():
            searches.append(v.strip())

    def redact(row: dict):
        return {k: (None if k in REDACT_FIELDS else json_safe(v)) for k, v in row.items()}

    user = redact(user_rows[0]) if user_rows else {}
    if user_rows:
        user["_redactedFields"] = list(REDACT_FIELDS)

    raw_tables = {}
    for nm, rows in (("Info_TBL", info_rows), ("Option_TBL", option_rows),
                     ("Search_TBL", search_rows), ("user_tbl", user_rows)):
        if nm in pages:
            if nm == "user_tbl":
                raw_tables[nm] = [redact(r) for r in rows]
            else:
                raw_tables[nm] = [json_safe(r) for r in rows]

    export_ts = _dt.datetime.now(_dt.timezone.utc).astimezone().isoformat(timespec="seconds")

    data = {
        "format": "withme-data",
        "version": 2,
        "exportedAt": export_ts,
        "source": {
            "fileName": os.path.basename(path),
            "fileSize": os.path.getsize(path),
            "engine": "Microsoft Access 97 (Jet 3)",
            "codepage": db.codepage,
            "encoding": db.encoding,
            "sortOrder": db.sort_order,
            "tables": table_meta,
            "stats": {
                "decodedStrings": stats.strings,
                "replacementChars": stats.replacement_chars,
                "memoLengthMismatch": stats.memo_mismatch,
                "rtfFields": rtf_total + sum(1 for e in essays if e.get("hasRtf")) + sum(1 for l in letters if l.get("hasRtf")),
                "rtfMatchedPlain": stats.rtf_ok,
                "rtfDiffersFromPlain": stats.rtf_differs,
                "rtfFallback": stats.rtf_fallback,
            },
        },
        "diaries": diaries,
        "moods": moods,
        "weathers": weathers,
        "schedules": schedules,
        "memorials": memorials,
        "essays": essays,
        "letters": letters,
        "legacy": {
            "info": json_safe(info),
            "option": json_safe(option),
            "searches": searches,
            "user": user,
            "redacted": ["user_tbl.Pwd", "user_tbl.Pwd_q", "user_tbl.Pwd_a"],
        },
        "rawTables": raw_tables,
    }
    return data, db


# ---------------------------------------------------------------------------
# 요약 출력 (개인 내용 없음)
# ---------------------------------------------------------------------------

def _date_range(values):
    years = []
    for v in values:
        m = re.match(r"(\d{4})", v or "")
        if m:
            years.append(int(m.group(1)))
    return (min(years), max(years)) if years else (None, None)


def print_summary(data: dict, db: Jet3Database):
    st = data["source"]["stats"]
    print("=" * 62)
    print(" 위드미 .mdw 변환 요약  (본문/제목/비밀번호는 표시하지 않습니다)")
    print("=" * 62)
    print(" 원본: Access 97 (Jet 3), 코드페이지 %s (%s), 정렬순서 %s" % (db.codepage, db.encoding, db.sort_order))
    print(" 페이지: %d개 (데이터 페이지 %d, LVAL 페이지 %d)" % (
        db.npages, sum(len(v) for v in db.data_pages.values()), len(db.lval_pages)))
    print(" 변환 결과")
    print("   일기장   diary_tbl    : %4d건  (날짜 %s ~ %s)" % (
        len(data["diaries"]), *_date_range([d["date"] for d in data["diaries"]])))
    print("   일정     diaryday     : %4d건" % len(data["schedules"]))
    print("   기념일   memorial_tbl : %4d건" % len(data["memorials"]))
    print("   수필     essay_tbl    : %4d건  (날짜 %s ~ %s)" % (
        len(data["essays"]), *_date_range([d["date"] for d in data["essays"]])))
    print("   편지     letter_tbl   : %4d건  (날짜 %s ~ %s)" % (
        len(data["letters"]), *_date_range([d["date"] for d in data["letters"]])))
    print("   기분 목록             : %4d개 (빈 항목 제외)" % len(data["moods"]))
    print("   날씨 목록             : %4d개 (빈 항목 제외)" % len(data["weathers"]))
    print("   검색어 기록           : %4d개" % len(data["legacy"]["searches"]))
    print("   기타 표(rawTables)    : %s" % ", ".join("%s %d행" % (k, len(v)) for k, v in data["rawTables"].items()))
    print(" 텍스트 디코딩: 문자열 %d개, 깨짐(대체문자) %d건" % (st["decodedStrings"], st["replacementChars"]))
    print(" 메모 길이 불일치 %d건, RTF 필드 %d개(평문 일치 %d, 차이 %d, 대체 %d)" % (
        st["memoLengthMismatch"], st["rtfFields"], st["rtfMatchedPlain"],
        st["rtfDiffersFromPlain"], st["rtfFallback"]))
    private_fields = [f for f in REDACT_FIELDS if data["legacy"].get("user")]
    print(" 비밀번호 관련 필드는 결과에 넣지 않음: %s" % ", ".join("user_tbl." + f for f in private_fields))
    print("=" * 62)


def main(argv=None):
    ap = argparse.ArgumentParser(
        description="위드미 .mdw (Access 97 / Jet 3) → withme_data.json 변환기 (표준 라이브러리 전용)")
    ap.add_argument("input", help="위드미 백업 파일 (*.mdw)")
    ap.add_argument("-o", "--output", default=None,
                    help="출력 JSON 경로 (기본: 입력 파일과 같은 폴더의 <이름>_withme_data.json)")
    ap.add_argument("--stats-only", action="store_true", help="파일을 쓰지 않고 통계만 표시")
    ap.add_argument("--include-rtf", action="store_true", help="원본 RTF 문자열도 함께 저장")
    ap.add_argument("--pretty", action="store_true", help="들여쓰기된 JSON으로 저장")
    ap.add_argument("--encoding", default=None, help="텍스트 인코딩 강제 (예: cp949)")
    args = ap.parse_args(argv)

    if not os.path.isfile(args.input):
        sys.stderr.write("입력 파일을 찾을 수 없습니다: %s\n" % args.input)
        return 2
    try:
        data, db = convert(args.input, include_rtf=args.include_rtf, force_encoding=args.encoding)
    except MDWError as exc:
        sys.stderr.write("변환할 수 없습니다: %s\n" % exc)
        return 1

    print_summary(data, db)
    if args.stats_only:
        return 0

    out_path = args.output
    if not out_path:
        base, _ext = os.path.splitext(args.input)
        out_path = base + "_withme_data.json"
    text = json.dumps(data, ensure_ascii=False, indent=1 if args.pretty else None,
                      separators=None if args.pretty else (",", ":"))
    with open(out_path, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)
    size_kb = os.path.getsize(out_path) / 1024.0
    print(" 저장 완료: %s (%.1f KB)" % (out_path, size_kb))
    print(" → 위드미 PWA의 [설정 › 데이터 › withme_data.json 가져오기]에서 이 파일을 선택하세요.")
    print(" ※ 이 파일에는 개인 일기 내용이 들어 있으니 공유 링크·메신저로 남에게 보내지 말고,")
    print("   구글 드라이브 등 본인만 볼 수 있는 곳에 보관하세요.")
    return 0


if __name__ == "__main__":
    sys.exit(main())

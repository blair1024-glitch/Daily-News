#!/usr/bin/env node
/**
 * fetch-futures-position.mjs — 三大法人臺股期貨多空未平倉歷史追蹤
 * ------------------------------------------------------------------
 * 背景：
 *   使用者要求追蹤「外資期貨部位 空單／多單」趨勢。期交所「三大法人
 *   -區分各期貨契約-依日期」報表（futContractsDateDown）提供自營商／
 *   投信／外資及陸資三類法人，對各期貨契約（含臺股期貨 TX）的多方／
 *   空方交易口數與未沖銷（未平倉）口數。
 *
 *   與 market-auto.js（每日整批覆寫）不同，這個檔案需要累積「歷史」
 *   才能畫趨勢圖，因此採取「讀取既有歷史 → 用期交所的日期區間查詢
 *   補齊缺口（含第一次執行時的全歷史回補）→ 合併寫回」的做法，不是
 *   每天覆寫一筆。
 *
 * 設計原則（與 fetch-tw-market.mjs 一致）：
 *   1. 零相依，只用 Node 22 內建 fetch。
 *   2. 絕不編數字——解析不到就維持既有資料，不覆蓋、不推估。
 *   3. 查詢區間以月為單位分批，避免單次查詢過大導致逾時或被截斷。
 *   4. commodityId 參數的正確代碼未經官方文件證實，故採兩段式：
 *      先帶 commodityId=TXF 嘗試伺服器端過濾，找不到臺股期貨的列
 *      就整批不過濾、改成讀出全部商品後在本地用商品名稱篩選。
 *
 * 用法：node scripts/fetch-futures-position.mjs
 *       （不需參數——日期範圍由既有歷史檔與今天的日期自動決定）
 */

import { writeFileSync, mkdirSync, readFileSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(ROOT, "data/futures-position-history.js");

// 期交所對一般瀏覽器 UA 比較寬容，帶「bot」字樣的 UA 曾在其他端點被
// 退回 HTML 而非資料，因此這裡故意不附加 bot 說明字串。
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";
const TIMEOUT_MS = 45_000;
// 與 data/risk-history.js 最早一筆（8/25）對齊，不需要更早的資料。
const EARLIEST_DATE = "20260825";

function taipeiNow() {
  return new Date(Date.now() + 8 * 3600 * 1000);
}
function ymd(d) {
  return d.toISOString().slice(0, 10).replace(/-/g, "");
}
function slashed(s) {
  return `${s.slice(0, 4)}/${s.slice(4, 6)}/${s.slice(6, 8)}`;
}
function mdLabel(date8) {
  return `${Number(date8.slice(4, 6))}/${Number(date8.slice(6, 8))}`;
}
function addDays(date8, n) {
  const d = new Date(Number(date8.slice(0, 4)), Number(date8.slice(4, 6)) - 1, Number(date8.slice(6, 8)));
  d.setDate(d.getDate() + n);
  return ymd(d);
}
function weekday(date8) {
  const d = new Date(Number(date8.slice(0, 4)), Number(date8.slice(4, 6)) - 1, Number(date8.slice(6, 8)));
  return d.getDay(); // 0=Sun ... 6=Sat
}
/**
 * 查詢區間的終點不可以是「今天」——台股 13:30 收盤，若現在還在收盤前，
 * 今天這個商業日根本還沒有資料，期交所對這種查詢整段回傳錯誤頁（HTML），
 * 而不是「今天那列缺資料」，導致整個區間查詢失敗。因此比照
 * fetch-tw-market.yml「決定抓取日期」同樣的規則：未過台北 15:00 就退回
 * 前一天，再往回跳過週六日，確保終點必然是一個已經收盤的交易日。
 */
function safeEndDate() {
  const now = taipeiNow();
  let d8 = ymd(now);
  if (now.getUTCHours() < 15) d8 = addDays(d8, -1);
  while (weekday(d8) === 0 || weekday(d8) === 6) d8 = addDays(d8, -1);
  return d8;
}

/** 期交所下載頁回傳 cp950（Big5 超集），用位元組解碼，否則中文表頭全亂碼。 */
async function requestBig5(label, url, init = {}) {
  const started = Date.now();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      ...init,
      signal: ctrl.signal,
      headers: { "User-Agent": UA, Accept: "*/*", ...(init.headers || {}) }
    });
    const buf = await res.arrayBuffer();
    let text;
    try {
      text = new TextDecoder("big5").decode(buf);
    } catch {
      text = new TextDecoder("utf-8").decode(buf);
    }
    console.log(
      `[${label}] HTTP ${res.status} ${Date.now() - started}ms ${buf.byteLength}B :: ` +
        text.slice(0, 200).replace(/\s+/g, " ")
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return text;
  } finally {
    clearTimeout(timer);
  }
}

function num(s) {
  if (s == null) return null;
  const cleaned = String(s).replace(/[,\s"]/g, "");
  if (!/^-?\d+(\.\d+)?$/.test(cleaned)) return null;
  return Number(cleaned);
}

function parseCsv(text) {
  const lines = text.trim().split(/\r?\n/).filter(Boolean);
  if (!lines.length) return { header: [], rows: [] };
  const clean = (s) => s.trim().replace(/^"|"$/g, "");
  const header = lines[0].split(",").map(clean);
  const rows = lines.slice(1).map((l) => l.split(",").map(clean));
  return { header, rows };
}

/** 單次向期交所查詢一段日期區間，回傳原始 CSV 文字。 */
async function fetchRange(startDate, endDate, commodityId) {
  const params = {
    queryStartDate: slashed(startDate),
    queryEndDate: slashed(endDate)
  };
  if (commodityId) params.commodityId = commodityId;
  const body = new URLSearchParams(params);
  return requestBig5(
    `TAIFEX futContractsDateDown${commodityId ? ` (commodityId=${commodityId})` : " (全部商品)"}`,
    "https://www.taifex.com.tw/cht/3/futContractsDateDown",
    { method: "POST", body, headers: { "Content-Type": "application/x-www-form-urlencoded" } }
  );
}

/** 商品名稱寬鬆比對：只要臺股期貨本尊，排除小型/微型/電子/金融等其他指數期貨。 */
function isTaiexFutures(name) {
  return /臺股期貨|台股期貨/.test(name) && !/小型|微型|電子|金融|英業達|所羅門/.test(name);
}

/** 把一段 CSV 解析成 { "YYYYMMDD": { foreign, trust, dealer } }，只留臺股期貨。 */
function extractDayRows(csvText) {
  const { header, rows } = parseCsv(csvText);
  if (!header.length) return { byDate: new Map(), matchedAny: false };

  const idx = (name) => header.findIndex((h) => h === name);
  const iDate = idx("日期");
  const iName = idx("商品名稱");
  const iId = idx("身份別");
  const iLongOi = idx("多方未平倉口數");
  const iShortOi = idx("空方未平倉口數");
  const iNetOi = idx("多空未平倉口數淨額");
  const iLongVol = idx("多方交易口數");
  const iShortVol = idx("空方交易口數");

  if (iDate < 0 || iName < 0 || iId < 0 || iLongOi < 0 || iShortOi < 0) {
    throw new Error(`欄位解析失敗，實際表頭：${header.join("|")}`);
  }

  const byDate = new Map();
  let matchedAny = false;
  for (const r of rows) {
    const name = r[iName] || "";
    if (!isTaiexFutures(name)) continue;
    matchedAny = true;
    const dateRaw = (r[iDate] || "").replace(/\//g, "");
    if (!/^\d{8}$/.test(dateRaw)) continue;
    const identity = (r[iId] || "").trim();
    const longOi = num(r[iLongOi]);
    const shortOi = num(r[iShortOi]);
    const netOi =
      iNetOi >= 0 ? num(r[iNetOi]) : longOi != null && shortOi != null ? longOi - shortOi : null;
    const longVol = iLongVol >= 0 ? num(r[iLongVol]) : null;
    const shortVol = iShortVol >= 0 ? num(r[iShortVol]) : null;
    const entry = { longOi, shortOi, netOi, longVol, shortVol };

    if (!byDate.has(dateRaw)) byDate.set(dateRaw, {});
    const day = byDate.get(dateRaw);
    if (/外資/.test(identity)) day.foreign = entry;
    else if (/投信/.test(identity)) day.trust = entry;
    else if (/自營商/.test(identity)) day.dealer = entry;
  }
  return { byDate, matchedAny };
}

function loadExisting() {
  if (!existsSync(OUT)) return { note: "", points: [] };
  try {
    let src = readFileSync(OUT, "utf8");
    src = src.replace("window.FUTURES_POSITION_HISTORY", "globalThis.FUTURES_POSITION_HISTORY");
    const fn = new Function(src + "\nreturn globalThis.FUTURES_POSITION_HISTORY;");
    const data = fn();
    return { note: data.note || "", points: Array.isArray(data.points) ? data.points : [] };
  } catch (e) {
    console.log(`既有檔案讀取失敗（${e.message}），視為沒有既有資料，將完整回補`);
    return { note: "", points: [] };
  }
}

/** 依月切分 [start, end] 區間，避免單次查詢範圍過大。 */
function monthlyChunks(startDate, endDate) {
  const chunks = [];
  let cursor = new Date(
    Number(startDate.slice(0, 4)),
    Number(startDate.slice(4, 6)) - 1,
    Number(startDate.slice(6, 8))
  );
  const final = new Date(
    Number(endDate.slice(0, 4)),
    Number(endDate.slice(4, 6)) - 1,
    Number(endDate.slice(6, 8))
  );
  while (cursor <= final) {
    const monthEnd = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0);
    const realEnd = monthEnd < final ? monthEnd : final;
    chunks.push([ymd(cursor), ymd(realEnd)]);
    cursor = new Date(realEnd);
    cursor.setDate(cursor.getDate() + 1);
  }
  return chunks;
}

async function main() {
  const existing = loadExisting();
  const todayStr = safeEndDate();

  let startDate = EARLIEST_DATE;
  if (existing.points.length) {
    const lastDate8 = existing.points[existing.points.length - 1].date8;
    // 回看 7 個日曆天當緩衝，涵蓋可能的補發資料；Map 合併時既有資料
    // 不會被較差的結果覆蓋掉，因為我們只在抓到新值時才覆寫該日期。
    startDate = addDays(lastDate8, -7);
    if (startDate < EARLIEST_DATE) startDate = EARLIEST_DATE;
  }
  if (startDate > todayStr) {
    console.log("既有資料已涵蓋至今天，無需查詢");
    return;
  }

  console.log(`=== 期交所三大法人台股期貨部位：查詢區間 ${slashed(startDate)} ~ ${slashed(todayStr)} ===`);

  const chunks = monthlyChunks(startDate, todayStr);
  const merged = new Map(existing.points.map((p) => [p.date8, p]));
  let anyOk = false;

  for (const [s, e] of chunks) {
    let byDate = new Map();
    try {
      const csv = await fetchRange(s, e, "TXF");
      const parsed = extractDayRows(csv);
      if (parsed.matchedAny) {
        byDate = parsed.byDate;
      } else {
        console.log(`[${slashed(s)}~${slashed(e)}] commodityId=TXF 篩不到臺股期貨，改抓全部商品再本地篩選`);
        const csvAll = await fetchRange(s, e, null);
        byDate = extractDayRows(csvAll).byDate;
      }
    } catch (err) {
      console.log(`[${slashed(s)}~${slashed(e)}] 失敗：${err.message}`);
      continue;
    }

    for (const [date8, day] of byDate) {
      if (!day.foreign) continue; // 外資資料缺失就不寫入這天，避免誤導
      merged.set(date8, {
        date8,
        date: mdLabel(date8),
        foreign: day.foreign,
        trust: day.trust || null,
        dealer: day.dealer || null
      });
      anyOk = true;
    }
    console.log(`[${slashed(s)}~${slashed(e)}] → 解析出 ${byDate.size} 個交易日（含外資資料 ${
      [...byDate.values()].filter((d) => d.foreign).length
    } 筆）`);
  }

  if (!anyOk && !existing.points.length) {
    console.log("沒有任何可用資料，且無既有歷史，不產生檔案");
    process.exitCode = 1;
    return;
  }
  if (!anyOk) {
    console.log("本次查詢沒有新增資料，既有歷史維持不變，仍重寫一次檔案以確保格式一致");
  }

  const points = Array.from(merged.values()).sort((a, b) => a.date8.localeCompare(b.date8));

  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(
    OUT,
    "/**\n" +
      " * futures-position-history.js — 三大法人臺股期貨（TX）多空未平倉歷史，\n" +
      " * 由 GitHub Actions 自動產生與增補，請勿手動編輯。\n" +
      " * 產生器：scripts/fetch-futures-position.mjs\n" +
      " * 來源：臺灣期貨交易所「三大法人-區分各期貨契約-依日期」\n" +
      " *   （futContractsDateDown，臺股期貨/TX契約；身份別=外資及陸資／投信／自營商）\n" +
      " *\n" +
      " * longOi / shortOi 為未沖銷契約（未平倉）口數，netOi = longOi − shortOi，\n" +
      " * 正值代表三大法人該類別當天淨多單、負值代表淨空單。\n" +
      " */\n" +
      "window.FUTURES_POSITION_HISTORY = " +
      JSON.stringify(
        {
          note: "資料來源：臺灣期貨交易所「三大法人-區分各期貨契約-依日期」（臺股期貨 TX）",
          points
        },
        null,
        2
      ) +
      ";\n",
    "utf8"
  );
  console.log(
    `已寫入 ${OUT}（共 ${points.length} 個交易日${
      points.length ? "，最新：" + points[points.length - 1].date : ""
    }）`
  );
}

main().catch((err) => {
  console.error("腳本本身失敗（非資料來源問題）：", err);
  process.exit(1);
});

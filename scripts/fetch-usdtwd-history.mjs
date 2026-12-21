#!/usr/bin/env node
/**
 * fetch-usdtwd-history.mjs — 美元兌台幣（USD/TWD）歷史日線追蹤
 * ------------------------------------------------------------------
 * fetch-global-market.mjs 的 usdtwd.series 只留最近 6 根日線，不夠畫
 * 多月趨勢圖。這支腳本改用 Yahoo chart API 的 range=1y，一次拿回近
 * 一年的全部日線，累積合併寫入 data/usdtwd-history.js，供前端趨勢圖
 * 使用（寫法與 fetch-futures-position.mjs 一致：累加、不覆蓋舊資料）。
 *
 * 最後一根日線是否已收盤的判斷邏輯，與 fetch-global-market.mjs 的
 * fromYahoo()（USD/TWD 屬 lastBarUnreliable 標的）一致：近 24 小時
 * 交易，抓取當下最後一根常常還在跳，未收盤就不收進歷史。
 */
import { writeFileSync, mkdirSync, existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(ROOT, "data/usdtwd-history.js");
const UA =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) " +
  "Chrome/126.0 Safari/537.36 (+Daily-News dashboard bot)";
const EARLIEST_DATE = "2026-08-25"; // 與 risk-history.js / futures-position-history.js 對齊
const SETTLE_HOUR = 17; // 與 fetch-global-market.mjs 的門檻一致

function round(v, n = 4) {
  if (v == null || !isFinite(v)) return null;
  const f = Math.pow(10, n);
  return Math.round(v * f) / f;
}
function ymdInTz(epochSec, tz) {
  const d = new Date(epochSec * 1000);
  try {
    return d.toLocaleDateString("en-CA", { timeZone: tz || "UTC" });
  } catch {
    return d.toISOString().slice(0, 10);
  }
}
function hourInTz(epochSec, tz) {
  try {
    const h = new Date(epochSec * 1000).toLocaleString("en-US", {
      timeZone: tz || "UTC",
      hour: "2-digit",
      hour12: false
    });
    const n = parseInt(h, 10);
    return isFinite(n) ? n % 24 : null;
  } catch {
    return null;
  }
}
function mdLabel(dateIso) {
  const m = /^\d{4}-(\d{2})-(\d{2})$/.exec(dateIso);
  return m ? `${Number(m[1])}/${Number(m[2])}` : dateIso;
}

async function request(label, url, timeoutMs = 20_000) {
  const t0 = Date.now();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { "User-Agent": UA, Accept: "*/*" }
    });
    const text = await res.text();
    console.log(
      `  [${label}] HTTP ${res.status} ${Date.now() - t0}ms ${text.length}B :: ` +
        text.slice(0, 200).replace(/\s+/g, " ")
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return text;
  } finally {
    clearTimeout(timer);
  }
}

function loadExisting() {
  if (!existsSync(OUT)) return { note: "", points: [] };
  try {
    let src = readFileSync(OUT, "utf8");
    src = src.replace("window.USDTWD_HISTORY", "globalThis.USDTWD_HISTORY");
    const fn = new Function(src + "\nreturn globalThis.USDTWD_HISTORY;");
    const data = fn();
    return { note: data.note || "", points: Array.isArray(data.points) ? data.points : [] };
  } catch (e) {
    console.log(`既有檔案讀取失敗（${e.message}），視為沒有既有資料，將完整回補`);
    return { note: "", points: [] };
  }
}

async function main() {
  console.log("=== 抓取 USD/TWD 歷史日線 ===");
  const url = "https://query1.finance.yahoo.com/v8/finance/chart/TWD%3DX?range=1y&interval=1d";
  const text = await request("yahoo", url);
  let j;
  try {
    j = JSON.parse(text);
  } catch {
    throw new Error(`回應不是 JSON（前 100 字：${text.slice(0, 100)}）`);
  }
  const r = j?.chart?.result?.[0];
  if (!r) throw new Error(`chart.result 為空（error: ${JSON.stringify(j?.chart?.error)}）`);
  const meta = r.meta || {};
  const tz = meta.exchangeTimezoneName || null;
  const ts = Array.isArray(r.timestamp) ? r.timestamp : [];
  const closes = Array.isArray(r.indicators?.quote?.[0]?.close)
    ? r.indicators.quote[0].close
    : [];
  if (!ts.length || !closes.length) throw new Error("無日線陣列（timestamp/close 為空）");

  const byDate = new Map();
  for (let i = 0; i < ts.length; i++) {
    const c = closes[i];
    if (c == null || !isFinite(c)) continue;
    byDate.set(ymdInTz(ts[i], tz), round(c, 4));
  }
  const series = [...byDate].sort(([a], [b]) => a.localeCompare(b));
  if (series.length < 2) throw new Error(`有效日線不足 2 根（${series.length} 根）`);

  // 最後一根是否已收盤：邏輯與 fetch-global-market.mjs 的 fromYahoo() 一致。
  const nowSec = Math.floor(Date.now() / 1000);
  const todayEx = ymdInTz(nowSec, tz);
  const nowHour = hourInTz(nowSec, tz);
  const beforeEnd = !(nowHour != null && nowHour >= SETTLE_HOUR);
  const [lastDate] = series[series.length - 1];
  const lastBarLive = lastDate > todayEx ? true : lastDate < todayEx ? false : beforeEnd;
  const settledSeries = lastBarLive ? series.slice(0, -1) : series;

  console.log(
    `  ⌚ tz=${tz} 當地=${todayEx} ${nowHour}時 | 末根=${lastDate} | lastBarLive=${lastBarLive}`
  );

  const existing = loadExisting();
  const merged = new Map(existing.points.filter((p) => p.date8).map((p) => [p.date8, p]));
  for (const [dateIso, close] of settledSeries) {
    if (dateIso < EARLIEST_DATE) continue;
    const date8 = dateIso.replace(/-/g, "");
    merged.set(date8, { date8, date: mdLabel(dateIso), close });
  }
  const points = Array.from(merged.values()).sort((a, b) => a.date8.localeCompare(b.date8));
  if (!points.length) throw new Error("合併後沒有任何資料點");

  mkdirSync(dirname(OUT), { recursive: true });
  const payload = {
    note: "資料來源：Yahoo Finance USD/TWD（TWD=X）日線收盤",
    points
  };
  writeFileSync(OUT, `window.USDTWD_HISTORY = ${JSON.stringify(payload, null, 2)};\n`);
  console.log(
    `✅ 寫入 ${points.length} 個交易日（${points[0].date} ~ ${points[points.length - 1].date}）`
  );
}

main().catch((err) => {
  console.error("腳本本身失敗（非資料來源問題）：", err);
  process.exit(1);
});

/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-04T11:26:47.686Z",
  "tradeDate": "20261204",
  "marketOpen": true,
  "okCount": 4,
  "totalCount": 5,
  "items": {
    "marginTwse": {
      "ok": false,
      "source": "TWSE MI_MARGN",
      "error": "當日資料尚未發布（抓取時間早於該來源發布時間）"
    },
    "instTwse": {
      "ok": true,
      "source": "TWSE BFI82U",
      "value": {
        "date": "20261204",
        "unit": "億元",
        "foreign": -412.18,
        "investmentTrust": 49.93,
        "dealer": -49.21,
        "dealerSelf": -27.46,
        "dealerHedge": -21.75,
        "total": -411.47,
        "checksum": -411.46,
        "checksumDelta": 0.01,
        "unitNames": [
          "自營商(自行買賣)",
          "自營商(避險)",
          "投信",
          "外資及陸資(不含外資自營商)",
          "外資自營商",
          "合計"
        ]
      }
    },
    "dailyMarket": {
      "ok": true,
      "source": "TWSE FMTQIK",
      "value": {
        "date": "20261204",
        "requestedDate": "20261204",
        "matchedRequest": true,
        "rocDate": "115/12/04",
        "turnoverYi": 8833.72,
        "taiexClose": 40963.46,
        "taiexChange": -1079.63
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261204",
        "index": {
          "close": 317.9,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "z",
          "misDate": "20261204",
          "open": 326.04,
          "high": 330.44,
          "low": 317.67,
          "prevClose": 324.92,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 40963.46,
          "field": "z",
          "misDate": "20261204"
        },
        "turnoverYi": 2012.13,
        "quoteCount": 13719
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261204",
        "contractMonth": "202612",
        "close": 40690,
        "change": -1332,
        "volume": 75077,
        "openInterest": 125602,
        "session": "一般",
        "rowCount": 25,
        "header": [
          "交易日期",
          "契約",
          "到期月份(週別)",
          "開盤價",
          "最高價",
          "最低價",
          "收盤價",
          "漲跌價",
          "漲跌%",
          "成交量",
          "結算價",
          "未沖銷契約數",
          "最後最佳買價",
          "最後最佳賣價",
          "歷史最高價",
          "歷史最低價",
          "是否因訊息面暫停交易",
          "交易時段",
          "價差對單式委託成交量"
        ]
      }
    }
  }
};

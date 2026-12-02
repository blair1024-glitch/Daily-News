/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-02T08:30:53.887Z",
  "tradeDate": "20261202",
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
        "date": "20261202",
        "unit": "億元",
        "foreign": -2.67,
        "investmentTrust": 49.01,
        "dealer": -56.94,
        "dealerSelf": -32.13,
        "dealerHedge": -24.81,
        "total": -10.61,
        "checksum": -10.6,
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
        "date": "20261202",
        "requestedDate": "20261202",
        "matchedRequest": true,
        "rocDate": "115/12/02",
        "turnoverYi": 10198.75,
        "taiexClose": 41252.01,
        "taiexChange": -288.03
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261202",
        "index": {
          "close": 310.92,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "z",
          "misDate": "20261202",
          "open": 320.28,
          "high": 329.05,
          "low": 307.84,
          "prevClose": 317.46,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 41252.01,
          "field": "z",
          "misDate": "20261202"
        },
        "turnoverYi": 2246.88,
        "quoteCount": 13711
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261202",
        "contractMonth": "202612",
        "close": 41159,
        "change": -377,
        "volume": 67213,
        "openInterest": 128883,
        "session": "一般",
        "rowCount": 28,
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

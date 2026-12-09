/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-09T07:29:37.008Z",
  "tradeDate": "20261209",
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
        "date": "20261209",
        "unit": "億元",
        "foreign": -357.31,
        "investmentTrust": 19.92,
        "dealer": -17.55,
        "dealerSelf": -9.01,
        "dealerHedge": -8.54,
        "total": -354.94,
        "checksum": -354.94,
        "checksumDelta": 0,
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
        "date": "20261209",
        "requestedDate": "20261209",
        "matchedRequest": true,
        "rocDate": "115/12/09",
        "turnoverYi": 5561.54,
        "taiexClose": 38633.29,
        "taiexChange": -343.52
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261209",
        "index": {
          "close": 302.13,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "z",
          "misDate": "20261209",
          "open": 303.94,
          "high": 307,
          "low": 298.57,
          "prevClose": 304.39,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 38633.29,
          "field": "z",
          "misDate": "20261209"
        },
        "turnoverYi": 1568.25,
        "quoteCount": 13776
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261209",
        "contractMonth": "202612",
        "close": 38633,
        "change": -410,
        "volume": 62100,
        "openInterest": 121042,
        "session": "一般",
        "rowCount": 23,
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

/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-16T10:05:16.612Z",
  "tradeDate": "20261216",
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
        "date": "20261216",
        "unit": "億元",
        "foreign": 0.56,
        "investmentTrust": 9.25,
        "dealer": 33.74,
        "dealerSelf": -7.12,
        "dealerHedge": 40.86,
        "total": 43.55,
        "checksum": 43.55,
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
        "date": "20261216",
        "requestedDate": "20261216",
        "matchedRequest": true,
        "rocDate": "115/12/16",
        "turnoverYi": 8955.45,
        "taiexClose": 36866.52,
        "taiexChange": 764.46
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261216",
        "index": {
          "close": 290.92,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "z",
          "misDate": "20261216",
          "open": 279.87,
          "high": 290.92,
          "low": 265.21,
          "prevClose": 280.77,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 36866.52,
          "field": "z",
          "misDate": "20261216"
        },
        "turnoverYi": 1735.36,
        "quoteCount": 13766
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261216",
        "contractMonth": "202612",
        "close": 36826,
        "change": 842,
        "volume": 36596,
        "openInterest": 9730,
        "session": "一般",
        "rowCount": 31,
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

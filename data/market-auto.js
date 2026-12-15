/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-15T08:19:33.176Z",
  "tradeDate": "20261215",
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
        "date": "20261215",
        "unit": "億元",
        "foreign": -89.77,
        "investmentTrust": -213.99,
        "dealer": 5.33,
        "dealerSelf": 7.19,
        "dealerHedge": -1.86,
        "total": -298.43,
        "checksum": -298.43,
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
        "date": "20261215",
        "requestedDate": "20261215",
        "matchedRequest": true,
        "rocDate": "115/12/15",
        "turnoverYi": 6225.53,
        "taiexClose": 36102.06,
        "taiexChange": -926.11
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261215",
        "index": {
          "close": 280.77,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "z",
          "misDate": "20261215",
          "open": 285.56,
          "high": 289.05,
          "low": 276.49,
          "prevClose": 286.98,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 36102.06,
          "field": "z",
          "misDate": "20261215"
        },
        "turnoverYi": 1295.7,
        "quoteCount": 13801
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261215",
        "contractMonth": "202612",
        "close": 35967,
        "change": -1137,
        "volume": 97778,
        "openInterest": 18220,
        "session": "一般",
        "rowCount": 30,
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

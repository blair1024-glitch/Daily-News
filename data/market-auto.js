/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-01T11:32:18.698Z",
  "tradeDate": "20261201",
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
        "date": "20261201",
        "unit": "億元",
        "foreign": 16.98,
        "investmentTrust": 238.33,
        "dealer": 2,
        "dealerSelf": -11.34,
        "dealerHedge": 13.34,
        "total": 257.31,
        "checksum": 257.31,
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
        "date": "20261201",
        "requestedDate": "20261201",
        "matchedRequest": true,
        "rocDate": "115/12/01",
        "turnoverYi": 10428.33,
        "taiexClose": 41540.04,
        "taiexChange": 420.49
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261201",
        "index": {
          "close": 317.46,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "z",
          "misDate": "20261201",
          "open": 305.59,
          "high": 321.41,
          "low": 305.59,
          "prevClose": 303.09,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 41540.04,
          "field": "z",
          "misDate": "20261201"
        },
        "turnoverYi": 1911.99,
        "quoteCount": 13704
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261201",
        "contractMonth": "202612",
        "close": 41542,
        "change": 292,
        "volume": 65333,
        "openInterest": 132553,
        "session": "一般",
        "rowCount": 29,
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

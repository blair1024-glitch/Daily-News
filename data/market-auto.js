/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-27T23:38:37.456Z",
  "tradeDate": "20261225",
  "marketOpen": true,
  "okCount": 2,
  "totalCount": 5,
  "items": {
    "marginTwse": {
      "ok": false,
      "source": "TWSE MI_MARGN",
      "error": "當日資料尚未發布（抓取時間早於該來源發布時間）"
    },
    "instTwse": {
      "ok": false,
      "source": "TWSE BFI82U",
      "error": "當日資料尚未發布（抓取時間早於該來源發布時間）"
    },
    "dailyMarket": {
      "ok": true,
      "source": "TWSE FMTQIK",
      "value": {
        "date": "20261224",
        "requestedDate": "20261225",
        "matchedRequest": false,
        "rocDate": "115/12/24",
        "turnoverYi": 5882.95,
        "taiexClose": 38040.02,
        "taiexChange": 768.89
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261225",
        "index": {
          "close": 290.22,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "y",
          "misDate": "20261228",
          "open": null,
          "high": null,
          "low": null,
          "prevClose": 290.22,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 38040.02,
          "field": "y",
          "misDate": "20261228"
        },
        "turnoverYi": 1440.44,
        "quoteCount": 13776,
        "notes": [
          "quotes 第 1 次 → This operation was aborted"
        ]
      }
    },
    "txfTaifex": {
      "ok": false,
      "source": "TAIFEX futDataDown",
      "error": "當日資料尚未發布（抓取時間早於該來源發布時間）"
    }
  }
};

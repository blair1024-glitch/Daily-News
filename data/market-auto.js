/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2027-01-01T18:44:48.378Z",
  "tradeDate": "20270101",
  "marketOpen": true,
  "okCount": 1,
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
      "ok": false,
      "source": "TWSE FMTQIK",
      "error": "當日資料尚未發布（抓取時間早於該來源發布時間）"
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20270101",
        "index": null,
        "indexCross": null,
        "turnoverYi": 1636.38,
        "quoteCount": 13731,
        "notes": [
          "MIS o00 日期不符（回 20261231，要 20270101）"
        ]
      }
    },
    "txfTaifex": {
      "ok": false,
      "source": "TAIFEX futDataDown",
      "error": "HTTP 403"
    }
  }
};

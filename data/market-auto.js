/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-21T20:04:41.930Z",
  "tradeDate": "20261221",
  "marketOpen": true,
  "okCount": 5,
  "totalCount": 5,
  "items": {
    "marginTwse": {
      "ok": true,
      "source": "TWSE MI_MARGN",
      "value": {
        "date": "20261221",
        "financingAmountYi": {
          "prevBalance": 4219.72,
          "balance": 4240.06,
          "change": 20.34,
          "raw": [
            "融資金額(仟元)",
            "18,630,480",
            "16,286,557",
            "310,437",
            "421,972,224",
            "424,005,710"
          ]
        },
        "shortSellingAmountYi": null,
        "financingUnits": {
          "prevBalance": 8474049,
          "balance": 8464746,
          "change": -9303,
          "raw": [
            "融資(交易單位)",
            "282,260",
            "284,124",
            "7,439",
            "8,474,049",
            "8,464,746"
          ]
        },
        "shortSellingUnits": {
          "prevBalance": 187983,
          "balance": 192975,
          "change": 4992,
          "raw": [
            "融券(交易單位)",
            "18,118",
            "28,559",
            "5,449",
            "187,983",
            "192,975"
          ]
        },
        "summaryLabels": [
          "融資(交易單位)",
          "融券(交易單位)",
          "融資金額(仟元)"
        ]
      }
    },
    "instTwse": {
      "ok": true,
      "source": "TWSE BFI82U",
      "value": {
        "date": "20261221",
        "unit": "億元",
        "foreign": 505.59,
        "investmentTrust": 41.8,
        "dealer": 97.82,
        "dealerSelf": 75.08,
        "dealerHedge": 22.74,
        "total": 645.21,
        "checksum": 645.21,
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
        "date": "20261221",
        "requestedDate": "20261221",
        "matchedRequest": true,
        "rocDate": "115/12/21",
        "turnoverYi": 7536.53,
        "taiexClose": 39520.69,
        "taiexChange": 1083.31
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261221",
        "index": {
          "close": 304.8,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "z",
          "misDate": "20261221",
          "open": 301.45,
          "high": 305.23,
          "low": 301.37,
          "prevClose": 300.16,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 39520.69,
          "field": "z",
          "misDate": "20261221"
        },
        "turnoverYi": 1454.81,
        "quoteCount": 13694,
        "notes": [
          "quotes 第 1 次 → fetch failed"
        ]
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261221",
        "contractMonth": "202701",
        "close": 39873,
        "change": 1144,
        "volume": 53505,
        "openInterest": 126195,
        "session": "一般",
        "rowCount": 19,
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

/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-29T18:32:36.251Z",
  "tradeDate": "20261229",
  "marketOpen": true,
  "okCount": 5,
  "totalCount": 5,
  "items": {
    "marginTwse": {
      "ok": true,
      "source": "TWSE MI_MARGN",
      "value": {
        "date": "20261229",
        "financingAmountYi": {
          "prevBalance": 4177.34,
          "balance": 4185.23,
          "change": 7.89,
          "raw": [
            "融資金額(仟元)",
            "13,058,959",
            "12,025,557",
            "244,595",
            "417,733,738",
            "418,522,545"
          ]
        },
        "shortSellingAmountYi": null,
        "financingUnits": {
          "prevBalance": 8543192,
          "balance": 8497933,
          "change": -45259,
          "raw": [
            "融資(交易單位)",
            "207,188",
            "246,568",
            "5,879",
            "8,543,192",
            "8,497,933"
          ]
        },
        "shortSellingUnits": {
          "prevBalance": 218324,
          "balance": 217803,
          "change": -521,
          "raw": [
            "融券(交易單位)",
            "18,193",
            "22,989",
            "5,317",
            "218,324",
            "217,803"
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
        "date": "20261229",
        "unit": "億元",
        "foreign": 224.44,
        "investmentTrust": 83.23,
        "dealer": 73.43,
        "dealerSelf": 50.32,
        "dealerHedge": 23.11,
        "total": 381.1,
        "checksum": 381.1,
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
        "date": "20261229",
        "requestedDate": "20261229",
        "matchedRequest": true,
        "rocDate": "115/12/29",
        "turnoverYi": 5451.98,
        "taiexClose": 38774.44,
        "taiexChange": 904.1
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261229",
        "index": {
          "close": 300.75,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "z",
          "misDate": "20261229",
          "open": 289.79,
          "high": 301.39,
          "low": 289.79,
          "prevClose": 288.87,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 38774.44,
          "field": "z",
          "misDate": "20261229"
        },
        "turnoverYi": 1433.53,
        "quoteCount": 13837
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261229",
        "contractMonth": "202701",
        "close": 39062,
        "change": 1079,
        "volume": 50905,
        "openInterest": 123572,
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

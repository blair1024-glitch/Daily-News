/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-14T23:35:14.137Z",
  "tradeDate": "20261214",
  "marketOpen": true,
  "okCount": 5,
  "totalCount": 5,
  "items": {
    "marginTwse": {
      "ok": true,
      "source": "TWSE MI_MARGN",
      "value": {
        "date": "20261214",
        "financingAmountYi": {
          "prevBalance": 4238.24,
          "balance": 4196.54,
          "change": -41.7,
          "raw": [
            "融資金額(仟元)",
            "11,105,106",
            "14,771,463",
            "503,722",
            "423,824,097",
            "419,654,018"
          ]
        },
        "shortSellingAmountYi": null,
        "financingUnits": {
          "prevBalance": 8497174,
          "balance": 8468589,
          "change": -28585,
          "raw": [
            "融資(交易單位)",
            "220,712",
            "241,261",
            "8,036",
            "8,497,174",
            "8,468,589"
          ]
        },
        "shortSellingUnits": {
          "prevBalance": 203135,
          "balance": 215368,
          "change": 12233,
          "raw": [
            "融券(交易單位)",
            "14,451",
            "29,971",
            "3,287",
            "203,135",
            "215,368"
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
        "date": "20261214",
        "unit": "億元",
        "foreign": 249.07,
        "investmentTrust": -20.83,
        "dealer": 1.54,
        "dealerSelf": -3.56,
        "dealerHedge": 5.1,
        "total": 229.79,
        "checksum": 229.78,
        "checksumDelta": -0.01,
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
        "date": "20261214",
        "requestedDate": "20261214",
        "matchedRequest": true,
        "rocDate": "115/12/14",
        "turnoverYi": 6390.77,
        "taiexClose": 37028.17,
        "taiexChange": 213.78
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261214",
        "index": {
          "close": 286.98,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "y",
          "misDate": "20261215",
          "open": null,
          "high": null,
          "low": null,
          "prevClose": 286.98,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 37028.17,
          "field": "y",
          "misDate": "20261215"
        },
        "turnoverYi": 1357.02,
        "quoteCount": 13771
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261214",
        "contractMonth": "202612",
        "close": 37066,
        "change": 544,
        "volume": 116120,
        "openInterest": 57024,
        "session": "一般",
        "rowCount": 32,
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

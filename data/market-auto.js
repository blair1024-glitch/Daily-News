/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-11T04:11:11.926Z",
  "tradeDate": "20261210",
  "marketOpen": true,
  "okCount": 5,
  "totalCount": 5,
  "items": {
    "marginTwse": {
      "ok": true,
      "source": "TWSE MI_MARGN",
      "value": {
        "date": "20261210",
        "financingAmountYi": {
          "prevBalance": 4292,
          "balance": 4334.03,
          "change": 42.03,
          "raw": [
            "融資金額(仟元)",
            "15,552,650",
            "10,914,249",
            "435,277",
            "429,200,307",
            "433,403,430"
          ]
        },
        "shortSellingAmountYi": null,
        "financingUnits": {
          "prevBalance": 8506407,
          "balance": 8530749,
          "change": 24342,
          "raw": [
            "融資(交易單位)",
            "236,325",
            "202,815",
            "9,168",
            "8,506,407",
            "8,530,749"
          ]
        },
        "shortSellingUnits": {
          "prevBalance": 187298,
          "balance": 198538,
          "change": 11240,
          "raw": [
            "融券(交易單位)",
            "11,360",
            "25,793",
            "3,193",
            "187,298",
            "198,538"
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
        "date": "20261210",
        "unit": "億元",
        "foreign": -82.98,
        "investmentTrust": 18.43,
        "dealer": -4.58,
        "dealerSelf": -8.79,
        "dealerHedge": 4.21,
        "total": -69.14,
        "checksum": -69.13,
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
        "date": "20261210",
        "requestedDate": "20261210",
        "matchedRequest": true,
        "rocDate": "115/12/10",
        "turnoverYi": 6063.75,
        "taiexClose": 38880.12,
        "taiexChange": 246.83
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261210",
        "index": {
          "close": 310.27,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "y",
          "misDate": "20261211",
          "open": 306.38,
          "high": 306.38,
          "low": 289.47,
          "prevClose": 310.27,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 38880.12,
          "field": "y",
          "misDate": "20261211"
        },
        "turnoverYi": 1505.41,
        "quoteCount": 13805
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261210",
        "contractMonth": "202612",
        "close": 38930,
        "change": 306,
        "volume": 61374,
        "openInterest": 118219,
        "session": "一般",
        "rowCount": 27,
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

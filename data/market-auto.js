/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-24T03:01:29.762Z",
  "tradeDate": "20261223",
  "marketOpen": true,
  "okCount": 5,
  "totalCount": 5,
  "items": {
    "marginTwse": {
      "ok": true,
      "source": "TWSE MI_MARGN",
      "value": {
        "date": "20261223",
        "financingAmountYi": {
          "prevBalance": 4243.33,
          "balance": 4202.3,
          "change": -41.03,
          "raw": [
            "融資金額(仟元)",
            "15,824,692",
            "19,380,991",
            "546,725",
            "424,333,126",
            "420,230,102"
          ]
        },
        "shortSellingAmountYi": null,
        "financingUnits": {
          "prevBalance": 8503630,
          "balance": 8563149,
          "change": 59519,
          "raw": [
            "融資(交易單位)",
            "339,942",
            "273,079",
            "7,344",
            "8,503,630",
            "8,563,149"
          ]
        },
        "shortSellingUnits": {
          "prevBalance": 210009,
          "balance": 225216,
          "change": 15207,
          "raw": [
            "融券(交易單位)",
            "24,988",
            "43,031",
            "2,836",
            "210,009",
            "225,216"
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
        "date": "20261223",
        "unit": "億元",
        "foreign": 104.37,
        "investmentTrust": -95.12,
        "dealer": -58.74,
        "dealerSelf": -35.93,
        "dealerHedge": -22.81,
        "total": -49.49,
        "checksum": -49.49,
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
        "date": "20261223",
        "requestedDate": "20261223",
        "matchedRequest": true,
        "rocDate": "115/12/23",
        "turnoverYi": 7329.87,
        "taiexClose": 37271.13,
        "taiexChange": -1396.36
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261223",
        "index": {
          "close": 289.94,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "y",
          "misDate": "20261224",
          "open": 290.96,
          "high": 293.91,
          "low": 286.76,
          "prevClose": 289.94,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 37271.13,
          "field": "y",
          "misDate": "20261224"
        },
        "turnoverYi": 1588.75,
        "quoteCount": 13818
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261223",
        "contractMonth": "202701",
        "close": 37391,
        "change": -1535,
        "volume": 70284,
        "openInterest": 120181,
        "session": "一般",
        "rowCount": 21,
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

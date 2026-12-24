/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-24T17:33:58.204Z",
  "tradeDate": "20261224",
  "marketOpen": true,
  "okCount": 5,
  "totalCount": 5,
  "items": {
    "marginTwse": {
      "ok": true,
      "source": "TWSE MI_MARGN",
      "value": {
        "date": "20261224",
        "financingAmountYi": {
          "prevBalance": 4202.3,
          "balance": 4203.95,
          "change": 1.65,
          "raw": [
            "融資金額(仟元)",
            "12,013,890",
            "11,465,340",
            "383,262",
            "420,230,102",
            "420,395,390"
          ]
        },
        "shortSellingAmountYi": null,
        "financingUnits": {
          "prevBalance": 8563148,
          "balance": 8542124,
          "change": -21024,
          "raw": [
            "融資(交易單位)",
            "193,997",
            "209,103",
            "5,918",
            "8,563,148",
            "8,542,124"
          ]
        },
        "shortSellingUnits": {
          "prevBalance": 225216,
          "balance": 240891,
          "change": 15675,
          "raw": [
            "融券(交易單位)",
            "24,274",
            "40,963",
            "1,014",
            "225,216",
            "240,891"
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
        "date": "20261224",
        "unit": "億元",
        "foreign": 253,
        "investmentTrust": -49.9,
        "dealer": 20.69,
        "dealerSelf": 14.51,
        "dealerHedge": 6.18,
        "total": 223.79,
        "checksum": 223.79,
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
        "date": "20261224",
        "requestedDate": "20261224",
        "matchedRequest": true,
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
        "date": "20261224",
        "index": {
          "close": 290.22,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "z",
          "misDate": "20261224",
          "open": 290.96,
          "high": 293.91,
          "low": 286.76,
          "prevClose": 289.94,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 38040.02,
          "field": "z",
          "misDate": "20261224"
        },
        "turnoverYi": 1440.44,
        "quoteCount": 13776
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261224",
        "contractMonth": "202701",
        "close": 38306,
        "change": 942,
        "volume": 46609,
        "openInterest": 119912,
        "session": "一般",
        "rowCount": 25,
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

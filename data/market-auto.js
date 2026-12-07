/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-07T23:40:53.939Z",
  "tradeDate": "20261207",
  "marketOpen": true,
  "okCount": 5,
  "totalCount": 5,
  "items": {
    "marginTwse": {
      "ok": true,
      "source": "TWSE MI_MARGN",
      "value": {
        "date": "20261207",
        "financingAmountYi": {
          "prevBalance": 4369.82,
          "balance": 4276.41,
          "change": -93.41,
          "raw": [
            "融資金額(仟元)",
            "15,467,587",
            "24,017,153",
            "791,844",
            "436,981,938",
            "427,640,528"
          ]
        },
        "shortSellingAmountYi": null,
        "financingUnits": {
          "prevBalance": 8479718,
          "balance": 8470412,
          "change": -9306,
          "raw": [
            "融資(交易單位)",
            "354,123",
            "357,951",
            "5,478",
            "8,479,718",
            "8,470,412"
          ]
        },
        "shortSellingUnits": {
          "prevBalance": 211508,
          "balance": 201177,
          "change": -10331,
          "raw": [
            "融券(交易單位)",
            "26,014",
            "17,117",
            "1,434",
            "211,508",
            "201,177"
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
        "date": "20261207",
        "unit": "億元",
        "foreign": -107.07,
        "investmentTrust": -67.25,
        "dealer": -32.46,
        "dealerSelf": -11.26,
        "dealerHedge": -21.2,
        "total": -206.77,
        "checksum": -206.78,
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
        "date": "20261207",
        "requestedDate": "20261207",
        "matchedRequest": true,
        "rocDate": "115/12/07",
        "turnoverYi": 6914.08,
        "taiexClose": 38886.28,
        "taiexChange": -2077.18
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261207",
        "index": {
          "close": 300.13,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "y",
          "misDate": "20261208",
          "open": null,
          "high": null,
          "low": null,
          "prevClose": 300.13,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 38886.28,
          "field": "y",
          "misDate": "20261208"
        },
        "turnoverYi": 1169.43,
        "quoteCount": 13734
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261207",
        "contractMonth": "202612",
        "close": 38887,
        "change": -1795,
        "volume": 80483,
        "openInterest": 123151,
        "session": "一般",
        "rowCount": 22,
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

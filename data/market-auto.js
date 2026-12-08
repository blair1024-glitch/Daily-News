/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-08T22:13:43.214Z",
  "tradeDate": "20261208",
  "marketOpen": true,
  "okCount": 5,
  "totalCount": 5,
  "items": {
    "marginTwse": {
      "ok": true,
      "source": "TWSE MI_MARGN",
      "value": {
        "date": "20261208",
        "financingAmountYi": {
          "prevBalance": 4276.41,
          "balance": 4290.95,
          "change": 14.54,
          "raw": [
            "融資金額(仟元)",
            "11,768,676",
            "9,641,866",
            "672,550",
            "427,640,553",
            "429,094,813"
          ]
        },
        "shortSellingAmountYi": null,
        "financingUnits": {
          "prevBalance": 8470763,
          "balance": 8485079,
          "change": 14316,
          "raw": [
            "融資(交易單位)",
            "211,778",
            "183,520",
            "13,942",
            "8,470,763",
            "8,485,079"
          ]
        },
        "shortSellingUnits": {
          "prevBalance": 201177,
          "balance": 187338,
          "change": -13839,
          "raw": [
            "融券(交易單位)",
            "20,882",
            "17,812",
            "10,769",
            "201,177",
            "187,338"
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
        "date": "20261208",
        "unit": "億元",
        "foreign": -249.46,
        "investmentTrust": -50.83,
        "dealer": 18.16,
        "dealerSelf": 10,
        "dealerHedge": 8.16,
        "total": -282.13,
        "checksum": -282.13,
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
        "date": "20261208",
        "requestedDate": "20261208",
        "matchedRequest": true,
        "rocDate": "115/12/08",
        "turnoverYi": 6299.35,
        "taiexClose": 38976.81,
        "taiexChange": 90.53
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261208",
        "index": {
          "close": 304.39,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "z",
          "misDate": "20261208",
          "open": 299.17,
          "high": 305.99,
          "low": 291.67,
          "prevClose": 300.13,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 38976.81,
          "field": "z",
          "misDate": "20261208"
        },
        "turnoverYi": 1568.25,
        "quoteCount": 13776,
        "notes": [
          "quotes 第 1 次 → HTTP 525"
        ]
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261208",
        "contractMonth": "202612",
        "close": 39069,
        "change": 158,
        "volume": 57428,
        "openInterest": 123179,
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

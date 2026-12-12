/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-12T03:58:11.297Z",
  "tradeDate": "20261211",
  "marketOpen": true,
  "okCount": 5,
  "totalCount": 5,
  "items": {
    "marginTwse": {
      "ok": true,
      "source": "TWSE MI_MARGN",
      "value": {
        "date": "20261211",
        "financingAmountYi": {
          "prevBalance": 4334.03,
          "balance": 4238.24,
          "change": -95.79,
          "raw": [
            "融資金額(仟元)",
            "13,158,717",
            "21,376,485",
            "1,361,565",
            "433,403,430",
            "423,824,097"
          ]
        },
        "shortSellingAmountYi": null,
        "financingUnits": {
          "prevBalance": 8530747,
          "balance": 8497390,
          "change": -33357,
          "raw": [
            "融資(交易單位)",
            "334,746",
            "357,719",
            "10,384",
            "8,530,747",
            "8,497,390"
          ]
        },
        "shortSellingUnits": {
          "prevBalance": 198538,
          "balance": 203135,
          "change": 4597,
          "raw": [
            "融券(交易單位)",
            "20,386",
            "26,027",
            "1,044",
            "198,538",
            "203,135"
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
        "date": "20261211",
        "unit": "億元",
        "foreign": -501.88,
        "investmentTrust": -97.16,
        "dealer": -108.5,
        "dealerSelf": -75.78,
        "dealerHedge": -32.72,
        "total": -707.54,
        "checksum": -707.54,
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
        "date": "20261211",
        "requestedDate": "20261211",
        "matchedRequest": true,
        "rocDate": "115/12/11",
        "turnoverYi": 6196.79,
        "taiexClose": 36814.39,
        "taiexChange": -2065.73
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261211",
        "index": {
          "close": 290.7,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "z",
          "misDate": "20261211",
          "open": 306.38,
          "high": 306.38,
          "low": 289.47,
          "prevClose": 310.27,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 36814.39,
          "field": "z",
          "misDate": "20261211"
        },
        "turnoverYi": 918.73,
        "quoteCount": 13746
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261211",
        "contractMonth": "202612",
        "close": 36554,
        "change": -2414,
        "volume": 94863,
        "openInterest": 106835,
        "session": "一般",
        "rowCount": 26,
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

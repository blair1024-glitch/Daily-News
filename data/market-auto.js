/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-02T18:00:23.986Z",
  "tradeDate": "20261202",
  "marketOpen": true,
  "okCount": 5,
  "totalCount": 5,
  "items": {
    "marginTwse": {
      "ok": true,
      "source": "TWSE MI_MARGN",
      "value": {
        "date": "20261202",
        "financingAmountYi": {
          "prevBalance": 4340.52,
          "balance": 4341.8,
          "change": 1.28,
          "raw": [
            "融資金額(仟元)",
            "29,393,215",
            "28,746,638",
            "519,413",
            "434,052,438",
            "434,179,602"
          ]
        },
        "shortSellingAmountYi": null,
        "financingUnits": {
          "prevBalance": 8706207,
          "balance": 8626386,
          "change": -79821,
          "raw": [
            "融資(交易單位)",
            "454,722",
            "529,349",
            "5,194",
            "8,706,207",
            "8,626,386"
          ]
        },
        "shortSellingUnits": {
          "prevBalance": 190624,
          "balance": 202320,
          "change": 11696,
          "raw": [
            "融券(交易單位)",
            "15,352",
            "29,276",
            "2,228",
            "190,624",
            "202,320"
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
        "date": "20261202",
        "unit": "億元",
        "foreign": -2.67,
        "investmentTrust": 49.14,
        "dealer": -56.94,
        "dealerSelf": -32.13,
        "dealerHedge": -24.81,
        "total": -10.48,
        "checksum": -10.47,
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
        "date": "20261202",
        "requestedDate": "20261202",
        "matchedRequest": true,
        "rocDate": "115/12/02",
        "turnoverYi": 10224.53,
        "taiexClose": 41252.01,
        "taiexChange": -288.03
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261202",
        "index": {
          "close": 310.92,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "z",
          "misDate": "20261202",
          "open": 320.28,
          "high": 329.05,
          "low": 307.84,
          "prevClose": 317.46,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 41252.01,
          "field": "z",
          "misDate": "20261202"
        },
        "turnoverYi": 2278.25,
        "quoteCount": 13711
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261202",
        "contractMonth": "202612",
        "close": 41159,
        "change": -377,
        "volume": 67213,
        "openInterest": 128883,
        "session": "一般",
        "rowCount": 28,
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

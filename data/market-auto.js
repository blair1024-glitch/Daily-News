/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-03T21:59:24.021Z",
  "tradeDate": "20261203",
  "marketOpen": true,
  "okCount": 5,
  "totalCount": 5,
  "items": {
    "marginTwse": {
      "ok": true,
      "source": "TWSE MI_MARGN",
      "value": {
        "date": "20261203",
        "financingAmountYi": {
          "prevBalance": 4341.8,
          "balance": 4378.92,
          "change": 37.12,
          "raw": [
            "融資金額(仟元)",
            "24,722,344",
            "20,214,941",
            "795,065",
            "434,179,578",
            "437,891,916"
          ]
        },
        "shortSellingAmountYi": null,
        "financingUnits": {
          "prevBalance": 8626384,
          "balance": 8595094,
          "change": -31290,
          "raw": [
            "融資(交易單位)",
            "336,770",
            "358,091",
            "9,969",
            "8,626,384",
            "8,595,094"
          ]
        },
        "shortSellingUnits": {
          "prevBalance": 202320,
          "balance": 206446,
          "change": 4126,
          "raw": [
            "融券(交易單位)",
            "19,332",
            "25,756",
            "2,298",
            "202,320",
            "206,446"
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
        "date": "20261203",
        "unit": "億元",
        "foreign": 343.77,
        "investmentTrust": 92.32,
        "dealer": 72.3,
        "dealerSelf": 42.22,
        "dealerHedge": 30.08,
        "total": 508.39,
        "checksum": 508.39,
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
        "date": "20261203",
        "requestedDate": "20261203",
        "matchedRequest": true,
        "rocDate": "115/12/03",
        "turnoverYi": 7834.12,
        "taiexClose": 42043.09,
        "taiexChange": 791.08
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261203",
        "index": {
          "close": 324.92,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "z",
          "misDate": "20261203",
          "open": 311.59,
          "high": 324.94,
          "low": 311.59,
          "prevClose": 310.92,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 42043.09,
          "field": "z",
          "misDate": "20261203"
        },
        "turnoverYi": 1893.63,
        "quoteCount": 13766
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261203",
        "contractMonth": "202612",
        "close": 41999,
        "change": 882,
        "volume": 58034,
        "openInterest": 129699,
        "session": "一般",
        "rowCount": 24,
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

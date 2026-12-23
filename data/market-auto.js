/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-23T03:09:26.384Z",
  "tradeDate": "20261222",
  "marketOpen": true,
  "okCount": 5,
  "totalCount": 5,
  "items": {
    "marginTwse": {
      "ok": true,
      "source": "TWSE MI_MARGN",
      "value": {
        "date": "20261222",
        "financingAmountYi": {
          "prevBalance": 4240.06,
          "balance": 4243.33,
          "change": 3.27,
          "raw": [
            "融資金額(仟元)",
            "18,162,029",
            "17,318,625",
            "515,988",
            "424,005,710",
            "424,333,126"
          ]
        },
        "shortSellingAmountYi": null,
        "financingUnits": {
          "prevBalance": 8464743,
          "balance": 8503634,
          "change": 38891,
          "raw": [
            "融資(交易單位)",
            "299,735",
            "251,449",
            "9,395",
            "8,464,743",
            "8,503,634"
          ]
        },
        "shortSellingUnits": {
          "prevBalance": 192976,
          "balance": 210009,
          "change": 17033,
          "raw": [
            "融券(交易單位)",
            "14,223",
            "33,879",
            "2,623",
            "192,976",
            "210,009"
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
        "date": "20261222",
        "unit": "億元",
        "foreign": -158.11,
        "investmentTrust": -20.6,
        "dealer": 0.12,
        "dealerSelf": 3.92,
        "dealerHedge": -3.8,
        "total": -178.59,
        "checksum": -178.59,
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
        "date": "20261222",
        "requestedDate": "20261222",
        "matchedRequest": true,
        "rocDate": "115/12/22",
        "turnoverYi": 7313.93,
        "taiexClose": 38667.49,
        "taiexChange": -853.2
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261222",
        "index": {
          "close": 304.01,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "y",
          "misDate": "20261223",
          "open": 303.85,
          "high": 303.85,
          "low": 289.36,
          "prevClose": 304.01,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 38667.49,
          "field": "y",
          "misDate": "20261223"
        },
        "turnoverYi": 1999.77,
        "quoteCount": 13771,
        "notes": [
          "quotes 第 1 次 → terminated"
        ]
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261222",
        "contractMonth": "202701",
        "close": 38952,
        "change": -940,
        "volume": 51958,
        "openInterest": 123728,
        "session": "一般",
        "rowCount": 17,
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

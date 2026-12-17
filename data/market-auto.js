/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-17T17:05:40.555Z",
  "tradeDate": "20261217",
  "marketOpen": true,
  "okCount": 5,
  "totalCount": 5,
  "items": {
    "marginTwse": {
      "ok": true,
      "source": "TWSE MI_MARGN",
      "value": {
        "date": "20261217",
        "financingAmountYi": {
          "prevBalance": 4196.47,
          "balance": 4245.27,
          "change": 48.8,
          "raw": [
            "融資金額(仟元)",
            "22,048,291",
            "16,905,768",
            "263,240",
            "419,647,247",
            "424,526,530"
          ]
        },
        "shortSellingAmountYi": null,
        "financingUnits": {
          "prevBalance": 8496830,
          "balance": 8531870,
          "change": 35040,
          "raw": [
            "融資(交易單位)",
            "335,689",
            "294,903",
            "5,746",
            "8,496,830",
            "8,531,870"
          ]
        },
        "shortSellingUnits": {
          "prevBalance": 169445,
          "balance": 186581,
          "change": 17136,
          "raw": [
            "融券(交易單位)",
            "20,294",
            "38,281",
            "851",
            "169,445",
            "186,581"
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
        "date": "20261217",
        "unit": "億元",
        "foreign": -96.22,
        "investmentTrust": 195.12,
        "dealer": 56.94,
        "dealerSelf": 37.35,
        "dealerHedge": 19.59,
        "total": 155.84,
        "checksum": 155.84,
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
        "date": "20261217",
        "requestedDate": "20261217",
        "matchedRequest": true,
        "rocDate": "115/12/17",
        "turnoverYi": 7648.65,
        "taiexClose": 38267.23,
        "taiexChange": 1400.71
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261217",
        "index": {
          "close": 303.62,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "z",
          "misDate": "20261217",
          "open": 293.18,
          "high": 303.62,
          "low": 293.18,
          "prevClose": 290.92,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 38267.23,
          "field": "z",
          "misDate": "20261217"
        },
        "turnoverYi": 1401.61,
        "quoteCount": 13771
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261217",
        "contractMonth": "202701",
        "close": 38529,
        "change": 1615,
        "volume": 60438,
        "openInterest": 124169,
        "session": "一般",
        "rowCount": 23,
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

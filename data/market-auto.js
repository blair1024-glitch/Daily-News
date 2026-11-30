/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-11-30T23:40:33.184Z",
  "tradeDate": "20261130",
  "marketOpen": true,
  "okCount": 5,
  "totalCount": 5,
  "items": {
    "marginTwse": {
      "ok": true,
      "source": "TWSE MI_MARGN",
      "value": {
        "date": "20261130",
        "financingAmountYi": {
          "prevBalance": 4301.72,
          "balance": 4310.65,
          "change": 8.93,
          "raw": [
            "融資金額(仟元)",
            "23,251,334",
            "21,865,808",
            "492,922",
            "430,171,978",
            "431,064,581"
          ]
        },
        "shortSellingAmountYi": null,
        "financingUnits": {
          "prevBalance": 8724916,
          "balance": 8711811,
          "change": -13105,
          "raw": [
            "融資(交易單位)",
            "464,785",
            "456,573",
            "21,317",
            "8,724,916",
            "8,711,811"
          ]
        },
        "shortSellingUnits": {
          "prevBalance": 184790,
          "balance": 188175,
          "change": 3385,
          "raw": [
            "融券(交易單位)",
            "25,992",
            "30,915",
            "1,538",
            "184,790",
            "188,175"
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
        "date": "20261130",
        "unit": "億元",
        "foreign": 342.55,
        "investmentTrust": 124.37,
        "dealer": 69.93,
        "dealerSelf": 4.26,
        "dealerHedge": 65.67,
        "total": 536.85,
        "checksum": 536.85,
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
        "date": "20261130",
        "requestedDate": "20261130",
        "matchedRequest": true,
        "rocDate": "115/11/30",
        "turnoverYi": 10444.33,
        "taiexClose": 41119.55,
        "taiexChange": 1811.47
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261130",
        "index": {
          "close": 303.09,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "y",
          "misDate": "20261201",
          "open": null,
          "high": null,
          "low": null,
          "prevClose": 303.09,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 41119.55,
          "field": "y",
          "misDate": "20261201"
        },
        "turnoverYi": 1766.57,
        "quoteCount": 13700
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261130",
        "contractMonth": "202612",
        "close": 41282,
        "change": 1932,
        "volume": 67998,
        "openInterest": 133480,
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

/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-31T18:26:36.244Z",
  "tradeDate": "20261231",
  "marketOpen": true,
  "okCount": 5,
  "totalCount": 5,
  "items": {
    "marginTwse": {
      "ok": true,
      "source": "TWSE MI_MARGN",
      "value": {
        "date": "20261231",
        "financingAmountYi": {
          "prevBalance": 4202.69,
          "balance": 4218.81,
          "change": 16.12,
          "raw": [
            "融資金額(仟元)",
            "12,460,370",
            "10,504,080",
            "344,170",
            "420,268,850",
            "421,880,970"
          ]
        },
        "shortSellingAmountYi": null,
        "financingUnits": {
          "prevBalance": 8533190,
          "balance": 8546814,
          "change": 13624,
          "raw": [
            "融資(交易單位)",
            "213,425",
            "187,884",
            "11,917",
            "8,533,190",
            "8,546,814"
          ]
        },
        "shortSellingUnits": {
          "prevBalance": 211361,
          "balance": 211291,
          "change": -70,
          "raw": [
            "融券(交易單位)",
            "8,671",
            "11,961",
            "3,360",
            "211,361",
            "211,291"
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
        "date": "20261231",
        "unit": "億元",
        "foreign": -214.71,
        "investmentTrust": -3.95,
        "dealer": 19.3,
        "dealerSelf": 12.22,
        "dealerHedge": 7.08,
        "total": -199.35,
        "checksum": -199.36,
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
        "date": "20261231",
        "requestedDate": "20261231",
        "matchedRequest": true,
        "rocDate": "115/12/31",
        "turnoverYi": 5500.6,
        "taiexClose": 38835.27,
        "taiexChange": -240.64
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261231",
        "index": {
          "close": 302.22,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "z",
          "misDate": "20261231",
          "open": 299.12,
          "high": 304.45,
          "low": 297.03,
          "prevClose": 299.96,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 38835.27,
          "field": "z",
          "misDate": "20261231"
        },
        "turnoverYi": 1636.38,
        "quoteCount": 13731
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261231",
        "contractMonth": "202701",
        "close": 38870,
        "change": -320,
        "volume": 38445,
        "openInterest": 122518,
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

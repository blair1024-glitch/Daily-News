/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-01T23:40:35.524Z",
  "tradeDate": "20261201",
  "marketOpen": true,
  "okCount": 5,
  "totalCount": 5,
  "items": {
    "marginTwse": {
      "ok": true,
      "source": "TWSE MI_MARGN",
      "value": {
        "date": "20261201",
        "financingAmountYi": {
          "prevBalance": 4310.65,
          "balance": 4340.52,
          "change": 29.87,
          "raw": [
            "融資金額(仟元)",
            "29,583,350",
            "26,231,013",
            "364,480",
            "431,064,581",
            "434,052,438"
          ]
        },
        "shortSellingAmountYi": null,
        "financingUnits": {
          "prevBalance": 8711806,
          "balance": 8706209,
          "change": -5597,
          "raw": [
            "融資(交易單位)",
            "482,103",
            "480,771",
            "6,929",
            "8,711,806",
            "8,706,209"
          ]
        },
        "shortSellingUnits": {
          "prevBalance": 188172,
          "balance": 190624,
          "change": 2452,
          "raw": [
            "融券(交易單位)",
            "20,889",
            "24,374",
            "1,033",
            "188,172",
            "190,624"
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
        "date": "20261201",
        "unit": "億元",
        "foreign": 17.61,
        "investmentTrust": 245.84,
        "dealer": 2,
        "dealerSelf": -11.34,
        "dealerHedge": 13.34,
        "total": 265.44,
        "checksum": 265.45,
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
        "date": "20261201",
        "requestedDate": "20261201",
        "matchedRequest": true,
        "rocDate": "115/12/01",
        "turnoverYi": 10428.33,
        "taiexClose": 41540.04,
        "taiexChange": 420.49
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261201",
        "index": {
          "close": 317.46,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "y",
          "misDate": "20261202",
          "open": null,
          "high": null,
          "low": null,
          "prevClose": 317.46,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 41540.04,
          "field": "y",
          "misDate": "20261202"
        },
        "turnoverYi": 1911.99,
        "quoteCount": 13704
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261201",
        "contractMonth": "202612",
        "close": 41542,
        "change": 292,
        "volume": 65333,
        "openInterest": 132553,
        "session": "一般",
        "rowCount": 29,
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

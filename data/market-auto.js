/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-31T03:28:26.317Z",
  "tradeDate": "20261230",
  "marketOpen": true,
  "okCount": 5,
  "totalCount": 5,
  "items": {
    "marginTwse": {
      "ok": true,
      "source": "TWSE MI_MARGN",
      "value": {
        "date": "20261230",
        "financingAmountYi": {
          "prevBalance": 4185.23,
          "balance": 4202.69,
          "change": 17.46,
          "raw": [
            "融資金額(仟元)",
            "10,876,745",
            "8,879,817",
            "250,623",
            "418,522,545",
            "420,268,850"
          ]
        },
        "shortSellingAmountYi": null,
        "financingUnits": {
          "prevBalance": 8497930,
          "balance": 8533190,
          "change": 35260,
          "raw": [
            "融資(交易單位)",
            "179,683",
            "139,338",
            "5,085",
            "8,497,930",
            "8,533,190"
          ]
        },
        "shortSellingUnits": {
          "prevBalance": 217803,
          "balance": 211361,
          "change": -6442,
          "raw": [
            "融券(交易單位)",
            "12,063",
            "9,232",
            "3,611",
            "217,803",
            "211,361"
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
        "date": "20261230",
        "unit": "億元",
        "foreign": -164.41,
        "investmentTrust": 19.6,
        "dealer": 64.05,
        "dealerSelf": 66.16,
        "dealerHedge": -2.11,
        "total": -80.76,
        "checksum": -80.76,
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
        "date": "20261230",
        "requestedDate": "20261230",
        "matchedRequest": true,
        "rocDate": "115/12/30",
        "turnoverYi": 4750.19,
        "taiexClose": 39075.91,
        "taiexChange": 301.47
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261230",
        "index": {
          "close": 299.96,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "y",
          "misDate": "20261231",
          "open": 299.12,
          "high": 304.45,
          "low": 297.03,
          "prevClose": 299.96,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 39075.91,
          "field": "y",
          "misDate": "20261231"
        },
        "turnoverYi": null,
        "quoteCount": null,
        "notes": [
          "quotes 第 1 次 → fetch failed",
          "quotes 第 2 次 → This operation was aborted"
        ]
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261230",
        "contractMonth": "202701",
        "close": 39205,
        "change": 126,
        "volume": 43102,
        "openInterest": 123182,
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

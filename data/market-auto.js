/**
 * market-auto.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-tw-market.mjs
 *
 * 這個檔案是給每日 dashboard 更新流程讀的中繼資料，不會被 index.html 載入。
 * ok:false 代表該欄位當天抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_AUTO = {
  "fetchedAt": "2026-12-28T21:23:20.564Z",
  "tradeDate": "20261228",
  "marketOpen": true,
  "okCount": 5,
  "totalCount": 5,
  "items": {
    "marginTwse": {
      "ok": true,
      "source": "TWSE MI_MARGN",
      "value": {
        "date": "20261228",
        "financingAmountYi": {
          "prevBalance": 4203.95,
          "balance": 4177.34,
          "change": -26.61,
          "raw": [
            "融資金額(仟元)",
            "9,370,751",
            "11,752,532",
            "279,871",
            "420,395,390",
            "417,733,738"
          ]
        },
        "shortSellingAmountYi": null,
        "financingUnits": {
          "prevBalance": 8542123,
          "balance": 8543195,
          "change": 1072,
          "raw": [
            "融資(交易單位)",
            "172,939",
            "166,400",
            "5,467",
            "8,542,123",
            "8,543,195"
          ]
        },
        "shortSellingUnits": {
          "prevBalance": 240891,
          "balance": 218324,
          "change": -22567,
          "raw": [
            "融券(交易單位)",
            "23,384",
            "16,377",
            "15,560",
            "240,891",
            "218,324"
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
        "date": "20261228",
        "unit": "億元",
        "foreign": 17.06,
        "investmentTrust": 23.44,
        "dealer": -6.28,
        "dealerSelf": -3.47,
        "dealerHedge": -2.81,
        "total": 34.23,
        "checksum": 34.22,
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
        "date": "20261228",
        "requestedDate": "20261228",
        "matchedRequest": true,
        "rocDate": "115/12/28",
        "turnoverYi": 5467.16,
        "taiexClose": 37870.34,
        "taiexChange": -169.68
      }
    },
    "otcTpex": {
      "ok": true,
      "source": "TPEx OpenAPI",
      "value": {
        "date": "20261228",
        "index": {
          "close": 288.87,
          "source": "TWSE MIS getStockInfo（otc_o00.tw）",
          "field": "z",
          "misDate": "20261228",
          "open": 289.2,
          "high": 291.97,
          "low": 280.22,
          "prevClose": 290.22,
          "name": "櫃買指數"
        },
        "indexCross": {
          "taiexFromMis": 37870.34,
          "field": "z",
          "misDate": "20261228"
        },
        "turnoverYi": 1223.64,
        "quoteCount": 13797
      }
    },
    "txfTaifex": {
      "ok": true,
      "source": "TAIFEX futDataDown",
      "value": {
        "date": "20261228",
        "contractMonth": "202701",
        "close": 37980,
        "change": -307,
        "volume": 58185,
        "openInterest": 120707,
        "session": "一般",
        "rowCount": 18,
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

/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-18T01:57:34.747Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 10180.0342,
        "prevClose": 9369.9297,
        "change": 810.1045,
        "changePct": 8.65,
        "asOf": "2026-12-17",
        "prevAsOf": "2026-12-16",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-17",
          "close": 10180.0342,
          "prevDate": "2026-12-16",
          "prevClose": 9369.9297,
          "change": 810.1045,
          "changePct": 8.65,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-17",
          "close": 10180.0342,
          "prevDate": "2026-12-16",
          "prevClose": 9369.9297,
          "change": 810.1045,
          "changePct": 8.65,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 10180.034,
        "series": [
          {
            "date": "2026-12-10",
            "close": 8794.9502
          },
          {
            "date": "2026-12-11",
            "close": 9167.8398
          },
          {
            "date": "2026-12-14",
            "close": 8886.0801
          },
          {
            "date": "2026-12-15",
            "close": 8840.1904
          },
          {
            "date": "2026-12-16",
            "close": 9369.9297
          },
          {
            "date": "2026-12-17",
            "close": 10180.0342
          }
        ],
        "currency": "USD",
        "timezone": "America/New_York",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "vix": {
      "ok": true,
      "label": "VIX",
      "symbol": "%5EVIX",
      "value": {
        "close": 20.38,
        "prevClose": 23.77,
        "change": -3.39,
        "changePct": -14.26,
        "asOf": "2026-12-17",
        "prevAsOf": "2026-12-16",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-17",
          "close": 20.38,
          "prevDate": "2026-12-16",
          "prevClose": 23.77,
          "change": -3.39,
          "changePct": -14.26,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-17",
          "close": 20.38,
          "prevDate": "2026-12-16",
          "prevClose": 23.77,
          "change": -3.39,
          "changePct": -14.26,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 20.38,
        "series": [
          {
            "date": "2026-12-10",
            "close": 26.23
          },
          {
            "date": "2026-12-11",
            "close": 23.25
          },
          {
            "date": "2026-12-14",
            "close": 24.61
          },
          {
            "date": "2026-12-15",
            "close": 25.4
          },
          {
            "date": "2026-12-16",
            "close": 23.77
          },
          {
            "date": "2026-12-17",
            "close": 20.38
          }
        ],
        "currency": "USD",
        "timezone": "America/Chicago",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "spx": {
      "ok": true,
      "label": "S&P 500",
      "symbol": "%5EGSPC",
      "value": {
        "close": 7196.6001,
        "prevClose": 6974.0801,
        "change": 222.52,
        "changePct": 3.19,
        "asOf": "2026-12-17",
        "prevAsOf": "2026-12-16",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-17",
          "close": 7196.6001,
          "prevDate": "2026-12-16",
          "prevClose": 6974.0801,
          "change": 222.52,
          "changePct": 3.19,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-17",
          "close": 7196.6001,
          "prevDate": "2026-12-16",
          "prevClose": 6974.0801,
          "change": 222.52,
          "changePct": 3.19,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 7196.6,
        "series": [
          {
            "date": "2026-12-10",
            "close": 7046.5698
          },
          {
            "date": "2026-12-11",
            "close": 7066.1699
          },
          {
            "date": "2026-12-14",
            "close": 6984.5801
          },
          {
            "date": "2026-12-15",
            "close": 6893.46
          },
          {
            "date": "2026-12-16",
            "close": 6974.0801
          },
          {
            "date": "2026-12-17",
            "close": 7196.6001
          }
        ],
        "currency": "USD",
        "timezone": "America/New_York",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "ndx": {
      "ok": true,
      "label": "Nasdaq 綜合",
      "symbol": "%5EIXIC",
      "value": {
        "close": 24420.1758,
        "prevClose": 23448.5,
        "change": 971.6758,
        "changePct": 4.14,
        "asOf": "2026-12-17",
        "prevAsOf": "2026-12-16",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-17",
          "close": 24420.1758,
          "prevDate": "2026-12-16",
          "prevClose": 23448.5,
          "change": 971.6758,
          "changePct": 4.14,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-17",
          "close": 24420.1758,
          "prevDate": "2026-12-16",
          "prevClose": 23448.5,
          "change": 971.6758,
          "changePct": 4.14,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 24420.176,
        "series": [
          {
            "date": "2026-12-10",
            "close": 23334.3398
          },
          {
            "date": "2026-12-11",
            "close": 23587.9609
          },
          {
            "date": "2026-12-14",
            "close": 23308.75
          },
          {
            "date": "2026-12-15",
            "close": 23106.4297
          },
          {
            "date": "2026-12-16",
            "close": 23448.5
          },
          {
            "date": "2026-12-17",
            "close": 24420.1758
          }
        ],
        "currency": "USD",
        "timezone": "America/New_York",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "dji": {
      "ok": true,
      "label": "Dow Jones",
      "symbol": "%5EDJI",
      "value": {
        "close": 48973.7891,
        "prevClose": 47916.4219,
        "change": 1057.3672,
        "changePct": 2.21,
        "asOf": "2026-12-17",
        "prevAsOf": "2026-12-16",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-17",
          "close": 48973.7891,
          "prevDate": "2026-12-16",
          "prevClose": 47916.4219,
          "change": 1057.3672,
          "changePct": 2.21,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-17",
          "close": 48973.7891,
          "prevDate": "2026-12-16",
          "prevClose": 47916.4219,
          "change": 1057.3672,
          "changePct": 2.21,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 48973.79,
        "series": [
          {
            "date": "2026-12-10",
            "close": 49148.5898
          },
          {
            "date": "2026-12-11",
            "close": 48993.8789
          },
          {
            "date": "2026-12-14",
            "close": 48499.5508
          },
          {
            "date": "2026-12-15",
            "close": 47713.5117
          },
          {
            "date": "2026-12-16",
            "close": 47916.4219
          },
          {
            "date": "2026-12-17",
            "close": 48973.7891
          }
        ],
        "currency": "USD",
        "timezone": "America/New_York",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "us10y": {
      "ok": true,
      "label": "US 10Y 殖利率",
      "symbol": "%5ETNX",
      "value": {
        "close": 4.971,
        "prevClose": 4.895,
        "change": 0.076,
        "changePct": 1.55,
        "asOf": "2026-12-17",
        "prevAsOf": "2026-12-16",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-17",
          "close": 4.971,
          "prevDate": "2026-12-16",
          "prevClose": 4.895,
          "change": 0.076,
          "changePct": 1.55,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-17",
          "close": 4.971,
          "prevDate": "2026-12-16",
          "prevClose": 4.895,
          "change": 0.076,
          "changePct": 1.55,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.971,
        "series": [
          {
            "date": "2026-12-10",
            "close": 4.929
          },
          {
            "date": "2026-12-11",
            "close": 4.883
          },
          {
            "date": "2026-12-14",
            "close": 4.859
          },
          {
            "date": "2026-12-15",
            "close": 4.839
          },
          {
            "date": "2026-12-16",
            "close": 4.895
          },
          {
            "date": "2026-12-17",
            "close": 4.971
          }
        ],
        "currency": "USD",
        "timezone": "America/Chicago",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "us30y": {
      "ok": true,
      "label": "US 30Y 殖利率",
      "symbol": "%5ETYX",
      "value": {
        "close": 5.364,
        "prevClose": 5.298,
        "change": 0.066,
        "changePct": 1.25,
        "asOf": "2026-12-17",
        "prevAsOf": "2026-12-16",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-17",
          "close": 5.364,
          "prevDate": "2026-12-16",
          "prevClose": 5.298,
          "change": 0.066,
          "changePct": 1.25,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-17",
          "close": 5.364,
          "prevDate": "2026-12-16",
          "prevClose": 5.298,
          "change": 0.066,
          "changePct": 1.25,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.364,
        "series": [
          {
            "date": "2026-12-10",
            "close": 5.303
          },
          {
            "date": "2026-12-11",
            "close": 5.267
          },
          {
            "date": "2026-12-14",
            "close": 5.242
          },
          {
            "date": "2026-12-15",
            "close": 5.243
          },
          {
            "date": "2026-12-16",
            "close": 5.298
          },
          {
            "date": "2026-12-17",
            "close": 5.364
          }
        ],
        "currency": "USD",
        "timezone": "America/Chicago",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "us5y": {
      "ok": true,
      "label": "US 5Y 殖利率",
      "symbol": "%5EFVX",
      "value": {
        "close": 4.805,
        "prevClose": 4.725,
        "change": 0.08,
        "changePct": 1.69,
        "asOf": "2026-12-17",
        "prevAsOf": "2026-12-16",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-17",
          "close": 4.805,
          "prevDate": "2026-12-16",
          "prevClose": 4.725,
          "change": 0.08,
          "changePct": 1.69,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-17",
          "close": 4.805,
          "prevDate": "2026-12-16",
          "prevClose": 4.725,
          "change": 0.08,
          "changePct": 1.69,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.805,
        "series": [
          {
            "date": "2026-12-10",
            "close": 4.775
          },
          {
            "date": "2026-12-11",
            "close": 4.734
          },
          {
            "date": "2026-12-14",
            "close": 4.705
          },
          {
            "date": "2026-12-15",
            "close": 4.673
          },
          {
            "date": "2026-12-16",
            "close": 4.725
          },
          {
            "date": "2026-12-17",
            "close": 4.805
          }
        ],
        "currency": "USD",
        "timezone": "America/Chicago",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "dxy": {
      "ok": true,
      "label": "DXY 美元指數",
      "symbol": "DX-Y.NYB",
      "value": {
        "close": 106.62,
        "prevClose": 105.72,
        "change": 0.9,
        "changePct": 0.85,
        "asOf": "2026-12-16",
        "prevAsOf": "2026-12-15",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-17",
          "close": 105.955,
          "prevDate": "2026-12-16",
          "prevClose": 106.62,
          "change": -0.665,
          "changePct": -0.62,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-16",
          "close": 106.62,
          "prevDate": "2026-12-15",
          "prevClose": 105.72,
          "change": 0.9,
          "changePct": 0.85,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 105.955,
        "series": [
          {
            "date": "2026-12-10",
            "close": 105.67
          },
          {
            "date": "2026-12-11",
            "close": 105.51
          },
          {
            "date": "2026-12-14",
            "close": 105.92
          },
          {
            "date": "2026-12-15",
            "close": 105.72
          },
          {
            "date": "2026-12-16",
            "close": 106.62
          },
          {
            "date": "2026-12-17",
            "close": 105.955
          }
        ],
        "currency": "USD",
        "timezone": "America/New_York",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "wti": {
      "ok": true,
      "label": "WTI 原油",
      "symbol": "CL%3DF",
      "value": {
        "close": 78.34,
        "prevClose": 76.08,
        "change": 2.26,
        "changePct": 2.97,
        "asOf": "2026-12-16",
        "prevAsOf": "2026-12-15",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-17",
          "close": 80.71,
          "prevDate": "2026-12-16",
          "prevClose": 78.34,
          "change": 2.37,
          "changePct": 3.03,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-16",
          "close": 78.34,
          "prevDate": "2026-12-15",
          "prevClose": 76.08,
          "change": 2.26,
          "changePct": 2.97,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 80.71,
        "series": [
          {
            "date": "2026-12-10",
            "close": 81.91
          },
          {
            "date": "2026-12-11",
            "close": 77.2
          },
          {
            "date": "2026-12-14",
            "close": 77.52
          },
          {
            "date": "2026-12-15",
            "close": 76.08
          },
          {
            "date": "2026-12-16",
            "close": 78.34
          },
          {
            "date": "2026-12-17",
            "close": 80.71
          }
        ],
        "currency": "USD",
        "timezone": "America/New_York",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "brent": {
      "ok": true,
      "label": "Brent 原油",
      "symbol": "BZ%3DF",
      "value": {
        "close": 86.18,
        "prevClose": 83.17,
        "change": 3.01,
        "changePct": 3.62,
        "asOf": "2026-12-16",
        "prevAsOf": "2026-12-15",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-17",
          "close": 87.56,
          "prevDate": "2026-12-16",
          "prevClose": 86.18,
          "change": 1.38,
          "changePct": 1.6,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-16",
          "close": 86.18,
          "prevDate": "2026-12-15",
          "prevClose": 83.17,
          "change": 3.01,
          "changePct": 3.62,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 87.56,
        "series": [
          {
            "date": "2026-12-10",
            "close": 90.18
          },
          {
            "date": "2026-12-11",
            "close": 84.77
          },
          {
            "date": "2026-12-14",
            "close": 84.78
          },
          {
            "date": "2026-12-15",
            "close": 83.17
          },
          {
            "date": "2026-12-16",
            "close": 86.18
          },
          {
            "date": "2026-12-17",
            "close": 87.56
          }
        ],
        "currency": "USD",
        "timezone": "America/New_York",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "gold": {
      "ok": true,
      "label": "黃金",
      "symbol": "GC%3DF",
      "value": {
        "close": 3638.8,
        "prevClose": 3738.1001,
        "change": -99.3001,
        "changePct": -2.66,
        "asOf": "2026-12-16",
        "prevAsOf": "2026-12-15",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-17",
          "close": 3727.8,
          "prevDate": "2026-12-16",
          "prevClose": 3638.8,
          "change": 89,
          "changePct": 2.45,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-16",
          "close": 3638.8,
          "prevDate": "2026-12-15",
          "prevClose": 3738.1001,
          "change": -99.3001,
          "changePct": -2.66,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 3727.8,
        "series": [
          {
            "date": "2026-12-10",
            "close": 3745.8
          },
          {
            "date": "2026-12-11",
            "close": 3743.7
          },
          {
            "date": "2026-12-14",
            "close": 3689.6001
          },
          {
            "date": "2026-12-15",
            "close": 3738.1001
          },
          {
            "date": "2026-12-16",
            "close": 3638.8
          },
          {
            "date": "2026-12-17",
            "close": 3727.8
          }
        ],
        "currency": "USD",
        "timezone": "America/New_York",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "usdjpy": {
      "ok": true,
      "label": "USD/JPY",
      "symbol": "JPY%3DX",
      "value": {
        "close": 162.144,
        "prevClose": 161.793,
        "change": 0.351,
        "changePct": 0.22,
        "asOf": "2026-12-17",
        "prevAsOf": "2026-12-16",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-18",
          "close": 161.23,
          "prevDate": "2026-12-17",
          "prevClose": 162.144,
          "change": -0.914,
          "changePct": -0.56,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-17",
          "close": 162.144,
          "prevDate": "2026-12-16",
          "prevClose": 161.793,
          "change": 0.351,
          "changePct": 0.22,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 161.23,
        "series": [
          {
            "date": "2026-12-11",
            "close": 161.56
          },
          {
            "date": "2026-12-14",
            "close": 161.41
          },
          {
            "date": "2026-12-15",
            "close": 161.762
          },
          {
            "date": "2026-12-16",
            "close": 161.793
          },
          {
            "date": "2026-12-17",
            "close": 162.144
          },
          {
            "date": "2026-12-18",
            "close": 161.23
          }
        ],
        "currency": "JPY",
        "timezone": "Europe/London",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "usdcny": {
      "ok": true,
      "label": "USD/CNY",
      "symbol": "CNY%3DX",
      "value": {
        "close": 6.711,
        "prevClose": 6.7004,
        "change": 0.0106,
        "changePct": 0.16,
        "asOf": "2026-12-17",
        "prevAsOf": "2026-12-16",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-18",
          "close": 6.7082,
          "prevDate": "2026-12-17",
          "prevClose": 6.711,
          "change": -0.0028,
          "changePct": -0.04,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-17",
          "close": 6.711,
          "prevDate": "2026-12-16",
          "prevClose": 6.7004,
          "change": 0.0106,
          "changePct": 0.16,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6.7082,
        "series": [
          {
            "date": "2026-12-11",
            "close": 6.6781
          },
          {
            "date": "2026-12-14",
            "close": 6.6781
          },
          {
            "date": "2026-12-15",
            "close": 6.6781
          },
          {
            "date": "2026-12-16",
            "close": 6.7004
          },
          {
            "date": "2026-12-17",
            "close": 6.711
          },
          {
            "date": "2026-12-18",
            "close": 6.7082
          }
        ],
        "currency": "CNY",
        "timezone": "Europe/London",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "usdtwd": {
      "ok": true,
      "label": "USD/TWD",
      "symbol": "TWD%3DX",
      "value": {
        "close": 33.067,
        "prevClose": 33.1039,
        "change": -0.0369,
        "changePct": -0.11,
        "asOf": "2026-12-17",
        "prevAsOf": "2026-12-16",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-18",
          "close": 33.08,
          "prevDate": "2026-12-17",
          "prevClose": 33.067,
          "change": 0.013,
          "changePct": 0.04,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-17",
          "close": 33.067,
          "prevDate": "2026-12-16",
          "prevClose": 33.1039,
          "change": -0.0369,
          "changePct": -0.11,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 33.08,
        "series": [
          {
            "date": "2026-12-11",
            "close": 33.0366
          },
          {
            "date": "2026-12-14",
            "close": 33.0444
          },
          {
            "date": "2026-12-15",
            "close": 33.0546
          },
          {
            "date": "2026-12-16",
            "close": 33.1039
          },
          {
            "date": "2026-12-17",
            "close": 33.067
          },
          {
            "date": "2026-12-18",
            "close": 33.08
          }
        ],
        "currency": "TWD",
        "timezone": "Europe/London",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "taiex": {
      "ok": true,
      "label": "TAIEX（交叉驗證）",
      "symbol": "%5ETWII",
      "value": {
        "close": 36866.5195,
        "prevClose": 36102.0586,
        "change": 764.4609,
        "changePct": 2.12,
        "asOf": "2026-12-16",
        "prevAsOf": "2026-12-15",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-18",
          "close": 38805.3203,
          "prevDate": "2026-12-16",
          "prevClose": 36866.5195,
          "change": 1938.8008,
          "changePct": 5.26,
          "gapDays": 2,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-16",
          "close": 36866.5195,
          "prevDate": "2026-12-15",
          "prevClose": 36102.0586,
          "change": 764.4609,
          "changePct": 2.12,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 38805.32,
        "series": [
          {
            "date": "2026-12-10",
            "close": 38880.1211
          },
          {
            "date": "2026-12-11",
            "close": 36814.3906
          },
          {
            "date": "2026-12-14",
            "close": 37028.1719
          },
          {
            "date": "2026-12-15",
            "close": 36102.0586
          },
          {
            "date": "2026-12-16",
            "close": 36866.5195
          },
          {
            "date": "2026-12-18",
            "close": 38805.3203
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};

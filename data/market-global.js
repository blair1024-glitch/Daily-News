/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-18T16:37:49.934Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 10180.0303,
        "prevClose": 9369.9297,
        "change": 810.1006,
        "changePct": 8.65,
        "asOf": "2026-12-17",
        "prevAsOf": "2026-12-16",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-18",
          "close": 10067.79,
          "prevDate": "2026-12-17",
          "prevClose": 10180.0303,
          "change": -112.2403,
          "changePct": -1.1,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-17",
          "close": 10180.0303,
          "prevDate": "2026-12-16",
          "prevClose": 9369.9297,
          "change": 810.1006,
          "changePct": 8.65,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 10067.79,
        "series": [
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
            "close": 10180.0303
          },
          {
            "date": "2026-12-18",
            "close": 10067.79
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
        "live": true,
        "latest": {
          "date": "2026-12-18",
          "close": 18.22,
          "prevDate": "2026-12-17",
          "prevClose": 20.38,
          "change": -2.16,
          "changePct": -10.6,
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
        "quotePrice": 18.22,
        "series": [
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
          },
          {
            "date": "2026-12-18",
            "close": 18.22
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
        "live": true,
        "latest": {
          "date": "2026-12-18",
          "close": 7299.52,
          "prevDate": "2026-12-17",
          "prevClose": 7196.6001,
          "change": 102.9199,
          "changePct": 1.43,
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
        "quotePrice": 7299.52,
        "series": [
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
          },
          {
            "date": "2026-12-18",
            "close": 7299.52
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
        "close": 24420.1797,
        "prevClose": 23448.5,
        "change": 971.6797,
        "changePct": 4.14,
        "asOf": "2026-12-17",
        "prevAsOf": "2026-12-16",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-18",
          "close": 24749.5293,
          "prevDate": "2026-12-17",
          "prevClose": 24420.1797,
          "change": 329.3496,
          "changePct": 1.35,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-17",
          "close": 24420.1797,
          "prevDate": "2026-12-16",
          "prevClose": 23448.5,
          "change": 971.6797,
          "changePct": 4.14,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 24749.53,
        "series": [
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
            "close": 24420.1797
          },
          {
            "date": "2026-12-18",
            "close": 24749.5293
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
        "live": true,
        "latest": {
          "date": "2026-12-18",
          "close": 49779.4688,
          "prevDate": "2026-12-17",
          "prevClose": 48973.7891,
          "change": 805.6797,
          "changePct": 1.65,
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
        "quotePrice": 49779.47,
        "series": [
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
          },
          {
            "date": "2026-12-18",
            "close": 49779.4688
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
        "live": true,
        "latest": {
          "date": "2026-12-18",
          "close": 4.977,
          "prevDate": "2026-12-17",
          "prevClose": 4.971,
          "change": 0.006,
          "changePct": 0.12,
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
        "quotePrice": 4.977,
        "series": [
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
          },
          {
            "date": "2026-12-18",
            "close": 4.977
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
        "live": true,
        "latest": {
          "date": "2026-12-18",
          "close": 5.37,
          "prevDate": "2026-12-17",
          "prevClose": 5.364,
          "change": 0.006,
          "changePct": 0.11,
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
        "quotePrice": 5.37,
        "series": [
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
          },
          {
            "date": "2026-12-18",
            "close": 5.37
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
        "live": true,
        "latest": {
          "date": "2026-12-18",
          "close": 4.816,
          "prevDate": "2026-12-17",
          "prevClose": 4.805,
          "change": 0.011,
          "changePct": 0.23,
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
        "quotePrice": 4.816,
        "series": [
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
          },
          {
            "date": "2026-12-18",
            "close": 4.816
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
        "close": 106.05,
        "prevClose": 106.62,
        "change": -0.57,
        "changePct": -0.53,
        "asOf": "2026-12-17",
        "prevAsOf": "2026-12-16",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-18",
          "close": 106.302,
          "prevDate": "2026-12-17",
          "prevClose": 106.05,
          "change": 0.252,
          "changePct": 0.24,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-17",
          "close": 106.05,
          "prevDate": "2026-12-16",
          "prevClose": 106.62,
          "change": -0.57,
          "changePct": -0.53,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 106.302,
        "series": [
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
            "close": 106.05
          },
          {
            "date": "2026-12-18",
            "close": 106.302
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
        "close": 81.51,
        "prevClose": 78.34,
        "change": 3.17,
        "changePct": 4.05,
        "asOf": "2026-12-17",
        "prevAsOf": "2026-12-16",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-18",
          "close": 81.11,
          "prevDate": "2026-12-17",
          "prevClose": 81.51,
          "change": -0.4,
          "changePct": -0.49,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-17",
          "close": 81.51,
          "prevDate": "2026-12-16",
          "prevClose": 78.34,
          "change": 3.17,
          "changePct": 4.05,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 81.11,
        "series": [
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
            "close": 81.51
          },
          {
            "date": "2026-12-18",
            "close": 81.11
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
        "close": 89.66,
        "prevClose": 86.18,
        "change": 3.48,
        "changePct": 4.04,
        "asOf": "2026-12-17",
        "prevAsOf": "2026-12-16",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-18",
          "close": 87.99,
          "prevDate": "2026-12-17",
          "prevClose": 89.66,
          "change": -1.67,
          "changePct": -1.86,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-17",
          "close": 89.66,
          "prevDate": "2026-12-16",
          "prevClose": 86.18,
          "change": 3.48,
          "changePct": 4.04,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 87.99,
        "series": [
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
            "close": 89.66
          },
          {
            "date": "2026-12-18",
            "close": 87.99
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
        "close": 3734.6001,
        "prevClose": 3638.8,
        "change": 95.8001,
        "changePct": 2.63,
        "asOf": "2026-12-17",
        "prevAsOf": "2026-12-16",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-18",
          "close": 3667.8,
          "prevDate": "2026-12-17",
          "prevClose": 3734.6001,
          "change": -66.8001,
          "changePct": -1.79,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-17",
          "close": 3734.6001,
          "prevDate": "2026-12-16",
          "prevClose": 3638.8,
          "change": 95.8001,
          "changePct": 2.63,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 3667.8,
        "series": [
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
            "close": 3734.6001
          },
          {
            "date": "2026-12-18",
            "close": 3667.8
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
          "close": 161.645,
          "prevDate": "2026-12-17",
          "prevClose": 162.144,
          "change": -0.499,
          "changePct": -0.31,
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
        "quotePrice": 161.645,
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
            "close": 161.645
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
          "close": 6.6948,
          "prevDate": "2026-12-17",
          "prevClose": 6.711,
          "change": -0.0162,
          "changePct": -0.24,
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
        "quotePrice": 6.6948,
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
            "close": 6.6948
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
          "close": 33.074,
          "prevDate": "2026-12-17",
          "prevClose": 33.067,
          "change": 0.007,
          "changePct": 0.02,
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
        "quotePrice": 33.074,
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
            "close": 33.074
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
        "close": 38267.2305,
        "prevClose": 36866.5195,
        "change": 1400.711,
        "changePct": 3.8,
        "asOf": "2026-12-17",
        "prevAsOf": "2026-12-16",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-17",
          "close": 38267.2305,
          "prevDate": "2026-12-16",
          "prevClose": 36866.5195,
          "change": 1400.711,
          "changePct": 3.8,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-17",
          "close": 38267.2305,
          "prevDate": "2026-12-16",
          "prevClose": 36866.5195,
          "change": 1400.711,
          "changePct": 3.8,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 38437.38,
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
            "date": "2026-12-17",
            "close": 38267.2305
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};

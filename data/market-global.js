/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-21T00:59:04.884Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 10194.4102,
        "prevClose": 10180.0303,
        "change": 14.3799,
        "changePct": 0.14,
        "asOf": "2026-12-18",
        "prevAsOf": "2026-12-17",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-18",
          "close": 10194.4102,
          "prevDate": "2026-12-17",
          "prevClose": 10180.0303,
          "change": 14.3799,
          "changePct": 0.14,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-18",
          "close": 10194.4102,
          "prevDate": "2026-12-17",
          "prevClose": 10180.0303,
          "change": 14.3799,
          "changePct": 0.14,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 10194.412,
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
            "close": 10194.4102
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
        "close": 17.39,
        "prevClose": 20.38,
        "change": -2.99,
        "changePct": -14.67,
        "asOf": "2026-12-18",
        "prevAsOf": "2026-12-17",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-18",
          "close": 17.39,
          "prevDate": "2026-12-17",
          "prevClose": 20.38,
          "change": -2.99,
          "changePct": -14.67,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-18",
          "close": 17.39,
          "prevDate": "2026-12-17",
          "prevClose": 20.38,
          "change": -2.99,
          "changePct": -14.67,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 17.39,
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
            "close": 17.39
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
        "close": 7301.3301,
        "prevClose": 7196.6001,
        "change": 104.73,
        "changePct": 1.46,
        "asOf": "2026-12-18",
        "prevAsOf": "2026-12-17",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-18",
          "close": 7301.3301,
          "prevDate": "2026-12-17",
          "prevClose": 7196.6001,
          "change": 104.73,
          "changePct": 1.46,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-18",
          "close": 7301.3301,
          "prevDate": "2026-12-17",
          "prevClose": 7196.6001,
          "change": 104.73,
          "changePct": 1.46,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 7301.33,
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
            "close": 7301.3301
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
        "close": 24888.1797,
        "prevClose": 24420.1797,
        "change": 468,
        "changePct": 1.92,
        "asOf": "2026-12-18",
        "prevAsOf": "2026-12-17",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-18",
          "close": 24888.1797,
          "prevDate": "2026-12-17",
          "prevClose": 24420.1797,
          "change": 468,
          "changePct": 1.92,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-18",
          "close": 24888.1797,
          "prevDate": "2026-12-17",
          "prevClose": 24420.1797,
          "change": 468,
          "changePct": 1.92,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 24888.18,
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
            "close": 24888.1797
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
        "close": 49574.6289,
        "prevClose": 48973.7891,
        "change": 600.8398,
        "changePct": 1.23,
        "asOf": "2026-12-18",
        "prevAsOf": "2026-12-17",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-18",
          "close": 49574.6289,
          "prevDate": "2026-12-17",
          "prevClose": 48973.7891,
          "change": 600.8398,
          "changePct": 1.23,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-18",
          "close": 49574.6289,
          "prevDate": "2026-12-17",
          "prevClose": 48973.7891,
          "change": 600.8398,
          "changePct": 1.23,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 49574.63,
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
            "close": 49574.6289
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
        "close": 4.979,
        "prevClose": 4.971,
        "change": 0.008,
        "changePct": 0.16,
        "asOf": "2026-12-18",
        "prevAsOf": "2026-12-17",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-18",
          "close": 4.979,
          "prevDate": "2026-12-17",
          "prevClose": 4.971,
          "change": 0.008,
          "changePct": 0.16,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-18",
          "close": 4.979,
          "prevDate": "2026-12-17",
          "prevClose": 4.971,
          "change": 0.008,
          "changePct": 0.16,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.979,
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
            "close": 4.979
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
        "close": 5.372,
        "prevClose": 5.364,
        "change": 0.008,
        "changePct": 0.15,
        "asOf": "2026-12-18",
        "prevAsOf": "2026-12-17",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-18",
          "close": 5.372,
          "prevDate": "2026-12-17",
          "prevClose": 5.364,
          "change": 0.008,
          "changePct": 0.15,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-18",
          "close": 5.372,
          "prevDate": "2026-12-17",
          "prevClose": 5.364,
          "change": 0.008,
          "changePct": 0.15,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.372,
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
            "close": 5.372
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
        "close": 4.818,
        "prevClose": 4.805,
        "change": 0.013,
        "changePct": 0.27,
        "asOf": "2026-12-18",
        "prevAsOf": "2026-12-17",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-18",
          "close": 4.818,
          "prevDate": "2026-12-17",
          "prevClose": 4.805,
          "change": 0.013,
          "changePct": 0.27,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-18",
          "close": 4.818,
          "prevDate": "2026-12-17",
          "prevClose": 4.805,
          "change": 0.013,
          "changePct": 0.27,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.818,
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
            "close": 4.818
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
        "close": 106.29,
        "prevClose": 106.05,
        "change": 0.24,
        "changePct": 0.23,
        "asOf": "2026-12-18",
        "prevAsOf": "2026-12-17",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-20",
          "close": 106.268,
          "prevDate": "2026-12-18",
          "prevClose": 106.29,
          "change": -0.022,
          "changePct": -0.02,
          "gapDays": 2,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-18",
          "close": 106.29,
          "prevDate": "2026-12-17",
          "prevClose": 106.05,
          "change": 0.24,
          "changePct": 0.23,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 106.268,
        "series": [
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
            "close": 106.29
          },
          {
            "date": "2026-12-20",
            "close": 106.268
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
        "close": 81.25,
        "prevClose": 81.51,
        "change": -0.26,
        "changePct": -0.32,
        "asOf": "2026-12-18",
        "prevAsOf": "2026-12-17",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-20",
          "close": 80.88,
          "prevDate": "2026-12-18",
          "prevClose": 81.25,
          "change": -0.37,
          "changePct": -0.46,
          "gapDays": 2,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-18",
          "close": 81.25,
          "prevDate": "2026-12-17",
          "prevClose": 81.51,
          "change": -0.26,
          "changePct": -0.32,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 80.88,
        "series": [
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
            "close": 81.25
          },
          {
            "date": "2026-12-20",
            "close": 80.88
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
        "close": 90.02,
        "prevClose": 89.66,
        "change": 0.36,
        "changePct": 0.4,
        "asOf": "2026-12-18",
        "prevAsOf": "2026-12-17",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-20",
          "close": 87.97,
          "prevDate": "2026-12-18",
          "prevClose": 90.02,
          "change": -2.05,
          "changePct": -2.28,
          "gapDays": 2,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-18",
          "close": 90.02,
          "prevDate": "2026-12-17",
          "prevClose": 89.66,
          "change": 0.36,
          "changePct": 0.4,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 87.97,
        "series": [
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
            "close": 90.02
          },
          {
            "date": "2026-12-20",
            "close": 87.97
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
        "close": 3677.8999,
        "prevClose": 3734.6001,
        "change": -56.7002,
        "changePct": -1.52,
        "asOf": "2026-12-18",
        "prevAsOf": "2026-12-17",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-20",
          "close": 3702.3,
          "prevDate": "2026-12-18",
          "prevClose": 3677.8999,
          "change": 24.4001,
          "changePct": 0.66,
          "gapDays": 2,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-18",
          "close": 3677.8999,
          "prevDate": "2026-12-17",
          "prevClose": 3734.6001,
          "change": -56.7002,
          "changePct": -1.52,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 3702.3,
        "series": [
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
            "close": 3677.8999
          },
          {
            "date": "2026-12-20",
            "close": 3702.3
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
        "close": 161.496,
        "prevClose": 162.144,
        "change": -0.648,
        "changePct": -0.4,
        "asOf": "2026-12-18",
        "prevAsOf": "2026-12-17",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-21",
          "close": 161.652,
          "prevDate": "2026-12-18",
          "prevClose": 161.496,
          "change": 0.156,
          "changePct": 0.1,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-18",
          "close": 161.496,
          "prevDate": "2026-12-17",
          "prevClose": 162.144,
          "change": -0.648,
          "changePct": -0.4,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 161.652,
        "series": [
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
            "close": 161.496
          },
          {
            "date": "2026-12-21",
            "close": 161.652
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
        "close": 6.7052,
        "prevClose": 6.711,
        "change": -0.0058,
        "changePct": -0.09,
        "asOf": "2026-12-18",
        "prevAsOf": "2026-12-17",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-21",
          "close": 6.7025,
          "prevDate": "2026-12-18",
          "prevClose": 6.7052,
          "change": -0.0027,
          "changePct": -0.04,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-18",
          "close": 6.7052,
          "prevDate": "2026-12-17",
          "prevClose": 6.711,
          "change": -0.0058,
          "changePct": -0.09,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6.7025,
        "series": [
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
            "close": 6.7052
          },
          {
            "date": "2026-12-21",
            "close": 6.7025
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
        "close": 33.0989,
        "prevClose": 33.067,
        "change": 0.0319,
        "changePct": 0.1,
        "asOf": "2026-12-18",
        "prevAsOf": "2026-12-17",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-21",
          "close": 33.077,
          "prevDate": "2026-12-18",
          "prevClose": 33.0989,
          "change": -0.0219,
          "changePct": -0.07,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-18",
          "close": 33.0989,
          "prevDate": "2026-12-17",
          "prevClose": 33.067,
          "change": 0.0319,
          "changePct": 0.1,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 33.077,
        "series": [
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
            "close": 33.0989
          },
          {
            "date": "2026-12-21",
            "close": 33.077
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
        "close": 38437.3789,
        "prevClose": 38267.2305,
        "change": 170.1484,
        "changePct": 0.44,
        "asOf": "2026-12-18",
        "prevAsOf": "2026-12-17",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-18",
          "close": 38437.3789,
          "prevDate": "2026-12-17",
          "prevClose": 38267.2305,
          "change": 170.1484,
          "changePct": 0.44,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-18",
          "close": 38437.3789,
          "prevDate": "2026-12-17",
          "prevClose": 38267.2305,
          "change": 170.1484,
          "changePct": 0.44,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 38437.38,
        "series": [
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
          },
          {
            "date": "2026-12-18",
            "close": 38437.3789
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};

/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-17T03:02:51.592Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 9369.9297,
        "prevClose": 8840.1904,
        "change": 529.7393,
        "changePct": 5.99,
        "asOf": "2026-12-16",
        "prevAsOf": "2026-12-15",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-16",
          "close": 9369.9297,
          "prevDate": "2026-12-15",
          "prevClose": 8840.1904,
          "change": 529.7393,
          "changePct": 5.99,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-16",
          "close": 9369.9297,
          "prevDate": "2026-12-15",
          "prevClose": 8840.1904,
          "change": 529.7393,
          "changePct": 5.99,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 9369.93,
        "series": [
          {
            "date": "2026-12-09",
            "close": 9228.1396
          },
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
        "close": 23.77,
        "prevClose": 25.4,
        "change": -1.63,
        "changePct": -6.42,
        "asOf": "2026-12-16",
        "prevAsOf": "2026-12-15",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-16",
          "close": 23.77,
          "prevDate": "2026-12-15",
          "prevClose": 25.4,
          "change": -1.63,
          "changePct": -6.42,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-16",
          "close": 23.77,
          "prevDate": "2026-12-15",
          "prevClose": 25.4,
          "change": -1.63,
          "changePct": -6.42,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 23.77,
        "series": [
          {
            "date": "2026-12-09",
            "close": 20.73
          },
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
        "close": 6974.0801,
        "prevClose": 6893.46,
        "change": 80.6201,
        "changePct": 1.17,
        "asOf": "2026-12-16",
        "prevAsOf": "2026-12-15",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-16",
          "close": 6974.0801,
          "prevDate": "2026-12-15",
          "prevClose": 6893.46,
          "change": 80.6201,
          "changePct": 1.17,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-16",
          "close": 6974.0801,
          "prevDate": "2026-12-15",
          "prevClose": 6893.46,
          "change": 80.6201,
          "changePct": 1.17,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6974.08,
        "series": [
          {
            "date": "2026-12-09",
            "close": 7258.0698
          },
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
        "close": 23448.498,
        "prevClose": 23106.4297,
        "change": 342.0683,
        "changePct": 1.48,
        "asOf": "2026-12-16",
        "prevAsOf": "2026-12-15",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-16",
          "close": 23448.498,
          "prevDate": "2026-12-15",
          "prevClose": 23106.4297,
          "change": 342.0683,
          "changePct": 1.48,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-16",
          "close": 23448.498,
          "prevDate": "2026-12-15",
          "prevClose": 23106.4297,
          "change": 342.0683,
          "changePct": 1.48,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 23448.498,
        "series": [
          {
            "date": "2026-12-09",
            "close": 24063.3809
          },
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
            "close": 23448.498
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
        "close": 47916.4219,
        "prevClose": 47713.5117,
        "change": 202.9102,
        "changePct": 0.43,
        "asOf": "2026-12-16",
        "prevAsOf": "2026-12-15",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-16",
          "close": 47916.4219,
          "prevDate": "2026-12-15",
          "prevClose": 47713.5117,
          "change": 202.9102,
          "changePct": 0.43,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-16",
          "close": 47916.4219,
          "prevDate": "2026-12-15",
          "prevClose": 47713.5117,
          "change": 202.9102,
          "changePct": 0.43,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 47916.42,
        "series": [
          {
            "date": "2026-12-09",
            "close": 50735.1719
          },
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
        "close": 4.895,
        "prevClose": 4.839,
        "change": 0.056,
        "changePct": 1.16,
        "asOf": "2026-12-16",
        "prevAsOf": "2026-12-15",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-16",
          "close": 4.895,
          "prevDate": "2026-12-15",
          "prevClose": 4.839,
          "change": 0.056,
          "changePct": 1.16,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-16",
          "close": 4.895,
          "prevDate": "2026-12-15",
          "prevClose": 4.839,
          "change": 0.056,
          "changePct": 1.16,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.895,
        "series": [
          {
            "date": "2026-12-09",
            "close": 4.937
          },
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
        "close": 5.298,
        "prevClose": 5.243,
        "change": 0.055,
        "changePct": 1.05,
        "asOf": "2026-12-16",
        "prevAsOf": "2026-12-15",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-16",
          "close": 5.298,
          "prevDate": "2026-12-15",
          "prevClose": 5.243,
          "change": 0.055,
          "changePct": 1.05,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-16",
          "close": 5.298,
          "prevDate": "2026-12-15",
          "prevClose": 5.243,
          "change": 0.055,
          "changePct": 1.05,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.298,
        "series": [
          {
            "date": "2026-12-09",
            "close": 5.312
          },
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
        "close": 4.725,
        "prevClose": 4.673,
        "change": 0.052,
        "changePct": 1.11,
        "asOf": "2026-12-16",
        "prevAsOf": "2026-12-15",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-16",
          "close": 4.725,
          "prevDate": "2026-12-15",
          "prevClose": 4.673,
          "change": 0.052,
          "changePct": 1.11,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-16",
          "close": 4.725,
          "prevDate": "2026-12-15",
          "prevClose": 4.673,
          "change": 0.052,
          "changePct": 1.11,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.725,
        "series": [
          {
            "date": "2026-12-09",
            "close": 4.778
          },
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
        "close": 105.72,
        "prevClose": 105.92,
        "change": -0.2,
        "changePct": -0.19,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-16",
          "close": 106.469,
          "prevDate": "2026-12-15",
          "prevClose": 105.72,
          "change": 0.749,
          "changePct": 0.71,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 105.72,
          "prevDate": "2026-12-14",
          "prevClose": 105.92,
          "change": -0.2,
          "changePct": -0.19,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 106.469,
        "series": [
          {
            "date": "2026-12-09",
            "close": 104.65
          },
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
            "close": 106.469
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
        "close": 76.08,
        "prevClose": 77.52,
        "change": -1.44,
        "changePct": -1.86,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-16",
          "close": 79.55,
          "prevDate": "2026-12-15",
          "prevClose": 76.08,
          "change": 3.47,
          "changePct": 4.56,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 76.08,
          "prevDate": "2026-12-14",
          "prevClose": 77.52,
          "change": -1.44,
          "changePct": -1.86,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 79.55,
        "series": [
          {
            "date": "2026-12-09",
            "close": 82.01
          },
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
            "close": 79.55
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
        "close": 83.17,
        "prevClose": 84.78,
        "change": -1.61,
        "changePct": -1.9,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-16",
          "close": 85.93,
          "prevDate": "2026-12-15",
          "prevClose": 83.17,
          "change": 2.76,
          "changePct": 3.32,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 83.17,
          "prevDate": "2026-12-14",
          "prevClose": 84.78,
          "change": -1.61,
          "changePct": -1.9,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 85.93,
        "series": [
          {
            "date": "2026-12-09",
            "close": 89.7
          },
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
            "close": 85.93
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
        "close": 3738.1001,
        "prevClose": 3689.6001,
        "change": 48.5,
        "changePct": 1.31,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-16",
          "close": 3691.5,
          "prevDate": "2026-12-15",
          "prevClose": 3738.1001,
          "change": -46.6001,
          "changePct": -1.25,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 3738.1001,
          "prevDate": "2026-12-14",
          "prevClose": 3689.6001,
          "change": 48.5,
          "changePct": 1.31,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 3691.5,
        "series": [
          {
            "date": "2026-12-09",
            "close": 3801.8
          },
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
            "close": 3691.5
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
        "close": 161.793,
        "prevClose": 161.762,
        "change": 0.031,
        "changePct": 0.02,
        "asOf": "2026-12-16",
        "prevAsOf": "2026-12-15",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-17",
          "close": 162.107,
          "prevDate": "2026-12-16",
          "prevClose": 161.793,
          "change": 0.314,
          "changePct": 0.19,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-16",
          "close": 161.793,
          "prevDate": "2026-12-15",
          "prevClose": 161.762,
          "change": 0.031,
          "changePct": 0.02,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 162.107,
        "series": [
          {
            "date": "2026-12-10",
            "close": 161.094
          },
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
            "close": 162.107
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
        "close": 6.7004,
        "prevClose": 6.6781,
        "change": 0.0223,
        "changePct": 0.33,
        "asOf": "2026-12-16",
        "prevAsOf": "2026-12-15",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-17",
          "close": 6.7122,
          "prevDate": "2026-12-16",
          "prevClose": 6.7004,
          "change": 0.0118,
          "changePct": 0.18,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-16",
          "close": 6.7004,
          "prevDate": "2026-12-15",
          "prevClose": 6.6781,
          "change": 0.0223,
          "changePct": 0.33,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6.7122,
        "series": [
          {
            "date": "2026-12-10",
            "close": 6.6739
          },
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
            "close": 6.7122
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
        "close": 33.1039,
        "prevClose": 33.0546,
        "change": 0.0493,
        "changePct": 0.15,
        "asOf": "2026-12-16",
        "prevAsOf": "2026-12-15",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-17",
          "close": 33.062,
          "prevDate": "2026-12-16",
          "prevClose": 33.1039,
          "change": -0.0419,
          "changePct": -0.13,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-16",
          "close": 33.1039,
          "prevDate": "2026-12-15",
          "prevClose": 33.0546,
          "change": 0.0493,
          "changePct": 0.15,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 33.062,
        "series": [
          {
            "date": "2026-12-10",
            "close": 32.999
          },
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
            "close": 33.062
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
          "date": "2026-12-17",
          "close": 38159.8984,
          "prevDate": "2026-12-16",
          "prevClose": 36866.5195,
          "change": 1293.3789,
          "changePct": 3.51,
          "gapDays": 1,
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
        "quotePrice": 38159.9,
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
            "close": 38159.8984
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};

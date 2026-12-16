/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-16T10:05:17.709Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 8886.0801,
        "prevClose": 9167.8398,
        "change": -281.7597,
        "changePct": -3.07,
        "asOf": "2026-12-14",
        "prevAsOf": "2026-12-11",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-14",
          "close": 8886.0801,
          "prevDate": "2026-12-11",
          "prevClose": 9167.8398,
          "change": -281.7597,
          "changePct": -3.07,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-14",
          "close": 8886.0801,
          "prevDate": "2026-12-11",
          "prevClose": 9167.8398,
          "change": -281.7597,
          "changePct": -3.07,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 8840.187,
        "series": [
          {
            "date": "2026-12-07",
            "close": 8991.8496
          },
          {
            "date": "2026-12-08",
            "close": 8933.8203
          },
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
        "close": 24.61,
        "prevClose": 23.25,
        "change": 1.36,
        "changePct": 5.85,
        "asOf": "2026-12-14",
        "prevAsOf": "2026-12-11",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-16",
          "close": 24.24,
          "prevDate": "2026-12-14",
          "prevClose": 24.61,
          "change": -0.37,
          "changePct": -1.5,
          "gapDays": 2,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-14",
          "close": 24.61,
          "prevDate": "2026-12-11",
          "prevClose": 23.25,
          "change": 1.36,
          "changePct": 5.85,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 24.24,
        "series": [
          {
            "date": "2026-12-08",
            "close": 21.83
          },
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
            "date": "2026-12-16",
            "close": 24.24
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
        "close": 6984.5801,
        "prevClose": 7066.1699,
        "change": -81.5898,
        "changePct": -1.15,
        "asOf": "2026-12-14",
        "prevAsOf": "2026-12-11",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-14",
          "close": 6984.5801,
          "prevDate": "2026-12-11",
          "prevClose": 7066.1699,
          "change": -81.5898,
          "changePct": -1.15,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-14",
          "close": 6984.5801,
          "prevDate": "2026-12-11",
          "prevClose": 7066.1699,
          "change": -81.5898,
          "changePct": -1.15,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 6893.46,
        "series": [
          {
            "date": "2026-12-07",
            "close": 7222.54
          },
          {
            "date": "2026-12-08",
            "close": 7257.0801
          },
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
        "close": 23308.75,
        "prevClose": 23587.9609,
        "change": -279.2109,
        "changePct": -1.18,
        "asOf": "2026-12-14",
        "prevAsOf": "2026-12-11",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-14",
          "close": 23308.75,
          "prevDate": "2026-12-11",
          "prevClose": 23587.9609,
          "change": -279.2109,
          "changePct": -1.18,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-14",
          "close": 23308.75,
          "prevDate": "2026-12-11",
          "prevClose": 23587.9609,
          "change": -279.2109,
          "changePct": -1.18,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 23106.428,
        "series": [
          {
            "date": "2026-12-07",
            "close": 23826.0391
          },
          {
            "date": "2026-12-08",
            "close": 24026.1094
          },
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
        "close": 48499.5508,
        "prevClose": 48993.8789,
        "change": -494.3281,
        "changePct": -1.01,
        "asOf": "2026-12-14",
        "prevAsOf": "2026-12-11",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-14",
          "close": 48499.5508,
          "prevDate": "2026-12-11",
          "prevClose": 48993.8789,
          "change": -494.3281,
          "changePct": -1.01,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-14",
          "close": 48499.5508,
          "prevDate": "2026-12-11",
          "prevClose": 48993.8789,
          "change": -494.3281,
          "changePct": -1.01,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 47713.51,
        "series": [
          {
            "date": "2026-12-07",
            "close": 50420.6094
          },
          {
            "date": "2026-12-08",
            "close": 50738.8008
          },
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
        "close": 4.859,
        "prevClose": 4.883,
        "change": -0.024,
        "changePct": -0.49,
        "asOf": "2026-12-14",
        "prevAsOf": "2026-12-11",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-14",
          "close": 4.859,
          "prevDate": "2026-12-11",
          "prevClose": 4.883,
          "change": -0.024,
          "changePct": -0.49,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-14",
          "close": 4.859,
          "prevDate": "2026-12-11",
          "prevClose": 4.883,
          "change": -0.024,
          "changePct": -0.49,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 4.839,
        "series": [
          {
            "date": "2026-12-07",
            "close": 5.004
          },
          {
            "date": "2026-12-08",
            "close": 5.004
          },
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
        "close": 5.242,
        "prevClose": 5.267,
        "change": -0.025,
        "changePct": -0.47,
        "asOf": "2026-12-14",
        "prevAsOf": "2026-12-11",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-14",
          "close": 5.242,
          "prevDate": "2026-12-11",
          "prevClose": 5.267,
          "change": -0.025,
          "changePct": -0.47,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-14",
          "close": 5.242,
          "prevDate": "2026-12-11",
          "prevClose": 5.267,
          "change": -0.025,
          "changePct": -0.47,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 5.243,
        "series": [
          {
            "date": "2026-12-07",
            "close": 5.366
          },
          {
            "date": "2026-12-08",
            "close": 5.367
          },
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
        "close": 4.705,
        "prevClose": 4.734,
        "change": -0.029,
        "changePct": -0.61,
        "asOf": "2026-12-14",
        "prevAsOf": "2026-12-11",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-14",
          "close": 4.705,
          "prevDate": "2026-12-11",
          "prevClose": 4.734,
          "change": -0.029,
          "changePct": -0.61,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-14",
          "close": 4.705,
          "prevDate": "2026-12-11",
          "prevClose": 4.734,
          "change": -0.029,
          "changePct": -0.61,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 4.673,
        "series": [
          {
            "date": "2026-12-07",
            "close": 4.837
          },
          {
            "date": "2026-12-08",
            "close": 4.848
          },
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
        "close": 105.92,
        "prevClose": 105.51,
        "change": 0.41,
        "changePct": 0.39,
        "asOf": "2026-12-14",
        "prevAsOf": "2026-12-11",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-16",
          "close": 106.207,
          "prevDate": "2026-12-14",
          "prevClose": 105.92,
          "change": 0.287,
          "changePct": 0.27,
          "gapDays": 2,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-14",
          "close": 105.92,
          "prevDate": "2026-12-11",
          "prevClose": 105.51,
          "change": 0.41,
          "changePct": 0.39,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 106.207,
        "series": [
          {
            "date": "2026-12-08",
            "close": 104.74
          },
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
            "date": "2026-12-16",
            "close": 106.207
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
          "close": 76.5,
          "prevDate": "2026-12-15",
          "prevClose": 76.08,
          "change": 0.42,
          "changePct": 0.55,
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
        "quotePrice": 76.5,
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
            "close": 76.5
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
          "close": 82.34,
          "prevDate": "2026-12-15",
          "prevClose": 83.17,
          "change": -0.83,
          "changePct": -1,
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
        "quotePrice": 82.34,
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
            "close": 82.34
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
          "close": 3681.3,
          "prevDate": "2026-12-15",
          "prevClose": 3738.1001,
          "change": -56.8001,
          "changePct": -1.52,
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
        "quotePrice": 3681.3,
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
            "close": 3681.3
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
        "close": 161.762,
        "prevClose": 161.41,
        "change": 0.352,
        "changePct": 0.22,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-16",
          "close": 162.07,
          "prevDate": "2026-12-15",
          "prevClose": 161.762,
          "change": 0.308,
          "changePct": 0.19,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 161.762,
          "prevDate": "2026-12-14",
          "prevClose": 161.41,
          "change": 0.352,
          "changePct": 0.22,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 162.07,
        "series": [
          {
            "date": "2026-12-09",
            "close": 160.734
          },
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
            "close": 162.07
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
        "close": 6.6781,
        "prevClose": 6.6781,
        "change": 0,
        "changePct": 0,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-16",
          "close": 6.7104,
          "prevDate": "2026-12-15",
          "prevClose": 6.6781,
          "change": 0.0323,
          "changePct": 0.48,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 6.6781,
          "prevDate": "2026-12-14",
          "prevClose": 6.6781,
          "change": 0,
          "changePct": 0,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6.7104,
        "series": [
          {
            "date": "2026-12-09",
            "close": 6.6743
          },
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
            "close": 6.7104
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
        "close": 33.0546,
        "prevClose": 33.0444,
        "change": 0.0102,
        "changePct": 0.03,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-16",
          "close": 33.08,
          "prevDate": "2026-12-15",
          "prevClose": 33.0546,
          "change": 0.0254,
          "changePct": 0.08,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 33.0546,
          "prevDate": "2026-12-14",
          "prevClose": 33.0444,
          "change": 0.0102,
          "changePct": 0.03,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 33.08,
        "series": [
          {
            "date": "2026-12-09",
            "close": 32.9607
          },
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
        "prevClose": 37028.1719,
        "change": -161.6524,
        "changePct": -0.44,
        "asOf": "2026-12-16",
        "prevAsOf": "2026-12-14",
        "gapDays": 2,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-16",
          "close": 36866.5195,
          "prevDate": "2026-12-14",
          "prevClose": 37028.1719,
          "change": -161.6524,
          "changePct": -0.44,
          "gapDays": 2,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-16",
          "close": 36866.5195,
          "prevDate": "2026-12-14",
          "prevClose": 37028.1719,
          "change": -161.6524,
          "changePct": -0.44,
          "gapDays": 2,
          "gapSuspect": false
        },
        "quotePrice": 36866.52,
        "series": [
          {
            "date": "2026-12-08",
            "close": 38976.8086
          },
          {
            "date": "2026-12-09",
            "close": 38633.2891
          },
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
            "date": "2026-12-16",
            "close": 36866.5195
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};

/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-16T20:09:55.218Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 8840.1904,
        "prevClose": 8886.0801,
        "change": -45.8897,
        "changePct": -0.52,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-16",
          "close": 9361.8281,
          "prevDate": "2026-12-15",
          "prevClose": 8840.1904,
          "change": 521.6377,
          "changePct": 5.9,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 8840.1904,
          "prevDate": "2026-12-14",
          "prevClose": 8886.0801,
          "change": -45.8897,
          "changePct": -0.52,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 9361.828,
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
            "close": 9361.8281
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
        "close": 25.4,
        "prevClose": 24.61,
        "change": 0.79,
        "changePct": 3.21,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-16",
          "close": 23.45,
          "prevDate": "2026-12-15",
          "prevClose": 25.4,
          "change": -1.95,
          "changePct": -7.68,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 25.4,
          "prevDate": "2026-12-14",
          "prevClose": 24.61,
          "change": 0.79,
          "changePct": 3.21,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 23.45,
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
            "close": 23.45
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
        "close": 6893.46,
        "prevClose": 6984.5801,
        "change": -91.1201,
        "changePct": -1.3,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-16",
          "close": 6983.6499,
          "prevDate": "2026-12-15",
          "prevClose": 6893.46,
          "change": 90.1899,
          "changePct": 1.31,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 6893.46,
          "prevDate": "2026-12-14",
          "prevClose": 6984.5801,
          "change": -91.1201,
          "changePct": -1.3,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6983.65,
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
            "close": 6983.6499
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
        "close": 23106.4297,
        "prevClose": 23308.75,
        "change": -202.3203,
        "changePct": -0.87,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-16",
          "close": 23496.9805,
          "prevDate": "2026-12-15",
          "prevClose": 23106.4297,
          "change": 390.5508,
          "changePct": 1.69,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 23106.4297,
          "prevDate": "2026-12-14",
          "prevClose": 23308.75,
          "change": -202.3203,
          "changePct": -0.87,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 23496.98,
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
            "close": 23496.9805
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
        "close": 47713.5117,
        "prevClose": 48499.5508,
        "change": -786.0391,
        "changePct": -1.62,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-16",
          "close": 48025.8008,
          "prevDate": "2026-12-15",
          "prevClose": 47713.5117,
          "change": 312.2891,
          "changePct": 0.65,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 47713.5117,
          "prevDate": "2026-12-14",
          "prevClose": 48499.5508,
          "change": -786.0391,
          "changePct": -1.62,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 48025.8,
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
            "close": 48025.8008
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
        "close": 4.893,
        "prevClose": 4.839,
        "change": 0.054,
        "changePct": 1.12,
        "asOf": "2026-12-16",
        "prevAsOf": "2026-12-15",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-16",
          "close": 4.893,
          "prevDate": "2026-12-15",
          "prevClose": 4.839,
          "change": 0.054,
          "changePct": 1.12,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-16",
          "close": 4.893,
          "prevDate": "2026-12-15",
          "prevClose": 4.839,
          "change": 0.054,
          "changePct": 1.12,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.893,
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
            "close": 4.893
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
        "close": 5.296,
        "prevClose": 5.243,
        "change": 0.053,
        "changePct": 1.01,
        "asOf": "2026-12-16",
        "prevAsOf": "2026-12-15",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-16",
          "close": 5.296,
          "prevDate": "2026-12-15",
          "prevClose": 5.243,
          "change": 0.053,
          "changePct": 1.01,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-16",
          "close": 5.296,
          "prevDate": "2026-12-15",
          "prevClose": 5.243,
          "change": 0.053,
          "changePct": 1.01,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.296,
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
            "close": 5.296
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
        "close": 4.721,
        "prevClose": 4.673,
        "change": 0.048,
        "changePct": 1.03,
        "asOf": "2026-12-16",
        "prevAsOf": "2026-12-15",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-16",
          "close": 4.721,
          "prevDate": "2026-12-15",
          "prevClose": 4.673,
          "change": 0.048,
          "changePct": 1.03,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-16",
          "close": 4.721,
          "prevDate": "2026-12-15",
          "prevClose": 4.673,
          "change": 0.048,
          "changePct": 1.03,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.721,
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
            "close": 4.721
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
          "close": 106.617,
          "prevDate": "2026-12-15",
          "prevClose": 105.72,
          "change": 0.897,
          "changePct": 0.85,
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
        "quotePrice": 106.617,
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
            "close": 106.617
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
          "close": 78.63,
          "prevDate": "2026-12-15",
          "prevClose": 76.08,
          "change": 2.55,
          "changePct": 3.35,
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
        "quotePrice": 78.63,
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
            "close": 78.63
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
          "close": 84.89,
          "prevDate": "2026-12-15",
          "prevClose": 83.17,
          "change": 1.72,
          "changePct": 2.07,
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
        "quotePrice": 84.89,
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
            "close": 84.89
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
          "close": 3665.8999,
          "prevDate": "2026-12-15",
          "prevClose": 3738.1001,
          "change": -72.2002,
          "changePct": -1.93,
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
        "quotePrice": 3665.9,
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
            "close": 3665.8999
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
          "close": 162.22,
          "prevDate": "2026-12-15",
          "prevClose": 161.762,
          "change": 0.458,
          "changePct": 0.28,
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
        "quotePrice": 162.22,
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
            "close": 162.22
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
          "close": 6.7105,
          "prevDate": "2026-12-15",
          "prevClose": 6.6781,
          "change": 0.0324,
          "changePct": 0.49,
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
        "quotePrice": 6.7105,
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
            "close": 6.7105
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
          "close": 33.109,
          "prevDate": "2026-12-15",
          "prevClose": 33.0546,
          "change": 0.0544,
          "changePct": 0.16,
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
        "quotePrice": 33.109,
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
            "close": 33.109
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
        "close": 36102.0586,
        "prevClose": 37028.1719,
        "change": -926.1133,
        "changePct": -2.5,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-15",
          "close": 36102.0586,
          "prevDate": "2026-12-14",
          "prevClose": 37028.1719,
          "change": -926.1133,
          "changePct": -2.5,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 36102.0586,
          "prevDate": "2026-12-14",
          "prevClose": 37028.1719,
          "change": -926.1133,
          "changePct": -2.5,
          "gapDays": 1,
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
            "date": "2026-12-15",
            "close": 36102.0586
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};

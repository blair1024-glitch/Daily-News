/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-12T03:58:12.303Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 9167.8379,
        "prevClose": 8794.9502,
        "change": 372.8877,
        "changePct": 4.24,
        "asOf": "2026-12-11",
        "prevAsOf": "2026-12-10",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-11",
          "close": 9167.8379,
          "prevDate": "2026-12-10",
          "prevClose": 8794.9502,
          "change": 372.8877,
          "changePct": 4.24,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-11",
          "close": 9167.8379,
          "prevDate": "2026-12-10",
          "prevClose": 8794.9502,
          "change": 372.8877,
          "changePct": 4.24,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 9167.838,
        "series": [
          {
            "date": "2026-12-04",
            "close": 9362.4805
          },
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
            "close": 9167.8379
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
        "close": 23.25,
        "prevClose": 26.23,
        "change": -2.98,
        "changePct": -11.36,
        "asOf": "2026-12-11",
        "prevAsOf": "2026-12-10",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-11",
          "close": 23.25,
          "prevDate": "2026-12-10",
          "prevClose": 26.23,
          "change": -2.98,
          "changePct": -11.36,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-11",
          "close": 23.25,
          "prevDate": "2026-12-10",
          "prevClose": 26.23,
          "change": -2.98,
          "changePct": -11.36,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 23.25,
        "series": [
          {
            "date": "2026-12-04",
            "close": 21.67
          },
          {
            "date": "2026-12-07",
            "close": 23.26
          },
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
        "close": 7066.1699,
        "prevClose": 7046.5698,
        "change": 19.6001,
        "changePct": 0.28,
        "asOf": "2026-12-11",
        "prevAsOf": "2026-12-10",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-11",
          "close": 7066.1699,
          "prevDate": "2026-12-10",
          "prevClose": 7046.5698,
          "change": 19.6001,
          "changePct": 0.28,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-11",
          "close": 7066.1699,
          "prevDate": "2026-12-10",
          "prevClose": 7046.5698,
          "change": 19.6001,
          "changePct": 0.28,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 7066.17,
        "series": [
          {
            "date": "2026-12-04",
            "close": 7297.0698
          },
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
        "close": 23587.9609,
        "prevClose": 23334.3398,
        "change": 253.6211,
        "changePct": 1.09,
        "asOf": "2026-12-11",
        "prevAsOf": "2026-12-10",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-11",
          "close": 23587.9609,
          "prevDate": "2026-12-10",
          "prevClose": 23334.3398,
          "change": 253.6211,
          "changePct": 1.09,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-11",
          "close": 23587.9609,
          "prevDate": "2026-12-10",
          "prevClose": 23334.3398,
          "change": 253.6211,
          "changePct": 1.09,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 23587.96,
        "series": [
          {
            "date": "2026-12-04",
            "close": 24186.7793
          },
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
        "close": 48993.8789,
        "prevClose": 49148.5898,
        "change": -154.7109,
        "changePct": -0.31,
        "asOf": "2026-12-11",
        "prevAsOf": "2026-12-10",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-11",
          "close": 48993.8789,
          "prevDate": "2026-12-10",
          "prevClose": 49148.5898,
          "change": -154.7109,
          "changePct": -0.31,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-11",
          "close": 48993.8789,
          "prevDate": "2026-12-10",
          "prevClose": 49148.5898,
          "change": -154.7109,
          "changePct": -0.31,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 48993.88,
        "series": [
          {
            "date": "2026-12-04",
            "close": 50760.7891
          },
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
        "close": 4.883,
        "prevClose": 4.929,
        "change": -0.046,
        "changePct": -0.93,
        "asOf": "2026-12-11",
        "prevAsOf": "2026-12-10",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-11",
          "close": 4.883,
          "prevDate": "2026-12-10",
          "prevClose": 4.929,
          "change": -0.046,
          "changePct": -0.93,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-11",
          "close": 4.883,
          "prevDate": "2026-12-10",
          "prevClose": 4.929,
          "change": -0.046,
          "changePct": -0.93,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.883,
        "series": [
          {
            "date": "2026-12-04",
            "close": 5.022
          },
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
        "close": 5.267,
        "prevClose": 5.303,
        "change": -0.036,
        "changePct": -0.68,
        "asOf": "2026-12-11",
        "prevAsOf": "2026-12-10",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-11",
          "close": 5.267,
          "prevDate": "2026-12-10",
          "prevClose": 5.303,
          "change": -0.036,
          "changePct": -0.68,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-11",
          "close": 5.267,
          "prevDate": "2026-12-10",
          "prevClose": 5.303,
          "change": -0.036,
          "changePct": -0.68,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.267,
        "series": [
          {
            "date": "2026-12-04",
            "close": 5.378
          },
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
        "close": 4.734,
        "prevClose": 4.775,
        "change": -0.041,
        "changePct": -0.86,
        "asOf": "2026-12-11",
        "prevAsOf": "2026-12-10",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-11",
          "close": 4.734,
          "prevDate": "2026-12-10",
          "prevClose": 4.775,
          "change": -0.041,
          "changePct": -0.86,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-11",
          "close": 4.734,
          "prevDate": "2026-12-10",
          "prevClose": 4.775,
          "change": -0.041,
          "changePct": -0.86,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.734,
        "series": [
          {
            "date": "2026-12-04",
            "close": 4.859
          },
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
        "close": 105.67,
        "prevClose": 104.65,
        "change": 1.02,
        "changePct": 0.97,
        "asOf": "2026-12-10",
        "prevAsOf": "2026-12-09",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-11",
          "close": 105.493,
          "prevDate": "2026-12-10",
          "prevClose": 105.67,
          "change": -0.177,
          "changePct": -0.17,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-10",
          "close": 105.67,
          "prevDate": "2026-12-09",
          "prevClose": 104.65,
          "change": 1.02,
          "changePct": 0.97,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 105.493,
        "series": [
          {
            "date": "2026-12-04",
            "close": 104.9
          },
          {
            "date": "2026-12-07",
            "close": 104.64
          },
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
            "close": 105.493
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
        "close": 81.91,
        "prevClose": 82.01,
        "change": -0.1,
        "changePct": -0.12,
        "asOf": "2026-12-10",
        "prevAsOf": "2026-12-09",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-11",
          "close": 76.95,
          "prevDate": "2026-12-10",
          "prevClose": 81.91,
          "change": -4.96,
          "changePct": -6.06,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-10",
          "close": 81.91,
          "prevDate": "2026-12-09",
          "prevClose": 82.01,
          "change": -0.1,
          "changePct": -0.12,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 76.95,
        "series": [
          {
            "date": "2026-12-04",
            "close": 83.15
          },
          {
            "date": "2026-12-07",
            "close": 81.59
          },
          {
            "date": "2026-12-08",
            "close": 82.29
          },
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
            "close": 76.95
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
        "close": 90.18,
        "prevClose": 89.7,
        "change": 0.48,
        "changePct": 0.54,
        "asOf": "2026-12-10",
        "prevAsOf": "2026-12-09",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-11",
          "close": 82.74,
          "prevDate": "2026-12-10",
          "prevClose": 90.18,
          "change": -7.44,
          "changePct": -8.25,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-10",
          "close": 90.18,
          "prevDate": "2026-12-09",
          "prevClose": 89.7,
          "change": 0.48,
          "changePct": 0.54,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 82.74,
        "series": [
          {
            "date": "2026-12-04",
            "close": 91.63
          },
          {
            "date": "2026-12-07",
            "close": 89.89
          },
          {
            "date": "2026-12-08",
            "close": 90.75
          },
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
            "close": 82.74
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
        "close": 3745.8,
        "prevClose": 3801.8,
        "change": -56,
        "changePct": -1.47,
        "asOf": "2026-12-10",
        "prevAsOf": "2026-12-09",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-11",
          "close": 3743.7,
          "prevDate": "2026-12-10",
          "prevClose": 3745.8,
          "change": -2.1,
          "changePct": -0.06,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-10",
          "close": 3745.8,
          "prevDate": "2026-12-09",
          "prevClose": 3801.8,
          "change": -56,
          "changePct": -1.47,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 3743.7,
        "series": [
          {
            "date": "2026-12-04",
            "close": 3783.3
          },
          {
            "date": "2026-12-07",
            "close": 3784.8
          },
          {
            "date": "2026-12-08",
            "close": 3797.1001
          },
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
        "close": 161.094,
        "prevClose": 160.734,
        "change": 0.36,
        "changePct": 0.22,
        "asOf": "2026-12-10",
        "prevAsOf": "2026-12-09",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-11",
          "close": 161.56,
          "prevDate": "2026-12-10",
          "prevClose": 161.094,
          "change": 0.466,
          "changePct": 0.29,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-10",
          "close": 161.094,
          "prevDate": "2026-12-09",
          "prevClose": 160.734,
          "change": 0.36,
          "changePct": 0.22,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 161.37,
        "series": [
          {
            "date": "2026-12-04",
            "close": 160.935
          },
          {
            "date": "2026-12-07",
            "close": 160.74
          },
          {
            "date": "2026-12-08",
            "close": 160.332
          },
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
        "prevClose": 6.6739,
        "change": 0.0042,
        "changePct": 0.06,
        "asOf": "2026-12-11",
        "prevAsOf": "2026-12-10",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-12",
          "close": 6.6762,
          "prevDate": "2026-12-11",
          "prevClose": 6.6781,
          "change": -0.0019,
          "changePct": -0.03,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-11",
          "close": 6.6781,
          "prevDate": "2026-12-10",
          "prevClose": 6.6739,
          "change": 0.0042,
          "changePct": 0.06,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6.6762,
        "series": [
          {
            "date": "2026-12-07",
            "close": 6.6701
          },
          {
            "date": "2026-12-08",
            "close": 6.6661
          },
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
            "date": "2026-12-12",
            "close": 6.6762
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
        "close": 32.999,
        "prevClose": 32.9607,
        "change": 0.0383,
        "changePct": 0.12,
        "asOf": "2026-12-10",
        "prevAsOf": "2026-12-09",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-11",
          "close": 33.0366,
          "prevDate": "2026-12-10",
          "prevClose": 32.999,
          "change": 0.0376,
          "changePct": 0.11,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-10",
          "close": 32.999,
          "prevDate": "2026-12-09",
          "prevClose": 32.9607,
          "change": 0.0383,
          "changePct": 0.12,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 33.043,
        "series": [
          {
            "date": "2026-12-04",
            "close": 32.918
          },
          {
            "date": "2026-12-07",
            "close": 33.0398
          },
          {
            "date": "2026-12-08",
            "close": 32.9648
          },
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
        "close": 36814.3906,
        "prevClose": 38880.1211,
        "change": -2065.7305,
        "changePct": -5.31,
        "asOf": "2026-12-11",
        "prevAsOf": "2026-12-10",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-11",
          "close": 36814.3906,
          "prevDate": "2026-12-10",
          "prevClose": 38880.1211,
          "change": -2065.7305,
          "changePct": -5.31,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-11",
          "close": 36814.3906,
          "prevDate": "2026-12-10",
          "prevClose": 38880.1211,
          "change": -2065.7305,
          "changePct": -5.31,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 36814.39,
        "series": [
          {
            "date": "2026-12-04",
            "close": 40963.4609
          },
          {
            "date": "2026-12-07",
            "close": 38886.2813
          },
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
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};

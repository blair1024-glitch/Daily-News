/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-10T23:39:51.817Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 8794.9453,
        "prevClose": 9228.1396,
        "change": -433.1943,
        "changePct": -4.69,
        "asOf": "2026-12-10",
        "prevAsOf": "2026-12-09",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-10",
          "close": 8794.9453,
          "prevDate": "2026-12-09",
          "prevClose": 9228.1396,
          "change": -433.1943,
          "changePct": -4.69,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-10",
          "close": 8794.9453,
          "prevDate": "2026-12-09",
          "prevClose": 9228.1396,
          "change": -433.1943,
          "changePct": -4.69,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 8794.945,
        "series": [
          {
            "date": "2026-12-03",
            "close": 10002.29
          },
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
            "close": 8794.9453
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
        "close": 26.23,
        "prevClose": 20.73,
        "change": 5.5,
        "changePct": 26.53,
        "asOf": "2026-12-10",
        "prevAsOf": "2026-12-09",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-10",
          "close": 26.23,
          "prevDate": "2026-12-09",
          "prevClose": 20.73,
          "change": 5.5,
          "changePct": 26.53,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-10",
          "close": 26.23,
          "prevDate": "2026-12-09",
          "prevClose": 20.73,
          "change": 5.5,
          "changePct": 26.53,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 26.23,
        "series": [
          {
            "date": "2026-12-03",
            "close": 18.46
          },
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
        "close": 7046.5698,
        "prevClose": 7258.0698,
        "change": -211.5,
        "changePct": -2.91,
        "asOf": "2026-12-10",
        "prevAsOf": "2026-12-09",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-10",
          "close": 7046.5698,
          "prevDate": "2026-12-09",
          "prevClose": 7258.0698,
          "change": -211.5,
          "changePct": -2.91,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-10",
          "close": 7046.5698,
          "prevDate": "2026-12-09",
          "prevClose": 7258.0698,
          "change": -211.5,
          "changePct": -2.91,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 7046.57,
        "series": [
          {
            "date": "2026-12-03",
            "close": 7405.98
          },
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
        "close": 23334.3398,
        "prevClose": 24063.3809,
        "change": -729.0411,
        "changePct": -3.03,
        "asOf": "2026-12-10",
        "prevAsOf": "2026-12-09",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-10",
          "close": 23334.3398,
          "prevDate": "2026-12-09",
          "prevClose": 24063.3809,
          "change": -729.0411,
          "changePct": -3.03,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-10",
          "close": 23334.3398,
          "prevDate": "2026-12-09",
          "prevClose": 24063.3809,
          "change": -729.0411,
          "changePct": -3.03,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 23334.34,
        "series": [
          {
            "date": "2026-12-03",
            "close": 24773.0195
          },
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
        "close": 49148.5898,
        "prevClose": 50735.1719,
        "change": -1586.5821,
        "changePct": -3.13,
        "asOf": "2026-12-10",
        "prevAsOf": "2026-12-09",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-10",
          "close": 49148.5898,
          "prevDate": "2026-12-09",
          "prevClose": 50735.1719,
          "change": -1586.5821,
          "changePct": -3.13,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-10",
          "close": 49148.5898,
          "prevDate": "2026-12-09",
          "prevClose": 50735.1719,
          "change": -1586.5821,
          "changePct": -3.13,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 49148.59,
        "series": [
          {
            "date": "2026-12-03",
            "close": 51156.8711
          },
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
        "close": 4.929,
        "prevClose": 4.937,
        "change": -0.008,
        "changePct": -0.16,
        "asOf": "2026-12-10",
        "prevAsOf": "2026-12-09",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-10",
          "close": 4.929,
          "prevDate": "2026-12-09",
          "prevClose": 4.937,
          "change": -0.008,
          "changePct": -0.16,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-10",
          "close": 4.929,
          "prevDate": "2026-12-09",
          "prevClose": 4.937,
          "change": -0.008,
          "changePct": -0.16,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.929,
        "series": [
          {
            "date": "2026-12-03",
            "close": 5.076
          },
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
        "close": 5.303,
        "prevClose": 5.312,
        "change": -0.009,
        "changePct": -0.17,
        "asOf": "2026-12-10",
        "prevAsOf": "2026-12-09",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-10",
          "close": 5.303,
          "prevDate": "2026-12-09",
          "prevClose": 5.312,
          "change": -0.009,
          "changePct": -0.17,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-10",
          "close": 5.303,
          "prevDate": "2026-12-09",
          "prevClose": 5.312,
          "change": -0.009,
          "changePct": -0.17,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.303,
        "series": [
          {
            "date": "2026-12-03",
            "close": 5.418
          },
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
        "close": 4.775,
        "prevClose": 4.778,
        "change": -0.003,
        "changePct": -0.06,
        "asOf": "2026-12-10",
        "prevAsOf": "2026-12-09",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-10",
          "close": 4.775,
          "prevDate": "2026-12-09",
          "prevClose": 4.778,
          "change": -0.003,
          "changePct": -0.06,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-10",
          "close": 4.775,
          "prevDate": "2026-12-09",
          "prevClose": 4.778,
          "change": -0.003,
          "changePct": -0.06,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.775,
        "series": [
          {
            "date": "2026-12-03",
            "close": 4.923
          },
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
        "close": 104.65,
        "prevClose": 104.74,
        "change": -0.09,
        "changePct": -0.09,
        "asOf": "2026-12-09",
        "prevAsOf": "2026-12-08",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-10",
          "close": 105.697,
          "prevDate": "2026-12-09",
          "prevClose": 104.65,
          "change": 1.047,
          "changePct": 1,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-09",
          "close": 104.65,
          "prevDate": "2026-12-08",
          "prevClose": 104.74,
          "change": -0.09,
          "changePct": -0.09,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 105.697,
        "series": [
          {
            "date": "2026-12-03",
            "close": 105.04
          },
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
            "close": 105.697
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
        "close": 82.01,
        "prevClose": 82.29,
        "change": -0.28,
        "changePct": -0.34,
        "asOf": "2026-12-09",
        "prevAsOf": "2026-12-08",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-10",
          "close": 81.23,
          "prevDate": "2026-12-09",
          "prevClose": 82.01,
          "change": -0.78,
          "changePct": -0.95,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-09",
          "close": 82.01,
          "prevDate": "2026-12-08",
          "prevClose": 82.29,
          "change": -0.28,
          "changePct": -0.34,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 81.23,
        "series": [
          {
            "date": "2026-12-03",
            "close": 84.36
          },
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
            "close": 81.23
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
        "close": 89.7,
        "prevClose": 90.75,
        "change": -1.05,
        "changePct": -1.16,
        "asOf": "2026-12-09",
        "prevAsOf": "2026-12-08",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-10",
          "close": 89.53,
          "prevDate": "2026-12-09",
          "prevClose": 89.7,
          "change": -0.17,
          "changePct": -0.19,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-09",
          "close": 89.7,
          "prevDate": "2026-12-08",
          "prevClose": 90.75,
          "change": -1.05,
          "changePct": -1.16,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 89.53,
        "series": [
          {
            "date": "2026-12-03",
            "close": 92.94
          },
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
            "close": 89.53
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
        "close": 3801.8,
        "prevClose": 3797.1001,
        "change": 4.6999,
        "changePct": 0.12,
        "asOf": "2026-12-09",
        "prevAsOf": "2026-12-08",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-10",
          "close": 3703.6001,
          "prevDate": "2026-12-09",
          "prevClose": 3801.8,
          "change": -98.1999,
          "changePct": -2.58,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-09",
          "close": 3801.8,
          "prevDate": "2026-12-08",
          "prevClose": 3797.1001,
          "change": 4.6999,
          "changePct": 0.12,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 3703.6,
        "series": [
          {
            "date": "2026-12-03",
            "close": 3770.8999
          },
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
            "close": 3703.6001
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
        "close": 160.734,
        "prevClose": 160.332,
        "change": 0.402,
        "changePct": 0.25,
        "asOf": "2026-12-09",
        "prevAsOf": "2026-12-08",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-10",
          "close": 161.58,
          "prevDate": "2026-12-09",
          "prevClose": 160.734,
          "change": 0.846,
          "changePct": 0.53,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-09",
          "close": 160.734,
          "prevDate": "2026-12-08",
          "prevClose": 160.332,
          "change": 0.402,
          "changePct": 0.25,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 161.58,
        "series": [
          {
            "date": "2026-12-03",
            "close": 160.578
          },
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
            "close": 161.58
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
        "close": 6.6743,
        "prevClose": 6.6661,
        "change": 0.0082,
        "changePct": 0.12,
        "asOf": "2026-12-09",
        "prevAsOf": "2026-12-08",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-10",
          "close": 6.6776,
          "prevDate": "2026-12-09",
          "prevClose": 6.6743,
          "change": 0.0033,
          "changePct": 0.05,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-09",
          "close": 6.6743,
          "prevDate": "2026-12-08",
          "prevClose": 6.6661,
          "change": 0.0082,
          "changePct": 0.12,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6.6776,
        "series": [
          {
            "date": "2026-12-03",
            "close": 6.6606
          },
          {
            "date": "2026-12-04",
            "close": 6.66
          },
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
            "close": 6.6776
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
        "close": 32.9607,
        "prevClose": 32.9648,
        "change": -0.0041,
        "changePct": -0.01,
        "asOf": "2026-12-09",
        "prevAsOf": "2026-12-08",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-10",
          "close": 33.038,
          "prevDate": "2026-12-09",
          "prevClose": 32.9607,
          "change": 0.0773,
          "changePct": 0.23,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-09",
          "close": 32.9607,
          "prevDate": "2026-12-08",
          "prevClose": 32.9648,
          "change": -0.0041,
          "changePct": -0.01,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 33.038,
        "series": [
          {
            "date": "2026-12-03",
            "close": 32.9627
          },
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
            "close": 33.038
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
        "close": 38633.2891,
        "prevClose": 38976.8086,
        "change": -343.5195,
        "changePct": -0.88,
        "asOf": "2026-12-09",
        "prevAsOf": "2026-12-08",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-09",
          "close": 38633.2891,
          "prevDate": "2026-12-08",
          "prevClose": 38976.8086,
          "change": -343.5195,
          "changePct": -0.88,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-09",
          "close": 38633.2891,
          "prevDate": "2026-12-08",
          "prevClose": 38976.8086,
          "change": -343.5195,
          "changePct": -0.88,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 38880.12,
        "series": [
          {
            "date": "2026-12-02",
            "close": 41252.0117
          },
          {
            "date": "2026-12-03",
            "close": 42043.0898
          },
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
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};

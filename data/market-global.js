/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-05T04:05:18.577Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 9362.4824,
        "prevClose": 10002.29,
        "change": -639.8076,
        "changePct": -6.4,
        "asOf": "2026-12-04",
        "prevAsOf": "2026-12-03",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-04",
          "close": 9362.4824,
          "prevDate": "2026-12-03",
          "prevClose": 10002.29,
          "change": -639.8076,
          "changePct": -6.4,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-04",
          "close": 9362.4824,
          "prevDate": "2026-12-03",
          "prevClose": 10002.29,
          "change": -639.8076,
          "changePct": -6.4,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 9362.482,
        "series": [
          {
            "date": "2026-11-27",
            "close": 9186.71
          },
          {
            "date": "2026-11-30",
            "close": 9438.71
          },
          {
            "date": "2026-12-01",
            "close": 9883.1904
          },
          {
            "date": "2026-12-02",
            "close": 9626.7998
          },
          {
            "date": "2026-12-03",
            "close": 10002.29
          },
          {
            "date": "2026-12-04",
            "close": 9362.4824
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
        "close": 21.67,
        "prevClose": 18.46,
        "change": 3.21,
        "changePct": 17.39,
        "asOf": "2026-12-04",
        "prevAsOf": "2026-12-03",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-04",
          "close": 21.67,
          "prevDate": "2026-12-03",
          "prevClose": 18.46,
          "change": 3.21,
          "changePct": 17.39,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-04",
          "close": 21.67,
          "prevDate": "2026-12-03",
          "prevClose": 18.46,
          "change": 3.21,
          "changePct": 17.39,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 21.67,
        "series": [
          {
            "date": "2026-11-27",
            "close": 23.81
          },
          {
            "date": "2026-11-30",
            "close": 21.96
          },
          {
            "date": "2026-12-01",
            "close": 19.26
          },
          {
            "date": "2026-12-02",
            "close": 18.38
          },
          {
            "date": "2026-12-03",
            "close": 18.46
          },
          {
            "date": "2026-12-04",
            "close": 21.67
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
        "close": 7297.0698,
        "prevClose": 7405.98,
        "change": -108.9102,
        "changePct": -1.47,
        "asOf": "2026-12-04",
        "prevAsOf": "2026-12-03",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-04",
          "close": 7297.0698,
          "prevDate": "2026-12-03",
          "prevClose": 7405.98,
          "change": -108.9102,
          "changePct": -1.47,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-04",
          "close": 7297.0698,
          "prevDate": "2026-12-03",
          "prevClose": 7405.98,
          "change": -108.9102,
          "changePct": -1.47,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 7297.07,
        "series": [
          {
            "date": "2026-11-27",
            "close": 7297.4902
          },
          {
            "date": "2026-11-30",
            "close": 7344.73
          },
          {
            "date": "2026-12-01",
            "close": 7404.2002
          },
          {
            "date": "2026-12-02",
            "close": 7401.2598
          },
          {
            "date": "2026-12-03",
            "close": 7405.98
          },
          {
            "date": "2026-12-04",
            "close": 7297.0698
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
        "close": 24186.7793,
        "prevClose": 24773.0195,
        "change": -586.2402,
        "changePct": -2.37,
        "asOf": "2026-12-04",
        "prevAsOf": "2026-12-03",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-04",
          "close": 24186.7793,
          "prevDate": "2026-12-03",
          "prevClose": 24773.0195,
          "change": -586.2402,
          "changePct": -2.37,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-04",
          "close": 24186.7793,
          "prevDate": "2026-12-03",
          "prevClose": 24773.0195,
          "change": -586.2402,
          "changePct": -2.37,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 24186.78,
        "series": [
          {
            "date": "2026-11-27",
            "close": 24129.5
          },
          {
            "date": "2026-11-30",
            "close": 24479.2109
          },
          {
            "date": "2026-12-01",
            "close": 24800.0508
          },
          {
            "date": "2026-12-02",
            "close": 24689.0098
          },
          {
            "date": "2026-12-03",
            "close": 24773.0195
          },
          {
            "date": "2026-12-04",
            "close": 24186.7793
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
        "close": 50760.7891,
        "prevClose": 51156.8711,
        "change": -396.082,
        "changePct": -0.77,
        "asOf": "2026-12-04",
        "prevAsOf": "2026-12-03",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-04",
          "close": 50760.7891,
          "prevDate": "2026-12-03",
          "prevClose": 51156.8711,
          "change": -396.082,
          "changePct": -0.77,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-04",
          "close": 50760.7891,
          "prevDate": "2026-12-03",
          "prevClose": 51156.8711,
          "change": -396.082,
          "changePct": -0.77,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 50760.79,
        "series": [
          {
            "date": "2026-11-27",
            "close": 50774.9414
          },
          {
            "date": "2026-11-30",
            "close": 50823.7305
          },
          {
            "date": "2026-12-01",
            "close": 50935.3281
          },
          {
            "date": "2026-12-02",
            "close": 51257.3203
          },
          {
            "date": "2026-12-03",
            "close": 51156.8711
          },
          {
            "date": "2026-12-04",
            "close": 50760.7891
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
        "close": 5.022,
        "prevClose": 5.076,
        "change": -0.054,
        "changePct": -1.06,
        "asOf": "2026-12-04",
        "prevAsOf": "2026-12-03",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-04",
          "close": 5.022,
          "prevDate": "2026-12-03",
          "prevClose": 5.076,
          "change": -0.054,
          "changePct": -1.06,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-04",
          "close": 5.022,
          "prevDate": "2026-12-03",
          "prevClose": 5.076,
          "change": -0.054,
          "changePct": -1.06,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.022,
        "series": [
          {
            "date": "2026-11-27",
            "close": 4.936
          },
          {
            "date": "2026-11-30",
            "close": 4.923
          },
          {
            "date": "2026-12-01",
            "close": 5.054
          },
          {
            "date": "2026-12-02",
            "close": 5.076
          },
          {
            "date": "2026-12-03",
            "close": 5.076
          },
          {
            "date": "2026-12-04",
            "close": 5.022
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
        "close": 5.378,
        "prevClose": 5.418,
        "change": -0.04,
        "changePct": -0.74,
        "asOf": "2026-12-04",
        "prevAsOf": "2026-12-03",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-04",
          "close": 5.378,
          "prevDate": "2026-12-03",
          "prevClose": 5.418,
          "change": -0.04,
          "changePct": -0.74,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-04",
          "close": 5.378,
          "prevDate": "2026-12-03",
          "prevClose": 5.418,
          "change": -0.04,
          "changePct": -0.74,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.378,
        "series": [
          {
            "date": "2026-11-27",
            "close": 5.325
          },
          {
            "date": "2026-11-30",
            "close": 5.301
          },
          {
            "date": "2026-12-01",
            "close": 5.415
          },
          {
            "date": "2026-12-02",
            "close": 5.425
          },
          {
            "date": "2026-12-03",
            "close": 5.418
          },
          {
            "date": "2026-12-04",
            "close": 5.378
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
        "close": 4.859,
        "prevClose": 4.923,
        "change": -0.064,
        "changePct": -1.3,
        "asOf": "2026-12-04",
        "prevAsOf": "2026-12-03",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-04",
          "close": 4.859,
          "prevDate": "2026-12-03",
          "prevClose": 4.923,
          "change": -0.064,
          "changePct": -1.3,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-04",
          "close": 4.859,
          "prevDate": "2026-12-03",
          "prevClose": 4.923,
          "change": -0.064,
          "changePct": -1.3,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.859,
        "series": [
          {
            "date": "2026-11-27",
            "close": 4.746
          },
          {
            "date": "2026-11-30",
            "close": 4.756
          },
          {
            "date": "2026-12-01",
            "close": 4.887
          },
          {
            "date": "2026-12-02",
            "close": 4.919
          },
          {
            "date": "2026-12-03",
            "close": 4.923
          },
          {
            "date": "2026-12-04",
            "close": 4.859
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
        "close": 105.04,
        "prevClose": 104.84,
        "change": 0.2,
        "changePct": 0.19,
        "asOf": "2026-12-03",
        "prevAsOf": "2026-12-02",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-04",
          "close": 104.945,
          "prevDate": "2026-12-03",
          "prevClose": 105.04,
          "change": -0.095,
          "changePct": -0.09,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-03",
          "close": 105.04,
          "prevDate": "2026-12-02",
          "prevClose": 104.84,
          "change": 0.2,
          "changePct": 0.19,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 104.945,
        "series": [
          {
            "date": "2026-11-27",
            "close": 104.01
          },
          {
            "date": "2026-11-30",
            "close": 104.39
          },
          {
            "date": "2026-12-01",
            "close": 104.72
          },
          {
            "date": "2026-12-02",
            "close": 104.84
          },
          {
            "date": "2026-12-03",
            "close": 105.04
          },
          {
            "date": "2026-12-04",
            "close": 104.945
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
        "close": 84.36,
        "prevClose": 86.99,
        "change": -2.63,
        "changePct": -3.02,
        "asOf": "2026-12-03",
        "prevAsOf": "2026-12-02",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-04",
          "close": 83.07,
          "prevDate": "2026-12-03",
          "prevClose": 84.36,
          "change": -1.29,
          "changePct": -1.53,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-03",
          "close": 84.36,
          "prevDate": "2026-12-02",
          "prevClose": 86.99,
          "change": -2.63,
          "changePct": -3.02,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 83.07,
        "series": [
          {
            "date": "2026-11-27",
            "close": 83.08
          },
          {
            "date": "2026-11-30",
            "close": 82.4
          },
          {
            "date": "2026-12-01",
            "close": 86.41
          },
          {
            "date": "2026-12-02",
            "close": 86.99
          },
          {
            "date": "2026-12-03",
            "close": 84.36
          },
          {
            "date": "2026-12-04",
            "close": 83.07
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
        "close": 92.94,
        "prevClose": 95.33,
        "change": -2.39,
        "changePct": -2.51,
        "asOf": "2026-12-03",
        "prevAsOf": "2026-12-02",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-04",
          "close": 91.63,
          "prevDate": "2026-12-03",
          "prevClose": 92.94,
          "change": -1.31,
          "changePct": -1.41,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-03",
          "close": 92.94,
          "prevDate": "2026-12-02",
          "prevClose": 95.33,
          "change": -2.39,
          "changePct": -2.51,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 91.63,
        "series": [
          {
            "date": "2026-11-27",
            "close": 95.44
          },
          {
            "date": "2026-11-30",
            "close": 95.66
          },
          {
            "date": "2026-12-01",
            "close": 94.79
          },
          {
            "date": "2026-12-02",
            "close": 95.33
          },
          {
            "date": "2026-12-03",
            "close": 92.94
          },
          {
            "date": "2026-12-04",
            "close": 91.63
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
        "close": 3770.8999,
        "prevClose": 3679.5,
        "change": 91.3999,
        "changePct": 2.48,
        "asOf": "2026-12-03",
        "prevAsOf": "2026-12-02",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-04",
          "close": 3820.1001,
          "prevDate": "2026-12-03",
          "prevClose": 3770.8999,
          "change": 49.2002,
          "changePct": 1.3,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-03",
          "close": 3770.8999,
          "prevDate": "2026-12-02",
          "prevClose": 3679.5,
          "change": 91.3999,
          "changePct": 2.48,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 3820.1,
        "series": [
          {
            "date": "2026-11-27",
            "close": 3639.6001
          },
          {
            "date": "2026-11-30",
            "close": 3665.8
          },
          {
            "date": "2026-12-01",
            "close": 3627.7
          },
          {
            "date": "2026-12-02",
            "close": 3679.5
          },
          {
            "date": "2026-12-03",
            "close": 3770.8999
          },
          {
            "date": "2026-12-04",
            "close": 3820.1001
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
        "close": 160.578,
        "prevClose": 160.71,
        "change": -0.132,
        "changePct": -0.08,
        "asOf": "2026-12-03",
        "prevAsOf": "2026-12-02",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-04",
          "close": 160.935,
          "prevDate": "2026-12-03",
          "prevClose": 160.578,
          "change": 0.357,
          "changePct": 0.22,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-03",
          "close": 160.578,
          "prevDate": "2026-12-02",
          "prevClose": 160.71,
          "change": -0.132,
          "changePct": -0.08,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 160.706,
        "series": [
          {
            "date": "2026-11-27",
            "close": 159.281
          },
          {
            "date": "2026-11-30",
            "close": 159.561
          },
          {
            "date": "2026-12-01",
            "close": 159.611
          },
          {
            "date": "2026-12-02",
            "close": 160.71
          },
          {
            "date": "2026-12-03",
            "close": 160.578
          },
          {
            "date": "2026-12-04",
            "close": 160.935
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
        "close": 6.66,
        "prevClose": 6.6606,
        "change": -0.0006,
        "changePct": -0.01,
        "asOf": "2026-12-04",
        "prevAsOf": "2026-12-03",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-05",
          "close": 6.6693,
          "prevDate": "2026-12-04",
          "prevClose": 6.66,
          "change": 0.0093,
          "changePct": 0.14,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-04",
          "close": 6.66,
          "prevDate": "2026-12-03",
          "prevClose": 6.6606,
          "change": -0.0006,
          "changePct": -0.01,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6.6693,
        "series": [
          {
            "date": "2026-11-30",
            "close": 6.664
          },
          {
            "date": "2026-12-01",
            "close": 6.664
          },
          {
            "date": "2026-12-02",
            "close": 6.6633
          },
          {
            "date": "2026-12-03",
            "close": 6.6606
          },
          {
            "date": "2026-12-04",
            "close": 6.66
          },
          {
            "date": "2026-12-05",
            "close": 6.6693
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
        "close": 32.9627,
        "prevClose": 32.901,
        "change": 0.0617,
        "changePct": 0.19,
        "asOf": "2026-12-03",
        "prevAsOf": "2026-12-02",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-04",
          "close": 32.918,
          "prevDate": "2026-12-03",
          "prevClose": 32.9627,
          "change": -0.0447,
          "changePct": -0.14,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-03",
          "close": 32.9627,
          "prevDate": "2026-12-02",
          "prevClose": 32.901,
          "change": 0.0617,
          "changePct": 0.19,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 33.039,
        "series": [
          {
            "date": "2026-11-27",
            "close": 32.9179
          },
          {
            "date": "2026-11-30",
            "close": 32.9871
          },
          {
            "date": "2026-12-01",
            "close": 32.8729
          },
          {
            "date": "2026-12-02",
            "close": 32.901
          },
          {
            "date": "2026-12-03",
            "close": 32.9627
          },
          {
            "date": "2026-12-04",
            "close": 32.918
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
        "close": 40963.4609,
        "prevClose": 42043.0898,
        "change": -1079.6289,
        "changePct": -2.57,
        "asOf": "2026-12-04",
        "prevAsOf": "2026-12-03",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-04",
          "close": 40963.4609,
          "prevDate": "2026-12-03",
          "prevClose": 42043.0898,
          "change": -1079.6289,
          "changePct": -2.57,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-04",
          "close": 40963.4609,
          "prevDate": "2026-12-03",
          "prevClose": 42043.0898,
          "change": -1079.6289,
          "changePct": -2.57,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 40963.46,
        "series": [
          {
            "date": "2026-11-27",
            "close": 39308.0781
          },
          {
            "date": "2026-11-30",
            "close": 41119.5508
          },
          {
            "date": "2026-12-01",
            "close": 41540.0391
          },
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
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};

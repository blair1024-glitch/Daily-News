/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-07T23:40:56.000Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 8991.8457,
        "prevClose": 9362.4805,
        "change": -370.6348,
        "changePct": -3.96,
        "asOf": "2026-12-07",
        "prevAsOf": "2026-12-04",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-07",
          "close": 8991.8457,
          "prevDate": "2026-12-04",
          "prevClose": 9362.4805,
          "change": -370.6348,
          "changePct": -3.96,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-07",
          "close": 8991.8457,
          "prevDate": "2026-12-04",
          "prevClose": 9362.4805,
          "change": -370.6348,
          "changePct": -3.96,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 8991.846,
        "series": [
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
            "close": 9362.4805
          },
          {
            "date": "2026-12-07",
            "close": 8991.8457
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
        "close": 23.26,
        "prevClose": 21.67,
        "change": 1.59,
        "changePct": 7.34,
        "asOf": "2026-12-07",
        "prevAsOf": "2026-12-04",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-07",
          "close": 23.26,
          "prevDate": "2026-12-04",
          "prevClose": 21.67,
          "change": 1.59,
          "changePct": 7.34,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-07",
          "close": 23.26,
          "prevDate": "2026-12-04",
          "prevClose": 21.67,
          "change": 1.59,
          "changePct": 7.34,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 23.26,
        "series": [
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
          },
          {
            "date": "2026-12-07",
            "close": 23.26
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
        "close": 7222.54,
        "prevClose": 7297.0698,
        "change": -74.5298,
        "changePct": -1.02,
        "asOf": "2026-12-07",
        "prevAsOf": "2026-12-04",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-07",
          "close": 7222.54,
          "prevDate": "2026-12-04",
          "prevClose": 7297.0698,
          "change": -74.5298,
          "changePct": -1.02,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-07",
          "close": 7222.54,
          "prevDate": "2026-12-04",
          "prevClose": 7297.0698,
          "change": -74.5298,
          "changePct": -1.02,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 7222.54,
        "series": [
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
          },
          {
            "date": "2026-12-07",
            "close": 7222.54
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
        "close": 23826.0352,
        "prevClose": 24186.7793,
        "change": -360.7441,
        "changePct": -1.49,
        "asOf": "2026-12-07",
        "prevAsOf": "2026-12-04",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-07",
          "close": 23826.0352,
          "prevDate": "2026-12-04",
          "prevClose": 24186.7793,
          "change": -360.7441,
          "changePct": -1.49,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-07",
          "close": 23826.0352,
          "prevDate": "2026-12-04",
          "prevClose": 24186.7793,
          "change": -360.7441,
          "changePct": -1.49,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 23826.035,
        "series": [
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
          },
          {
            "date": "2026-12-07",
            "close": 23826.0352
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
        "close": 50420.6094,
        "prevClose": 50760.7891,
        "change": -340.1797,
        "changePct": -0.67,
        "asOf": "2026-12-07",
        "prevAsOf": "2026-12-04",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-07",
          "close": 50420.6094,
          "prevDate": "2026-12-04",
          "prevClose": 50760.7891,
          "change": -340.1797,
          "changePct": -0.67,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-07",
          "close": 50420.6094,
          "prevDate": "2026-12-04",
          "prevClose": 50760.7891,
          "change": -340.1797,
          "changePct": -0.67,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 50420.61,
        "series": [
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
          },
          {
            "date": "2026-12-07",
            "close": 50420.6094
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
        "close": 5.004,
        "prevClose": 5.022,
        "change": -0.018,
        "changePct": -0.36,
        "asOf": "2026-12-07",
        "prevAsOf": "2026-12-04",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-07",
          "close": 5.004,
          "prevDate": "2026-12-04",
          "prevClose": 5.022,
          "change": -0.018,
          "changePct": -0.36,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-07",
          "close": 5.004,
          "prevDate": "2026-12-04",
          "prevClose": 5.022,
          "change": -0.018,
          "changePct": -0.36,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 5.004,
        "series": [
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
          },
          {
            "date": "2026-12-07",
            "close": 5.004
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
        "close": 5.366,
        "prevClose": 5.378,
        "change": -0.012,
        "changePct": -0.22,
        "asOf": "2026-12-07",
        "prevAsOf": "2026-12-04",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-07",
          "close": 5.366,
          "prevDate": "2026-12-04",
          "prevClose": 5.378,
          "change": -0.012,
          "changePct": -0.22,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-07",
          "close": 5.366,
          "prevDate": "2026-12-04",
          "prevClose": 5.378,
          "change": -0.012,
          "changePct": -0.22,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 5.366,
        "series": [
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
          },
          {
            "date": "2026-12-07",
            "close": 5.366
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
        "close": 4.837,
        "prevClose": 4.859,
        "change": -0.022,
        "changePct": -0.45,
        "asOf": "2026-12-07",
        "prevAsOf": "2026-12-04",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-07",
          "close": 4.837,
          "prevDate": "2026-12-04",
          "prevClose": 4.859,
          "change": -0.022,
          "changePct": -0.45,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-07",
          "close": 4.837,
          "prevDate": "2026-12-04",
          "prevClose": 4.859,
          "change": -0.022,
          "changePct": -0.45,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 4.837,
        "series": [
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
          },
          {
            "date": "2026-12-07",
            "close": 4.837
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
        "close": 104.9,
        "prevClose": 105.04,
        "change": -0.14,
        "changePct": -0.13,
        "asOf": "2026-12-04",
        "prevAsOf": "2026-12-03",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-07",
          "close": 104.675,
          "prevDate": "2026-12-04",
          "prevClose": 104.9,
          "change": -0.225,
          "changePct": -0.21,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-04",
          "close": 104.9,
          "prevDate": "2026-12-03",
          "prevClose": 105.04,
          "change": -0.14,
          "changePct": -0.13,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 104.675,
        "series": [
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
            "close": 104.9
          },
          {
            "date": "2026-12-07",
            "close": 104.675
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
        "close": 83.15,
        "prevClose": 84.36,
        "change": -1.21,
        "changePct": -1.43,
        "asOf": "2026-12-04",
        "prevAsOf": "2026-12-03",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-07",
          "close": 81.2,
          "prevDate": "2026-12-04",
          "prevClose": 83.15,
          "change": -1.95,
          "changePct": -2.35,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-04",
          "close": 83.15,
          "prevDate": "2026-12-03",
          "prevClose": 84.36,
          "change": -1.21,
          "changePct": -1.43,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 81.2,
        "series": [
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
            "close": 83.15
          },
          {
            "date": "2026-12-07",
            "close": 81.2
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
        "close": 91.63,
        "prevClose": 92.94,
        "change": -1.31,
        "changePct": -1.41,
        "asOf": "2026-12-04",
        "prevAsOf": "2026-12-03",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-07",
          "close": 89.44,
          "prevDate": "2026-12-04",
          "prevClose": 91.63,
          "change": -2.19,
          "changePct": -2.39,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-04",
          "close": 91.63,
          "prevDate": "2026-12-03",
          "prevClose": 92.94,
          "change": -1.31,
          "changePct": -1.41,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 89.44,
        "series": [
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
          },
          {
            "date": "2026-12-07",
            "close": 89.44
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
        "close": 3783.3,
        "prevClose": 3770.8999,
        "change": 12.4001,
        "changePct": 0.33,
        "asOf": "2026-12-04",
        "prevAsOf": "2026-12-03",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-07",
          "close": 3820.1001,
          "prevDate": "2026-12-04",
          "prevClose": 3783.3,
          "change": 36.8001,
          "changePct": 0.97,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-04",
          "close": 3783.3,
          "prevDate": "2026-12-03",
          "prevClose": 3770.8999,
          "change": 12.4001,
          "changePct": 0.33,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 3820.1,
        "series": [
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
            "close": 3783.3
          },
          {
            "date": "2026-12-07",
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
        "close": 160.935,
        "prevClose": 160.578,
        "change": 0.357,
        "changePct": 0.22,
        "asOf": "2026-12-04",
        "prevAsOf": "2026-12-03",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-07",
          "close": 160.327,
          "prevDate": "2026-12-04",
          "prevClose": 160.935,
          "change": -0.608,
          "changePct": -0.38,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-04",
          "close": 160.935,
          "prevDate": "2026-12-03",
          "prevClose": 160.578,
          "change": 0.357,
          "changePct": 0.22,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 160.327,
        "series": [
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
          },
          {
            "date": "2026-12-07",
            "close": 160.327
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
          "date": "2026-12-07",
          "close": 6.6656,
          "prevDate": "2026-12-04",
          "prevClose": 6.66,
          "change": 0.0056,
          "changePct": 0.08,
          "gapDays": 3,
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
        "quotePrice": 6.6656,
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
            "date": "2026-12-07",
            "close": 6.6656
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
        "close": 32.918,
        "prevClose": 32.9627,
        "change": -0.0447,
        "changePct": -0.14,
        "asOf": "2026-12-04",
        "prevAsOf": "2026-12-03",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-07",
          "close": 32.964,
          "prevDate": "2026-12-04",
          "prevClose": 32.918,
          "change": 0.046,
          "changePct": 0.14,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-04",
          "close": 32.918,
          "prevDate": "2026-12-03",
          "prevClose": 32.9627,
          "change": -0.0447,
          "changePct": -0.14,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 32.964,
        "series": [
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
          },
          {
            "date": "2026-12-07",
            "close": 32.964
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
        "quotePrice": 38886.28,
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

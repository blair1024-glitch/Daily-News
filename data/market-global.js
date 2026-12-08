/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-08T08:02:29.078Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 8991.8496,
        "prevClose": 9362.4805,
        "change": -370.6309,
        "changePct": -3.96,
        "asOf": "2026-12-07",
        "prevAsOf": "2026-12-04",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-07",
          "close": 8991.8496,
          "prevDate": "2026-12-04",
          "prevClose": 9362.4805,
          "change": -370.6309,
          "changePct": -3.96,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-07",
          "close": 8991.8496,
          "prevDate": "2026-12-04",
          "prevClose": 9362.4805,
          "change": -370.6309,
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
            "close": 8991.8496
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
        "close": 23826.0391,
        "prevClose": 24186.7793,
        "change": -360.7402,
        "changePct": -1.49,
        "asOf": "2026-12-07",
        "prevAsOf": "2026-12-04",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-07",
          "close": 23826.0391,
          "prevDate": "2026-12-04",
          "prevClose": 24186.7793,
          "change": -360.7402,
          "changePct": -1.49,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-07",
          "close": 23826.0391,
          "prevDate": "2026-12-04",
          "prevClose": 24186.7793,
          "change": -360.7402,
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
            "close": 23826.0391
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
        "close": 104.64,
        "prevClose": 104.9,
        "change": -0.26,
        "changePct": -0.25,
        "asOf": "2026-12-07",
        "prevAsOf": "2026-12-04",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-08",
          "close": 104.701,
          "prevDate": "2026-12-07",
          "prevClose": 104.64,
          "change": 0.061,
          "changePct": 0.06,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-07",
          "close": 104.64,
          "prevDate": "2026-12-04",
          "prevClose": 104.9,
          "change": -0.26,
          "changePct": -0.25,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 104.701,
        "series": [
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
            "close": 104.64
          },
          {
            "date": "2026-12-08",
            "close": 104.701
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
        "close": 81.59,
        "prevClose": 83.15,
        "change": -1.56,
        "changePct": -1.88,
        "asOf": "2026-12-07",
        "prevAsOf": "2026-12-04",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-08",
          "close": 82.08,
          "prevDate": "2026-12-07",
          "prevClose": 81.59,
          "change": 0.49,
          "changePct": 0.6,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-07",
          "close": 81.59,
          "prevDate": "2026-12-04",
          "prevClose": 83.15,
          "change": -1.56,
          "changePct": -1.88,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 82.08,
        "series": [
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
            "close": 81.59
          },
          {
            "date": "2026-12-08",
            "close": 82.08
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
        "close": 89.89,
        "prevClose": 91.63,
        "change": -1.74,
        "changePct": -1.9,
        "asOf": "2026-12-07",
        "prevAsOf": "2026-12-04",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-08",
          "close": 90.39,
          "prevDate": "2026-12-07",
          "prevClose": 89.89,
          "change": 0.5,
          "changePct": 0.56,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-07",
          "close": 89.89,
          "prevDate": "2026-12-04",
          "prevClose": 91.63,
          "change": -1.74,
          "changePct": -1.9,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 90.39,
        "series": [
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
            "close": 89.89
          },
          {
            "date": "2026-12-08",
            "close": 90.39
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
        "close": 3784.8,
        "prevClose": 3783.3,
        "change": 1.5,
        "changePct": 0.04,
        "asOf": "2026-12-07",
        "prevAsOf": "2026-12-04",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-08",
          "close": 3802.3999,
          "prevDate": "2026-12-07",
          "prevClose": 3784.8,
          "change": 17.5999,
          "changePct": 0.47,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-07",
          "close": 3784.8,
          "prevDate": "2026-12-04",
          "prevClose": 3783.3,
          "change": 1.5,
          "changePct": 0.04,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 3802.4,
        "series": [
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
            "close": 3784.8
          },
          {
            "date": "2026-12-08",
            "close": 3802.3999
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
        "close": 160.74,
        "prevClose": 160.935,
        "change": -0.195,
        "changePct": -0.12,
        "asOf": "2026-12-07",
        "prevAsOf": "2026-12-04",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-08",
          "close": 160.508,
          "prevDate": "2026-12-07",
          "prevClose": 160.74,
          "change": -0.232,
          "changePct": -0.14,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-07",
          "close": 160.74,
          "prevDate": "2026-12-04",
          "prevClose": 160.935,
          "change": -0.195,
          "changePct": -0.12,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 160.508,
        "series": [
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
            "close": 160.74
          },
          {
            "date": "2026-12-08",
            "close": 160.508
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
        "close": 6.6701,
        "prevClose": 6.66,
        "change": 0.0101,
        "changePct": 0.15,
        "asOf": "2026-12-07",
        "prevAsOf": "2026-12-04",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-08",
          "close": 6.672,
          "prevDate": "2026-12-07",
          "prevClose": 6.6701,
          "change": 0.0019,
          "changePct": 0.03,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-07",
          "close": 6.6701,
          "prevDate": "2026-12-04",
          "prevClose": 6.66,
          "change": 0.0101,
          "changePct": 0.15,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 6.672,
        "series": [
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
            "close": 6.6701
          },
          {
            "date": "2026-12-08",
            "close": 6.672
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
        "close": 33.0398,
        "prevClose": 32.918,
        "change": 0.1218,
        "changePct": 0.37,
        "asOf": "2026-12-07",
        "prevAsOf": "2026-12-04",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-08",
          "close": 32.966,
          "prevDate": "2026-12-07",
          "prevClose": 33.0398,
          "change": -0.0738,
          "changePct": -0.22,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-07",
          "close": 33.0398,
          "prevDate": "2026-12-04",
          "prevClose": 32.918,
          "change": 0.1218,
          "changePct": 0.37,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 32.966,
        "series": [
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
            "close": 33.0398
          },
          {
            "date": "2026-12-08",
            "close": 32.966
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
        "close": 38976.8086,
        "prevClose": 38886.2813,
        "change": 90.5273,
        "changePct": 0.23,
        "asOf": "2026-12-08",
        "prevAsOf": "2026-12-07",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-08",
          "close": 38976.8086,
          "prevDate": "2026-12-07",
          "prevClose": 38886.2813,
          "change": 90.5273,
          "changePct": 0.23,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-08",
          "close": 38976.8086,
          "prevDate": "2026-12-07",
          "prevClose": 38886.2813,
          "change": 90.5273,
          "changePct": 0.23,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 38976.81,
        "series": [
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
          },
          {
            "date": "2026-12-07",
            "close": 38886.2813
          },
          {
            "date": "2026-12-08",
            "close": 38976.8086
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};

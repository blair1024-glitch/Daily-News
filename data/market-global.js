/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-04T11:26:48.825Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 10002.29,
        "prevClose": 9626.7998,
        "change": 375.4902,
        "changePct": 3.9,
        "asOf": "2026-12-03",
        "prevAsOf": "2026-12-02",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-03",
          "close": 10002.29,
          "prevDate": "2026-12-02",
          "prevClose": 9626.7998,
          "change": 375.4902,
          "changePct": 3.9,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-03",
          "close": 10002.29,
          "prevDate": "2026-12-02",
          "prevClose": 9626.7998,
          "change": 375.4902,
          "changePct": 3.9,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 10002.294,
        "series": [
          {
            "date": "2026-11-25",
            "close": 8774.8604
          },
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
        "close": 18.46,
        "prevClose": 18.38,
        "change": 0.08,
        "changePct": 0.44,
        "asOf": "2026-12-03",
        "prevAsOf": "2026-12-02",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-04",
          "close": 20.26,
          "prevDate": "2026-12-03",
          "prevClose": 18.46,
          "change": 1.8,
          "changePct": 9.75,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-03",
          "close": 18.46,
          "prevDate": "2026-12-02",
          "prevClose": 18.38,
          "change": 0.08,
          "changePct": 0.44,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 20.26,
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
            "close": 20.26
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
        "close": 7405.98,
        "prevClose": 7401.2598,
        "change": 4.7202,
        "changePct": 0.06,
        "asOf": "2026-12-03",
        "prevAsOf": "2026-12-02",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-03",
          "close": 7405.98,
          "prevDate": "2026-12-02",
          "prevClose": 7401.2598,
          "change": 4.7202,
          "changePct": 0.06,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-03",
          "close": 7405.98,
          "prevDate": "2026-12-02",
          "prevClose": 7401.2598,
          "change": 4.7202,
          "changePct": 0.06,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 7405.98,
        "series": [
          {
            "date": "2026-11-25",
            "close": 7182.7798
          },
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
        "close": 24773.0195,
        "prevClose": 24689.0098,
        "change": 84.0097,
        "changePct": 0.34,
        "asOf": "2026-12-03",
        "prevAsOf": "2026-12-02",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-03",
          "close": 24773.0195,
          "prevDate": "2026-12-02",
          "prevClose": 24689.0098,
          "change": 84.0097,
          "changePct": 0.34,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-03",
          "close": 24773.0195,
          "prevDate": "2026-12-02",
          "prevClose": 24689.0098,
          "change": 84.0097,
          "changePct": 0.34,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 24773.02,
        "series": [
          {
            "date": "2026-11-25",
            "close": 23585.8008
          },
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
        "close": 51156.8711,
        "prevClose": 51257.3203,
        "change": -100.4492,
        "changePct": -0.2,
        "asOf": "2026-12-03",
        "prevAsOf": "2026-12-02",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-03",
          "close": 51156.8711,
          "prevDate": "2026-12-02",
          "prevClose": 51257.3203,
          "change": -100.4492,
          "changePct": -0.2,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-03",
          "close": 51156.8711,
          "prevDate": "2026-12-02",
          "prevClose": 51257.3203,
          "change": -100.4492,
          "changePct": -0.2,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 51156.87,
        "series": [
          {
            "date": "2026-11-25",
            "close": 50182.9492
          },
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
        "close": 5.076,
        "prevClose": 5.076,
        "change": 0,
        "changePct": 0,
        "asOf": "2026-12-03",
        "prevAsOf": "2026-12-02",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-03",
          "close": 5.076,
          "prevDate": "2026-12-02",
          "prevClose": 5.076,
          "change": 0,
          "changePct": 0,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-03",
          "close": 5.076,
          "prevDate": "2026-12-02",
          "prevClose": 5.076,
          "change": 0,
          "changePct": 0,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.0759997,
        "series": [
          {
            "date": "2026-11-25",
            "close": 4.848
          },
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
        "close": 5.418,
        "prevClose": 5.425,
        "change": -0.007,
        "changePct": -0.13,
        "asOf": "2026-12-03",
        "prevAsOf": "2026-12-02",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-03",
          "close": 5.418,
          "prevDate": "2026-12-02",
          "prevClose": 5.425,
          "change": -0.007,
          "changePct": -0.13,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-03",
          "close": 5.418,
          "prevDate": "2026-12-02",
          "prevClose": 5.425,
          "change": -0.007,
          "changePct": -0.13,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.418,
        "series": [
          {
            "date": "2026-11-25",
            "close": 5.235
          },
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
        "close": 4.923,
        "prevClose": 4.919,
        "change": 0.004,
        "changePct": 0.08,
        "asOf": "2026-12-03",
        "prevAsOf": "2026-12-02",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-03",
          "close": 4.923,
          "prevDate": "2026-12-02",
          "prevClose": 4.919,
          "change": 0.004,
          "changePct": 0.08,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-03",
          "close": 4.923,
          "prevDate": "2026-12-02",
          "prevClose": 4.919,
          "change": 0.004,
          "changePct": 0.08,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.923,
        "series": [
          {
            "date": "2026-11-25",
            "close": 4.66
          },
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
          "close": 105.266,
          "prevDate": "2026-12-03",
          "prevClose": 105.04,
          "change": 0.226,
          "changePct": 0.22,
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
        "quotePrice": 105.266,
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
            "close": 105.266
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
          "close": 82.74,
          "prevDate": "2026-12-03",
          "prevClose": 84.36,
          "change": -1.62,
          "changePct": -1.92,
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
        "quotePrice": 82.74,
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
            "close": 82.74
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
          "close": 91.05,
          "prevDate": "2026-12-03",
          "prevClose": 92.94,
          "change": -1.89,
          "changePct": -2.03,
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
        "quotePrice": 91.05,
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
            "close": 91.05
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
          "close": 3672.7,
          "prevDate": "2026-12-03",
          "prevClose": 3770.8999,
          "change": -98.1999,
          "changePct": -2.6,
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
        "quotePrice": 3672.7,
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
            "close": 3672.7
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
          "close": 161.098,
          "prevDate": "2026-12-03",
          "prevClose": 160.578,
          "change": 0.52,
          "changePct": 0.32,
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
        "quotePrice": 161.098,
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
            "close": 161.098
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
        "close": 6.6606,
        "prevClose": 6.6633,
        "change": -0.0027,
        "changePct": -0.04,
        "asOf": "2026-12-03",
        "prevAsOf": "2026-12-02",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-04",
          "close": 6.6581,
          "prevDate": "2026-12-03",
          "prevClose": 6.6606,
          "change": -0.0025,
          "changePct": -0.04,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-03",
          "close": 6.6606,
          "prevDate": "2026-12-02",
          "prevClose": 6.6633,
          "change": -0.0027,
          "changePct": -0.04,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6.6581,
        "series": [
          {
            "date": "2026-11-27",
            "close": 6.664
          },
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
            "close": 6.6581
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
          "close": 33.024,
          "prevDate": "2026-12-03",
          "prevClose": 32.9627,
          "change": 0.0613,
          "changePct": 0.19,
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
        "quotePrice": 33.024,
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
            "close": 33.024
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

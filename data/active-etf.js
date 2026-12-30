/**
 * active-etf.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-active-etf.mjs
 *
 * 台股主動式ETF每日持股明細與增減比對。資料來源是 MoneyDJ 第三方頁面
 *（非投信官網或證交所原始揭露），dashboard 引用時請標明來源與日期。
 * ok:false 代表該代號當次抓不到（可能代號不存在、已下市或頁面改版）。
 */
window.ACTIVE_ETF = {
  "fetchedAt": "2026-12-30T23:36:01.909Z",
  "date": "20261231",
  "source": "MoneyDJ理財網 ETF持股狀況頁（第三方資料，非投信/證交所官方原始揭露，逐檔以 fund.source 列出網址）",
  "okCount": 16,
  "totalCount": 16,
  "funds": {
    "00403A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動統一升級50",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00403a.tw",
      "fetchedDate": "20261231",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 17.87,
          "shares": 9000000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 7.4,
          "shares": 2180000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 6.68,
          "shares": 3000000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 6.1,
          "shares": 1200000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 5.29,
          "shares": 845000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 5.05,
          "shares": 1620000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 4.39,
          "shares": 7620000
        },
        {
          "code": "6669",
          "name": "緯穎",
          "exchange": "TW",
          "weightPct": 3.87,
          "shares": 2570956
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.12,
          "shares": 6650000
        },
        {
          "code": "2345",
          "name": "智邦",
          "exchange": "TW",
          "weightPct": 2.8,
          "shares": 1800000
        }
      ],
      "diff": {
        "prevAsOf": "20261230",
        "changes": [
          {
            "code": "2345",
            "name": "智邦",
            "action": "新增",
            "sharesChange": 1800000,
            "weightChange": 2.8
          },
          {
            "code": "6223",
            "name": "旺矽",
            "action": "剔除",
            "sharesChange": -1000000,
            "weightChange": -2.86
          }
        ]
      }
    },
    "00980A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動野村臺灣優選",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00980a.tw",
      "fetchedDate": "20261231",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 11.19,
          "shares": 753000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 6.73,
          "shares": 265000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 5.44,
          "shares": 233000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 3.84,
          "shares": 2900000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 3.65,
          "shares": 96000
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 3.59,
          "shares": 84000
        },
        {
          "code": "2317",
          "name": "鴻海",
          "exchange": "TW",
          "weightPct": 3.25,
          "shares": 2108000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 3.12,
          "shares": 725000
        },
        {
          "code": "2308",
          "name": "台達電",
          "exchange": "TW",
          "weightPct": 3.01,
          "shares": 404000
        },
        {
          "code": "6213",
          "name": "聯茂",
          "exchange": "TW",
          "weightPct": 2.86,
          "shares": 969000
        }
      ],
      "diff": {
        "prevAsOf": "20261230",
        "changes": []
      }
    },
    "00981A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動統一台股增長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00981a.tw",
      "fetchedDate": "20261231",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 17.86,
          "shares": 20216000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 7.67,
          "shares": 7732000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 7.24,
          "shares": 4793000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 6.88,
          "shares": 4959000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 6.09,
          "shares": 2689000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 5.73,
          "shares": 27417000
        },
        {
          "code": "2345",
          "name": "智邦",
          "exchange": "TW",
          "weightPct": 5.63,
          "shares": 8132000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 5.34,
          "shares": 20843000
        },
        {
          "code": "FITXN01",
          "name": "台指期貨 2027/01",
          "exchange": "TF",
          "weightPct": 4.88,
          "shares": 1533
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 3.59,
          "shares": 1288000
        }
      ],
      "diff": {
        "prevAsOf": "20261230",
        "changes": [
          {
            "code": "3443",
            "name": "創意",
            "action": "新增",
            "sharesChange": 1288000,
            "weightChange": 3.59
          },
          {
            "code": "2308",
            "name": "台達電",
            "action": "剔除",
            "sharesChange": -8106000,
            "weightChange": -3.62
          }
        ]
      }
    },
    "00982A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動群益台灣強棒",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00982a.tw",
      "fetchedDate": "20261231",
      "holdings": [
        {
          "code": "3105",
          "name": "穩懋",
          "exchange": "TW",
          "weightPct": 9.87,
          "shares": 6800000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 9.13,
          "shares": 957000
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 8.97,
          "shares": 1609000
        },
        {
          "code": "6139",
          "name": "亞翔",
          "exchange": "TW",
          "weightPct": 6.39,
          "shares": 4018000
        },
        {
          "code": "3491",
          "name": "昇達科",
          "exchange": "TW",
          "weightPct": 5.08,
          "shares": 1330000
        },
        {
          "code": "2316",
          "name": "楠梓電",
          "exchange": "TW",
          "weightPct": 3.84,
          "shares": 10499000
        },
        {
          "code": "5536",
          "name": "聖暉*",
          "exchange": "TW",
          "weightPct": 3.28,
          "shares": 1630000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 3.23,
          "shares": 369000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 2.94,
          "shares": 470000
        },
        {
          "code": "3008",
          "name": "大立光",
          "exchange": "TW",
          "weightPct": 2.91,
          "shares": 270000
        }
      ],
      "diff": {
        "prevAsOf": "20261230",
        "changes": [
          {
            "code": "2316",
            "name": "楠梓電",
            "action": "增持",
            "sharesChange": 50000,
            "weightChange": -0.26
          }
        ]
      }
    },
    "00984A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動安聯台灣高息",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00984a.tw",
      "fetchedDate": "20261231",
      "holdings": [
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 3.95,
          "shares": 50000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 3.48,
          "shares": 81000
        },
        {
          "code": "2603",
          "name": "長榮",
          "exchange": "TW",
          "weightPct": 3.11,
          "shares": 1001000
        },
        {
          "code": "2618",
          "name": "長榮航",
          "exchange": "TW",
          "weightPct": 2.9,
          "shares": 5287000
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 2.89,
          "shares": 115000
        },
        {
          "code": "6505",
          "name": "台塑化",
          "exchange": "TW",
          "weightPct": 2.83,
          "shares": 2983000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 2.56,
          "shares": 432000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 2.38,
          "shares": 1063000
        },
        {
          "code": "9933",
          "name": "中鼎",
          "exchange": "TW",
          "weightPct": 2.33,
          "shares": 3481000
        },
        {
          "code": "1326",
          "name": "台化",
          "exchange": "TW",
          "weightPct": 2.28,
          "shares": 3095000
        }
      ],
      "diff": {
        "prevAsOf": "20261230",
        "changes": []
      }
    },
    "00985A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動野村台灣50",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00985a.tw",
      "fetchedDate": "20261231",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 10.49,
          "shares": 1193000
        },
        {
          "code": "6531",
          "name": "愛普*",
          "exchange": "TW",
          "weightPct": 4.2,
          "shares": 2427000
        },
        {
          "code": "3189",
          "name": "景碩",
          "exchange": "TW",
          "weightPct": 3.79,
          "shares": 2368000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 3.28,
          "shares": 1285000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 3.26,
          "shares": 236000
        },
        {
          "code": "8046",
          "name": "南電",
          "exchange": "TW",
          "weightPct": 3.14,
          "shares": 1582000
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 3.06,
          "shares": 121000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3,
          "shares": 1444000
        },
        {
          "code": "2303",
          "name": "聯電",
          "exchange": "TW",
          "weightPct": 2.92,
          "shares": 8583000
        },
        {
          "code": "6285",
          "name": "啟碁",
          "exchange": "TW",
          "weightPct": 2.84,
          "shares": 2587000
        }
      ],
      "diff": {
        "prevAsOf": "20261230",
        "changes": [
          {
            "code": "3711",
            "name": "日月光投控",
            "action": "減持",
            "sharesChange": -445000,
            "weightChange": -0.95
          },
          {
            "code": "6285",
            "name": "啟碁",
            "action": "新增",
            "sharesChange": 2587000,
            "weightChange": 2.84
          },
          {
            "code": "3036",
            "name": "文曄",
            "action": "剔除",
            "sharesChange": -3618000,
            "weightChange": -3.17
          }
        ]
      }
    },
    "00987A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動台新優勢成長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00987a.tw",
      "fetchedDate": "20261231",
      "holdings": [
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 7.57,
          "shares": 38000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 7.4,
          "shares": 52000
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 6.85,
          "shares": 54000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 6.8,
          "shares": 17000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 5.86,
          "shares": 27000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 5.85,
          "shares": 18000
        },
        {
          "code": "9933",
          "name": "中鼎",
          "exchange": "TW",
          "weightPct": 5.04,
          "shares": 1488000
        },
        {
          "code": "3264",
          "name": "欣銓",
          "exchange": "TW",
          "weightPct": 4.61,
          "shares": 530000
        },
        {
          "code": "3491",
          "name": "昇達科",
          "exchange": "TW",
          "weightPct": 4.52,
          "shares": 52000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 4.27,
          "shares": 116000
        }
      ],
      "diff": {
        "prevAsOf": "20261230",
        "changes": []
      }
    },
    "00991A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動復華未來50",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00991a.tw",
      "fetchedDate": "20261231",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 16.67,
          "shares": 4000000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 9.49,
          "shares": 1450000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 8.91,
          "shares": 1250000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 8.42,
          "shares": 1800000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 7.01,
          "shares": 5800000
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 6.59,
          "shares": 550000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 5.58,
          "shares": 15000000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 5.12,
          "shares": 480000
        },
        {
          "code": "2345",
          "name": "智邦",
          "exchange": "TW",
          "weightPct": 4.74,
          "shares": 1450000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 4.73,
          "shares": 4800000
        }
      ],
      "diff": {
        "prevAsOf": "20261230",
        "changes": []
      }
    },
    "00992A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動群益科技創新",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00992a.tw",
      "fetchedDate": "20261231",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 7.19,
          "shares": 1246000
        },
        {
          "code": "2345",
          "name": "智邦",
          "exchange": "TW",
          "weightPct": 6.13,
          "shares": 1355000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 5.96,
          "shares": 921000
        },
        {
          "code": "8996",
          "name": "高力",
          "exchange": "TW",
          "weightPct": 5.85,
          "shares": 1743000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 5.59,
          "shares": 617000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 4.65,
          "shares": 471000
        },
        {
          "code": "3008",
          "name": "大立光",
          "exchange": "TW",
          "weightPct": 4.62,
          "shares": 414000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 4.58,
          "shares": 252000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 4.5,
          "shares": 2691000
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 4.01,
          "shares": 242000
        }
      ],
      "diff": {
        "prevAsOf": "20261230",
        "changes": []
      }
    },
    "00993A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動安聯台灣",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00993a.tw",
      "fetchedDate": "20261231",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 12.56,
          "shares": 405000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 7.35,
          "shares": 151000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 5.99,
          "shares": 113000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 5.57,
          "shares": 57000
        },
        {
          "code": "3105",
          "name": "穩懋",
          "exchange": "TW",
          "weightPct": 4.11,
          "shares": 509000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 3.86,
          "shares": 111000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 3.81,
          "shares": 48000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 3.54,
          "shares": 393000
        },
        {
          "code": "3529",
          "name": "力旺",
          "exchange": "TW",
          "weightPct": 3.52,
          "shares": 62000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.13,
          "shares": 427000
        }
      ],
      "diff": {
        "prevAsOf": "20261230",
        "changes": [
          {
            "code": "2383",
            "name": "台光電",
            "action": "減持",
            "sharesChange": -12000,
            "weightChange": -0.7
          },
          {
            "code": "2454",
            "name": "聯發科",
            "action": "增持",
            "sharesChange": 24000,
            "weightChange": 1.33
          },
          {
            "code": "3443",
            "name": "創意",
            "action": "增持",
            "sharesChange": 3000,
            "weightChange": 0.47
          },
          {
            "code": "3105",
            "name": "穩懋",
            "action": "減持",
            "sharesChange": -100000,
            "weightChange": -0.9
          },
          {
            "code": "3017",
            "name": "奇鋐",
            "action": "增持",
            "sharesChange": 13000,
            "weightChange": 0.35
          },
          {
            "code": "3653",
            "name": "健策",
            "action": "增持",
            "sharesChange": 2000,
            "weightChange": 0.19
          },
          {
            "code": "3037",
            "name": "欣興",
            "action": "減持",
            "sharesChange": -10000,
            "weightChange": 0.05
          },
          {
            "code": "3529",
            "name": "力旺",
            "action": "增持",
            "sharesChange": 4000,
            "weightChange": 0.22
          }
        ]
      }
    },
    "00994A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動第一金台股優",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00994a.tw",
      "fetchedDate": "20261231",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 16.76,
          "shares": 192000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 8.08,
          "shares": 54101
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 6.82,
          "shares": 30500
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 6.52,
          "shares": 66500
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 6.44,
          "shares": 254001
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 4.56,
          "shares": 16550
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 4.53,
          "shares": 33002
        },
        {
          "code": "2345",
          "name": "智邦",
          "exchange": "TW",
          "weightPct": 3.97,
          "shares": 58000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.43,
          "shares": 166002
        },
        {
          "code": "3044",
          "name": "健鼎",
          "exchange": "TW",
          "weightPct": 2.79,
          "shares": 139000
        }
      ],
      "diff": {
        "prevAsOf": "20261230",
        "changes": [
          {
            "code": "3044",
            "name": "健鼎",
            "action": "新增",
            "sharesChange": 139000,
            "weightChange": 2.79
          },
          {
            "code": "2308",
            "name": "台達電",
            "action": "剔除",
            "sharesChange": -63000,
            "weightChange": -2.77
          }
        ]
      }
    },
    "00995A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動中信台灣卓越",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00995a.tw",
      "fetchedDate": "20261231",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 9.37,
          "shares": 145000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 7.75,
          "shares": 70000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 5.81,
          "shares": 80000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 5.47,
          "shares": 33000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 5.18,
          "shares": 51000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 5.05,
          "shares": 330000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 3.67,
          "shares": 18000
        },
        {
          "code": "2308",
          "name": "台達電",
          "exchange": "TW",
          "weightPct": 3.15,
          "shares": 97000
        },
        {
          "code": "3008",
          "name": "大立光",
          "exchange": "TW",
          "weightPct": 3.13,
          "shares": 25000
        },
        {
          "code": "5274",
          "name": "信驊",
          "exchange": "TW",
          "weightPct": 2.84,
          "shares": 9800
        }
      ],
      "diff": {
        "prevAsOf": "20261230",
        "changes": []
      }
    },
    "00983A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動中信ARK創新",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00983a.tw",
      "fetchedDate": "20261231",
      "holdings": [
        {
          "code": "SPCX",
          "name": "SpaceX",
          "exchange": "US",
          "weightPct": 9.01,
          "shares": 13788
        },
        {
          "code": "TSLA",
          "name": "Tesla",
          "exchange": "US",
          "weightPct": 8.69,
          "shares": 5342
        },
        {
          "code": "SHOP",
          "name": "Shopify",
          "exchange": "US",
          "weightPct": 5.77,
          "shares": 7686
        },
        {
          "code": "AMZN",
          "name": "Amazon",
          "exchange": "US",
          "weightPct": 5.6,
          "shares": 4823
        },
        {
          "code": "META",
          "name": "Meta",
          "exchange": "US",
          "weightPct": 5.25,
          "shares": 1716
        },
        {
          "code": "AMD",
          "name": "AMD",
          "exchange": "US",
          "weightPct": 5.1,
          "shares": 2523
        },
        {
          "code": "PLTR",
          "name": "Palantir Technologies",
          "exchange": "US",
          "weightPct": 4.99,
          "shares": 5649
        },
        {
          "code": "TEM",
          "name": "Tempus",
          "exchange": "US",
          "weightPct": 4.51,
          "shares": 16411
        },
        {
          "code": "TSM",
          "name": "TSMC(ADR)",
          "exchange": "US",
          "weightPct": 4.31,
          "shares": 2974
        },
        {
          "code": "MSFT",
          "name": "Microsoft",
          "exchange": "US",
          "weightPct": 4.21,
          "shares": 2153
        }
      ],
      "diff": {
        "prevAsOf": "20261230",
        "changes": []
      }
    },
    "00986A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動台新龍頭成長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00986a.tw",
      "fetchedDate": "20261231",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 8.39,
          "shares": 18000
        },
        {
          "code": "GOOGL",
          "name": "Alphabet - Class A Common Stock",
          "exchange": "US",
          "weightPct": 6.16,
          "shares": 3000
        },
        {
          "code": "CRWD",
          "name": "CrowdStrike Holdings",
          "exchange": "US",
          "weightPct": 5.68,
          "shares": 3000
        },
        {
          "code": "AMZN",
          "name": "Amazon",
          "exchange": "US",
          "weightPct": 5.52,
          "shares": 2800
        },
        {
          "code": "AVGO",
          "name": "Broadcom",
          "exchange": "US",
          "weightPct": 5.15,
          "shares": 1800
        },
        {
          "code": "MSFT",
          "name": "Microsoft",
          "exchange": "US",
          "weightPct": 4.98,
          "shares": 1500
        },
        {
          "code": "AMD",
          "name": "AMD",
          "exchange": "US",
          "weightPct": 4.8,
          "shares": 1400
        },
        {
          "code": "LLY",
          "name": "Eli Lilly",
          "exchange": "US",
          "weightPct": 4.37,
          "shares": 450
        },
        {
          "code": "PLTR",
          "name": "Palantir Technologies",
          "exchange": "US",
          "weightPct": 3.45,
          "shares": 2300
        },
        {
          "code": "NET",
          "name": "Cloudflare",
          "exchange": "US",
          "weightPct": 3.43,
          "shares": 1200
        }
      ],
      "diff": {
        "prevAsOf": "20261230",
        "changes": []
      }
    },
    "00990A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動元大AI新經濟",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00990a.tw",
      "fetchedDate": "20261231",
      "holdings": [
        {
          "code": "ANT",
          "name": "Anthropic",
          "exchange": "US",
          "weightPct": 7.17,
          "shares": 387800
        },
        {
          "code": "META",
          "name": "Meta",
          "exchange": "US",
          "weightPct": 6.91,
          "shares": 77800
        },
        {
          "code": "PLTR",
          "name": "Palantir Technologies",
          "exchange": "US",
          "weightPct": 5.92,
          "shares": 230642
        },
        {
          "code": "PANW",
          "name": "Palo Alto",
          "exchange": "US",
          "weightPct": 5.9,
          "shares": 94440
        },
        {
          "code": "NET",
          "name": "Cloudflare",
          "exchange": "US",
          "weightPct": 5.86,
          "shares": 119820
        },
        {
          "code": "GOOGL",
          "name": "Alphabet - Class A Common Stock",
          "exchange": "US",
          "weightPct": 5.6,
          "shares": 159480
        },
        {
          "code": "APP",
          "name": "Applovin",
          "exchange": "US",
          "weightPct": 4.93,
          "shares": 81120
        },
        {
          "code": "CRWD",
          "name": "CrowdStrike Holdings",
          "exchange": "US",
          "weightPct": 4.76,
          "shares": 147063
        },
        {
          "code": "BE",
          "name": "Bloom Energy",
          "exchange": "US",
          "weightPct": 4.55,
          "shares": 177407
        },
        {
          "code": "AVGO",
          "name": "Broadcom",
          "exchange": "US",
          "weightPct": 4.15,
          "shares": 84680
        }
      ],
      "diff": {
        "prevAsOf": "20261230",
        "changes": []
      }
    },
    "00997A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動群益美國增長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00997a.tw",
      "fetchedDate": "20261231",
      "holdings": [
        {
          "code": "META",
          "name": "Meta",
          "exchange": "US",
          "weightPct": 5.7,
          "shares": 21757
        },
        {
          "code": "PLTR",
          "name": "Palantir Technologies",
          "exchange": "US",
          "weightPct": 5.7,
          "shares": 75335
        },
        {
          "code": "PANW",
          "name": "Palo Alto",
          "exchange": "US",
          "weightPct": 5.33,
          "shares": 28909
        },
        {
          "code": "AAPL",
          "name": "Apple",
          "exchange": "US",
          "weightPct": 5.21,
          "shares": 41772
        },
        {
          "code": "FTNT",
          "name": "Fortinet",
          "exchange": "US",
          "weightPct": 4.88,
          "shares": 64663
        },
        {
          "code": "CRWD",
          "name": "CrowdStrike Holdings",
          "exchange": "US",
          "weightPct": 4.32,
          "shares": 45209
        },
        {
          "code": "APP",
          "name": "Applovin",
          "exchange": "US",
          "weightPct": 3.6,
          "shares": 20061
        },
        {
          "code": "ANET",
          "name": "Arista Networks",
          "exchange": "US",
          "weightPct": 3.54,
          "shares": 41873
        },
        {
          "code": "MSFT",
          "name": "Microsoft",
          "exchange": "US",
          "weightPct": 3.34,
          "shares": 19946
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 3.1,
          "shares": 132000
        }
      ],
      "diff": {
        "prevAsOf": "20261230",
        "changes": []
      }
    }
  },
  "summaryTw": {
    "fundsWithDiff": 12,
    "totalActiveStocks": 16,
    "topBought": [
      {
        "code": "3443",
        "name": "創意",
        "fundsUp": 2,
        "fundsDown": 0,
        "totalSharesChange": 1291000
      },
      {
        "code": "6285",
        "name": "啟碁",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 2587000
      },
      {
        "code": "2345",
        "name": "智邦",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 1800000
      },
      {
        "code": "3044",
        "name": "健鼎",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 139000
      },
      {
        "code": "2316",
        "name": "楠梓電",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 50000
      },
      {
        "code": "2454",
        "name": "聯發科",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 24000
      },
      {
        "code": "3017",
        "name": "奇鋐",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 13000
      },
      {
        "code": "3529",
        "name": "力旺",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 4000
      },
      {
        "code": "3653",
        "name": "健策",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 2000
      }
    ],
    "topSold": [
      {
        "code": "2308",
        "name": "台達電",
        "fundsUp": 0,
        "fundsDown": 2,
        "totalSharesChange": -8169000
      },
      {
        "code": "3036",
        "name": "文曄",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -3618000
      },
      {
        "code": "6223",
        "name": "旺矽",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -1000000
      },
      {
        "code": "3711",
        "name": "日月光投控",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -445000
      },
      {
        "code": "3105",
        "name": "穩懋",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -100000
      },
      {
        "code": "2383",
        "name": "台光電",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -12000
      },
      {
        "code": "3037",
        "name": "欣興",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -10000
      }
    ],
    "concentrationPct": 38.89,
    "concentrationNote": "concentrationPct = 當天買賣異動最明顯的前5支個股，佔全部異動動作數的比例；數字越高代表主動式ETF的買賣行為越集中在少數股票"
  },
  "summaryOverseas": {
    "fundsWithDiff": 4,
    "totalActiveStocks": 0,
    "topBought": [],
    "topSold": [],
    "concentrationPct": null,
    "concentrationNote": "concentrationPct = 當天買賣異動最明顯的前5支個股，佔全部異動動作數的比例；數字越高代表主動式ETF的買賣行為越集中在少數股票"
  }
};

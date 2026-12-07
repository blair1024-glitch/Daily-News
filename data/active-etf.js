/**
 * active-etf.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-active-etf.mjs
 *
 * 台股主動式ETF每日持股明細與增減比對。資料來源是 MoneyDJ 第三方頁面
 *（非投信官網或證交所原始揭露），dashboard 引用時請標明來源與日期。
 * ok:false 代表該代號當次抓不到（可能代號不存在、已下市或頁面改版）。
 */
window.ACTIVE_ETF = {
  "fetchedAt": "2026-12-07T23:39:42.583Z",
  "date": "20261208",
  "source": "MoneyDJ理財網 ETF持股狀況頁（第三方資料，非投信/證交所官方原始揭露，逐檔以 fund.source 列出網址）",
  "okCount": 16,
  "totalCount": 16,
  "funds": {
    "00403A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動統一升級50",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00403a.tw",
      "fetchedDate": "20261208",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 16.27,
          "shares": 8850000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 6.85,
          "shares": 2140000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 6.25,
          "shares": 2830000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 5.05,
          "shares": 1460000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 4.46,
          "shares": 1130000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 4.45,
          "shares": 7300000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 4.44,
          "shares": 800000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 3.83,
          "shares": 1000000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 2.79,
          "shares": 6000000
        },
        {
          "code": "2327",
          "name": "國巨*",
          "exchange": "TW",
          "weightPct": 2.73,
          "shares": 8800000
        }
      ],
      "diff": {
        "prevAsOf": "20261205",
        "changes": [
          {
            "code": "2327",
            "name": "國巨*",
            "action": "新增",
            "sharesChange": 8800000,
            "weightChange": 2.73
          },
          {
            "code": "1303",
            "name": "南亞",
            "action": "剔除",
            "sharesChange": -15100000,
            "weightChange": -3.17
          }
        ]
      }
    },
    "00980A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動野村臺灣優選",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00980a.tw",
      "fetchedDate": "20261208",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 10.36,
          "shares": 753000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 6.35,
          "shares": 265000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 6.03,
          "shares": 233000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 4.42,
          "shares": 2900000
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 3.54,
          "shares": 84000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 3.31,
          "shares": 725000
        },
        {
          "code": "6213",
          "name": "聯茂",
          "exchange": "TW",
          "weightPct": 3.29,
          "shares": 969000
        },
        {
          "code": "2317",
          "name": "鴻海",
          "exchange": "TW",
          "weightPct": 2.9,
          "shares": 2108000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 2.83,
          "shares": 96000
        },
        {
          "code": "2308",
          "name": "台達電",
          "exchange": "TW",
          "weightPct": 2.81,
          "shares": 404000
        }
      ],
      "diff": {
        "prevAsOf": "20261205",
        "changes": [
          {
            "code": "2317",
            "name": "鴻海",
            "action": "新增",
            "sharesChange": 2108000,
            "weightChange": 2.9
          },
          {
            "code": "FITXN12",
            "name": "台灣證交所加權股價指數",
            "action": "剔除",
            "sharesChange": -60,
            "weightChange": -2.91
          }
        ]
      }
    },
    "00981A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動統一台股增長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00981a.tw",
      "fetchedDate": "20261208",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 16.48,
          "shares": 20216000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 9.33,
          "shares": 6576000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 8.33,
          "shares": 5432000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 7.57,
          "shares": 7732000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 5.66,
          "shares": 27417000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 5.64,
          "shares": 20843000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 4.78,
          "shares": 2813000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 4.62,
          "shares": 2639000
        },
        {
          "code": "FITXN12",
          "name": "台指期貨 2026/12",
          "exchange": "TF",
          "weightPct": 4.55,
          "shares": 1533
        },
        {
          "code": "2345",
          "name": "智邦",
          "exchange": "TW",
          "weightPct": 4.47,
          "shares": 8056000
        }
      ],
      "diff": {
        "prevAsOf": "20261205",
        "changes": []
      }
    },
    "00982A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動群益台灣強棒",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00982a.tw",
      "fetchedDate": "20261208",
      "holdings": [
        {
          "code": "3105",
          "name": "穩懋",
          "exchange": "TW",
          "weightPct": 9.45,
          "shares": 7059000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 9.07,
          "shares": 957000
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 8.76,
          "shares": 1609000
        },
        {
          "code": "6531",
          "name": "愛普*",
          "exchange": "TW",
          "weightPct": 5.95,
          "shares": 4637000
        },
        {
          "code": "6139",
          "name": "亞翔",
          "exchange": "TW",
          "weightPct": 5.71,
          "shares": 4018000
        },
        {
          "code": "3491",
          "name": "昇達科",
          "exchange": "TW",
          "weightPct": 4.98,
          "shares": 1330000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 3.78,
          "shares": 369000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 3.42,
          "shares": 301000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 3.07,
          "shares": 470000
        },
        {
          "code": "3008",
          "name": "大立光",
          "exchange": "TW",
          "weightPct": 2.82,
          "shares": 270000
        }
      ],
      "diff": {
        "prevAsOf": "20261205",
        "changes": []
      }
    },
    "00984A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動安聯台灣高息",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00984a.tw",
      "fetchedDate": "20261208",
      "holdings": [
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 3.69,
          "shares": 50000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 3.49,
          "shares": 82000
        },
        {
          "code": "2603",
          "name": "長榮",
          "exchange": "TW",
          "weightPct": 3.04,
          "shares": 1026000
        },
        {
          "code": "6505",
          "name": "台塑化",
          "exchange": "TW",
          "weightPct": 2.97,
          "shares": 3051000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 2.94,
          "shares": 1088000
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 2.81,
          "shares": 115000
        },
        {
          "code": "2618",
          "name": "長榮航",
          "exchange": "TW",
          "weightPct": 2.76,
          "shares": 5410000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 2.73,
          "shares": 442000
        },
        {
          "code": "9933",
          "name": "中鼎",
          "exchange": "TW",
          "weightPct": 2.42,
          "shares": 3566000
        },
        {
          "code": "1560",
          "name": "中砂",
          "exchange": "TW",
          "weightPct": 2.22,
          "shares": 272000
        }
      ],
      "diff": {
        "prevAsOf": "20261205",
        "changes": [
          {
            "code": "1560",
            "name": "中砂",
            "action": "新增",
            "sharesChange": 272000,
            "weightChange": 2.22
          },
          {
            "code": "1326",
            "name": "台化",
            "action": "剔除",
            "sharesChange": -3306000,
            "weightChange": -2.31
          }
        ]
      }
    },
    "00985A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動野村台灣50",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00985a.tw",
      "fetchedDate": "20261208",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 12.28,
          "shares": 1432000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 3.81,
          "shares": 236000
        },
        {
          "code": "2303",
          "name": "聯電",
          "exchange": "TW",
          "weightPct": 3.6,
          "shares": 10318000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.6,
          "shares": 1659000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 3.36,
          "shares": 1180000
        },
        {
          "code": "3036",
          "name": "文曄",
          "exchange": "TW",
          "weightPct": 3.12,
          "shares": 4791000
        },
        {
          "code": "6442",
          "name": "光聖",
          "exchange": "TW",
          "weightPct": 3.02,
          "shares": 749000
        },
        {
          "code": "6669",
          "name": "緯穎",
          "exchange": "TW",
          "weightPct": 2.74,
          "shares": 474036
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 2.71,
          "shares": 103000
        },
        {
          "code": "2327",
          "name": "國巨*",
          "exchange": "TW",
          "weightPct": 2.65,
          "shares": 1834000
        }
      ],
      "diff": {
        "prevAsOf": "20261205",
        "changes": [
          {
            "code": "6442",
            "name": "光聖",
            "action": "新增",
            "sharesChange": 749000,
            "weightChange": 3.02
          },
          {
            "code": "2345",
            "name": "智邦",
            "action": "剔除",
            "sharesChange": -441000,
            "weightChange": -2.6
          }
        ]
      }
    },
    "00987A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動台新優勢成長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00987a.tw",
      "fetchedDate": "20261208",
      "holdings": [
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 8.36,
          "shares": 38000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 7.3,
          "shares": 52000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 6,
          "shares": 17000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 5.5,
          "shares": 27000
        },
        {
          "code": "3665",
          "name": "貿聯-KY",
          "exchange": "TW",
          "weightPct": 5.25,
          "shares": 64000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 5.12,
          "shares": 21000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 4.51,
          "shares": 18000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 4.5,
          "shares": 116000
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 4.44,
          "shares": 38000
        },
        {
          "code": "3491",
          "name": "昇達科",
          "exchange": "TW",
          "weightPct": 4.18,
          "shares": 52000
        }
      ],
      "diff": {
        "prevAsOf": "20261205",
        "changes": [
          {
            "code": "2330",
            "name": "台積電",
            "action": "減持",
            "sharesChange": -32000,
            "weightChange": -3.29
          }
        ]
      }
    },
    "00991A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動復華未來50",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00991a.tw",
      "fetchedDate": "20261208",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 15.28,
          "shares": 4100000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 10.16,
          "shares": 1450000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 8.11,
          "shares": 1250000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 8.06,
          "shares": 1800000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 7.17,
          "shares": 5800000
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 6.28,
          "shares": 550000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 6.19,
          "shares": 15000000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 4.53,
          "shares": 4800000
        },
        {
          "code": "3189",
          "name": "景碩",
          "exchange": "TW",
          "weightPct": 4.53,
          "shares": 5000000
        },
        {
          "code": "8046",
          "name": "南電",
          "exchange": "TW",
          "weightPct": 4.23,
          "shares": 3600000
        }
      ],
      "diff": {
        "prevAsOf": "20261205",
        "changes": [
          {
            "code": "2330",
            "name": "台積電",
            "action": "減持",
            "sharesChange": -100000,
            "weightChange": 0.43
          },
          {
            "code": "2454",
            "name": "聯發科",
            "action": "減持",
            "sharesChange": -50000,
            "weightChange": 0.28
          }
        ]
      }
    },
    "00992A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動群益科技創新",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00992a.tw",
      "fetchedDate": "20261208",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 6.67,
          "shares": 1246000
        },
        {
          "code": "3665",
          "name": "貿聯-KY",
          "exchange": "TW",
          "weightPct": 6.5,
          "shares": 1731000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 6.21,
          "shares": 617000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 5.92,
          "shares": 921000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 5.39,
          "shares": 3032000
        },
        {
          "code": "8996",
          "name": "高力",
          "exchange": "TW",
          "weightPct": 5.19,
          "shares": 1743000
        },
        {
          "code": "2345",
          "name": "智邦",
          "exchange": "TW",
          "weightPct": 4.93,
          "shares": 1355000
        },
        {
          "code": "3008",
          "name": "大立光",
          "exchange": "TW",
          "weightPct": 4.25,
          "shares": 414000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 4.07,
          "shares": 252000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 4.06,
          "shares": 364000
        }
      ],
      "diff": {
        "prevAsOf": "20261205",
        "changes": [
          {
            "code": "2383",
            "name": "台光電",
            "action": "增持",
            "sharesChange": 2000,
            "weightChange": -0.08
          },
          {
            "code": "3443",
            "name": "創意",
            "action": "新增",
            "sharesChange": 252000,
            "weightChange": 4.07
          },
          {
            "code": "2059",
            "name": "川湖",
            "action": "剔除",
            "sharesChange": -242000,
            "weightChange": -3.99
          }
        ]
      }
    },
    "00993A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動安聯台灣",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00993a.tw",
      "fetchedDate": "20261208",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 11.96,
          "shares": 405000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 9.72,
          "shares": 175000
        },
        {
          "code": "3105",
          "name": "穩懋",
          "exchange": "TW",
          "weightPct": 5.8,
          "shares": 799000
        },
        {
          "code": "3491",
          "name": "昇達科",
          "exchange": "TW",
          "weightPct": 5.78,
          "shares": 285000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 4.54,
          "shares": 463000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 4.28,
          "shares": 48000
        },
        {
          "code": "3189",
          "name": "景碩",
          "exchange": "TW",
          "weightPct": 4.16,
          "shares": 580000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.88,
          "shares": 519000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 3.68,
          "shares": 1126000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 2.89,
          "shares": 47000
        }
      ],
      "diff": {
        "prevAsOf": "20261205",
        "changes": []
      }
    },
    "00994A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動第一金台股優",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00994a.tw",
      "fetchedDate": "20261208",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 16.33,
          "shares": 210000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 7.8,
          "shares": 83500
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 7.33,
          "shares": 54101
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 6.73,
          "shares": 46002
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 6.56,
          "shares": 254001
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 4.84,
          "shares": 29000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 4.59,
          "shares": 19550
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 3.59,
          "shares": 417000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.27,
          "shares": 166002
        },
        {
          "code": "6805",
          "name": "富世達",
          "exchange": "TW",
          "weightPct": 3.23,
          "shares": 52000
        }
      ],
      "diff": {
        "prevAsOf": "20261205",
        "changes": [
          {
            "code": "3711",
            "name": "日月光投控",
            "action": "新增",
            "sharesChange": 166002,
            "weightChange": 3.27
          },
          {
            "code": "2368",
            "name": "金像電",
            "action": "剔除",
            "sharesChange": -136000,
            "weightChange": -3.92
          }
        ]
      }
    },
    "00995A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動中信台灣卓越",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00995a.tw",
      "fetchedDate": "20261208",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 8.92,
          "shares": 148000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 8.16,
          "shares": 72000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 7.34,
          "shares": 70000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 5.79,
          "shares": 80000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 4.77,
          "shares": 38000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 4.26,
          "shares": 33000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.52,
          "shares": 231000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 3.27,
          "shares": 18000
        },
        {
          "code": "5274",
          "name": "信驊",
          "exchange": "TW",
          "weightPct": 3.02,
          "shares": 9800
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 2.95,
          "shares": 442000
        }
      ],
      "diff": {
        "prevAsOf": "20261205",
        "changes": []
      }
    },
    "00983A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動中信ARK創新",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00983a.tw",
      "fetchedDate": "20261208",
      "holdings": [
        {
          "code": "TSLA",
          "name": "Tesla",
          "exchange": "US",
          "weightPct": 8.92,
          "shares": 5293
        },
        {
          "code": "SPCX",
          "name": "SpaceX",
          "exchange": "US",
          "weightPct": 8.18,
          "shares": 15108
        },
        {
          "code": "AMZN",
          "name": "Amazon",
          "exchange": "US",
          "weightPct": 5.03,
          "shares": 4823
        },
        {
          "code": "SHOP",
          "name": "Shopify",
          "exchange": "US",
          "weightPct": 4.8,
          "shares": 8253
        },
        {
          "code": "TEM",
          "name": "Tempus",
          "exchange": "US",
          "weightPct": 4.68,
          "shares": 18102
        },
        {
          "code": "META",
          "name": "Meta",
          "exchange": "US",
          "weightPct": 4.4,
          "shares": 1716
        },
        {
          "code": "AMD",
          "name": "AMD",
          "exchange": "US",
          "weightPct": 4.37,
          "shares": 2360
        },
        {
          "code": "PLTR",
          "name": "Palantir Technologies",
          "exchange": "US",
          "weightPct": 4.12,
          "shares": 5649
        },
        {
          "code": "MSFT",
          "name": "Microsoft",
          "exchange": "US",
          "weightPct": 4.11,
          "shares": 2229
        },
        {
          "code": "GOOG",
          "name": "Alphabet - Class C Capital Stock",
          "exchange": "US",
          "weightPct": 3.55,
          "shares": 3073
        }
      ],
      "diff": {
        "prevAsOf": "20261205",
        "changes": [
          {
            "code": "TSLA",
            "name": "Tesla",
            "action": "減持",
            "sharesChange": -10,
            "weightChange": -0.15
          },
          {
            "code": "PLTR",
            "name": "Palantir Technologies",
            "action": "增持",
            "sharesChange": 165,
            "weightChange": 0.11
          }
        ]
      }
    },
    "00986A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動台新龍頭成長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00986a.tw",
      "fetchedDate": "20261208",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 8.81,
          "shares": 18000
        },
        {
          "code": "GOOGL",
          "name": "Alphabet - Class A Common Stock",
          "exchange": "US",
          "weightPct": 6.12,
          "shares": 3000
        },
        {
          "code": "CRWD",
          "name": "CrowdStrike Holdings",
          "exchange": "US",
          "weightPct": 5.74,
          "shares": 3000
        },
        {
          "code": "MSFT",
          "name": "Microsoft",
          "exchange": "US",
          "weightPct": 5.15,
          "shares": 1600
        },
        {
          "code": "AMZN",
          "name": "Amazon",
          "exchange": "US",
          "weightPct": 5.1,
          "shares": 2800
        },
        {
          "code": "LLY",
          "name": "Eli Lilly",
          "exchange": "US",
          "weightPct": 4.58,
          "shares": 450
        },
        {
          "code": "AMD",
          "name": "AMD",
          "exchange": "US",
          "weightPct": 4.52,
          "shares": 1400
        },
        {
          "code": "MU",
          "name": "Micron",
          "exchange": "US",
          "weightPct": 4.16,
          "shares": 800
        },
        {
          "code": "AVGO",
          "name": "Broadcom",
          "exchange": "US",
          "weightPct": 4.08,
          "shares": 1800
        },
        {
          "code": "NET",
          "name": "Cloudflare",
          "exchange": "US",
          "weightPct": 3.3,
          "shares": 1200
        }
      ],
      "diff": {
        "prevAsOf": "20261205",
        "changes": [
          {
            "code": "NET",
            "name": "Cloudflare",
            "action": "新增",
            "sharesChange": 1200,
            "weightChange": 3.3
          },
          {
            "code": "LITE",
            "name": "Lumentum",
            "action": "剔除",
            "sharesChange": -780,
            "weightChange": -3.33
          }
        ]
      }
    },
    "00990A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動元大AI新經濟",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00990a.tw",
      "fetchedDate": "20261208",
      "holdings": [
        {
          "code": "GOOGL",
          "name": "Alphabet - Class A Common Stock",
          "exchange": "US",
          "weightPct": 5.4,
          "shares": 159480
        },
        {
          "code": "PANW",
          "name": "Palo Alto",
          "exchange": "US",
          "weightPct": 4.75,
          "shares": 85720
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 4.21,
          "shares": 518000
        },
        {
          "code": "CRWD",
          "name": "CrowdStrike Holdings",
          "exchange": "US",
          "weightPct": 4.17,
          "shares": 131263
        },
        {
          "code": "SNOW",
          "name": "Snowflake",
          "exchange": "US",
          "weightPct": 3.96,
          "shares": 113600
        },
        {
          "code": "META",
          "name": "Meta",
          "exchange": "US",
          "weightPct": 3.8,
          "shares": 51160
        },
        {
          "code": "NET",
          "name": "Cloudflare",
          "exchange": "US",
          "weightPct": 3.61,
          "shares": 79260
        },
        {
          "code": "AMZN",
          "name": "Amazon",
          "exchange": "US",
          "weightPct": 3.6,
          "shares": 118980
        },
        {
          "code": "PLTR",
          "name": "Palantir Technologies",
          "exchange": "US",
          "weightPct": 3.22,
          "shares": 152542
        },
        {
          "code": "BE",
          "name": "Bloom Energy",
          "exchange": "US",
          "weightPct": 2.91,
          "shares": 113887
        }
      ],
      "diff": {
        "prevAsOf": "20261205",
        "changes": [
          {
            "code": "PANW",
            "name": "Palo Alto",
            "action": "增持",
            "sharesChange": 18720,
            "weightChange": 1.18
          },
          {
            "code": "CRWD",
            "name": "CrowdStrike Holdings",
            "action": "增持",
            "sharesChange": 15900,
            "weightChange": 0.55
          },
          {
            "code": "META",
            "name": "Meta",
            "action": "減持",
            "sharesChange": -6880,
            "weightChange": -0.4
          },
          {
            "code": "AMZN",
            "name": "Amazon",
            "action": "減持",
            "sharesChange": -16680,
            "weightChange": -0.45
          }
        ]
      }
    },
    "00997A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動群益美國增長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00997a.tw",
      "fetchedDate": "20261208",
      "holdings": [
        {
          "code": "AAPL",
          "name": "Apple",
          "exchange": "US",
          "weightPct": 5.26,
          "shares": 41772
        },
        {
          "code": "MU",
          "name": "Micron",
          "exchange": "US",
          "weightPct": 5.08,
          "shares": 19200
        },
        {
          "code": "AMD",
          "name": "AMD",
          "exchange": "US",
          "weightPct": 4.93,
          "shares": 29991
        },
        {
          "code": "STX",
          "name": "Seagate",
          "exchange": "US",
          "weightPct": 4.66,
          "shares": 23562
        },
        {
          "code": "CRWD",
          "name": "CrowdStrike Holdings",
          "exchange": "US",
          "weightPct": 4.4,
          "shares": 45209
        },
        {
          "code": "FTNT",
          "name": "Fortinet",
          "exchange": "US",
          "weightPct": 4.2,
          "shares": 64663
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 3.29,
          "shares": 132000
        },
        {
          "code": "WDC",
          "name": "Western Digital",
          "exchange": "US",
          "weightPct": 3.17,
          "shares": 27614
        },
        {
          "code": "SNDK",
          "name": "Sandisk",
          "exchange": "US",
          "weightPct": 3.08,
          "shares": 82576
        },
        {
          "code": "ANET",
          "name": "Arista Networks",
          "exchange": "US",
          "weightPct": 2.99,
          "shares": 41873
        }
      ],
      "diff": {
        "prevAsOf": "20261205",
        "changes": [
          {
            "code": "SNDK",
            "name": "Sandisk",
            "action": "新增",
            "sharesChange": 82576,
            "weightChange": 3.08
          },
          {
            "code": "NVDA",
            "name": "NVIDIA",
            "action": "剔除",
            "sharesChange": -58576,
            "weightChange": -3.1
          }
        ]
      }
    }
  },
  "summaryTw": {
    "fundsWithDiff": 12,
    "totalActiveStocks": 15,
    "topBought": [
      {
        "code": "2327",
        "name": "國巨*",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 8800000
      },
      {
        "code": "2317",
        "name": "鴻海",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 2108000
      },
      {
        "code": "6442",
        "name": "光聖",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 749000
      },
      {
        "code": "1560",
        "name": "中砂",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 272000
      },
      {
        "code": "3443",
        "name": "創意",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 252000
      },
      {
        "code": "3711",
        "name": "日月光投控",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 166002
      },
      {
        "code": "2383",
        "name": "台光電",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 2000
      }
    ],
    "topSold": [
      {
        "code": "2330",
        "name": "台積電",
        "fundsUp": 0,
        "fundsDown": 2,
        "totalSharesChange": -132000
      },
      {
        "code": "1303",
        "name": "南亞",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -15100000
      },
      {
        "code": "1326",
        "name": "台化",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -3306000
      },
      {
        "code": "2345",
        "name": "智邦",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -441000
      },
      {
        "code": "2059",
        "name": "川湖",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -242000
      },
      {
        "code": "2368",
        "name": "金像電",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -136000
      },
      {
        "code": "2454",
        "name": "聯發科",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -50000
      },
      {
        "code": "FITXN12",
        "name": "台灣證交所加權股價指數",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -60
      }
    ],
    "concentrationPct": 37.5,
    "concentrationNote": "concentrationPct = 當天買賣異動最明顯的前5支個股，佔全部異動動作數的比例；數字越高代表主動式ETF的買賣行為越集中在少數股票"
  },
  "summaryOverseas": {
    "fundsWithDiff": 4,
    "totalActiveStocks": 10,
    "topBought": [
      {
        "code": "SNDK",
        "name": "Sandisk",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 82576
      },
      {
        "code": "PANW",
        "name": "Palo Alto",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 18720
      },
      {
        "code": "CRWD",
        "name": "CrowdStrike Holdings",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 15900
      },
      {
        "code": "NET",
        "name": "Cloudflare",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 1200
      },
      {
        "code": "PLTR",
        "name": "Palantir Technologies",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 165
      }
    ],
    "topSold": [
      {
        "code": "NVDA",
        "name": "NVIDIA",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -58576
      },
      {
        "code": "AMZN",
        "name": "Amazon",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -16680
      },
      {
        "code": "META",
        "name": "Meta",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -6880
      },
      {
        "code": "LITE",
        "name": "Lumentum",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -780
      },
      {
        "code": "TSLA",
        "name": "Tesla",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -10
      }
    ],
    "concentrationPct": 50,
    "concentrationNote": "concentrationPct = 當天買賣異動最明顯的前5支個股，佔全部異動動作數的比例；數字越高代表主動式ETF的買賣行為越集中在少數股票"
  }
};

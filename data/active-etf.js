/**
 * active-etf.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-active-etf.mjs
 *
 * 台股主動式ETF每日持股明細與增減比對。資料來源是 MoneyDJ 第三方頁面
 *（非投信官網或證交所原始揭露），dashboard 引用時請標明來源與日期。
 * ok:false 代表該代號當次抓不到（可能代號不存在、已下市或頁面改版）。
 */
window.ACTIVE_ETF = {
  "fetchedAt": "2026-12-01T23:41:53.019Z",
  "date": "20261202",
  "source": "MoneyDJ理財網 ETF持股狀況頁（第三方資料，非投信/證交所官方原始揭露，逐檔以 fund.source 列出網址）",
  "okCount": 16,
  "totalCount": 16,
  "funds": {
    "00403A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動統一升級50",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00403a.tw",
      "fetchedDate": "20261202",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 15.57,
          "shares": 8750000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 6.66,
          "shares": 2050000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 6.4,
          "shares": 2830000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 4.43,
          "shares": 1070000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 4.39,
          "shares": 7200000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 4.07,
          "shares": 1256000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 3.84,
          "shares": 800000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 3.45,
          "shares": 930000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 3.15,
          "shares": 15100000
        },
        {
          "code": "2327",
          "name": "國巨*",
          "exchange": "TW",
          "weightPct": 2.66,
          "shares": 8800000
        }
      ],
      "diff": {
        "prevAsOf": "20261201",
        "changes": [
          {
            "code": "2454",
            "name": "聯發科",
            "action": "增持",
            "sharesChange": 50000,
            "weightChange": 0.28
          },
          {
            "code": "3653",
            "name": "健策",
            "action": "增持",
            "sharesChange": 40000,
            "weightChange": 0.15
          },
          {
            "code": "2327",
            "name": "國巨*",
            "action": "新增",
            "sharesChange": 8800000,
            "weightChange": 2.66
          },
          {
            "code": "6669",
            "name": "緯穎",
            "action": "剔除",
            "sharesChange": -1950956,
            "weightChange": -2.7
          }
        ]
      }
    },
    "00980A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動野村臺灣優選",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00980a.tw",
      "fetchedDate": "20261202",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 10.11,
          "shares": 753000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 6.49,
          "shares": 265000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 5.69,
          "shares": 233000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 4.56,
          "shares": 2900000
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 3.88,
          "shares": 84000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 3,
          "shares": 96000
        },
        {
          "code": "FITXN12",
          "name": "台灣證交所加權股價指數",
          "exchange": "TF",
          "weightPct": 2.93,
          "shares": 60
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 2.87,
          "shares": 625000
        },
        {
          "code": "2317",
          "name": "鴻海",
          "exchange": "TW",
          "weightPct": 2.81,
          "shares": 2108000
        },
        {
          "code": "2308",
          "name": "台達電",
          "exchange": "TW",
          "weightPct": 2.77,
          "shares": 404000
        }
      ],
      "diff": {
        "prevAsOf": "20261201",
        "changes": []
      }
    },
    "00981A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動統一台股增長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00981a.tw",
      "fetchedDate": "20261202",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 15.5,
          "shares": 20216000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 9.2,
          "shares": 6576000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 7.54,
          "shares": 7732000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 6.96,
          "shares": 4990000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 5.21,
          "shares": 19832000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 4.91,
          "shares": 25561000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 4.69,
          "shares": 2629000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 4.49,
          "shares": 2813000
        },
        {
          "code": "2345",
          "name": "智邦",
          "exchange": "TW",
          "weightPct": 4.47,
          "shares": 8056000
        },
        {
          "code": "FITXN12",
          "name": "台指期貨 2026/12",
          "exchange": "TF",
          "weightPct": 4.28,
          "shares": 1533
        }
      ],
      "diff": {
        "prevAsOf": "20261201",
        "changes": []
      }
    },
    "00982A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動群益台灣強棒",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00982a.tw",
      "fetchedDate": "20261202",
      "holdings": [
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 9.25,
          "shares": 957000
        },
        {
          "code": "3105",
          "name": "穩懋",
          "exchange": "TW",
          "weightPct": 8.81,
          "shares": 7059000
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 8.52,
          "shares": 1609000
        },
        {
          "code": "6531",
          "name": "愛普*",
          "exchange": "TW",
          "weightPct": 6.2,
          "shares": 4637000
        },
        {
          "code": "6139",
          "name": "亞翔",
          "exchange": "TW",
          "weightPct": 5.82,
          "shares": 4018000
        },
        {
          "code": "3491",
          "name": "昇達科",
          "exchange": "TW",
          "weightPct": 5.31,
          "shares": 1330000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 3.56,
          "shares": 369000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 3.32,
          "shares": 301000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 3.17,
          "shares": 470000
        },
        {
          "code": "3008",
          "name": "大立光",
          "exchange": "TW",
          "weightPct": 2.98,
          "shares": 270000
        }
      ],
      "diff": {
        "prevAsOf": "20261201",
        "changes": []
      }
    },
    "00984A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動安聯台灣高息",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00984a.tw",
      "fetchedDate": "20261202",
      "holdings": [
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 3.44,
          "shares": 77000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 3.12,
          "shares": 1088000
        },
        {
          "code": "6505",
          "name": "台塑化",
          "exchange": "TW",
          "weightPct": 2.95,
          "shares": 3051000
        },
        {
          "code": "2603",
          "name": "長榮",
          "exchange": "TW",
          "weightPct": 2.74,
          "shares": 1003000
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 2.72,
          "shares": 111000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 2.67,
          "shares": 435000
        },
        {
          "code": "2618",
          "name": "長榮航",
          "exchange": "TW",
          "weightPct": 2.63,
          "shares": 5124000
        },
        {
          "code": "2408",
          "name": "南亞科",
          "exchange": "TW",
          "weightPct": 2.45,
          "shares": 619000
        },
        {
          "code": "1326",
          "name": "台化",
          "exchange": "TW",
          "weightPct": 2.38,
          "shares": 3306000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 2.31,
          "shares": 35000
        }
      ],
      "diff": {
        "prevAsOf": "20261201",
        "changes": [
          {
            "code": "2454",
            "name": "聯發科",
            "action": "新增",
            "sharesChange": 77000,
            "weightChange": 3.44
          },
          {
            "code": "1303",
            "name": "南亞",
            "action": "減持",
            "sharesChange": -63000,
            "weightChange": -0.14
          },
          {
            "code": "6505",
            "name": "台塑化",
            "action": "減持",
            "sharesChange": -679000,
            "weightChange": -0.73
          },
          {
            "code": "2330",
            "name": "台積電",
            "action": "增持",
            "sharesChange": 18000,
            "weightChange": 0.4
          },
          {
            "code": "3711",
            "name": "日月光投控",
            "action": "增持",
            "sharesChange": 61000,
            "weightChange": 0.36
          },
          {
            "code": "2618",
            "name": "長榮航",
            "action": "新增",
            "sharesChange": 5124000,
            "weightChange": 2.63
          },
          {
            "code": "3443",
            "name": "創意",
            "action": "新增",
            "sharesChange": 35000,
            "weightChange": 2.31
          },
          {
            "code": "3017",
            "name": "奇鋐",
            "action": "剔除",
            "sharesChange": -120000,
            "weightChange": -3.97
          },
          {
            "code": "2059",
            "name": "川湖",
            "action": "剔除",
            "sharesChange": -30000,
            "weightChange": -2.5
          },
          {
            "code": "2395",
            "name": "研華",
            "action": "剔除",
            "sharesChange": -360000,
            "weightChange": -2.43
          }
        ]
      }
    },
    "00985A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動野村台灣50",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00985a.tw",
      "fetchedDate": "20261202",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 11.88,
          "shares": 1432000
        },
        {
          "code": "2303",
          "name": "聯電",
          "exchange": "TW",
          "weightPct": 3.56,
          "shares": 10318000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 3.56,
          "shares": 236000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.45,
          "shares": 1659000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 3.35,
          "shares": 1180000
        },
        {
          "code": "6669",
          "name": "緯穎",
          "exchange": "TW",
          "weightPct": 3.33,
          "shares": 551036
        },
        {
          "code": "6442",
          "name": "光聖",
          "exchange": "TW",
          "weightPct": 3.24,
          "shares": 781000
        },
        {
          "code": "7769",
          "name": "鴻勁",
          "exchange": "TW",
          "weightPct": 3.07,
          "shares": 236000
        },
        {
          "code": "3036",
          "name": "文曄",
          "exchange": "TW",
          "weightPct": 3.04,
          "shares": 4791000
        },
        {
          "code": "2308",
          "name": "台達電",
          "exchange": "TW",
          "weightPct": 2.95,
          "shares": 696000
        }
      ],
      "diff": {
        "prevAsOf": "20261201",
        "changes": []
      }
    },
    "00987A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動台新優勢成長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00987a.tw",
      "fetchedDate": "20261202",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 6.45,
          "shares": 70000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 6.37,
          "shares": 38000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 6.09,
          "shares": 52000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 4.54,
          "shares": 27000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 4.22,
          "shares": 17000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 4.03,
          "shares": 21000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 3.86,
          "shares": 18000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 3.66,
          "shares": 116000
        },
        {
          "code": "3491",
          "name": "昇達科",
          "exchange": "TW",
          "weightPct": 3.61,
          "shares": 52000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 3.42,
          "shares": 317000
        }
      ],
      "diff": {
        "prevAsOf": "20261201",
        "changes": []
      }
    },
    "00991A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動復華未來50",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00991a.tw",
      "fetchedDate": "20261202",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 16.31,
          "shares": 4800000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 8.97,
          "shares": 1450000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 8.06,
          "shares": 1300000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 7.78,
          "shares": 1800000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 6.75,
          "shares": 5800000
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 6.43,
          "shares": 550000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 5.97,
          "shares": 15000000
        },
        {
          "code": "3189",
          "name": "景碩",
          "exchange": "TW",
          "weightPct": 4.52,
          "shares": 5000000
        },
        {
          "code": "8046",
          "name": "南電",
          "exchange": "TW",
          "weightPct": 4.25,
          "shares": 3600000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 4.09,
          "shares": 4800000
        }
      ],
      "diff": {
        "prevAsOf": "20261201",
        "changes": []
      }
    },
    "00992A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動群益科技創新",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00992a.tw",
      "fetchedDate": "20261202",
      "holdings": [
        {
          "code": "3665",
          "name": "貿聯-KY",
          "exchange": "TW",
          "weightPct": 7.16,
          "shares": 1731000
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 6.44,
          "shares": 1246000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 6.05,
          "shares": 921000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 5.74,
          "shares": 610000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 5.37,
          "shares": 3032000
        },
        {
          "code": "2345",
          "name": "智邦",
          "exchange": "TW",
          "weightPct": 5.07,
          "shares": 1355000
        },
        {
          "code": "3008",
          "name": "大立光",
          "exchange": "TW",
          "weightPct": 4.46,
          "shares": 414000
        },
        {
          "code": "8996",
          "name": "高力",
          "exchange": "TW",
          "weightPct": 4.38,
          "shares": 1743000
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 4.3,
          "shares": 242000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 3.92,
          "shares": 364000
        }
      ],
      "diff": {
        "prevAsOf": "20261201",
        "changes": []
      }
    },
    "00993A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動安聯台灣",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00993a.tw",
      "fetchedDate": "20261202",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 11.6,
          "shares": 408000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 9.06,
          "shares": 175000
        },
        {
          "code": "3491",
          "name": "昇達科",
          "exchange": "TW",
          "weightPct": 5.86,
          "shares": 273000
        },
        {
          "code": "3105",
          "name": "穩懋",
          "exchange": "TW",
          "weightPct": 5.35,
          "shares": 799000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 4.52,
          "shares": 59000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 4.25,
          "shares": 436000
        },
        {
          "code": "3189",
          "name": "景碩",
          "exchange": "TW",
          "weightPct": 4.19,
          "shares": 554000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.72,
          "shares": 523000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 3.67,
          "shares": 1102000
        },
        {
          "code": "3665",
          "name": "貿聯-KY",
          "exchange": "TW",
          "weightPct": 3.14,
          "shares": 138000
        }
      ],
      "diff": {
        "prevAsOf": "20261201",
        "changes": [
          {
            "code": "2330",
            "name": "台積電",
            "action": "增持",
            "sharesChange": 32000,
            "weightChange": 0.19
          },
          {
            "code": "2383",
            "name": "台光電",
            "action": "增持",
            "sharesChange": 84000,
            "weightChange": 4.26
          },
          {
            "code": "3491",
            "name": "昇達科",
            "action": "增持",
            "sharesChange": 20000,
            "weightChange": 0.39
          },
          {
            "code": "3105",
            "name": "穩懋",
            "action": "增持",
            "sharesChange": 239000,
            "weightChange": 1.71
          },
          {
            "code": "3189",
            "name": "景碩",
            "action": "增持",
            "sharesChange": 100000,
            "weightChange": 0.69
          },
          {
            "code": "3711",
            "name": "日月光投控",
            "action": "新增",
            "sharesChange": 523000,
            "weightChange": 3.72
          },
          {
            "code": "1303",
            "name": "南亞",
            "action": "新增",
            "sharesChange": 1102000,
            "weightChange": 3.67
          },
          {
            "code": "3665",
            "name": "貿聯-KY",
            "action": "新增",
            "sharesChange": 138000,
            "weightChange": 3.14
          },
          {
            "code": "3017",
            "name": "奇鋐",
            "action": "剔除",
            "sharesChange": -118000,
            "weightChange": -4.75
          },
          {
            "code": "3653",
            "name": "健策",
            "action": "剔除",
            "sharesChange": -64000,
            "weightChange": -4.44
          },
          {
            "code": "6223",
            "name": "旺矽",
            "action": "剔除",
            "sharesChange": -58000,
            "weightChange": -3.34
          }
        ]
      }
    },
    "00994A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動第一金台股優",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00994a.tw",
      "fetchedDate": "20261202",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 16.72,
          "shares": 223000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 7.96,
          "shares": 83500
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 7.4,
          "shares": 54101
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 6.14,
          "shares": 239001
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 5.6,
          "shares": 41002
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 5.06,
          "shares": 29000
        },
        {
          "code": "2368",
          "name": "金像電",
          "exchange": "TW",
          "weightPct": 4.42,
          "shares": 136000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 3.95,
          "shares": 19550
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 3.66,
          "shares": 417000
        },
        {
          "code": "6805",
          "name": "富世達",
          "exchange": "TW",
          "weightPct": 3.3,
          "shares": 52000
        }
      ],
      "diff": {
        "prevAsOf": "20261201",
        "changes": [
          {
            "code": "2454",
            "name": "聯發科",
            "action": "增持",
            "sharesChange": 3000,
            "weightChange": 0.51
          },
          {
            "code": "6805",
            "name": "富世達",
            "action": "新增",
            "sharesChange": 52000,
            "weightChange": 3.3
          },
          {
            "code": "3711",
            "name": "日月光投控",
            "action": "剔除",
            "sharesChange": -166002,
            "weightChange": -3.16
          }
        ]
      }
    },
    "00995A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動中信台灣卓越",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00995a.tw",
      "fetchedDate": "20261202",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 8.72,
          "shares": 148000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 7.75,
          "shares": 72000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 7.55,
          "shares": 70000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 6.02,
          "shares": 80000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 4.68,
          "shares": 38000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 4.54,
          "shares": 33000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.33,
          "shares": 225000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 3.06,
          "shares": 442000
        },
        {
          "code": "3665",
          "name": "貿聯-KY",
          "exchange": "TW",
          "weightPct": 2.98,
          "shares": 63000
        },
        {
          "code": "3008",
          "name": "大立光",
          "exchange": "TW",
          "weightPct": 2.96,
          "shares": 24000
        }
      ],
      "diff": {
        "prevAsOf": "20261201",
        "changes": []
      }
    },
    "00983A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動中信ARK創新",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00983a.tw",
      "fetchedDate": "20261202",
      "holdings": [
        {
          "code": "TSLA",
          "name": "Tesla",
          "exchange": "US",
          "weightPct": 9.14,
          "shares": 5325
        },
        {
          "code": "SPCX",
          "name": "SpaceX",
          "exchange": "US",
          "weightPct": 8.63,
          "shares": 15108
        },
        {
          "code": "AMZN",
          "name": "Amazon",
          "exchange": "US",
          "weightPct": 5.17,
          "shares": 4823
        },
        {
          "code": "SHOP",
          "name": "Shopify",
          "exchange": "US",
          "weightPct": 4.68,
          "shares": 8253
        },
        {
          "code": "META",
          "name": "Meta",
          "exchange": "US",
          "weightPct": 4.5,
          "shares": 1716
        },
        {
          "code": "TEM",
          "name": "Tempus",
          "exchange": "US",
          "weightPct": 4.49,
          "shares": 18102
        },
        {
          "code": "MSFT",
          "name": "Microsoft",
          "exchange": "US",
          "weightPct": 4.42,
          "shares": 2189
        },
        {
          "code": "AMD",
          "name": "AMD",
          "exchange": "US",
          "weightPct": 4.18,
          "shares": 2360
        },
        {
          "code": "GOOG",
          "name": "Alphabet - Class C Capital Stock",
          "exchange": "US",
          "weightPct": 3.71,
          "shares": 3073
        },
        {
          "code": "PLTR",
          "name": "Palantir Technologies",
          "exchange": "US",
          "weightPct": 3.66,
          "shares": 5254
        }
      ],
      "diff": {
        "prevAsOf": "20261201",
        "changes": [
          {
            "code": "META",
            "name": "Meta",
            "action": "增持",
            "sharesChange": 64,
            "weightChange": 0.07
          },
          {
            "code": "MSFT",
            "name": "Microsoft",
            "action": "增持",
            "sharesChange": 162,
            "weightChange": 0.16
          },
          {
            "code": "GOOG",
            "name": "Alphabet - Class C Capital Stock",
            "action": "增持",
            "sharesChange": 181,
            "weightChange": 0.35
          },
          {
            "code": "PLTR",
            "name": "Palantir Technologies",
            "action": "增持",
            "sharesChange": 354,
            "weightChange": 0.06
          }
        ]
      }
    },
    "00986A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動台新龍頭成長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00986a.tw",
      "fetchedDate": "20261202",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 9.03,
          "shares": 18000
        },
        {
          "code": "GOOGL",
          "name": "Alphabet - Class A Common Stock",
          "exchange": "US",
          "weightPct": 6.42,
          "shares": 3000
        },
        {
          "code": "MSFT",
          "name": "Microsoft",
          "exchange": "US",
          "weightPct": 5.65,
          "shares": 1600
        },
        {
          "code": "AMZN",
          "name": "Amazon",
          "exchange": "US",
          "weightPct": 5.25,
          "shares": 2800
        },
        {
          "code": "CRWD",
          "name": "CrowdStrike Holdings",
          "exchange": "US",
          "weightPct": 5.12,
          "shares": 3000
        },
        {
          "code": "LLY",
          "name": "Eli Lilly",
          "exchange": "US",
          "weightPct": 4.55,
          "shares": 450
        },
        {
          "code": "AMD",
          "name": "AMD",
          "exchange": "US",
          "weightPct": 4.34,
          "shares": 1400
        },
        {
          "code": "AVGO",
          "name": "Broadcom",
          "exchange": "US",
          "weightPct": 4.23,
          "shares": 1800
        },
        {
          "code": "MU",
          "name": "Micron",
          "exchange": "US",
          "weightPct": 4,
          "shares": 800
        },
        {
          "code": "AAPL",
          "name": "Apple",
          "exchange": "US",
          "weightPct": 3.21,
          "shares": 1250
        }
      ],
      "diff": {
        "prevAsOf": "20261201",
        "changes": []
      }
    },
    "00990A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動元大AI新經濟",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00990a.tw",
      "fetchedDate": "20261202",
      "holdings": [
        {
          "code": "MSFT",
          "name": "Microsoft",
          "exchange": "US",
          "weightPct": 6.74,
          "shares": 116560
        },
        {
          "code": "GOOGL",
          "name": "Alphabet - Class A Common Stock",
          "exchange": "US",
          "weightPct": 5.59,
          "shares": 159480
        },
        {
          "code": "META",
          "name": "Meta",
          "exchange": "US",
          "weightPct": 4.86,
          "shares": 64600
        },
        {
          "code": "AMZN",
          "name": "Amazon",
          "exchange": "US",
          "weightPct": 4.66,
          "shares": 151860
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 4.26,
          "shares": 518000
        },
        {
          "code": "AAPL",
          "name": "Apple",
          "exchange": "US",
          "weightPct": 3.92,
          "shares": 93320
        },
        {
          "code": "CRWD",
          "name": "CrowdStrike Holdings",
          "exchange": "US",
          "weightPct": 3.22,
          "shares": 115363
        },
        {
          "code": "LLY",
          "name": "Eli Lilly",
          "exchange": "US",
          "weightPct": 3.21,
          "shares": 19380
        },
        {
          "code": "PANW",
          "name": "Palo Alto",
          "exchange": "US",
          "weightPct": 3.21,
          "shares": 67000
        },
        {
          "code": "NET",
          "name": "Cloudflare",
          "exchange": "US",
          "weightPct": 3.12,
          "shares": 79260
        }
      ],
      "diff": {
        "prevAsOf": "20261201",
        "changes": [
          {
            "code": "PANW",
            "name": "Palo Alto",
            "action": "新增",
            "sharesChange": 67000,
            "weightChange": 3.21
          },
          {
            "code": "NET",
            "name": "Cloudflare",
            "action": "新增",
            "sharesChange": 79260,
            "weightChange": 3.12
          },
          {
            "code": "PLTR",
            "name": "Palantir Technologies",
            "action": "剔除",
            "sharesChange": -152542,
            "weightChange": -3.22
          },
          {
            "code": "APP",
            "name": "Applovin",
            "action": "剔除",
            "sharesChange": -62440,
            "weightChange": -3.05
          }
        ]
      }
    },
    "00997A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動群益美國增長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00997a.tw",
      "fetchedDate": "20261202",
      "holdings": [
        {
          "code": "AAPL",
          "name": "Apple",
          "exchange": "US",
          "weightPct": 5.45,
          "shares": 41772
        },
        {
          "code": "MSFT",
          "name": "Microsoft",
          "exchange": "US",
          "weightPct": 5.13,
          "shares": 28556
        },
        {
          "code": "AMD",
          "name": "AMD",
          "exchange": "US",
          "weightPct": 4.73,
          "shares": 29991
        },
        {
          "code": "MU",
          "name": "Micron",
          "exchange": "US",
          "weightPct": 4.42,
          "shares": 17373
        },
        {
          "code": "CRWD",
          "name": "CrowdStrike Holdings",
          "exchange": "US",
          "weightPct": 3.92,
          "shares": 45209
        },
        {
          "code": "SPCX",
          "name": "SpaceX",
          "exchange": "US",
          "weightPct": 3.71,
          "shares": 72940
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 3.37,
          "shares": 132000
        },
        {
          "code": "STX",
          "name": "Seagate",
          "exchange": "US",
          "weightPct": 3.29,
          "shares": 15810
        },
        {
          "code": "NVDA",
          "name": "NVIDIA",
          "exchange": "US",
          "weightPct": 3.29,
          "shares": 58576
        },
        {
          "code": "WDC",
          "name": "Western Digital",
          "exchange": "US",
          "weightPct": 3.27,
          "shares": 27614
        }
      ],
      "diff": {
        "prevAsOf": "20261201",
        "changes": []
      }
    }
  },
  "summaryTw": {
    "fundsWithDiff": 12,
    "totalActiveStocks": 20,
    "topBought": [
      {
        "code": "2454",
        "name": "聯發科",
        "fundsUp": 3,
        "fundsDown": 0,
        "totalSharesChange": 130000
      },
      {
        "code": "3711",
        "name": "日月光投控",
        "fundsUp": 2,
        "fundsDown": 1,
        "totalSharesChange": 417998
      },
      {
        "code": "2330",
        "name": "台積電",
        "fundsUp": 2,
        "fundsDown": 0,
        "totalSharesChange": 50000
      },
      {
        "code": "2327",
        "name": "國巨*",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 8800000
      },
      {
        "code": "2618",
        "name": "長榮航",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 5124000
      },
      {
        "code": "1303",
        "name": "南亞",
        "fundsUp": 1,
        "fundsDown": 1,
        "totalSharesChange": 1039000
      },
      {
        "code": "3105",
        "name": "穩懋",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 239000
      },
      {
        "code": "3665",
        "name": "貿聯-KY",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 138000
      },
      {
        "code": "3189",
        "name": "景碩",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 100000
      },
      {
        "code": "2383",
        "name": "台光電",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 84000
      }
    ],
    "topSold": [
      {
        "code": "3017",
        "name": "奇鋐",
        "fundsUp": 0,
        "fundsDown": 2,
        "totalSharesChange": -238000
      },
      {
        "code": "6669",
        "name": "緯穎",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -1950956
      },
      {
        "code": "6505",
        "name": "台塑化",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -679000
      },
      {
        "code": "2395",
        "name": "研華",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -360000
      },
      {
        "code": "6223",
        "name": "旺矽",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -58000
      },
      {
        "code": "2059",
        "name": "川湖",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -30000
      },
      {
        "code": "3653",
        "name": "健策",
        "fundsUp": 1,
        "fundsDown": 1,
        "totalSharesChange": -24000
      },
      {
        "code": "3711",
        "name": "日月光投控",
        "fundsUp": 2,
        "fundsDown": 1,
        "totalSharesChange": 417998
      },
      {
        "code": "1303",
        "name": "南亞",
        "fundsUp": 1,
        "fundsDown": 1,
        "totalSharesChange": 1039000
      }
    ],
    "concentrationPct": 32.14,
    "concentrationNote": "concentrationPct = 當天買賣異動最明顯的前5支個股，佔全部異動動作數的比例；數字越高代表主動式ETF的買賣行為越集中在少數股票"
  },
  "summaryOverseas": {
    "fundsWithDiff": 4,
    "totalActiveStocks": 7,
    "topBought": [
      {
        "code": "NET",
        "name": "Cloudflare",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 79260
      },
      {
        "code": "PANW",
        "name": "Palo Alto",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 67000
      },
      {
        "code": "GOOG",
        "name": "Alphabet - Class C Capital Stock",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 181
      },
      {
        "code": "MSFT",
        "name": "Microsoft",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 162
      },
      {
        "code": "META",
        "name": "Meta",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 64
      },
      {
        "code": "PLTR",
        "name": "Palantir Technologies",
        "fundsUp": 1,
        "fundsDown": 1,
        "totalSharesChange": -152188
      }
    ],
    "topSold": [
      {
        "code": "PLTR",
        "name": "Palantir Technologies",
        "fundsUp": 1,
        "fundsDown": 1,
        "totalSharesChange": -152188
      },
      {
        "code": "APP",
        "name": "Applovin",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -62440
      }
    ],
    "concentrationPct": 62.5,
    "concentrationNote": "concentrationPct = 當天買賣異動最明顯的前5支個股，佔全部異動動作數的比例；數字越高代表主動式ETF的買賣行為越集中在少數股票"
  }
};

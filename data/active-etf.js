/**
 * active-etf.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-active-etf.mjs
 *
 * 台股主動式ETF每日持股明細與增減比對。資料來源是 MoneyDJ 第三方頁面
 *（非投信官網或證交所原始揭露），dashboard 引用時請標明來源與日期。
 * ok:false 代表該代號當次抓不到（可能代號不存在、已下市或頁面改版）。
 */
window.ACTIVE_ETF = {
  "fetchedAt": "2026-12-02T18:24:29.903Z",
  "date": "20261203",
  "source": "MoneyDJ理財網 ETF持股狀況頁（第三方資料，非投信/證交所官方原始揭露，逐檔以 fund.source 列出網址）",
  "okCount": 16,
  "totalCount": 16,
  "funds": {
    "00403A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動統一升級50",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00403a.tw",
      "fetchedDate": "20261203",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 16.27,
          "shares": 8750000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 6.48,
          "shares": 2050000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 6.45,
          "shares": 2830000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 4.69,
          "shares": 1130000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 4.41,
          "shares": 1310000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 4.4,
          "shares": 7200000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 4.11,
          "shares": 800000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 3.7,
          "shares": 1000000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 3.09,
          "shares": 15100000
        },
        {
          "code": "2327",
          "name": "國巨*",
          "exchange": "TW",
          "weightPct": 2.65,
          "shares": 8800000
        }
      ],
      "diff": {
        "prevAsOf": "20261202",
        "changes": [
          {
            "code": "3653",
            "name": "健策",
            "action": "增持",
            "sharesChange": 60000,
            "weightChange": 0.26
          },
          {
            "code": "2383",
            "name": "台光電",
            "action": "增持",
            "sharesChange": 54000,
            "weightChange": 0.34
          },
          {
            "code": "6223",
            "name": "旺矽",
            "action": "增持",
            "sharesChange": 70000,
            "weightChange": 0.25
          }
        ]
      }
    },
    "00980A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動野村臺灣優選",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00980a.tw",
      "fetchedDate": "20261203",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 10.51,
          "shares": 753000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 6.28,
          "shares": 265000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 5.88,
          "shares": 233000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 4.45,
          "shares": 2900000
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 3.64,
          "shares": 84000
        },
        {
          "code": "6213",
          "name": "聯茂",
          "exchange": "TW",
          "weightPct": 3.02,
          "shares": 969000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 2.99,
          "shares": 96000
        },
        {
          "code": "FITXN12",
          "name": "台灣證交所加權股價指數",
          "exchange": "TF",
          "weightPct": 2.98,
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
          "weightPct": 2.85,
          "shares": 2108000
        }
      ],
      "diff": {
        "prevAsOf": "20261202",
        "changes": [
          {
            "code": "6213",
            "name": "聯茂",
            "action": "新增",
            "sharesChange": 969000,
            "weightChange": 3.02
          },
          {
            "code": "2308",
            "name": "台達電",
            "action": "剔除",
            "sharesChange": -404000,
            "weightChange": -2.77
          }
        ]
      }
    },
    "00981A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動統一台股增長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00981a.tw",
      "fetchedDate": "20261203",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 16.32,
          "shares": 20216000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 9.02,
          "shares": 6576000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 7.65,
          "shares": 7732000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 7.55,
          "shares": 5165000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 5.42,
          "shares": 20432000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 5.04,
          "shares": 25561000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 4.75,
          "shares": 2639000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 4.52,
          "shares": 2813000
        },
        {
          "code": "2345",
          "name": "智邦",
          "exchange": "TW",
          "weightPct": 4.49,
          "shares": 8056000
        },
        {
          "code": "FITXN12",
          "name": "台指期貨 2026/12",
          "exchange": "TF",
          "weightPct": 4.41,
          "shares": 1533
        }
      ],
      "diff": {
        "prevAsOf": "20261202",
        "changes": [
          {
            "code": "2383",
            "name": "台光電",
            "action": "增持",
            "sharesChange": 175000,
            "weightChange": 0.59
          },
          {
            "code": "3037",
            "name": "欣興",
            "action": "增持",
            "sharesChange": 600000,
            "weightChange": 0.21
          },
          {
            "code": "3653",
            "name": "健策",
            "action": "增持",
            "sharesChange": 10000,
            "weightChange": 0.06
          }
        ]
      }
    },
    "00982A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動群益台灣強棒",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00982a.tw",
      "fetchedDate": "20261203",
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
          "weightPct": 8.92,
          "shares": 957000
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 8.82,
          "shares": 1609000
        },
        {
          "code": "6531",
          "name": "愛普*",
          "exchange": "TW",
          "weightPct": 6.05,
          "shares": 4637000
        },
        {
          "code": "6139",
          "name": "亞翔",
          "exchange": "TW",
          "weightPct": 5.76,
          "shares": 4018000
        },
        {
          "code": "3491",
          "name": "昇達科",
          "exchange": "TW",
          "weightPct": 5.16,
          "shares": 1330000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 3.66,
          "shares": 369000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 3.29,
          "shares": 301000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 3.16,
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
        "prevAsOf": "20261202",
        "changes": []
      }
    },
    "00984A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動安聯台灣高息",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00984a.tw",
      "fetchedDate": "20261203",
      "holdings": [
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 3.52,
          "shares": 82000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 3.35,
          "shares": 48000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 3.02,
          "shares": 1088000
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 2.9,
          "shares": 115000
        },
        {
          "code": "2603",
          "name": "長榮",
          "exchange": "TW",
          "weightPct": 2.87,
          "shares": 1026000
        },
        {
          "code": "6505",
          "name": "台塑化",
          "exchange": "TW",
          "weightPct": 2.86,
          "shares": 3051000
        },
        {
          "code": "2618",
          "name": "長榮航",
          "exchange": "TW",
          "weightPct": 2.77,
          "shares": 5410000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 2.72,
          "shares": 442000
        },
        {
          "code": "1326",
          "name": "台化",
          "exchange": "TW",
          "weightPct": 2.33,
          "shares": 3306000
        },
        {
          "code": "9933",
          "name": "中鼎",
          "exchange": "TW",
          "weightPct": 2.28,
          "shares": 3566000
        }
      ],
      "diff": {
        "prevAsOf": "20261202",
        "changes": [
          {
            "code": "2454",
            "name": "聯發科",
            "action": "增持",
            "sharesChange": 5000,
            "weightChange": 0.08
          },
          {
            "code": "3443",
            "name": "創意",
            "action": "增持",
            "sharesChange": 13000,
            "weightChange": 1.04
          },
          {
            "code": "2330",
            "name": "台積電",
            "action": "增持",
            "sharesChange": 4000,
            "weightChange": 0.18
          },
          {
            "code": "2603",
            "name": "長榮",
            "action": "增持",
            "sharesChange": 23000,
            "weightChange": 0.13
          },
          {
            "code": "2618",
            "name": "長榮航",
            "action": "增持",
            "sharesChange": 286000,
            "weightChange": 0.14
          },
          {
            "code": "3711",
            "name": "日月光投控",
            "action": "增持",
            "sharesChange": 7000,
            "weightChange": 0.05
          },
          {
            "code": "9933",
            "name": "中鼎",
            "action": "新增",
            "sharesChange": 3566000,
            "weightChange": 2.28
          },
          {
            "code": "2408",
            "name": "南亞科",
            "action": "剔除",
            "sharesChange": -619000,
            "weightChange": -2.45
          }
        ]
      }
    },
    "00985A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動野村台灣50",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00985a.tw",
      "fetchedDate": "20261203",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 12.4,
          "shares": 1432000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 3.7,
          "shares": 236000
        },
        {
          "code": "2303",
          "name": "聯電",
          "exchange": "TW",
          "weightPct": 3.59,
          "shares": 10318000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.51,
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
          "weightPct": 3.05,
          "shares": 4791000
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 2.77,
          "shares": 103000
        },
        {
          "code": "6669",
          "name": "緯穎",
          "exchange": "TW",
          "weightPct": 2.76,
          "shares": 474036
        },
        {
          "code": "2345",
          "name": "智邦",
          "exchange": "TW",
          "weightPct": 2.64,
          "shares": 441000
        },
        {
          "code": "2327",
          "name": "國巨*",
          "exchange": "TW",
          "weightPct": 2.57,
          "shares": 1834000
        }
      ],
      "diff": {
        "prevAsOf": "20261202",
        "changes": [
          {
            "code": "2059",
            "name": "川湖",
            "action": "新增",
            "sharesChange": 103000,
            "weightChange": 2.77
          },
          {
            "code": "6669",
            "name": "緯穎",
            "action": "減持",
            "sharesChange": -77000,
            "weightChange": -0.57
          },
          {
            "code": "2345",
            "name": "智邦",
            "action": "新增",
            "sharesChange": 441000,
            "weightChange": 2.64
          },
          {
            "code": "2327",
            "name": "國巨*",
            "action": "新增",
            "sharesChange": 1834000,
            "weightChange": 2.57
          },
          {
            "code": "6442",
            "name": "光聖",
            "action": "剔除",
            "sharesChange": -781000,
            "weightChange": -3.24
          },
          {
            "code": "7769",
            "name": "鴻勁",
            "action": "剔除",
            "sharesChange": -236000,
            "weightChange": -3.07
          },
          {
            "code": "2308",
            "name": "台達電",
            "action": "剔除",
            "sharesChange": -696000,
            "weightChange": -2.95
          }
        ]
      }
    },
    "00987A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動台新優勢成長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00987a.tw",
      "fetchedDate": "20261203",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 7.19,
          "shares": 70000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 7.06,
          "shares": 38000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 6.54,
          "shares": 52000
        },
        {
          "code": "3665",
          "name": "貿聯-KY",
          "exchange": "TW",
          "weightPct": 4.82,
          "shares": 64000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 4.82,
          "shares": 17000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 4.71,
          "shares": 27000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 4.3,
          "shares": 21000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 4.13,
          "shares": 18000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 3.92,
          "shares": 116000
        },
        {
          "code": "3491",
          "name": "昇達科",
          "exchange": "TW",
          "weightPct": 3.78,
          "shares": 52000
        }
      ],
      "diff": {
        "prevAsOf": "20261202",
        "changes": [
          {
            "code": "3665",
            "name": "貿聯-KY",
            "action": "新增",
            "sharesChange": 64000,
            "weightChange": 4.82
          },
          {
            "code": "1303",
            "name": "南亞",
            "action": "剔除",
            "sharesChange": -317000,
            "weightChange": -3.42
          }
        ]
      }
    },
    "00991A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動復華未來50",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00991a.tw",
      "fetchedDate": "20261203",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 16.34,
          "shares": 4500000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 9.53,
          "shares": 1450000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 8.02,
          "shares": 1300000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 8.01,
          "shares": 1800000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 6.92,
          "shares": 5800000
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 6.2,
          "shares": 550000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 5.99,
          "shares": 15000000
        },
        {
          "code": "3189",
          "name": "景碩",
          "exchange": "TW",
          "weightPct": 4.56,
          "shares": 5000000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 4.26,
          "shares": 4800000
        },
        {
          "code": "8046",
          "name": "南電",
          "exchange": "TW",
          "weightPct": 4.15,
          "shares": 3600000
        }
      ],
      "diff": {
        "prevAsOf": "20261202",
        "changes": [
          {
            "code": "2330",
            "name": "台積電",
            "action": "減持",
            "sharesChange": -300000,
            "weightChange": 0.03
          }
        ]
      }
    },
    "00992A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動群益科技創新",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00992a.tw",
      "fetchedDate": "20261203",
      "holdings": [
        {
          "code": "3665",
          "name": "貿聯-KY",
          "exchange": "TW",
          "weightPct": 6.84,
          "shares": 1731000
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 6.71,
          "shares": 1246000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 6.08,
          "shares": 921000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 5.95,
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
          "weightPct": 5.04,
          "shares": 1355000
        },
        {
          "code": "8996",
          "name": "高力",
          "exchange": "TW",
          "weightPct": 4.96,
          "shares": 1743000
        },
        {
          "code": "3008",
          "name": "大立光",
          "exchange": "TW",
          "weightPct": 4.25,
          "shares": 414000
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 4.04,
          "shares": 242000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 3.9,
          "shares": 364000
        }
      ],
      "diff": {
        "prevAsOf": "20261202",
        "changes": []
      }
    },
    "00993A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動安聯台灣",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00993a.tw",
      "fetchedDate": "20261203",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 12.02,
          "shares": 408000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 9.33,
          "shares": 175000
        },
        {
          "code": "3491",
          "name": "昇達科",
          "exchange": "TW",
          "weightPct": 5.99,
          "shares": 287000
        },
        {
          "code": "3105",
          "name": "穩懋",
          "exchange": "TW",
          "weightPct": 5.75,
          "shares": 799000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 4.51,
          "shares": 466000
        },
        {
          "code": "3189",
          "name": "景碩",
          "exchange": "TW",
          "weightPct": 4.32,
          "shares": 584000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 3.99,
          "shares": 49000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.76,
          "shares": 523000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 3.67,
          "shares": 1134000
        },
        {
          "code": "3665",
          "name": "貿聯-KY",
          "exchange": "TW",
          "weightPct": 2.98,
          "shares": 138000
        }
      ],
      "diff": {
        "prevAsOf": "20261202",
        "changes": [
          {
            "code": "3491",
            "name": "昇達科",
            "action": "增持",
            "sharesChange": 14000,
            "weightChange": 0.13
          },
          {
            "code": "3037",
            "name": "欣興",
            "action": "增持",
            "sharesChange": 30000,
            "weightChange": 0.26
          },
          {
            "code": "3189",
            "name": "景碩",
            "action": "增持",
            "sharesChange": 30000,
            "weightChange": 0.13
          },
          {
            "code": "3443",
            "name": "創意",
            "action": "減持",
            "sharesChange": -10000,
            "weightChange": -0.53
          },
          {
            "code": "1303",
            "name": "南亞",
            "action": "增持",
            "sharesChange": 32000,
            "weightChange": 0
          }
        ]
      }
    },
    "00994A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動第一金台股優",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00994a.tw",
      "fetchedDate": "20261203",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 17.27,
          "shares": 223000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 7.93,
          "shares": 83500
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 7.13,
          "shares": 54101
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 6.47,
          "shares": 254001
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 6.46,
          "shares": 46002
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 5.02,
          "shares": 29000
        },
        {
          "code": "2368",
          "name": "金像電",
          "exchange": "TW",
          "weightPct": 4.21,
          "shares": 136000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 4.19,
          "shares": 19550
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 3.56,
          "shares": 417000
        },
        {
          "code": "6805",
          "name": "富世達",
          "exchange": "TW",
          "weightPct": 3.2,
          "shares": 52000
        }
      ],
      "diff": {
        "prevAsOf": "20261202",
        "changes": [
          {
            "code": "3037",
            "name": "欣興",
            "action": "增持",
            "sharesChange": 15000,
            "weightChange": 0.33
          },
          {
            "code": "2383",
            "name": "台光電",
            "action": "增持",
            "sharesChange": 5000,
            "weightChange": 0.86
          }
        ]
      }
    },
    "00995A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動中信台灣卓越",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00995a.tw",
      "fetchedDate": "20261203",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 9.08,
          "shares": 148000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 8,
          "shares": 72000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 7.3,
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
          "weightPct": 4.65,
          "shares": 38000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 4.52,
          "shares": 33000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.37,
          "shares": 225000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 2.98,
          "shares": 442000
        },
        {
          "code": "5274",
          "name": "信驊",
          "exchange": "TW",
          "weightPct": 2.91,
          "shares": 9800
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 2.88,
          "shares": 17000
        }
      ],
      "diff": {
        "prevAsOf": "20261202",
        "changes": [
          {
            "code": "5274",
            "name": "信驊",
            "action": "新增",
            "sharesChange": 9800,
            "weightChange": 2.91
          },
          {
            "code": "3443",
            "name": "創意",
            "action": "新增",
            "sharesChange": 17000,
            "weightChange": 2.88
          },
          {
            "code": "3665",
            "name": "貿聯-KY",
            "action": "剔除",
            "sharesChange": -63000,
            "weightChange": -2.98
          },
          {
            "code": "3008",
            "name": "大立光",
            "action": "剔除",
            "sharesChange": -24000,
            "weightChange": -2.96
          }
        ]
      }
    },
    "00983A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動中信ARK創新",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00983a.tw",
      "fetchedDate": "20261203",
      "holdings": [
        {
          "code": "TSLA",
          "name": "Tesla",
          "exchange": "US",
          "weightPct": 9.12,
          "shares": 5313
        },
        {
          "code": "SPCX",
          "name": "SpaceX",
          "exchange": "US",
          "weightPct": 8.42,
          "shares": 15108
        },
        {
          "code": "AMZN",
          "name": "Amazon",
          "exchange": "US",
          "weightPct": 5.13,
          "shares": 4823
        },
        {
          "code": "SHOP",
          "name": "Shopify",
          "exchange": "US",
          "weightPct": 4.71,
          "shares": 8253
        },
        {
          "code": "TEM",
          "name": "Tempus",
          "exchange": "US",
          "weightPct": 4.54,
          "shares": 18102
        },
        {
          "code": "META",
          "name": "Meta",
          "exchange": "US",
          "weightPct": 4.51,
          "shares": 1716
        },
        {
          "code": "AMD",
          "name": "AMD",
          "exchange": "US",
          "weightPct": 4.44,
          "shares": 2360
        },
        {
          "code": "MSFT",
          "name": "Microsoft",
          "exchange": "US",
          "weightPct": 4.3,
          "shares": 2229
        },
        {
          "code": "PLTR",
          "name": "Palantir Technologies",
          "exchange": "US",
          "weightPct": 4.01,
          "shares": 5484
        },
        {
          "code": "GOOG",
          "name": "Alphabet - Class C Capital Stock",
          "exchange": "US",
          "weightPct": 3.69,
          "shares": 3073
        }
      ],
      "diff": {
        "prevAsOf": "20261202",
        "changes": [
          {
            "code": "TSLA",
            "name": "Tesla",
            "action": "減持",
            "sharesChange": -12,
            "weightChange": -0.02
          },
          {
            "code": "MSFT",
            "name": "Microsoft",
            "action": "增持",
            "sharesChange": 40,
            "weightChange": -0.12
          },
          {
            "code": "PLTR",
            "name": "Palantir Technologies",
            "action": "增持",
            "sharesChange": 230,
            "weightChange": 0.35
          }
        ]
      }
    },
    "00986A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動台新龍頭成長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00986a.tw",
      "fetchedDate": "20261203",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 8.84,
          "shares": 18000
        },
        {
          "code": "GOOGL",
          "name": "Alphabet - Class A Common Stock",
          "exchange": "US",
          "weightPct": 6.39,
          "shares": 3000
        },
        {
          "code": "MSFT",
          "name": "Microsoft",
          "exchange": "US",
          "weightPct": 5.4,
          "shares": 1600
        },
        {
          "code": "AMZN",
          "name": "Amazon",
          "exchange": "US",
          "weightPct": 5.22,
          "shares": 2800
        },
        {
          "code": "CRWD",
          "name": "CrowdStrike Holdings",
          "exchange": "US",
          "weightPct": 4.96,
          "shares": 3000
        },
        {
          "code": "AMD",
          "name": "AMD",
          "exchange": "US",
          "weightPct": 4.61,
          "shares": 1400
        },
        {
          "code": "LLY",
          "name": "Eli Lilly",
          "exchange": "US",
          "weightPct": 4.4,
          "shares": 450
        },
        {
          "code": "AVGO",
          "name": "Broadcom",
          "exchange": "US",
          "weightPct": 4.37,
          "shares": 1800
        },
        {
          "code": "MU",
          "name": "Micron",
          "exchange": "US",
          "weightPct": 4.16,
          "shares": 800
        },
        {
          "code": "BE",
          "name": "Bloom Energy",
          "exchange": "US",
          "weightPct": 3.23,
          "shares": 2000
        }
      ],
      "diff": {
        "prevAsOf": "20261202",
        "changes": [
          {
            "code": "BE",
            "name": "Bloom Energy",
            "action": "新增",
            "sharesChange": 2000,
            "weightChange": 3.23
          },
          {
            "code": "AAPL",
            "name": "Apple",
            "action": "剔除",
            "sharesChange": -1250,
            "weightChange": -3.21
          }
        ]
      }
    },
    "00990A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動元大AI新經濟",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00990a.tw",
      "fetchedDate": "20261203",
      "holdings": [
        {
          "code": "MSFT",
          "name": "Microsoft",
          "exchange": "US",
          "weightPct": 6.46,
          "shares": 116560
        },
        {
          "code": "GOOGL",
          "name": "Alphabet - Class A Common Stock",
          "exchange": "US",
          "weightPct": 5.57,
          "shares": 159480
        },
        {
          "code": "META",
          "name": "Meta",
          "exchange": "US",
          "weightPct": 4.88,
          "shares": 64600
        },
        {
          "code": "AMZN",
          "name": "Amazon",
          "exchange": "US",
          "weightPct": 4.64,
          "shares": 151860
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 4.18,
          "shares": 518000
        },
        {
          "code": "SNOW",
          "name": "Snowflake",
          "exchange": "US",
          "weightPct": 3.47,
          "shares": 99320
        },
        {
          "code": "PLTR",
          "name": "Palantir Technologies",
          "exchange": "US",
          "weightPct": 3.21,
          "shares": 152542
        },
        {
          "code": "CRWD",
          "name": "CrowdStrike Holdings",
          "exchange": "US",
          "weightPct": 3.13,
          "shares": 115363
        },
        {
          "code": "APP",
          "name": "Applovin",
          "exchange": "US",
          "weightPct": 3.11,
          "shares": 62440
        },
        {
          "code": "PANW",
          "name": "Palo Alto",
          "exchange": "US",
          "weightPct": 3.1,
          "shares": 67000
        }
      ],
      "diff": {
        "prevAsOf": "20261202",
        "changes": [
          {
            "code": "SNOW",
            "name": "Snowflake",
            "action": "新增",
            "sharesChange": 99320,
            "weightChange": 3.47
          },
          {
            "code": "PLTR",
            "name": "Palantir Technologies",
            "action": "新增",
            "sharesChange": 152542,
            "weightChange": 3.21
          },
          {
            "code": "APP",
            "name": "Applovin",
            "action": "新增",
            "sharesChange": 62440,
            "weightChange": 3.11
          },
          {
            "code": "AAPL",
            "name": "Apple",
            "action": "剔除",
            "sharesChange": -93320,
            "weightChange": -3.92
          },
          {
            "code": "LLY",
            "name": "Eli Lilly",
            "action": "剔除",
            "sharesChange": -19380,
            "weightChange": -3.21
          },
          {
            "code": "NET",
            "name": "Cloudflare",
            "action": "剔除",
            "sharesChange": -79260,
            "weightChange": -3.12
          }
        ]
      }
    },
    "00997A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動群益美國增長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00997a.tw",
      "fetchedDate": "20261203",
      "holdings": [
        {
          "code": "AAPL",
          "name": "Apple",
          "exchange": "US",
          "weightPct": 5.28,
          "shares": 41772
        },
        {
          "code": "AMD",
          "name": "AMD",
          "exchange": "US",
          "weightPct": 5.01,
          "shares": 29991
        },
        {
          "code": "MSFT",
          "name": "Microsoft",
          "exchange": "US",
          "weightPct": 4.89,
          "shares": 28556
        },
        {
          "code": "MU",
          "name": "Micron",
          "exchange": "US",
          "weightPct": 4.57,
          "shares": 17373
        },
        {
          "code": "CRWD",
          "name": "CrowdStrike Holdings",
          "exchange": "US",
          "weightPct": 3.79,
          "shares": 45209
        },
        {
          "code": "SPCX",
          "name": "SpaceX",
          "exchange": "US",
          "weightPct": 3.61,
          "shares": 72940
        },
        {
          "code": "STX",
          "name": "Seagate",
          "exchange": "US",
          "weightPct": 3.38,
          "shares": 15810
        },
        {
          "code": "WDC",
          "name": "Western Digital",
          "exchange": "US",
          "weightPct": 3.35,
          "shares": 27614
        },
        {
          "code": "NVDA",
          "name": "NVIDIA",
          "exchange": "US",
          "weightPct": 3.3,
          "shares": 58576
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 3.29,
          "shares": 132000
        }
      ],
      "diff": {
        "prevAsOf": "20261202",
        "changes": []
      }
    }
  },
  "summaryTw": {
    "fundsWithDiff": 12,
    "totalActiveStocks": 26,
    "topBought": [
      {
        "code": "3037",
        "name": "欣興",
        "fundsUp": 3,
        "fundsDown": 0,
        "totalSharesChange": 645000
      },
      {
        "code": "2383",
        "name": "台光電",
        "fundsUp": 3,
        "fundsDown": 0,
        "totalSharesChange": 234000
      },
      {
        "code": "3653",
        "name": "健策",
        "fundsUp": 2,
        "fundsDown": 0,
        "totalSharesChange": 70000
      },
      {
        "code": "3443",
        "name": "創意",
        "fundsUp": 2,
        "fundsDown": 1,
        "totalSharesChange": 20000
      },
      {
        "code": "9933",
        "name": "中鼎",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 3566000
      },
      {
        "code": "2327",
        "name": "國巨*",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 1834000
      },
      {
        "code": "6213",
        "name": "聯茂",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 969000
      },
      {
        "code": "2345",
        "name": "智邦",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 441000
      },
      {
        "code": "2618",
        "name": "長榮航",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 286000
      },
      {
        "code": "2059",
        "name": "川湖",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 103000
      }
    ],
    "topSold": [
      {
        "code": "2308",
        "name": "台達電",
        "fundsUp": 0,
        "fundsDown": 2,
        "totalSharesChange": -1100000
      },
      {
        "code": "6442",
        "name": "光聖",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -781000
      },
      {
        "code": "2408",
        "name": "南亞科",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -619000
      },
      {
        "code": "2330",
        "name": "台積電",
        "fundsUp": 1,
        "fundsDown": 1,
        "totalSharesChange": -296000
      },
      {
        "code": "1303",
        "name": "南亞",
        "fundsUp": 1,
        "fundsDown": 1,
        "totalSharesChange": -285000
      },
      {
        "code": "7769",
        "name": "鴻勁",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -236000
      },
      {
        "code": "6669",
        "name": "緯穎",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -77000
      },
      {
        "code": "3008",
        "name": "大立光",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -24000
      },
      {
        "code": "3665",
        "name": "貿聯-KY",
        "fundsUp": 1,
        "fundsDown": 1,
        "totalSharesChange": 1000
      },
      {
        "code": "3443",
        "name": "創意",
        "fundsUp": 2,
        "fundsDown": 1,
        "totalSharesChange": 20000
      }
    ],
    "concentrationPct": 29.73,
    "concentrationNote": "concentrationPct = 當天買賣異動最明顯的前5支個股，佔全部異動動作數的比例；數字越高代表主動式ETF的買賣行為越集中在少數股票"
  },
  "summaryOverseas": {
    "fundsWithDiff": 4,
    "totalActiveStocks": 9,
    "topBought": [
      {
        "code": "PLTR",
        "name": "Palantir Technologies",
        "fundsUp": 2,
        "fundsDown": 0,
        "totalSharesChange": 152772
      },
      {
        "code": "SNOW",
        "name": "Snowflake",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 99320
      },
      {
        "code": "APP",
        "name": "Applovin",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 62440
      },
      {
        "code": "BE",
        "name": "Bloom Energy",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 2000
      },
      {
        "code": "MSFT",
        "name": "Microsoft",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 40
      }
    ],
    "topSold": [
      {
        "code": "AAPL",
        "name": "Apple",
        "fundsUp": 0,
        "fundsDown": 2,
        "totalSharesChange": -94570
      },
      {
        "code": "NET",
        "name": "Cloudflare",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -79260
      },
      {
        "code": "LLY",
        "name": "Eli Lilly",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -19380
      },
      {
        "code": "TSLA",
        "name": "Tesla",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -12
      }
    ],
    "concentrationPct": 63.64,
    "concentrationNote": "concentrationPct = 當天買賣異動最明顯的前5支個股，佔全部異動動作數的比例；數字越高代表主動式ETF的買賣行為越集中在少數股票"
  }
};

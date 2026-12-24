/**
 * active-etf.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-active-etf.mjs
 *
 * 台股主動式ETF每日持股明細與增減比對。資料來源是 MoneyDJ 第三方頁面
 *（非投信官網或證交所原始揭露），dashboard 引用時請標明來源與日期。
 * ok:false 代表該代號當次抓不到（可能代號不存在、已下市或頁面改版）。
 */
window.ACTIVE_ETF = {
  "fetchedAt": "2026-12-24T23:36:29.715Z",
  "date": "20261225",
  "source": "MoneyDJ理財網 ETF持股狀況頁（第三方資料，非投信/證交所官方原始揭露，逐檔以 fund.source 列出網址）",
  "okCount": 16,
  "totalCount": 16,
  "funds": {
    "00403A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動統一升級50",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00403a.tw",
      "fetchedDate": "20261225",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 18,
          "shares": 9000000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 7.23,
          "shares": 2180000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 6.58,
          "shares": 3000000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 5.58,
          "shares": 1200000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 5.14,
          "shares": 845000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 4.97,
          "shares": 1620000
        },
        {
          "code": "6669",
          "name": "緯穎",
          "exchange": "TW",
          "weightPct": 4.06,
          "shares": 2570956
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 4.03,
          "shares": 7620000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.19,
          "shares": 6650000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 2.79,
          "shares": 1000000
        }
      ],
      "diff": {
        "prevAsOf": "20261224",
        "changes": [
          {
            "code": "6669",
            "name": "緯穎",
            "action": "增持",
            "sharesChange": 120000,
            "weightChange": 0.38
          }
        ]
      }
    },
    "00980A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動野村臺灣優選",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00980a.tw",
      "fetchedDate": "20261225",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 11.43,
          "shares": 753000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 6.67,
          "shares": 265000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 5.42,
          "shares": 233000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 3.81,
          "shares": 2900000
        },
        {
          "code": "2317",
          "name": "鴻海",
          "exchange": "TW",
          "weightPct": 3.4,
          "shares": 2108000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 3.38,
          "shares": 96000
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 3.32,
          "shares": 84000
        },
        {
          "code": "2308",
          "name": "台達電",
          "exchange": "TW",
          "weightPct": 2.99,
          "shares": 404000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 2.91,
          "shares": 725000
        },
        {
          "code": "6213",
          "name": "聯茂",
          "exchange": "TW",
          "weightPct": 2.83,
          "shares": 969000
        }
      ],
      "diff": {
        "prevAsOf": "20261224",
        "changes": [
          {
            "code": "6213",
            "name": "聯茂",
            "action": "新增",
            "sharesChange": 969000,
            "weightChange": 2.83
          },
          {
            "code": "3711",
            "name": "日月光投控",
            "action": "剔除",
            "sharesChange": -771000,
            "weightChange": -2.81
          }
        ]
      }
    },
    "00981A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動統一台股增長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00981a.tw",
      "fetchedDate": "20261225",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 18.2,
          "shares": 20216000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 7.63,
          "shares": 7732000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 7.15,
          "shares": 4793000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 6.84,
          "shares": 4959000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 5.91,
          "shares": 27417000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 5.62,
          "shares": 2689000
        },
        {
          "code": "2345",
          "name": "智邦",
          "exchange": "TW",
          "weightPct": 5.49,
          "shares": 8132000
        },
        {
          "code": "FITXN01",
          "name": "台指期貨 2027/01",
          "exchange": "TF",
          "weightPct": 4.98,
          "shares": 1533
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 4.96,
          "shares": 20843000
        },
        {
          "code": "2308",
          "name": "台達電",
          "exchange": "TW",
          "weightPct": 3.56,
          "shares": 8106000
        }
      ],
      "diff": {
        "prevAsOf": "20261224",
        "changes": [
          {
            "code": "2308",
            "name": "台達電",
            "action": "新增",
            "sharesChange": 8106000,
            "weightChange": 3.56
          },
          {
            "code": "6223",
            "name": "旺矽",
            "action": "剔除",
            "sharesChange": -2813000,
            "weightChange": -3.68
          }
        ]
      }
    },
    "00982A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動群益台灣強棒",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00982a.tw",
      "fetchedDate": "20261225",
      "holdings": [
        {
          "code": "3105",
          "name": "穩懋",
          "exchange": "TW",
          "weightPct": 10,
          "shares": 7059000
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 9,
          "shares": 1609000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 8.87,
          "shares": 957000
        },
        {
          "code": "6139",
          "name": "亞翔",
          "exchange": "TW",
          "weightPct": 6.27,
          "shares": 4018000
        },
        {
          "code": "3491",
          "name": "昇達科",
          "exchange": "TW",
          "weightPct": 5.44,
          "shares": 1330000
        },
        {
          "code": "2316",
          "name": "楠梓電",
          "exchange": "TW",
          "weightPct": 3.58,
          "shares": 8649000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 3.16,
          "shares": 369000
        },
        {
          "code": "5536",
          "name": "聖暉*",
          "exchange": "TW",
          "weightPct": 2.94,
          "shares": 1574000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 2.88,
          "shares": 470000
        },
        {
          "code": "3008",
          "name": "大立光",
          "exchange": "TW",
          "weightPct": 2.76,
          "shares": 270000
        }
      ],
      "diff": {
        "prevAsOf": "20261224",
        "changes": [
          {
            "code": "2316",
            "name": "楠梓電",
            "action": "增持",
            "sharesChange": 479000,
            "weightChange": 0.42
          }
        ]
      }
    },
    "00984A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動安聯台灣高息",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00984a.tw",
      "fetchedDate": "20261225",
      "holdings": [
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 3.85,
          "shares": 50000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 3.4,
          "shares": 81000
        },
        {
          "code": "2603",
          "name": "長榮",
          "exchange": "TW",
          "weightPct": 3.06,
          "shares": 1001000
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 2.91,
          "shares": 115000
        },
        {
          "code": "2618",
          "name": "長榮航",
          "exchange": "TW",
          "weightPct": 2.88,
          "shares": 5287000
        },
        {
          "code": "6505",
          "name": "台塑化",
          "exchange": "TW",
          "weightPct": 2.73,
          "shares": 2983000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 2.62,
          "shares": 432000
        },
        {
          "code": "9933",
          "name": "中鼎",
          "exchange": "TW",
          "weightPct": 2.43,
          "shares": 3481000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 2.33,
          "shares": 1063000
        },
        {
          "code": "1326",
          "name": "台化",
          "exchange": "TW",
          "weightPct": 2.22,
          "shares": 3095000
        }
      ],
      "diff": {
        "prevAsOf": "20261224",
        "changes": []
      }
    },
    "00985A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動野村台灣50",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00985a.tw",
      "fetchedDate": "20261225",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 10.57,
          "shares": 1193000
        },
        {
          "code": "6531",
          "name": "愛普*",
          "exchange": "TW",
          "weightPct": 4.28,
          "shares": 2427000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 4.01,
          "shares": 1889000
        },
        {
          "code": "3036",
          "name": "文曄",
          "exchange": "TW",
          "weightPct": 3.32,
          "shares": 3701000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 3.2,
          "shares": 236000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 3.01,
          "shares": 1285000
        },
        {
          "code": "6285",
          "name": "啟碁",
          "exchange": "TW",
          "weightPct": 3.01,
          "shares": 2587000
        },
        {
          "code": "2303",
          "name": "聯電",
          "exchange": "TW",
          "weightPct": 2.95,
          "shares": 8583000
        },
        {
          "code": "6669",
          "name": "緯穎",
          "exchange": "TW",
          "weightPct": 2.88,
          "shares": 411036
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 2.79,
          "shares": 121000
        }
      ],
      "diff": {
        "prevAsOf": "20261224",
        "changes": []
      }
    },
    "00987A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動台新優勢成長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00987a.tw",
      "fetchedDate": "20261225",
      "holdings": [
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 7.87,
          "shares": 38000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 7.71,
          "shares": 52000
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 7.3,
          "shares": 54000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 6.98,
          "shares": 17000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 6.05,
          "shares": 27000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 5.65,
          "shares": 18000
        },
        {
          "code": "9933",
          "name": "中鼎",
          "exchange": "TW",
          "weightPct": 5.54,
          "shares": 1488000
        },
        {
          "code": "3491",
          "name": "昇達科",
          "exchange": "TW",
          "weightPct": 5.14,
          "shares": 52000
        },
        {
          "code": "3264",
          "name": "欣銓",
          "exchange": "TW",
          "weightPct": 4.9,
          "shares": 530000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 4.15,
          "shares": 116000
        }
      ],
      "diff": {
        "prevAsOf": "20261224",
        "changes": [
          {
            "code": "3037",
            "name": "欣興",
            "action": "新增",
            "sharesChange": 116000,
            "weightChange": 4.15
          },
          {
            "code": "6223",
            "name": "旺矽",
            "action": "剔除",
            "sharesChange": -21000,
            "weightChange": -4.09
          }
        ]
      }
    },
    "00991A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動復華未來50",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00991a.tw",
      "fetchedDate": "20261225",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 17.28,
          "shares": 4000000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 9.6,
          "shares": 1450000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 8.95,
          "shares": 1250000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 8.53,
          "shares": 1800000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 6.63,
          "shares": 5800000
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 6.19,
          "shares": 550000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 5.61,
          "shares": 15000000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 4.97,
          "shares": 4800000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 4.82,
          "shares": 480000
        },
        {
          "code": "2345",
          "name": "智邦",
          "exchange": "TW",
          "weightPct": 4.7,
          "shares": 1450000
        }
      ],
      "diff": {
        "prevAsOf": "20261224",
        "changes": []
      }
    },
    "00992A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動群益科技創新",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00992a.tw",
      "fetchedDate": "20261225",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 7.35,
          "shares": 1246000
        },
        {
          "code": "2345",
          "name": "智邦",
          "exchange": "TW",
          "weightPct": 5.99,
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
          "weightPct": 5.89,
          "shares": 1743000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 5.58,
          "shares": 617000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 4.6,
          "shares": 471000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 4.52,
          "shares": 252000
        },
        {
          "code": "3008",
          "name": "大立光",
          "exchange": "TW",
          "weightPct": 4.46,
          "shares": 414000
        },
        {
          "code": "3661",
          "name": "世芯-KY",
          "exchange": "TW",
          "weightPct": 4.2,
          "shares": 366000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 4.2,
          "shares": 2691000
        }
      ],
      "diff": {
        "prevAsOf": "20261224",
        "changes": []
      }
    },
    "00993A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動安聯台灣",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00993a.tw",
      "fetchedDate": "20261225",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 12.82,
          "shares": 405000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 8.49,
          "shares": 175000
        },
        {
          "code": "3491",
          "name": "昇達科",
          "exchange": "TW",
          "weightPct": 6.59,
          "shares": 285000
        },
        {
          "code": "3105",
          "name": "穩懋",
          "exchange": "TW",
          "weightPct": 6.4,
          "shares": 799000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 4.62,
          "shares": 48000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.94,
          "shares": 519000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 3.88,
          "shares": 463000
        },
        {
          "code": "3189",
          "name": "景碩",
          "exchange": "TW",
          "weightPct": 3.1,
          "shares": 580000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 3.08,
          "shares": 1126000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 2.79,
          "shares": 38000
        }
      ],
      "diff": {
        "prevAsOf": "20261224",
        "changes": []
      }
    },
    "00994A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動第一金台股優",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00994a.tw",
      "fetchedDate": "20261225",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 16.89,
          "shares": 192000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 7.89,
          "shares": 54101
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 6.41,
          "shares": 66500
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 5.91,
          "shares": 254001
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 5,
          "shares": 24500
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 4.45,
          "shares": 33002
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 4.42,
          "shares": 16550
        },
        {
          "code": "2345",
          "name": "智邦",
          "exchange": "TW",
          "weightPct": 3.82,
          "shares": 58000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.5,
          "shares": 166002
        },
        {
          "code": "3661",
          "name": "世芯-KY",
          "exchange": "TW",
          "weightPct": 2.99,
          "shares": 17500
        }
      ],
      "diff": {
        "prevAsOf": "20261224",
        "changes": []
      }
    },
    "00995A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動中信台灣卓越",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00995a.tw",
      "fetchedDate": "20261225",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 9.35,
          "shares": 145000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 7.5,
          "shares": 70000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 5.67,
          "shares": 80000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 5.11,
          "shares": 330000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 5.05,
          "shares": 51000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 4.95,
          "shares": 33000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 3.53,
          "shares": 18000
        },
        {
          "code": "2308",
          "name": "台達電",
          "exchange": "TW",
          "weightPct": 3.06,
          "shares": 97000
        },
        {
          "code": "5274",
          "name": "信驊",
          "exchange": "TW",
          "weightPct": 2.88,
          "shares": 9800
        },
        {
          "code": "3008",
          "name": "大立光",
          "exchange": "TW",
          "weightPct": 2.83,
          "shares": 24000
        }
      ],
      "diff": {
        "prevAsOf": "20261224",
        "changes": [
          {
            "code": "2330",
            "name": "台積電",
            "action": "減持",
            "sharesChange": -3000,
            "weightChange": -0.19
          },
          {
            "code": "2308",
            "name": "台達電",
            "action": "新增",
            "sharesChange": 97000,
            "weightChange": 3.06
          },
          {
            "code": "6510",
            "name": "精測",
            "action": "剔除",
            "sharesChange": -54000,
            "weightChange": -2.89
          }
        ]
      }
    },
    "00983A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動中信ARK創新",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00983a.tw",
      "fetchedDate": "20261225",
      "holdings": [
        {
          "code": "SPCX",
          "name": "SpaceX",
          "exchange": "US",
          "weightPct": 8.96,
          "shares": 13788
        },
        {
          "code": "TSLA",
          "name": "Tesla",
          "exchange": "US",
          "weightPct": 8.83,
          "shares": 5342
        },
        {
          "code": "SHOP",
          "name": "Shopify",
          "exchange": "US",
          "weightPct": 5.75,
          "shares": 7686
        },
        {
          "code": "AMZN",
          "name": "Amazon",
          "exchange": "US",
          "weightPct": 5.53,
          "shares": 4823
        },
        {
          "code": "META",
          "name": "Meta",
          "exchange": "US",
          "weightPct": 5.26,
          "shares": 1716
        },
        {
          "code": "AMD",
          "name": "AMD",
          "exchange": "US",
          "weightPct": 5.16,
          "shares": 2523
        },
        {
          "code": "PLTR",
          "name": "Palantir Technologies",
          "exchange": "US",
          "weightPct": 4.92,
          "shares": 5649
        },
        {
          "code": "TEM",
          "name": "Tempus",
          "exchange": "US",
          "weightPct": 4.62,
          "shares": 16411
        },
        {
          "code": "TSM",
          "name": "TSMC(ADR)",
          "exchange": "US",
          "weightPct": 4.36,
          "shares": 2974
        },
        {
          "code": "MSFT",
          "name": "Microsoft",
          "exchange": "US",
          "weightPct": 4.16,
          "shares": 2153
        }
      ],
      "diff": {
        "prevAsOf": "20261224",
        "changes": []
      }
    },
    "00986A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動台新龍頭成長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00986a.tw",
      "fetchedDate": "20261225",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 7.97,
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
          "weightPct": 5.47,
          "shares": 3000
        },
        {
          "code": "AMZN",
          "name": "Amazon",
          "exchange": "US",
          "weightPct": 5.43,
          "shares": 2800
        },
        {
          "code": "AVGO",
          "name": "Broadcom",
          "exchange": "US",
          "weightPct": 5.11,
          "shares": 1800
        },
        {
          "code": "MSFT",
          "name": "Microsoft",
          "exchange": "US",
          "weightPct": 4.9,
          "shares": 1500
        },
        {
          "code": "AMD",
          "name": "AMD",
          "exchange": "US",
          "weightPct": 4.85,
          "shares": 1400
        },
        {
          "code": "LLY",
          "name": "Eli Lilly",
          "exchange": "US",
          "weightPct": 4.25,
          "shares": 450
        },
        {
          "code": "PLTR",
          "name": "Palantir Technologies",
          "exchange": "US",
          "weightPct": 3.39,
          "shares": 2300
        },
        {
          "code": "NET",
          "name": "Cloudflare",
          "exchange": "US",
          "weightPct": 3.37,
          "shares": 1200
        }
      ],
      "diff": {
        "prevAsOf": "20261224",
        "changes": [
          {
            "code": "PLTR",
            "name": "Palantir Technologies",
            "action": "新增",
            "sharesChange": 2300,
            "weightChange": 3.39
          },
          {
            "code": "NET",
            "name": "Cloudflare",
            "action": "新增",
            "sharesChange": 1200,
            "weightChange": 3.37
          },
          {
            "code": "MU",
            "name": "Micron",
            "action": "剔除",
            "sharesChange": -800,
            "weightChange": -4.42
          },
          {
            "code": "LITE",
            "name": "Lumentum",
            "action": "剔除",
            "sharesChange": -780,
            "weightChange": -3.53
          }
        ]
      }
    },
    "00990A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動元大AI新經濟",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00990a.tw",
      "fetchedDate": "20261225",
      "holdings": [
        {
          "code": "ANT",
          "name": "Anthropic",
          "exchange": "US",
          "weightPct": 7.32,
          "shares": 387800
        },
        {
          "code": "META",
          "name": "Meta",
          "exchange": "US",
          "weightPct": 6.76,
          "shares": 75040
        },
        {
          "code": "PLTR",
          "name": "Palantir Technologies",
          "exchange": "US",
          "weightPct": 5.92,
          "shares": 230642
        },
        {
          "code": "NET",
          "name": "Cloudflare",
          "exchange": "US",
          "weightPct": 5.85,
          "shares": 119820
        },
        {
          "code": "PANW",
          "name": "Palo Alto",
          "exchange": "US",
          "weightPct": 5.79,
          "shares": 94440
        },
        {
          "code": "GOOGL",
          "name": "Alphabet - Class A Common Stock",
          "exchange": "US",
          "weightPct": 5.7,
          "shares": 159480
        },
        {
          "code": "APP",
          "name": "Applovin",
          "exchange": "US",
          "weightPct": 4.97,
          "shares": 81120
        },
        {
          "code": "BE",
          "name": "Bloom Energy",
          "exchange": "US",
          "weightPct": 4.76,
          "shares": 177407
        },
        {
          "code": "CRWD",
          "name": "CrowdStrike Holdings",
          "exchange": "US",
          "weightPct": 4.67,
          "shares": 147063
        },
        {
          "code": "ANET",
          "name": "Arista Networks",
          "exchange": "US",
          "weightPct": 4.41,
          "shares": 154100
        }
      ],
      "diff": {
        "prevAsOf": "20261224",
        "changes": []
      }
    },
    "00997A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動群益美國增長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00997a.tw",
      "fetchedDate": "20261225",
      "holdings": [
        {
          "code": "META",
          "name": "Meta",
          "exchange": "US",
          "weightPct": 5.75,
          "shares": 21757
        },
        {
          "code": "PANW",
          "name": "Palo Alto",
          "exchange": "US",
          "weightPct": 5.19,
          "shares": 28909
        },
        {
          "code": "PLTR",
          "name": "Palantir Technologies",
          "exchange": "US",
          "weightPct": 5.19,
          "shares": 69089
        },
        {
          "code": "AAPL",
          "name": "Apple",
          "exchange": "US",
          "weightPct": 5.17,
          "shares": 41772
        },
        {
          "code": "FTNT",
          "name": "Fortinet",
          "exchange": "US",
          "weightPct": 4.66,
          "shares": 64663
        },
        {
          "code": "CRWD",
          "name": "CrowdStrike Holdings",
          "exchange": "US",
          "weightPct": 4.2,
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
          "weightPct": 3.51,
          "shares": 41873
        },
        {
          "code": "WDC",
          "name": "Western Digital",
          "exchange": "US",
          "weightPct": 3.51,
          "shares": 26746
        },
        {
          "code": "MSFT",
          "name": "Microsoft",
          "exchange": "US",
          "weightPct": 3.32,
          "shares": 19946
        }
      ],
      "diff": {
        "prevAsOf": "20261224",
        "changes": []
      }
    }
  },
  "summaryTw": {
    "fundsWithDiff": 12,
    "totalActiveStocks": 9,
    "topBought": [
      {
        "code": "2308",
        "name": "台達電",
        "fundsUp": 2,
        "fundsDown": 0,
        "totalSharesChange": 8203000
      },
      {
        "code": "6213",
        "name": "聯茂",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 969000
      },
      {
        "code": "2316",
        "name": "楠梓電",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 479000
      },
      {
        "code": "6669",
        "name": "緯穎",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 120000
      },
      {
        "code": "3037",
        "name": "欣興",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 116000
      }
    ],
    "topSold": [
      {
        "code": "6223",
        "name": "旺矽",
        "fundsUp": 0,
        "fundsDown": 2,
        "totalSharesChange": -2834000
      },
      {
        "code": "3711",
        "name": "日月光投控",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -771000
      },
      {
        "code": "6510",
        "name": "精測",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -54000
      },
      {
        "code": "2330",
        "name": "台積電",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -3000
      }
    ],
    "concentrationPct": 63.64,
    "concentrationNote": "concentrationPct = 當天買賣異動最明顯的前5支個股，佔全部異動動作數的比例；數字越高代表主動式ETF的買賣行為越集中在少數股票"
  },
  "summaryOverseas": {
    "fundsWithDiff": 4,
    "totalActiveStocks": 4,
    "topBought": [
      {
        "code": "PLTR",
        "name": "Palantir Technologies",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 2300
      },
      {
        "code": "NET",
        "name": "Cloudflare",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 1200
      }
    ],
    "topSold": [
      {
        "code": "MU",
        "name": "Micron",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -800
      },
      {
        "code": "LITE",
        "name": "Lumentum",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -780
      }
    ],
    "concentrationPct": 100,
    "concentrationNote": "concentrationPct = 當天買賣異動最明顯的前5支個股，佔全部異動動作數的比例；數字越高代表主動式ETF的買賣行為越集中在少數股票"
  }
};

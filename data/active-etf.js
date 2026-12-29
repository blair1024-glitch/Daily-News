/**
 * active-etf.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-active-etf.mjs
 *
 * 台股主動式ETF每日持股明細與增減比對。資料來源是 MoneyDJ 第三方頁面
 *（非投信官網或證交所原始揭露），dashboard 引用時請標明來源與日期。
 * ok:false 代表該代號當次抓不到（可能代號不存在、已下市或頁面改版）。
 */
window.ACTIVE_ETF = {
  "fetchedAt": "2026-12-29T23:36:35.077Z",
  "date": "20261230",
  "source": "MoneyDJ理財網 ETF持股狀況頁（第三方資料，非投信/證交所官方原始揭露，逐檔以 fund.source 列出網址）",
  "okCount": 16,
  "totalCount": 16,
  "funds": {
    "00403A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動統一升級50",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00403a.tw",
      "fetchedDate": "20261230",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 17.58,
          "shares": 9000000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 7.31,
          "shares": 2180000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 6.87,
          "shares": 3000000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 6.04,
          "shares": 1200000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 5.12,
          "shares": 1620000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 5.11,
          "shares": 845000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 4.23,
          "shares": 7620000
        },
        {
          "code": "6669",
          "name": "緯穎",
          "exchange": "TW",
          "weightPct": 3.85,
          "shares": 2570956
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.16,
          "shares": 6650000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 2.86,
          "shares": 1000000
        }
      ],
      "diff": {
        "prevAsOf": "20261229",
        "changes": []
      }
    },
    "00980A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動野村臺灣優選",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00980a.tw",
      "fetchedDate": "20261230",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 11,
          "shares": 753000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 6.65,
          "shares": 265000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 5.51,
          "shares": 233000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 3.76,
          "shares": 2900000
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 3.7,
          "shares": 84000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 3.61,
          "shares": 96000
        },
        {
          "code": "2317",
          "name": "鴻海",
          "exchange": "TW",
          "weightPct": 3.3,
          "shares": 2108000
        },
        {
          "code": "2308",
          "name": "台達電",
          "exchange": "TW",
          "weightPct": 3.03,
          "shares": 404000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 3.01,
          "shares": 725000
        },
        {
          "code": "6213",
          "name": "聯茂",
          "exchange": "TW",
          "weightPct": 2.81,
          "shares": 969000
        }
      ],
      "diff": {
        "prevAsOf": "20261229",
        "changes": []
      }
    },
    "00981A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動統一台股增長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00981a.tw",
      "fetchedDate": "20261230",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 17.58,
          "shares": 20216000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 7.88,
          "shares": 7732000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 7.16,
          "shares": 4793000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 6.98,
          "shares": 4959000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 6.02,
          "shares": 2689000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 5.79,
          "shares": 27417000
        },
        {
          "code": "2345",
          "name": "智邦",
          "exchange": "TW",
          "weightPct": 5.65,
          "shares": 8132000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 5.15,
          "shares": 20843000
        },
        {
          "code": "FITXN01",
          "name": "台指期貨 2027/01",
          "exchange": "TF",
          "weightPct": 4.87,
          "shares": 1533
        },
        {
          "code": "2308",
          "name": "台達電",
          "exchange": "TW",
          "weightPct": 3.62,
          "shares": 8106000
        }
      ],
      "diff": {
        "prevAsOf": "20261229",
        "changes": []
      }
    },
    "00982A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動群益台灣強棒",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00982a.tw",
      "fetchedDate": "20261230",
      "holdings": [
        {
          "code": "3105",
          "name": "穩懋",
          "exchange": "TW",
          "weightPct": 10,
          "shares": 6800000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 8.96,
          "shares": 957000
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 8.77,
          "shares": 1609000
        },
        {
          "code": "6139",
          "name": "亞翔",
          "exchange": "TW",
          "weightPct": 6.31,
          "shares": 4018000
        },
        {
          "code": "3491",
          "name": "昇達科",
          "exchange": "TW",
          "weightPct": 5.05,
          "shares": 1330000
        },
        {
          "code": "2316",
          "name": "楠梓電",
          "exchange": "TW",
          "weightPct": 4.1,
          "shares": 10449000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 3.26,
          "shares": 369000
        },
        {
          "code": "5536",
          "name": "聖暉*",
          "exchange": "TW",
          "weightPct": 3.25,
          "shares": 1630000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 3.01,
          "shares": 470000
        },
        {
          "code": "3008",
          "name": "大立光",
          "exchange": "TW",
          "weightPct": 2.93,
          "shares": 270000
        }
      ],
      "diff": {
        "prevAsOf": "20261229",
        "changes": [
          {
            "code": "3105",
            "name": "穩懋",
            "action": "減持",
            "sharesChange": -256000,
            "weightChange": 0.18
          },
          {
            "code": "5536",
            "name": "聖暉*",
            "action": "增持",
            "sharesChange": 56000,
            "weightChange": 0.16
          }
        ]
      }
    },
    "00984A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動安聯台灣高息",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00984a.tw",
      "fetchedDate": "20261230",
      "holdings": [
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 3.86,
          "shares": 50000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 3.47,
          "shares": 81000
        },
        {
          "code": "2603",
          "name": "長榮",
          "exchange": "TW",
          "weightPct": 3.04,
          "shares": 1001000
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 2.87,
          "shares": 115000
        },
        {
          "code": "2618",
          "name": "長榮航",
          "exchange": "TW",
          "weightPct": 2.83,
          "shares": 5287000
        },
        {
          "code": "6505",
          "name": "台塑化",
          "exchange": "TW",
          "weightPct": 2.71,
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
          "weightPct": 2.36,
          "shares": 3481000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 2.35,
          "shares": 1063000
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
        "prevAsOf": "20261229",
        "changes": []
      }
    },
    "00985A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動野村台灣50",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00985a.tw",
      "fetchedDate": "20261230",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 10.27,
          "shares": 1193000
        },
        {
          "code": "6531",
          "name": "愛普*",
          "exchange": "TW",
          "weightPct": 4.29,
          "shares": 2427000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.95,
          "shares": 1889000
        },
        {
          "code": "3189",
          "name": "景碩",
          "exchange": "TW",
          "weightPct": 3.73,
          "shares": 2368000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 3.29,
          "shares": 236000
        },
        {
          "code": "3036",
          "name": "文曄",
          "exchange": "TW",
          "weightPct": 3.17,
          "shares": 3618000
        },
        {
          "code": "8046",
          "name": "南電",
          "exchange": "TW",
          "weightPct": 3.17,
          "shares": 1582000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 3.14,
          "shares": 1285000
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 3.14,
          "shares": 121000
        },
        {
          "code": "2303",
          "name": "聯電",
          "exchange": "TW",
          "weightPct": 2.93,
          "shares": 8583000
        }
      ],
      "diff": {
        "prevAsOf": "20261229",
        "changes": [
          {
            "code": "3189",
            "name": "景碩",
            "action": "新增",
            "sharesChange": 2368000,
            "weightChange": 3.73
          },
          {
            "code": "3036",
            "name": "文曄",
            "action": "減持",
            "sharesChange": -83000,
            "weightChange": -0.3
          },
          {
            "code": "8046",
            "name": "南電",
            "action": "新增",
            "sharesChange": 1582000,
            "weightChange": 3.17
          },
          {
            "code": "6285",
            "name": "啟碁",
            "action": "剔除",
            "sharesChange": -2587000,
            "weightChange": -2.84
          },
          {
            "code": "6669",
            "name": "緯穎",
            "action": "剔除",
            "sharesChange": -411036,
            "weightChange": -2.73
          }
        ]
      }
    },
    "00987A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動台新優勢成長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00987a.tw",
      "fetchedDate": "20261230",
      "holdings": [
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 7.69,
          "shares": 38000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 7.62,
          "shares": 52000
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 6.75,
          "shares": 54000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 6.58,
          "shares": 17000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 5.8,
          "shares": 18000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 5.79,
          "shares": 27000
        },
        {
          "code": "9933",
          "name": "中鼎",
          "exchange": "TW",
          "weightPct": 5.06,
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
          "weightPct": 4.12,
          "shares": 116000
        }
      ],
      "diff": {
        "prevAsOf": "20261229",
        "changes": []
      }
    },
    "00991A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動復華未來50",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00991a.tw",
      "fetchedDate": "20261230",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 16.37,
          "shares": 4000000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 9.61,
          "shares": 1450000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 8.78,
          "shares": 1250000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 8.64,
          "shares": 1800000
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 6.79,
          "shares": 550000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 6.74,
          "shares": 5800000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 5.45,
          "shares": 15000000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 5.06,
          "shares": 480000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 4.77,
          "shares": 4800000
        },
        {
          "code": "2345",
          "name": "智邦",
          "exchange": "TW",
          "weightPct": 4.74,
          "shares": 1450000
        }
      ],
      "diff": {
        "prevAsOf": "20261229",
        "changes": []
      }
    },
    "00992A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動群益科技創新",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00992a.tw",
      "fetchedDate": "20261230",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 7.07,
          "shares": 1246000
        },
        {
          "code": "2345",
          "name": "智邦",
          "exchange": "TW",
          "weightPct": 6.14,
          "shares": 1355000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 6.13,
          "shares": 921000
        },
        {
          "code": "8996",
          "name": "高力",
          "exchange": "TW",
          "weightPct": 5.75,
          "shares": 1743000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 5.67,
          "shares": 617000
        },
        {
          "code": "3008",
          "name": "大立光",
          "exchange": "TW",
          "weightPct": 4.67,
          "shares": 414000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 4.59,
          "shares": 471000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 4.43,
          "shares": 252000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 4.34,
          "shares": 2691000
        },
        {
          "code": "2059",
          "name": "川湖",
          "exchange": "TW",
          "weightPct": 4.14,
          "shares": 242000
        }
      ],
      "diff": {
        "prevAsOf": "20261229",
        "changes": []
      }
    },
    "00993A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動安聯台灣",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00993a.tw",
      "fetchedDate": "20261230",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 12.36,
          "shares": 405000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 8.05,
          "shares": 163000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 5.1,
          "shares": 54000
        },
        {
          "code": "3105",
          "name": "穩懋",
          "exchange": "TW",
          "weightPct": 5.01,
          "shares": 609000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 4.66,
          "shares": 89000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 3.62,
          "shares": 46000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 3.51,
          "shares": 98000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 3.49,
          "shares": 403000
        },
        {
          "code": "3529",
          "name": "力旺",
          "exchange": "TW",
          "weightPct": 3.3,
          "shares": 58000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.17,
          "shares": 427000
        }
      ],
      "diff": {
        "prevAsOf": "20261229",
        "changes": [
          {
            "code": "2383",
            "name": "台光電",
            "action": "減持",
            "sharesChange": -12000,
            "weightChange": -0.3
          },
          {
            "code": "3443",
            "name": "創意",
            "action": "增持",
            "sharesChange": 6000,
            "weightChange": 0.77
          },
          {
            "code": "3105",
            "name": "穩懋",
            "action": "減持",
            "sharesChange": -190000,
            "weightChange": -1.27
          },
          {
            "code": "2454",
            "name": "聯發科",
            "action": "新增",
            "sharesChange": 89000,
            "weightChange": 4.66
          },
          {
            "code": "3653",
            "name": "健策",
            "action": "增持",
            "sharesChange": 8000,
            "weightChange": 0.71
          },
          {
            "code": "3017",
            "name": "奇鋐",
            "action": "新增",
            "sharesChange": 98000,
            "weightChange": 3.51
          },
          {
            "code": "3037",
            "name": "欣興",
            "action": "減持",
            "sharesChange": -60000,
            "weightChange": -0.35
          },
          {
            "code": "3529",
            "name": "力旺",
            "action": "新增",
            "sharesChange": 58000,
            "weightChange": 3.3
          },
          {
            "code": "3711",
            "name": "日月光投控",
            "action": "減持",
            "sharesChange": -92000,
            "weightChange": -0.7
          },
          {
            "code": "3491",
            "name": "昇達科",
            "action": "剔除",
            "sharesChange": -285000,
            "weightChange": -6.43
          },
          {
            "code": "3189",
            "name": "景碩",
            "action": "剔除",
            "sharesChange": -580000,
            "weightChange": -3.09
          },
          {
            "code": "1303",
            "name": "南亞",
            "action": "剔除",
            "sharesChange": -1126000,
            "weightChange": -3.04
          }
        ]
      }
    },
    "00994A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動第一金台股優",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00994a.tw",
      "fetchedDate": "20261230",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 16.45,
          "shares": 192000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 7.95,
          "shares": 54101
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 6.73,
          "shares": 30500
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 6.68,
          "shares": 66500
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 6.18,
          "shares": 254001
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 4.57,
          "shares": 33002
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 4.39,
          "shares": 16550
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
          "weightPct": 3.45,
          "shares": 166002
        },
        {
          "code": "2308",
          "name": "台達電",
          "exchange": "TW",
          "weightPct": 2.77,
          "shares": 63000
        }
      ],
      "diff": {
        "prevAsOf": "20261229",
        "changes": [
          {
            "code": "3653",
            "name": "健策",
            "action": "增持",
            "sharesChange": 6000,
            "weightChange": 1.5
          },
          {
            "code": "2308",
            "name": "台達電",
            "action": "新增",
            "sharesChange": 63000,
            "weightChange": 2.77
          },
          {
            "code": "3044",
            "name": "健鼎",
            "action": "剔除",
            "sharesChange": -139000,
            "weightChange": -2.79
          }
        ]
      }
    },
    "00995A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動中信台灣卓越",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00995a.tw",
      "fetchedDate": "20261230",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 9.18,
          "shares": 145000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 7.59,
          "shares": 70000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 5.93,
          "shares": 80000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 5.37,
          "shares": 33000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 5.22,
          "shares": 51000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 5.07,
          "shares": 330000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 3.52,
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
          "weightPct": 3.14,
          "shares": 25000
        },
        {
          "code": "5274",
          "name": "信驊",
          "exchange": "TW",
          "weightPct": 2.89,
          "shares": 9800
        }
      ],
      "diff": {
        "prevAsOf": "20261229",
        "changes": [
          {
            "code": "3008",
            "name": "大立光",
            "action": "增持",
            "sharesChange": 1000,
            "weightChange": 0.13
          }
        ]
      }
    },
    "00983A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動中信ARK創新",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00983a.tw",
      "fetchedDate": "20261230",
      "holdings": [
        {
          "code": "SPCX",
          "name": "SpaceX",
          "exchange": "US",
          "weightPct": 8.98,
          "shares": 13788
        },
        {
          "code": "TSLA",
          "name": "Tesla",
          "exchange": "US",
          "weightPct": 8.71,
          "shares": 5342
        },
        {
          "code": "SHOP",
          "name": "Shopify",
          "exchange": "US",
          "weightPct": 5.68,
          "shares": 7686
        },
        {
          "code": "AMZN",
          "name": "Amazon",
          "exchange": "US",
          "weightPct": 5.58,
          "shares": 4823
        },
        {
          "code": "META",
          "name": "Meta",
          "exchange": "US",
          "weightPct": 5.29,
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
          "weightPct": 4.94,
          "shares": 5649
        },
        {
          "code": "TEM",
          "name": "Tempus",
          "exchange": "US",
          "weightPct": 4.56,
          "shares": 16411
        },
        {
          "code": "TSM",
          "name": "TSMC(ADR)",
          "exchange": "US",
          "weightPct": 4.37,
          "shares": 2974
        },
        {
          "code": "MSFT",
          "name": "Microsoft",
          "exchange": "US",
          "weightPct": 4.22,
          "shares": 2153
        }
      ],
      "diff": {
        "prevAsOf": "20261229",
        "changes": []
      }
    },
    "00986A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動台新龍頭成長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00986a.tw",
      "fetchedDate": "20261230",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 8.29,
          "shares": 18000
        },
        {
          "code": "GOOGL",
          "name": "Alphabet - Class A Common Stock",
          "exchange": "US",
          "weightPct": 6.25,
          "shares": 3000
        },
        {
          "code": "CRWD",
          "name": "CrowdStrike Holdings",
          "exchange": "US",
          "weightPct": 5.58,
          "shares": 3000
        },
        {
          "code": "AMZN",
          "name": "Amazon",
          "exchange": "US",
          "weightPct": 5.51,
          "shares": 2800
        },
        {
          "code": "AVGO",
          "name": "Broadcom",
          "exchange": "US",
          "weightPct": 5.22,
          "shares": 1800
        },
        {
          "code": "MSFT",
          "name": "Microsoft",
          "exchange": "US",
          "weightPct": 4.99,
          "shares": 1500
        },
        {
          "code": "AMD",
          "name": "AMD",
          "exchange": "US",
          "weightPct": 4.86,
          "shares": 1400
        },
        {
          "code": "LLY",
          "name": "Eli Lilly",
          "exchange": "US",
          "weightPct": 4.35,
          "shares": 450
        },
        {
          "code": "PLTR",
          "name": "Palantir Technologies",
          "exchange": "US",
          "weightPct": 3.41,
          "shares": 2300
        },
        {
          "code": "NET",
          "name": "Cloudflare",
          "exchange": "US",
          "weightPct": 3.39,
          "shares": 1200
        }
      ],
      "diff": {
        "prevAsOf": "20261229",
        "changes": []
      }
    },
    "00990A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動元大AI新經濟",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00990a.tw",
      "fetchedDate": "20261230",
      "holdings": [
        {
          "code": "ANT",
          "name": "Anthropic",
          "exchange": "US",
          "weightPct": 7.37,
          "shares": 387800
        },
        {
          "code": "META",
          "name": "Meta",
          "exchange": "US",
          "weightPct": 6.99,
          "shares": 77800
        },
        {
          "code": "PLTR",
          "name": "Palantir Technologies",
          "exchange": "US",
          "weightPct": 5.88,
          "shares": 230642
        },
        {
          "code": "NET",
          "name": "Cloudflare",
          "exchange": "US",
          "weightPct": 5.82,
          "shares": 119820
        },
        {
          "code": "PANW",
          "name": "Palo Alto",
          "exchange": "US",
          "weightPct": 5.82,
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
          "weightPct": 4.99,
          "shares": 81120
        },
        {
          "code": "CRWD",
          "name": "CrowdStrike Holdings",
          "exchange": "US",
          "weightPct": 4.7,
          "shares": 147063
        },
        {
          "code": "BE",
          "name": "Bloom Energy",
          "exchange": "US",
          "weightPct": 4.68,
          "shares": 177407
        },
        {
          "code": "AVGO",
          "name": "Broadcom",
          "exchange": "US",
          "weightPct": 4.22,
          "shares": 84680
        }
      ],
      "diff": {
        "prevAsOf": "20261229",
        "changes": [
          {
            "code": "AVGO",
            "name": "Broadcom",
            "action": "新增",
            "sharesChange": 84680,
            "weightChange": 4.22
          },
          {
            "code": "ANET",
            "name": "Arista Networks",
            "action": "剔除",
            "sharesChange": -154100,
            "weightChange": -4.42
          }
        ]
      }
    },
    "00997A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動群益美國增長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00997a.tw",
      "fetchedDate": "20261230",
      "holdings": [
        {
          "code": "META",
          "name": "Meta",
          "exchange": "US",
          "weightPct": 5.75,
          "shares": 21757
        },
        {
          "code": "PLTR",
          "name": "Palantir Technologies",
          "exchange": "US",
          "weightPct": 5.65,
          "shares": 75335
        },
        {
          "code": "PANW",
          "name": "Palo Alto",
          "exchange": "US",
          "weightPct": 5.24,
          "shares": 28909
        },
        {
          "code": "AAPL",
          "name": "Apple",
          "exchange": "US",
          "weightPct": 5.2,
          "shares": 41772
        },
        {
          "code": "FTNT",
          "name": "Fortinet",
          "exchange": "US",
          "weightPct": 4.75,
          "shares": 64663
        },
        {
          "code": "CRWD",
          "name": "CrowdStrike Holdings",
          "exchange": "US",
          "weightPct": 4.25,
          "shares": 45209
        },
        {
          "code": "APP",
          "name": "Applovin",
          "exchange": "US",
          "weightPct": 3.63,
          "shares": 20061
        },
        {
          "code": "ANET",
          "name": "Arista Networks",
          "exchange": "US",
          "weightPct": 3.56,
          "shares": 41873
        },
        {
          "code": "MSFT",
          "name": "Microsoft",
          "exchange": "US",
          "weightPct": 3.35,
          "shares": 19946
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 3.07,
          "shares": 132000
        }
      ],
      "diff": {
        "prevAsOf": "20261229",
        "changes": [
          {
            "code": "PLTR",
            "name": "Palantir Technologies",
            "action": "增持",
            "sharesChange": 6246,
            "weightChange": 0.48
          },
          {
            "code": "2330",
            "name": "台積電",
            "action": "新增",
            "sharesChange": 132000,
            "weightChange": 3.07
          },
          {
            "code": "WDC",
            "name": "Western Digital",
            "action": "剔除",
            "sharesChange": -26746,
            "weightChange": -3.46
          }
        ]
      }
    }
  },
  "summaryTw": {
    "fundsWithDiff": 12,
    "totalActiveStocks": 20,
    "topBought": [
      {
        "code": "3653",
        "name": "健策",
        "fundsUp": 2,
        "fundsDown": 0,
        "totalSharesChange": 14000
      },
      {
        "code": "3189",
        "name": "景碩",
        "fundsUp": 1,
        "fundsDown": 1,
        "totalSharesChange": 1788000
      },
      {
        "code": "8046",
        "name": "南電",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 1582000
      },
      {
        "code": "3017",
        "name": "奇鋐",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 98000
      },
      {
        "code": "2454",
        "name": "聯發科",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 89000
      },
      {
        "code": "2308",
        "name": "台達電",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 63000
      },
      {
        "code": "3529",
        "name": "力旺",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 58000
      },
      {
        "code": "5536",
        "name": "聖暉*",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 56000
      },
      {
        "code": "3443",
        "name": "創意",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 6000
      },
      {
        "code": "3008",
        "name": "大立光",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 1000
      }
    ],
    "topSold": [
      {
        "code": "3105",
        "name": "穩懋",
        "fundsUp": 0,
        "fundsDown": 2,
        "totalSharesChange": -446000
      },
      {
        "code": "6285",
        "name": "啟碁",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -2587000
      },
      {
        "code": "1303",
        "name": "南亞",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -1126000
      },
      {
        "code": "6669",
        "name": "緯穎",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -411036
      },
      {
        "code": "3491",
        "name": "昇達科",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -285000
      },
      {
        "code": "3044",
        "name": "健鼎",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -139000
      },
      {
        "code": "3711",
        "name": "日月光投控",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -92000
      },
      {
        "code": "3036",
        "name": "文曄",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -83000
      },
      {
        "code": "3037",
        "name": "欣興",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -60000
      },
      {
        "code": "2383",
        "name": "台光電",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -12000
      }
    ],
    "concentrationPct": 30.43,
    "concentrationNote": "concentrationPct = 當天買賣異動最明顯的前5支個股，佔全部異動動作數的比例；數字越高代表主動式ETF的買賣行為越集中在少數股票"
  },
  "summaryOverseas": {
    "fundsWithDiff": 4,
    "totalActiveStocks": 5,
    "topBought": [
      {
        "code": "2330",
        "name": "台積電",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 132000
      },
      {
        "code": "AVGO",
        "name": "Broadcom",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 84680
      },
      {
        "code": "PLTR",
        "name": "Palantir Technologies",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 6246
      }
    ],
    "topSold": [
      {
        "code": "ANET",
        "name": "Arista Networks",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -154100
      },
      {
        "code": "WDC",
        "name": "Western Digital",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -26746
      }
    ],
    "concentrationPct": 100,
    "concentrationNote": "concentrationPct = 當天買賣異動最明顯的前5支個股，佔全部異動動作數的比例；數字越高代表主動式ETF的買賣行為越集中在少數股票"
  }
};

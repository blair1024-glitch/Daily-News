/**
 * active-etf.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-active-etf.mjs
 *
 * 台股主動式ETF每日持股明細與增減比對。資料來源是 MoneyDJ 第三方頁面
 *（非投信官網或證交所原始揭露），dashboard 引用時請標明來源與日期。
 * ok:false 代表該代號當次抓不到（可能代號不存在、已下市或頁面改版）。
 */
window.ACTIVE_ETF = {
  "fetchedAt": "2026-12-17T23:36:05.882Z",
  "date": "20261218",
  "source": "MoneyDJ理財網 ETF持股狀況頁（第三方資料，非投信/證交所官方原始揭露，逐檔以 fund.source 列出網址）",
  "okCount": 5,
  "totalCount": 16,
  "funds": {
    "00403A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動統一升級50",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00403a.tw",
      "fetchedDate": "20261218",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 16.59,
          "shares": 9000000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 6.94,
          "shares": 2180000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 6.83,
          "shares": 3000000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 6.21,
          "shares": 1280000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 5.73,
          "shares": 1620000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 5.14,
          "shares": 845000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 4.22,
          "shares": 7300000
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 3.67,
          "shares": 1000000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.01,
          "shares": 6400000
        },
        {
          "code": "6669",
          "name": "緯穎",
          "exchange": "TW",
          "weightPct": 2.97,
          "shares": 2150956
        }
      ],
      "diff": {
        "prevAsOf": "20261217",
        "changes": [
          {
            "code": "2330",
            "name": "台積電",
            "action": "增持",
            "sharesChange": 80000,
            "weightChange": -0.08
          },
          {
            "code": "3017",
            "name": "奇鋐",
            "action": "增持",
            "sharesChange": 100000,
            "weightChange": 0.5
          },
          {
            "code": "3653",
            "name": "健策",
            "action": "增持",
            "sharesChange": 50000,
            "weightChange": 0.52
          },
          {
            "code": "2383",
            "name": "台光電",
            "action": "增持",
            "sharesChange": 35000,
            "weightChange": 0.19
          },
          {
            "code": "3711",
            "name": "日月光投控",
            "action": "增持",
            "sharesChange": 400000,
            "weightChange": 0.28
          },
          {
            "code": "6669",
            "name": "緯穎",
            "action": "增持",
            "sharesChange": 200000,
            "weightChange": 0.25
          }
        ]
      }
    },
    "00980A": {
      "ok": false,
      "category": "tw",
      "error": "頁面沒有對應的基金（可能代號不存在或已下市）"
    },
    "00981A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動統一台股增長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00981a.tw",
      "fetchedDate": "20261218",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 16.47,
          "shares": 20216000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 8.49,
          "shares": 5432000
        },
        {
          "code": "3017",
          "name": "奇鋐",
          "exchange": "TW",
          "weightPct": 7.78,
          "shares": 7732000
        },
        {
          "code": "2454",
          "name": "聯發科",
          "exchange": "TW",
          "weightPct": 6.74,
          "shares": 4793000
        },
        {
          "code": "2345",
          "name": "智邦",
          "exchange": "TW",
          "weightPct": 6.02,
          "shares": 8443000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 5.77,
          "shares": 2689000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 5.71,
          "shares": 27417000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 5.33,
          "shares": 20843000
        },
        {
          "code": "FITXN01",
          "name": "台指期貨 2027/01",
          "exchange": "TF",
          "weightPct": 4.61,
          "shares": 1533
        },
        {
          "code": "6223",
          "name": "旺矽",
          "exchange": "TW",
          "weightPct": 4.56,
          "shares": 2813000
        }
      ],
      "diff": {
        "prevAsOf": "20261217",
        "changes": []
      }
    },
    "00982A": {
      "ok": false,
      "category": "tw",
      "error": "頁面沒有對應的基金（可能代號不存在或已下市）"
    },
    "00984A": {
      "ok": false,
      "category": "tw",
      "error": "頁面沒有對應的基金（可能代號不存在或已下市）"
    },
    "00985A": {
      "ok": false,
      "category": "tw",
      "error": "頁面沒有對應的基金（可能代號不存在或已下市）"
    },
    "00987A": {
      "ok": false,
      "category": "tw",
      "error": "頁面沒有對應的基金（可能代號不存在或已下市）"
    },
    "00991A": {
      "ok": false,
      "category": "tw",
      "error": "頁面沒有對應的基金（可能代號不存在或已下市）"
    },
    "00992A": {
      "ok": false,
      "category": "tw",
      "error": "頁面沒有對應的基金（可能代號不存在或已下市）"
    },
    "00993A": {
      "ok": true,
      "category": "tw",
      "fundName": "主動安聯台灣",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00993a.tw",
      "fetchedDate": "20261218",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 11.63,
          "shares": 405000
        },
        {
          "code": "2383",
          "name": "台光電",
          "exchange": "TW",
          "weightPct": 9.64,
          "shares": 175000
        },
        {
          "code": "3105",
          "name": "穩懋",
          "exchange": "TW",
          "weightPct": 6.42,
          "shares": 799000
        },
        {
          "code": "3491",
          "name": "昇達科",
          "exchange": "TW",
          "weightPct": 6.09,
          "shares": 285000
        },
        {
          "code": "3443",
          "name": "創意",
          "exchange": "TW",
          "weightPct": 4.55,
          "shares": 48000
        },
        {
          "code": "3037",
          "name": "欣興",
          "exchange": "TW",
          "weightPct": 4.17,
          "shares": 463000
        },
        {
          "code": "3711",
          "name": "日月光投控",
          "exchange": "TW",
          "weightPct": 3.81,
          "shares": 519000
        },
        {
          "code": "3189",
          "name": "景碩",
          "exchange": "TW",
          "weightPct": 3.56,
          "shares": 580000
        },
        {
          "code": "1303",
          "name": "南亞",
          "exchange": "TW",
          "weightPct": 3.33,
          "shares": 1126000
        },
        {
          "code": "3653",
          "name": "健策",
          "exchange": "TW",
          "weightPct": 2.87,
          "shares": 38000
        }
      ],
      "diff": {
        "prevAsOf": "20261217",
        "changes": []
      }
    },
    "00994A": {
      "ok": false,
      "category": "tw",
      "error": "頁面沒有對應的基金（可能代號不存在或已下市）"
    },
    "00995A": {
      "ok": false,
      "category": "tw",
      "error": "頁面沒有對應的基金（可能代號不存在或已下市）"
    },
    "00983A": {
      "ok": false,
      "category": "overseas",
      "error": "頁面沒有對應的基金（可能代號不存在或已下市）"
    },
    "00986A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動台新龍頭成長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00986a.tw",
      "fetchedDate": "20261218",
      "holdings": [
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 8.13,
          "shares": 18000
        },
        {
          "code": "GOOGL",
          "name": "Alphabet - Class A Common Stock",
          "exchange": "US",
          "weightPct": 5.91,
          "shares": 3000
        },
        {
          "code": "CRWD",
          "name": "CrowdStrike Holdings",
          "exchange": "US",
          "weightPct": 5.22,
          "shares": 3000
        },
        {
          "code": "AMZN",
          "name": "Amazon",
          "exchange": "US",
          "weightPct": 5.19,
          "shares": 2800
        },
        {
          "code": "AVGO",
          "name": "Broadcom",
          "exchange": "US",
          "weightPct": 4.8,
          "shares": 1800
        },
        {
          "code": "MU",
          "name": "Micron",
          "exchange": "US",
          "weightPct": 4.75,
          "shares": 800
        },
        {
          "code": "AMD",
          "name": "AMD",
          "exchange": "US",
          "weightPct": 4.71,
          "shares": 1400
        },
        {
          "code": "MSFT",
          "name": "Microsoft",
          "exchange": "US",
          "weightPct": 4.69,
          "shares": 1500
        },
        {
          "code": "LLY",
          "name": "Eli Lilly",
          "exchange": "US",
          "weightPct": 4.43,
          "shares": 450
        },
        {
          "code": "LITE",
          "name": "Lumentum",
          "exchange": "US",
          "weightPct": 3.64,
          "shares": 780
        }
      ],
      "diff": {
        "prevAsOf": "20261217",
        "changes": []
      }
    },
    "00990A": {
      "ok": false,
      "category": "overseas",
      "error": "頁面沒有對應的基金（可能代號不存在或已下市）"
    },
    "00997A": {
      "ok": true,
      "category": "overseas",
      "fundName": "主動群益美國增長",
      "source": "https://www.moneydj.com/etf/x/basic/basic0007.xdjhtm?etfid=00997a.tw",
      "fetchedDate": "20261218",
      "holdings": [
        {
          "code": "MU",
          "name": "Micron",
          "exchange": "US",
          "weightPct": 5.79,
          "shares": 19200
        },
        {
          "code": "AAPL",
          "name": "Apple",
          "exchange": "US",
          "weightPct": 5.13,
          "shares": 41772
        },
        {
          "code": "AMD",
          "name": "AMD",
          "exchange": "US",
          "weightPct": 4.64,
          "shares": 27138
        },
        {
          "code": "STX",
          "name": "Seagate",
          "exchange": "US",
          "weightPct": 4.41,
          "shares": 20654
        },
        {
          "code": "FTNT",
          "name": "Fortinet",
          "exchange": "US",
          "weightPct": 4.24,
          "shares": 64663
        },
        {
          "code": "CRWD",
          "name": "CrowdStrike Holdings",
          "exchange": "US",
          "weightPct": 4,
          "shares": 45209
        },
        {
          "code": "WDC",
          "name": "Western Digital",
          "exchange": "US",
          "weightPct": 3.5,
          "shares": 26746
        },
        {
          "code": "ANET",
          "name": "Arista Networks",
          "exchange": "US",
          "weightPct": 3.22,
          "shares": 41873
        },
        {
          "code": "2330",
          "name": "台積電",
          "exchange": "TW",
          "weightPct": 3.03,
          "shares": 132000
        },
        {
          "code": "NVDA",
          "name": "NVIDIA",
          "exchange": "US",
          "weightPct": 2.72,
          "shares": 58576
        }
      ],
      "diff": {
        "prevAsOf": "20261217",
        "changes": [
          {
            "code": "NVDA",
            "name": "NVIDIA",
            "action": "新增",
            "sharesChange": 58576,
            "weightChange": 2.72
          },
          {
            "code": "ABBV",
            "name": "AbbVie",
            "action": "剔除",
            "sharesChange": -27170,
            "weightChange": -2.98
          }
        ]
      }
    }
  },
  "summaryTw": {
    "fundsWithDiff": 3,
    "totalActiveStocks": 6,
    "topBought": [
      {
        "code": "3711",
        "name": "日月光投控",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 400000
      },
      {
        "code": "6669",
        "name": "緯穎",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 200000
      },
      {
        "code": "3017",
        "name": "奇鋐",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 100000
      },
      {
        "code": "2330",
        "name": "台積電",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 80000
      },
      {
        "code": "3653",
        "name": "健策",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 50000
      },
      {
        "code": "2383",
        "name": "台光電",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 35000
      }
    ],
    "topSold": [],
    "concentrationPct": 83.33,
    "concentrationNote": "concentrationPct = 當天買賣異動最明顯的前5支個股，佔全部異動動作數的比例；數字越高代表主動式ETF的買賣行為越集中在少數股票"
  },
  "summaryOverseas": {
    "fundsWithDiff": 2,
    "totalActiveStocks": 2,
    "topBought": [
      {
        "code": "NVDA",
        "name": "NVIDIA",
        "fundsUp": 1,
        "fundsDown": 0,
        "totalSharesChange": 58576
      }
    ],
    "topSold": [
      {
        "code": "ABBV",
        "name": "AbbVie",
        "fundsUp": 0,
        "fundsDown": 1,
        "totalSharesChange": -27170
      }
    ],
    "concentrationPct": 100,
    "concentrationNote": "concentrationPct = 當天買賣異動最明顯的前5支個股，佔全部異動動作數的比例；數字越高代表主動式ETF的買賣行為越集中在少數股票"
  }
};

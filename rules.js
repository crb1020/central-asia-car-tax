(function (root, factory) {
  const rules = factory();
  if (typeof module === "object" && module.exports) module.exports = rules;
  root.TariffRules = rules;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  return {
    meta: {
      version: "2027.01.02",
      country: "MULTI",
      ruleYear: 2027,
      updatedAt: "2027-01-02",
      disclaimer:
        "结果为税费预估，不构成海关、税务或法律意见。海关核价、车辆归类、个人自用认定及选择适用制度均可能改变最终金额。"
    },

    rates: {
      mrp: 4693,
      vatRate: 0.16,
      customsFeeMrp: 6,
      luxuryExciseThresholdMrp: 18000,
      luxuryExciseRate: 0.1,
      engineExciseKztPerCc: 100,
      engineExciseMinCcExclusive: 3000,
      commercialBaseDutyRate: 0.15,
      commercialOldCarOtherMinEurPerCc: 0.6,
      commercialOldCarMidPetrolMinEurPerCc: 0.5,
      commercialOldCarAgeExclusiveYears: 7,
      electricDutyRate: 0
    },

    recycling: {
      baseMrp: 50,
      electricCoefficient: 0,
      engineCoefficients: [
        { maxCc: 1000, coefficient: 1.5, label: "不超过 1,000 cc" },
        { maxCc: 2000, coefficient: 3.5, label: "1,001–2,000 cc" },
        { maxCc: 3000, coefficient: 5, label: "2,001–3,000 cc" },
        { maxCc: null, coefficient: 11.5, label: "超过 3,000 cc" }
      ]
    },

    vehicleTemplates: [
      {
        id: "toyota-camry-20",
        label: "丰田 凯美瑞 Camry 2.0L（汽油）",
        brand: "Toyota",
        model: "Camry 凯美瑞 2.0L",
        fuel: "petrol",
        engineCc: 1987,
        horsepower: 173
      },
      {
        id: "toyota-camry-25",
        label: "丰田 凯美瑞 Camry 2.5L（汽油）",
        brand: "Toyota",
        model: "Camry 凯美瑞 2.5L",
        fuel: "petrol",
        engineCc: 2487,
        horsepower: 209
      },
      {
        id: "toyota-corolla-12t",
        label: "丰田 卡罗拉 Corolla 1.2T（汽油）",
        brand: "Toyota",
        model: "Corolla 卡罗拉 1.2T",
        fuel: "petrol",
        engineCc: 1197,
        horsepower: 116
      },
      {
        id: "toyota-rav4-20",
        label: "丰田 RAV4 荣放 2.0L（汽油）",
        brand: "Toyota",
        model: "RAV4 荣放 2.0L",
        fuel: "petrol",
        engineCc: 1987,
        horsepower: 171
      },
      {
        id: "toyota-highlander-25-hev",
        label: "丰田 汉兰达 Highlander 2.5L 混动",
        brand: "Toyota",
        model: "Highlander 汉兰达 2.5L HEV",
        fuel: "hybrid",
        engineCc: 2487,
        horsepower: 249
      },
      {
        id: "toyota-prado-27",
        label: "丰田 普拉多 Prado 2.7L（汽油）",
        brand: "Toyota",
        model: "Prado 普拉多 2.7L",
        fuel: "petrol",
        engineCc: 2694,
        horsepower: 163
      },
      {
        id: "toyota-land-cruiser-300",
        label: "丰田 兰德酷路泽 LC300 3.5T（汽油）",
        brand: "Toyota",
        model: "Land Cruiser 300 3.5T",
        fuel: "petrol",
        engineCc: 3445,
        horsepower: 415
      },
      {
        id: "liauto-l6",
        label: "理想 L6（1.5T 增程）",
        brand: "Li Auto",
        model: "L6",
        fuel: "hybrid",
        engineCc: 1496,
        horsepower: 408
      },
      {
        id: "liauto-l7",
        label: "理想 L7（1.5T 增程）",
        brand: "Li Auto",
        model: "L7",
        fuel: "hybrid",
        engineCc: 1496,
        horsepower: 449
      },
      {
        id: "liauto-l8",
        label: "理想 L8（1.5T 增程）",
        brand: "Li Auto",
        model: "L8",
        fuel: "hybrid",
        engineCc: 1496,
        horsepower: 449
      },
      {
        id: "liauto-l9",
        label: "理想 L9（1.5T 增程）",
        brand: "Li Auto",
        model: "L9",
        fuel: "hybrid",
        engineCc: 1496,
        horsepower: 449
      },
      {
        id: "liauto-one",
        label: "理想 ONE（1.2T 增程）",
        brand: "Li Auto",
        model: "ONE",
        fuel: "hybrid",
        engineCc: 1199,
        horsepower: 333
      },
      {
        id: "liauto-mega",
        label: "理想 MEGA（纯电 MPV）",
        brand: "Li Auto",
        model: "MEGA",
        fuel: "ev",
        engineCc: 0,
        horsepower: 544
      },
      {
        id: "byd-song-plus-dmi",
        label: "比亚迪 宋 PLUS DM-i（1.5T 插混）",
        brand: "BYD",
        model: "宋 PLUS DM-i",
        fuel: "hybrid",
        engineCc: 1497,
        horsepower: 218
      },
      {
        id: "byd-song-plus-ev",
        label: "比亚迪 宋 PLUS EV（纯电）",
        brand: "BYD",
        model: "宋 PLUS EV",
        fuel: "ev",
        engineCc: 0,
        horsepower: 218
      },
      {
        id: "byd-yuan-plus",
        label: "比亚迪 元 PLUS / Atto 3（纯电）",
        brand: "BYD",
        model: "元 PLUS / Atto 3",
        fuel: "ev",
        engineCc: 0,
        horsepower: 204
      },
      {
        id: "byd-dolphin",
        label: "比亚迪 海豚（纯电）",
        brand: "BYD",
        model: "海豚",
        fuel: "ev",
        engineCc: 0,
        horsepower: 95
      },
      {
        id: "byd-seal-ev",
        label: "比亚迪 海豹 Seal EV（纯电）",
        brand: "BYD",
        model: "海豹 Seal EV",
        fuel: "ev",
        engineCc: 0,
        horsepower: 313
      },
      {
        id: "byd-sealion-7-ev",
        label: "比亚迪 海狮 07 EV / Sealion 7（纯电）",
        brand: "BYD",
        model: "海狮 07 EV / Sealion 7",
        fuel: "ev",
        engineCc: 0,
        horsepower: 313
      },
      {
        id: "byd-qin-plus-dmi",
        label: "比亚迪 秦 PLUS DM-i（1.5L 插混）",
        brand: "BYD",
        model: "秦 PLUS DM-i",
        fuel: "hybrid",
        engineCc: 1498,
        horsepower: 197
      },
      {
        id: "byd-song-pro-dmi",
        label: "比亚迪 宋 Pro DM-i（1.5L 插混）",
        brand: "BYD",
        model: "宋 Pro DM-i",
        fuel: "hybrid",
        engineCc: 1498,
        horsepower: 197
      },
      {
        id: "byd-tang-dmi",
        label: "比亚迪 唐 DM-i（1.5T 插混）",
        brand: "BYD",
        model: "唐 DM-i",
        fuel: "hybrid",
        engineCc: 1497,
        horsepower: 272
      },
      {
        id: "byd-han-ev",
        label: "比亚迪 汉 EV（纯电）",
        brand: "BYD",
        model: "汉 EV",
        fuel: "ev",
        engineCc: 0,
        horsepower: 245
      },
      {
        id: "chery-tiggo-7-pro",
        label: "奇瑞 瑞虎 7 PRO（1.5T 汽油）",
        brand: "Chery",
        model: "瑞虎 7 PRO",
        fuel: "petrol",
        engineCc: 1498,
        horsepower: 147
      },
      {
        id: "chery-tiggo-8-pro",
        label: "奇瑞 瑞虎 8 PRO（1.6T 汽油）",
        brand: "Chery",
        model: "瑞虎 8 PRO",
        fuel: "petrol",
        engineCc: 1598,
        horsepower: 197
      },
      {
        id: "geely-coolray",
        label: "吉利 缤越 / Coolray（1.5T 汽油）",
        brand: "Geely",
        model: "缤越 / Coolray",
        fuel: "petrol",
        engineCc: 1477,
        horsepower: 177
      },
      {
        id: "geely-monjaro",
        label: "吉利 星越 L / Monjaro（2.0T 汽油）",
        brand: "Geely",
        model: "星越 L / Monjaro",
        fuel: "petrol",
        engineCc: 1969,
        horsepower: 238
      },
      {
        id: "haval-jolion",
        label: "哈弗 Jolion（1.5T 汽油）",
        brand: "Haval",
        model: "Jolion",
        fuel: "petrol",
        engineCc: 1497,
        horsepower: 143
      },
      {
        id: "haval-h6",
        label: "哈弗 H6（2.0T 汽油）",
        brand: "Haval",
        model: "H6",
        fuel: "petrol",
        engineCc: 1998,
        horsepower: 204
      },
      {
        id: "changan-cs75-plus",
        label: "长安 CS75 PLUS（1.5T 汽油）",
        brand: "Changan",
        model: "CS75 PLUS",
        fuel: "petrol",
        engineCc: 1498,
        horsepower: 188
      }
    ],

    personal: {
      notOver3ValueBracketsEur: [
        { maxEur: 8500, percent: 0.54, minEurPerCc: 2.5, label: "不超过 €8,500" },
        { maxEur: 16700, percent: 0.48, minEurPerCc: 3.5, label: "€8,500–16,700" },
        { maxEur: 42300, percent: 0.48, minEurPerCc: 5.5, label: "€16,700–42,300" },
        { maxEur: 84500, percent: 0.48, minEurPerCc: 7.5, label: "€42,300–84,500" },
        { maxEur: 169000, percent: 0.48, minEurPerCc: 15, label: "€84,500–169,000" },
        { maxEur: null, percent: 0.48, minEurPerCc: 20, label: "超过 €169,000" }
      ],
      over3To5EngineBrackets: [
        { maxCc: 1000, eurPerCc: 1.5, label: "不超过 1,000 cc" },
        { maxCc: 1500, eurPerCc: 1.7, label: "1,001–1,500 cc" },
        { maxCc: 1800, eurPerCc: 2.5, label: "1,501–1,800 cc" },
        { maxCc: 2300, eurPerCc: 2.7, label: "1,801–2,300 cc" },
        { maxCc: 3000, eurPerCc: 3, label: "2,301–3,000 cc" },
        { maxCc: null, eurPerCc: 3.6, label: "超过 3,000 cc" }
      ],
      over5EngineBrackets: [
        { maxCc: 1000, eurPerCc: 3, label: "不超过 1,000 cc" },
        { maxCc: 1500, eurPerCc: 3.2, label: "1,001–1,500 cc" },
        { maxCc: 1800, eurPerCc: 3.5, label: "1,501–1,800 cc" },
        { maxCc: 2300, eurPerCc: 4.8, label: "1,801–2,300 cc" },
        { maxCc: 3000, eurPerCc: 5, label: "2,301–3,000 cc" },
        { maxCc: null, eurPerCc: 5.7, label: "超过 3,000 cc" }
      ]
    },

    fx: {
      date: "2027-01-02",
      source: "哈萨克斯坦国家银行（NBRK）官方汇率快照",
      sourceUrl: "https://nationalbank.kz/rss/rates_all.xml",
      currencies: {
        CNY: { label: "人民币 CNY", kztPerUnit: 68.53, symbol: "¥" },
        USD: { label: "美元 USD", kztPerUnit: 456.76, symbol: "$" },
        EUR: { label: "欧元 EUR", kztPerUnit: 483.98, symbol: "€" },
        RUB: { label: "卢布 RUB", kztPerUnit: 5.37, symbol: "₽" },
        KGS: { label: "吉尔吉斯斯坦索姆 KGS", kztPerUnit: 5.22, symbol: "с" },
        BYN: { label: "白俄罗斯卢布 BYN", kztPerUnit: 151.01, symbol: "Br" },
        TJS: { label: "塔吉克斯坦索莫尼 TJS", kztPerUnit: 49.86, symbol: "ЅМ" },
        UZS: { label: "乌兹别克斯坦苏姆 UZS", kztPerUnit: 0.0372, symbol: "so'm" },
        TMT: { label: "土库曼斯坦马纳特 TMT", kztPerUnit: 130.502857, symbol: "m" },
        KZT: { label: "坚戈 KZT", kztPerUnit: 1, symbol: "₸" }
      }
    },

    countries: {
      KZ: { name: "哈萨克斯坦", active: true },
      KG: { name: "吉尔吉斯斯坦", active: true },
      UZ: { name: "乌兹别克斯坦", active: true },
      TJ: { name: "塔吉克斯坦", active: true },
      TM: { name: "土库曼斯坦", active: true },
      RU: { name: "俄罗斯", active: true },
      BY: { name: "白俄罗斯", active: true }
    },

    countryProfiles: {
      KZ: {
        name: "哈萨克斯坦",
        currency: "KZT",
        currencySymbol: "₸",
        note: "欧亚经济联盟成员；现行 WTO 减让口径下纯电车关税为 0%。"
      },
      KG: {
        name: "吉尔吉斯斯坦",
        currency: "KGS",
        currencySymbol: "с",
        vatRate: 0.12,
        customsFeeRate: 0.004,
        electricDutyRate: 0.15,
        quotaPolicy: {
          fuel: ["ev"],
          dutyRate: 0,
          title: "是否持有纯电/增程车免税配额",
          help: "配额仅免除关税，12% 进口增值税仍计提；须有主管机关配额文件。"
        },
        note: "个人燃油及混动车适用欧亚经济联盟统一综合税率；纯电及增程车按关税加增值税处理。截至 2027-01-02 未核实到 2027 年新配额决定，无有效配额文件时默认选择没有。"
      },
      RU: {
        name: "俄罗斯",
        currency: "RUB",
        currencySymbol: "₽",
        vatRate: 0.22,
        customFeeBracketsRub: [
          { maxRub: 200000, valueRub: 1231 },
          { maxRub: 450000, valueRub: 2462 },
          { maxRub: 1200000, valueRub: 4924 },
          { maxRub: 2700000, valueRub: 13541 },
          { maxRub: 4200000, valueRub: 18465 },
          { maxRub: 5500000, valueRub: 21344 },
          { maxRub: 10000000, valueRub: 49240 },
          { maxRub: null, valueRub: 73860 }
        ],
        exciseRubPerHp: [
          { maxHp: 90, value: 0, label: "不超过 90 hp" },
          { maxHp: 150, value: 68, label: "91–150 hp" },
          { maxHp: 200, value: 653, label: "151–200 hp" },
          { maxHp: 300, value: 1069, label: "201–300 hp" },
          { maxHp: 400, value: 1822, label: "301–400 hp" },
          { maxHp: 500, value: 1886, label: "401–500 hp" },
          { maxHp: null, value: 1948, label: "超过 500 hp" }
        ],
        recyclingRub: {
          base: 20000,
          personalUnder3: 3400,
          personalOver3: 5200,
          powerMaxKw: [58.84, 73.55, 95.61, 117.68, 139.75, 161.81, 183.88, 205.94, 228, 250.07, 272.13, 294.2, 316.26, 338.33, 367.75, null],
          powerLabels: ["不超过 80 hp", "81–100 hp", "101–130 hp", "131–160 hp", "161–190 hp", "191–220 hp", "221–250 hp", "251–280 hp", "281–310 hp", "311–340 hp", "341–370 hp", "371–400 hp", "401–430 hp", "431–460 hp", "461–500 hp", "超过 500 hp"],
          electricNewCoefficients: [44.05, 54.52, 72.47, 85.8, 101.64, 120.65, 142.96, 169.36, 200.64, 200.64, 200.64, 200.64, 200.64, 200.64, 200.64, 200.64],
          electricUsedCoefficients: [77.48, 90.29, 105.2, 122.5, 142.69, 166.32, 193.78, 225.72, 262.94, 262.94, 262.94, 262.94, 262.94, 262.94, 262.94, 262.94],
          combustionByCc: [
            {
              maxCc: 1000,
              label: "不超过 1,000 cc",
              newCoefficients: [16.37, 16.37, 16.37, 16.37, 16.9, 17.42, 17.82, 19.01, 19.01, 19.01, 19.01, 19.01, 19.01, 19.01, 19.01, 19.01],
              usedCoefficients: [30.36, 30.36, 30.36, 30.36, 31.27, 32.21, 33.13, 33.13, 33.13, 33.13, 33.13, 33.13, 33.13, 33.13, 33.13, 33.13]
            },
            {
              maxCc: 2000,
              label: "1,001–2,000 cc",
              newCoefficients: [44.04, 44.04, 44.04, 44.04, 49.5, 52.4, 55.57, 62.83, 71.02, 80.26, 91.48, 104.28, 118.8, 135.56, 154.44, 176.09],
              usedCoefficients: [77.48, 77.48, 77.48, 77.48, 82.1, 87.12, 92.27, 101.11, 110.62, 121.18, 132.66, 145.2, 159.06, 174.24, 190.74, 208.82]
            },
            {
              maxCc: 3000,
              label: "2,001–3,000 cc",
              newCoefficients: [123.78, 123.78, 123.78, 123.78, 126.87, 130.02, 132.13, 138.6, 144.14, 149.95, 155.89, 162.23, 168.7, 175.43, 182.42, 189.68],
              usedCoefficients: [187.4, 187.4, 187.4, 187.4, 190.08, 192.59, 195.36, 201.3, 207.37, 213.05, 218.99, 225.19, 231.53, 238, 244.6, 251.46]
            },
            {
              maxCc: 3500,
              label: "3,001–3,500 cc",
              newCoefficients: [142.12, 142.12, 142.12, 142.12, 144.94, 147.84, 150.88, 154.57, 158.4, 167.11, 176.35, 186.12, 196.28, 207.11, 218.46, 230.47],
              usedCoefficients: [217.59, 217.59, 217.59, 217.59, 220.04, 222.42, 224.8, 227.96, 233.64, 239.58, 246.71, 254.1, 261.76, 269.54, 277.73, 286.04]
            },
            {
              maxCc: null,
              label: "超过 3,500 cc",
              newCoefficients: [180.99, 180.99, 180.99, 180.99, 184.01, 187.18, 190.34, 194.17, 198, 205, 212.16, 219.65, 227.3, 235.22, 243.41, 251.99],
              usedCoefficients: [237.92, 237.92, 237.92, 237.92, 241.43, 245.12, 248.82, 254.5, 260.3, 274.56, 289.74, 305.71, 322.48, 340.3, 359.04, 378.71]
            }
          ]
        },
        note: "个人燃油车在排量不超过 3.0L、功率不超过 160hp 且一辆使用时适用 3,400/5,200 RUB 低额回收费；纯电≤80hp适用同一个人费率，否则及其他车辆按 2027 年排量×功率系数表。"
      },
      BY: {
        name: "白俄罗斯",
        currency: "BYN",
        currencySymbol: "Br",
        vatRate: 0.2,
        customFeeBynPersonal: 120,
        customFeeBynCommercial: 135,
        exciseBynPerHp: [
          { maxHp: 90, value: 0, label: "不超过 90 hp" },
          { maxHp: 150, value: 61, label: "91–150 hp" },
          { maxHp: 200, value: 592, label: "151–200 hp" },
          { maxHp: 300, value: 1507, label: "201–300 hp" },
          { maxHp: 400, value: 2425, label: "301–400 hp" },
          { maxHp: 500, value: 2834, label: "401–500 hp" },
          { maxHp: null, value: 3218, label: "超过 500 hp" }
        ],
        recyclingByn: {
          personalUnder3: 624.92,
          personalOver3: 1282.02,
          electricNew: 1229.28,
          electricUsed: 2950.38,
          commercialByCc: [
            { maxCc: 1000, newValue: 6811.16, usedValue: 17386.97, label: "不超过 1,000 cc" },
            { maxCc: 2000, newValue: 25226.22, usedValue: 44374.56, label: "1,001–2,000 cc" },
            { maxCc: 3000, newValue: 70885.91, usedValue: 107322.94, label: "2,001–3,000 cc" },
            { maxCc: 3500, newValue: 81393.68, usedValue: 124611.62, label: "3,001–3,500 cc" },
            { maxCc: null, newValue: 103649, usedValue: 136253.33, label: "超过 3,500 cc" }
          ]
        },
        quotaPolicy: {
          fuel: ["ev"],
          dutyRate: 0,
          vatRate: 0,
          title: "是否持有纯电车免税配额",
          help: "配额内可免关税和进口增值税；混动车不适用，配额车辆存在对俄罗斯、哈萨克斯坦转让限制。"
        },
        note: "个人自用燃油及混动车适用欧亚经济联盟统一综合税率。截至 2027-01-02 未核实到 2027 年新配额决定，无有效配额文件时默认选择没有并按 15% 关税估算。"
      },
      UZ: {
        name: "乌兹别克斯坦",
        currency: "UZS",
        currencySymbol: "so'm",
        vatRate: 0.12,
        brv: 440000,
        customsFeeBrvBrackets: [
          { maxUsd: 10000, valueBrv: 1 },
          { maxUsd: 20000, valueBrv: 1.5 },
          { maxUsd: 40000, valueBrv: 2.5 },
          { maxUsd: 60000, valueBrv: 4 },
          { maxUsd: 100000, valueBrv: 7 },
          { maxUsd: 200000, valueBrv: 10 },
          { maxUsd: 500000, valueBrv: 15 },
          { maxUsd: 1000000, valueBrv: 20 },
          { maxUsd: null, valueBrv: 25 }
        ],
        recyclingBrv: [
          { maxCc: 1000, under3: 30, over3: 90, label: "不超过 1,000 cc" },
          { maxCc: 2000, under3: 120, over3: 210, label: "1,001–2,000 cc" },
          { maxCc: 3000, under3: 180, over3: 330, label: "2,001–3,000 cc" },
          { maxCc: 3500, under3: 180, over3: 390, label: "3,001–3,500 cc" },
          { maxCc: null, under3: 300, over3: 480, label: "超过 3,500 cc" }
        ],
        electricRecyclingBrv: { under3: 120, over3: 210 },
        note: "个人和企业进口车辆适用同一关税、12% 增值税、BRV 回收处理费和按关价分档的清关费；仅允许左舵、欧 4 及以上车辆。"
      },
      TJ: {
        name: "塔吉克斯坦",
        currency: "TJS",
        currencySymbol: "ЅМ",
        vatRate: 0.14,
        dutyRate: 0.12,
        exciseAdValoremRate: 0.1,
        exciseEurPerCc: 0.15,
        customsFeeUsdMin: 120,
        ecoFeeTjs: 10800,
        note: "非欧亚经济联盟成员；个人和商业进口按同一关税、从价与从量择高消费税及 14% 增值税估算。"
      },
      TM: {
        name: "土库曼斯坦",
        currency: "TMT",
        currencySymbol: "m",
        vatRate: 0.15,
        customsFeeRate: 0.002,
        exciseUsdPerCc: 0.3,
        dutyAgeBrackets: [
          { maxAgeExclusive: 1, rate: 0.02, usdPerCc: 0.1, label: "不足 1 年（含新车）" },
          { maxAgeExclusive: 2, rate: 0.1, usdPerCc: 0.3, label: "满 1 年、不足 2 年" },
          { maxAgeExclusive: 3, rate: 0.25, usdPerCc: 0.5, label: "满 2 年、不足 3 年" },
          { maxAgeExclusive: 4, rate: 0.4, usdPerCc: 1, label: "满 3 年、不足 4 年" },
          { maxAgeExclusive: null, rate: 0.5, usdPerCc: 1.5, label: "满 4 年及以上" }
        ],
        note: "个人和商业进口按同一官方海关税率估算；车辆颜色、年份、总统特许或电动车专项豁免须另行确认。"
      }
    },

    impactGuides: {
      KZ: {
        overview: "个人自用燃油/混动车：车龄≤3年按完税价格档取比例与€/cc从量额择高；超过3年按排量€/cc计综合税。个人纯电：关税0%＋增值税16%，不计排量消费税。商业进口：分项征关税、消费税（超过3,000cc加100 KZT/cc，完税价达18,000 MRP加10%奢侈税）、16%增值税、6 MRP手续费及回收费。",
        age: "车龄按制造日期至清关日逐日计算。个人燃油/混动：≤3年按价格档；超过3年且≤5年按1.5–3.6 €/cc；超过5年按3–5.7 €/cc，均再按排量细分。商业进口：≤7年基础关税15%；超过7年时，汽油1,501–3,000cc按max(15%完税价, 0.5 €/cc)且不超过完税价18%，其他燃油/混动按max(15%, 0.6 €/cc)。纯电不按车龄适用统一表。",
        clearance: "清关日越晚，车龄越大，可能从个人≤3年价格档跨入3–5年或超过5年排量档；商业车超过7年还可能触发从量关税下限。清关年份不是2027时仅作趋势参考；汇率采用当前官方快照，正式申报以清关日汇率为准。",
        quantity: "总税费按“单车税费 × 数量”线性放大。个人自用申报数量超过1辆时，页面会提示可能被认定商业进口，多辆建议提前向海关确认；本计算器不会自动把个人统一税额改为商业税率，回收费也不因数量跳档。",
        use: "个人自用与商业进口差别很大：燃油/混动个人自用按统一综合税额（≤3年价格与排量择高，超过3年按排量€/cc）；商业进口分项征关税、排量消费税、奢侈税、16%增值税等。个人纯电按0%关税＋16%增值税；商业纯电按15%基础关税＋16%增值税，并复核奢侈税。",
        fuel: "汽油/柴油/混动均按内燃机排量和车龄计个人统一税；商业燃油超过3,000cc另加100 KZT/cc消费税。个人纯电：关税0%、增值税16%，不按排量计消费税；商业纯电：基础关税15%、增值税16%、回收费系数0，但完税价达18,000 MRP仍需复核奢侈税。混动按内燃机口径估算。",
        engineCc: "个人燃油/混动：≤3年按价格档决定比例与每cc下限（2.5–20 €/cc），与从价额择高；超过3年且≤5年按1.5–3.6 €/cc，超过5年按3–5.7 €/cc，分六档递增。商业燃油超过3,000cc另加100 KZT/cc；超过7年老车汽油1,501–3,000cc按0.5 €/cc、其他按0.6 €/cc与15%从价税择高。回收费按≤1,000cc系数1.5、1,001–2,000cc为3.5、2,001–3,000cc为5、超过3,000cc为11.5分档；纯电按0。",
        horsepower: "哈萨克斯坦当前规则不以最大功率分档，功率变化不会直接改变本计算器税费；纯电个人按0%关税＋16%增值税，商业纯电按15%基础关税＋16%增值税并按完税价复核奢侈税。填写功率仅作车辆记录。",
        steering: "不直接改变税额，但会触发准入检查：哈萨克斯坦不允许右舵乘用车进口或登记，选择右舵会被直接拦截，无法得到可进口的税费结果。",
        emission: "不直接改变税额。哈萨克斯坦当前计算器未按排放档设置税率或准入拦截，但正式进口仍需核实当地排放、认证和登记要求。",
        unitPrice: "个人燃油/混动≤3年按欧元完税价分六档并与排量从量额择高：≤€8,500为54%且2.5 €/cc；€8,500–16,700为48%且3.5 €/cc；€16,700–42,300为48%且5.5 €/cc；€42,300–84,500为48%且7.5 €/cc；€84,500–169,000为48%且15 €/cc；超过€169,000为48%且20 €/cc。2027年MRP为4,693 KZT：商业进口完税价达到18,000 MRP（84,474,000 KZT）加征10%奢侈消费税；6 MRP海关手续费为28,158 KZT，不随价格分档。",
        currency: "成交币种会先按当前官方快照折算为KZT再计税。所选币种对KZT汇率越高，折算后的完税价格及从价税费通常越高；个人≤3年的价格档以欧元完税价判断，因此还会受EUR汇率影响。正式申报以清关日官方汇率为准。",
        freight: "运保费计入完税价格，会推高从价关税、个人≤3年价格档、奢侈税及16%增值税；固定6 MRP海关手续费不随运保费变化，回收费按排量计算且纯电为0。",
        fx: "CNY、USD、EUR、RUB任一汇率变化，都会改变完税价折KZT、从价税及人民币结果。EUR汇率直接影响个人≤3年价格档和€/cc从量税；RUB、USD、CNY汇率主要影响所选成交币种折KZT；固定MRP手续费不随汇率变化。"
      },
      KG: {
        overview: "个人自用燃油/混动车：按欧亚经济联盟统一综合税额表，≤3年按价格与排量择高，超过3年按排量从量；另收完税价0.4%手续费，回收费暂按0并提示复核。纯电与商业进口：分项征关税（纯电无配额按15%、有配额0%）、12%增值税及0.4%手续费；商业燃油/混动按车龄与排量计关税。",
        age: "车龄按制造日期至清关日逐日计算。个人燃油/混动统一税：≤3年按价格档与排量€/cc择高；超过3年且≤5年、超过5年按排量€/cc计。商业燃油/混动关税：≤3年15%；超过3年且≤7年按max(20%完税价, 排量€/cc)；超过7年按排量€/cc。纯电不按车龄分档，按配额口径或15%关税估算。",
        clearance: "清关日越晚，车龄越大，个人统一税可能跨过3年、5年档，商业关税可能跨过3年、7年档，税费可能明显上升。清关年份不是2027时仅作趋势参考；汇率采用当前官方快照，正式申报以清关日汇率为准。",
        quantity: "总税费按“单车税费 × 数量”线性放大。个人自用多辆会提示可能被认定商业进口，但本计算器不会自动切换税率；纯电配额文件是否覆盖多辆需按主管机关文件另行确认。",
        use: "个人自用燃油/混动按统一综合税额，不另拆关税和增值税；商业燃油/混动改按关税＋12%增值税＋0.4%手续费。纯电无论个人或商业都走分项口径：有配额关税0%，无配额15%，再计12%增值税和完税价0.4%手续费。个人自用多辆可能被要求按商业口径认定。",
        fuel: "个人自用燃油/混动走欧亚经济联盟统一综合税；商业燃油/混动按车龄和排量计关税＋12%增值税。纯电不按排量：有免税配额时关税0%，无配额按15%商业口径估算，再计12%增值税及0.4%手续费；混动按燃油/内燃机口径估算。",
        engineCc: "个人燃油/混动：≤3年按排量×2.5–20 €/cc与价格比例择高（每cc下限由价格档决定）；超过3年且≤5年按1.5–3.6 €/cc；超过5年按3–5.7 €/cc，分六档递增。商业燃油：≤3年固定15%从价，不看排量；超过3–7年及超过7年按排量€/cc与从价税择高或从量，汽油与柴油档不同。回收处理费当前未核实，暂按0并提示复核；纯电排量按0。",
        horsepower: "吉尔吉斯斯坦当前规则不按最大功率计税，功率变化不改变本计算器结果；税费取决于车龄、排量、用途及纯电免税配额，增值税12%，手续费为完税价0.4%，回收费暂按0。",
        steering: "不直接改变税额；吉尔吉斯斯坦当前计算器准入规则未拦截右舵乘用车，可正常测算。发运前仍建议向当地报关行核实登记要求。",
        emission: "不直接改变税额。吉尔吉斯斯坦当前计算器未按排放档设置税率或准入拦截，但正式进口仍需核实当地排放、认证和登记要求。",
        unitPrice: "个人燃油/混动≤3年按欧元完税价分六档并与排量从量额择高：≤€8,500为54%且2.5 €/cc；其余档按48%，每cc下限依次为3.5、5.5、7.5、15、20 €。超过3年不看价格，按排量从量。商业燃油/纯电关税按完税价15%（配额0%）或车龄排量规则；手续费为完税价0.4%，完税价越高手续费越高。",
        currency: "成交币种按当前官方快照折算为KZT后计税；所选币种汇率越高，完税价格、从价税、12%增值税和0.4%手续费通常越高。个人≤3年价格档以欧元完税价判断，还会受EUR汇率影响；正式申报以清关日汇率为准。",
        freight: "运保费计入完税价格，会推高个人≤3年价格档、商业从价关税、12%增值税及0.4%手续费；超过3年的纯从量统一税不直接随运保费变化。",
        fx: "CNY、USD、EUR、RUB任一汇率变化，会影响完税价折KZT、从价税、0.4%手续费及人民币结果；EUR汇率直接影响个人≤3年价格档与€/cc从量税。固定金额回收费暂按0，不受汇率影响。"
      },
      RU: {
        overview: "个人自用燃油/混动：≤3年按完税价与排量择高，超过3年按排量€/cc；个人纯电改按15%关税＋功率消费税＋22%增值税。商业进口分项征关税、功率消费税、22%增值税、按卢布价格分档手续费及回收费。个人燃油车符合1辆、排量≤3,000cc、功率≤160hp等条件时，回收费为3,400 RUB（≤3年）或5,200 RUB（超过3年），否则按商业回收费表。",
        age: "车龄按制造日期至清关日逐日计算。个人燃油/混动统一税：≤3年按价格档与排量€/cc择高；超过3年且≤5年、超过5年按排量€/cc。商业燃油/混动关税：≤3年15%；超过3年且≤7年max(20%完税价, 排量€/cc)；超过7年按排量€/cc。个人回收费以3年为界：≤3年3,400 RUB、超过3年5,200 RUB；商业回收费按车龄新旧和排量分档。",
        clearance: "清关日越晚，车龄越大，可能跨过个人3年/5年、商业3年/7年档；个人回收费在超过3年后由3,400 RUB升至5,200 RUB。清关年份不是2027时仅作趋势参考；汇率采用当前官方快照，正式申报以清关日汇率为准。",
        quantity: "总税费按“单车税费 × 数量”放大。俄罗斯个人自用低额回收费只在数量为1辆时适用；数量≥2辆时回收费自动改按商业回收费表，且个人多辆会提示商业认定风险。",
        use: "个人自用燃油/混动按统一综合税额，并可能享受3,400或5,200 RUB低额回收费；商业进口分项征关税、功率消费税、22%增值税和商业回收费。个人纯电不适用统一表，按15%关税＋功率消费税＋22%增值税估算；商业纯电也按组合申报口径计算。",
        fuel: "燃油/柴油/混动按排量与功率计税，功率消费税按hp分档；个人自用燃油/混动可走统一综合税。纯电不按排量，但无论个人或商业均按15%关税＋电机功率消费税＋22%增值税组合估算，功率越高消费税越高；混动按燃油口径估算。",
        engineCc: "个人燃油/混动：≤3年按排量与价格档决定€/cc（2.5–20 €/cc）并与从价额择高；超过3年且≤5年按1.5–3.6 €/cc；超过5年按3–5.7 €/cc。商业燃油：≤3年15%；超过3–7年max(20%, 排量€/cc)；超过7年按排量€/cc，汽油/柴油档不同。个人低额回收费要求燃油车排量≤3,000cc；商业回收费按≤1,000、1,001–2,000、2,001–3,000、3,001–3,500、超过3,500cc分档，纯电按最低排量档估算。",
        horsepower: "2027年功率消费税（RUB/hp）：≤90为0；91–150为68；151–200为653；201–300为1,069；301–400为1,822；401–500为1,886；超过500为1,948，再乘最大功率。个人自用低额回收费要求燃油车≤160hp且排量≤3,000cc、数量1辆；纯电需≤80hp，否则回收费按2027年功率系数表。",
        steering: "不直接改变税额；俄罗斯当前计算器准入规则未拦截右舵乘用车，可正常测算。实际进口和登记要求请在发运前向当地报关行核实。",
        emission: "不直接改变税额。俄罗斯当前计算器未按排放档设置税率或准入拦截，但正式进口仍需核实当地排放、认证和登记要求。",
        unitPrice: "个人燃油/混动≤3年按欧元完税价分六档并与排量从量额择高：≤€8,500为54%且2.5 €/cc；其余档按48%，每cc下限依次为3.5、5.5、7.5、15、20 €。超过3年按排量。清关手续费按申报卢布价分档：≤20万卢布1,231 RUB；≤45万2,462；≤120万4,924；≤270万13,541；≤420万18,465；≤550万21,344；≤1,000万49,240；超过1,000万73,860。价格越高可能跨入更高档。",
        currency: "成交币种按当前官方快照折KZT；汇率越高，完税价、15%或20%从价关税、22%增值税及人民币结果通常越高。RUB汇率还直接决定申报卢布价对应的手续费档及RUB固定消费税、回收费折KZT；EUR汇率影响个人≤3年€/cc档。",
        freight: "运保费计入完税价格，会推高从价关税、22%增值税及人民币结果，并可能跨入更高的卢布价格手续费档；按功率、排量、车龄固定的消费税和回收费不直接随运保费变化。",
        fx: "CNY、USD、EUR、RUB任一汇率变化，都会影响完税价、从量€/cc、人民币结果及卢布价格手续费分档。RUB汇率直接影响RUB/hp消费税、固定回收费和手续费折KZT；EUR汇率用于€/cc及个人价格档。"
      },
      BY: {
        overview: "个人自用燃油/混动：≤3年按完税价与排量择高，超过3年按排量€/cc；回收费按≤3年624.92 BYN、超过3年1,282.02 BYN。纯电：持有有效免税配额可免关税和进口增值税，无配额按15%关税；个人自用不另征增值税，商业另征20%增值税。商业燃油分项征关税、功率消费税、20%增值税及按排量和车龄的商业回收费；手续费个人自用120 BYN、商业进口135 BYN。",
        age: "车龄按制造日期至清关日逐日计算。个人燃油/混动统一税：≤3年按价格档与排量€/cc择高；超过3年且≤5年、超过5年按排量€/cc。商业燃油关税：≤3年15%；超过3–7年max(20%完税价, 排量€/cc)；超过7年按排量€/cc。回收费：个人自用以3年为界，≤3年624.92 BYN、超过3年1,282.02 BYN；商业按新旧及排量分档。",
        clearance: "清关日越晚，车龄越大，可能跨过个人3年/5年、商业3年/7年档；回收费在超过3年后由低档升至高档。清关年份不是2027时仅作趋势参考；汇率采用当前官方快照，正式申报以清关日汇率为准。",
        quantity: "总税费按“单车税费 × 数量”线性放大。个人自用多辆会提示可能被认定商业进口，但本计算器不会自动把个人自用税额或回收费切换成商业档，需以海关认定为准。",
        use: "个人自用燃油/混动按统一综合税额，回收费为个人固定额；商业燃油分项征关税、功率消费税、20%增值税，回收费按排量和车龄商业档。纯电有配额可免关税和进口增值税；无配额按15%关税，个人自用不另征增值税，商业另征20%增值税。",
        fuel: "燃油/柴油/混动：个人自用按统一综合税；商业进口征关税＋按功率的消费税＋20%增值税。纯电：不按排量、不征功率消费税；持有有效免税配额可免关税和进口增值税，无配额按15%关税，个人自用不另征增值税，商业再征20%增值税。混动按燃油口径估算。",
        engineCc: "个人燃油/混动：≤3年按排量×2.5–20 €/cc与价格比例择高；超过3年且≤5年按1.5–3.6 €/cc；超过5年按3–5.7 €/cc。商业燃油：≤3年15%从价；超过3–7年max(20%, 排量€/cc)；超过7年按排量€/cc。回收费个人自用不按排量而按车龄固定；商业燃油按≤1,000、1,001–2,000、2,001–3,000、3,001–3,500、超过3,500cc及新旧分档。",
        horsepower: "白俄罗斯功率消费税（BYN/hp）：≤90为0；91–150为61；151–200为592；201–300为1,507；301–400为2,425；401–500为2,834；超过500为3,218，再乘最大功率。商业燃油进口按此计征；个人燃油统一综合税不另行拆分功率消费税，纯电不征功率消费税。",
        steering: "不直接改变税额，但会触发准入检查：白俄罗斯不允许右舵乘用车进口或登记，选择右舵会被直接拦截。",
        emission: "不直接改变税额。白俄罗斯当前计算器未按排放档设置税率或准入拦截，但正式进口仍需核实当地排放、认证和登记要求。",
        unitPrice: "个人燃油/混动≤3年按欧元完税价分六档并与排量从量额择高：≤€8,500为54%且2.5 €/cc；其余档按48%，每cc下限依次为3.5、5.5、7.5、15、20 €。超过3年按排量。商业燃油≤3年15%从价；纯电无配额按15%完税价。手续费个人自用120 BYN、商业进口135 BYN，均不随价格分档。",
        currency: "成交币种按当前官方快照折KZT；汇率越高，完税价、从价关税、20%增值税及人民币结果通常越高。BYN汇率直接影响120/135 BYN手续费、BYN/hp消费税及BYN回收费折KZT；EUR汇率影响个人≤3年€/cc档。",
        freight: "运保费计入完税价格，会推高从价关税、20%增值税（如适用）及无配额纯电15%关税；个人120 BYN或商业135 BYN手续费、个人固定回收费及按排量商业回收费不直接随运保费变化。",
        fx: "CNY、USD、EUR、RUB任一汇率变化，会影响完税价、人民币结果和从价税；BYN汇率直接影响120/135 BYN手续费、按BYN/hp的功率消费税及BYN回收费折KZT；EUR汇率用于€/cc及个人≤3年价格档。"
      },
      UZ: {
        overview: "个人与商业进口同一口径：车龄≤1年为新车档，燃油车按15%关税＋USD/cc从量额，汽油与柴油档不同；超过1年且≤3年按30%＋1.8–3 USD/cc；超过3年按40%＋3 USD/cc。混动≤1年15%、超过1年30%；纯电关税0%。另征12%增值税、按排量/车龄的BRV回收费和按申报美元价分档的清关手续费。",
        age: "车龄按制造日期至清关日逐日计算，分≤1年、超过1年且≤3年、超过3年三档。燃油车≤1年按15%＋USD/cc；超过1–3年按30%＋1.8–3 USD/cc；超过3年按40%＋3 USD/cc。混动≤1年15%、超过1年30%。纯电关税0%，但回收费按≤3年120 BRV、超过3年210 BRV；燃油回收费也随车龄和排量跳档。",
        clearance: "清关日越晚，车龄越大，可能跨过1年或3年档：燃油车从价税率由15%升至30%再升至40%，混动超过1年由15%升至30%，回收费超过3年也会上调。清关年份不是2027时仅作趋势参考；汇率采用当前官方快照，正式申报以清关日汇率为准。",
        quantity: "总税费按“单车税费 × 数量”线性放大；乌兹别克斯坦对个人与商业适用同一公式，数量不改变档位。个人自用申报多辆仍会提示可能被要求说明用途或按商业认定。",
        use: "个人自用与商业进口适用同一税制，不因用途切换统一税率表；均按车龄和排量计关税，再计12%增值税、BRV回收费及按申报美元价分档手续费。用途只影响海关对自用或商业的认定风险，不改变本计算器公式。",
        fuel: "燃油车按车龄＋排量：≤1年15%＋0.4–1.25 USD/cc（柴油0.6–1.25）；超过1–3年30%＋1.8–3 USD/cc；超过3年40%＋3 USD/cc。混动不分排量：≤1年15%、超过1年30%。纯电关税0%，仍计12%增值税及纯电BRV回收费（≤3年120 BRV、超过3年210 BRV）。",
        engineCc: "燃油车≤1年：汽油≤1,000cc为0.4、1,001–1,500cc为0.6、1,501–1,800cc为0.8、1,801–3,000cc为1.0、超过3,000cc为1.25 USD/cc；柴油≤1,500cc为0.6、1,501–2,500cc为0.8、超过2,500cc为1.25。超过1–3年按≤1,000为1.8、1,001–1,500为2.0、1,501–3,000为2.5、超过3,000为3.0 USD/cc；超过3年统一3.0 USD/cc。回收费按≤1,000、1,001–2,000、2,001–3,000、3,001–3,500、超过3,500cc及≤3年/超过3年分档；混动虽不按排量计关税，回收费仍按排量分档。",
        horsepower: "乌兹别克斯坦当前规则不按最大功率计税，功率变化不改变本计算器结果；税费由车龄、排量、动力类型和完税价决定，增值税12%，回收费按BRV，清关手续费按申报美元价分档。",
        steering: "不直接改变税额，但会触发准入检查：乌兹别克斯坦不允许右舵乘用车进口或登记，选择右舵会被直接拦截。",
        emission: "不直接改变税额，但乌兹别克斯坦要求Euro 4 / 国四及以上；选择Euro 3或更低会被准入拦截，尚未确认时页面会提示发运前核实。",
        unitPrice: "燃油车从价税随车龄为15%、30%、40%；混动≤1年15%、超过1年30%；纯电0%。清关手续费按申报美元价折BRV分档：≤1万美元1 BRV；≤2万1.5；≤4万2.5；≤6万4；≤10万7；≤20万10；≤50万15；≤100万20；超过100万25。完税价还决定12%增值税税基；回收费按排量/车龄，不随价格变。",
        currency: "成交币种按当前官方快照折KZT后计算；所选币种汇率越高，完税价、关税从价部分、12%增值税及人民币结果通常越高。USD汇率还直接决定申报美元价对应的清关手续费档和USD/cc从量关税折KZT；UZS汇率决定BRV回收费与手续费折KZT。",
        freight: "运保费计入完税价格，会推高从价关税、12%增值税，并可能使申报美元价跨入更高的清关手续费档；BRV回收费按排量和车龄，不随运保费变化。",
        fx: "CNY、USD、EUR、RUB任一汇率变化，会影响完税价、人民币结果和从价税。USD汇率直接影响USD/cc从量税、USD/cc年度档及按申报美元价划分的手续费档；UZS汇率直接影响BRV回收费和手续费折KZT。"
      },
      TJ: {
        overview: "个人与商业进口同一口径：燃油/混动车关税12%，消费税按（完税价＋关税）×10%与0.15 €/cc从量额择高，再按（完税价＋关税＋消费税）×14%征增值税；纯电当前关税、消费税、增值税均为0。另有固定生态费10,800 TJS和USD 120起清关手续费。制造年份早于2013年、右舵、Euro 3及以下会被准入拦截。",
        age: "塔吉克斯坦现行估算中，税费不按车龄分档：燃油/混动统一为12%关税、从价与从量择高消费税、14%增值税及固定生态费和手续费；纯电上述三项为0。车龄只影响准入：制造年份早于2013年的车辆会被直接拦截。",
        clearance: "清关日不会改变塔吉克斯坦税率档，但制造年份早于2013年会被准入拦截；清关年份不是2027时仅作趋势参考。汇率采用当前官方快照，正式申报以清关日汇率为准。",
        quantity: "总税费按“单车税费 × 数量”线性放大；塔吉克斯坦对个人与商业适用同一公式，数量不改变档位。个人自用申报多辆仍会提示可能被认定商业，建议准备用途说明。",
        use: "个人自用与商业进口口径相同：非纯电按12%关税、从价/从量择高消费税、14%增值税，加固定生态费和手续费；纯电当前上述三项为0。用途切换不改变本计算器公式，但多辆个人申报仍需说明用途。",
        fuel: "燃油/混动：关税12%，消费税为max((完税价＋关税)×10%, 0.15 €/cc×排量)，增值税14%，另有生态费10,800 TJS及手续费USD 120起；汽油、柴油、混动在本计算器同一口径。纯电：关税、消费税、增值税均为0，但仍计固定生态费和手续费。",
        engineCc: "燃油/混动消费税按max((完税价＋关税)×10%, 0.15 €/cc×排量)计算：完税价低时从量额可能占优，排量越大从量消费税越高。关税12%和增值税14%不按排量分档，但增值税会因消费税升高而间接增加。纯电排量按0、消费税为0；生态费固定10,800 TJS。",
        horsepower: "塔吉克斯坦当前规则不按最大功率计税，功率不直接改变税额；消费税只按完税价比例与排量€/cc择高，增值税14%，纯电三项税为0。",
        steering: "不直接改变税额，但会触发准入检查：塔吉克斯坦不允许右舵乘用车进口或登记，选择右舵会被直接拦截。",
        emission: "不直接改变税额，但塔吉克斯坦要求Euro 4 / 国四及以上；选择Euro 3或更低会被准入拦截，尚未确认时页面会提示发运前核实。",
        unitPrice: "非纯电关税＝完税价×12%；消费税＝max((完税价＋关税)×10%, 0.15 €/cc×排量)；增值税＝(完税价＋关税＋消费税)×14%。完税价越高，从价税和增值税通常越高。纯电上述三项均为0，但固定生态费10,800 TJS和USD 120起清关手续费仍计入。",
        currency: "成交币种按当前官方快照折KZT后计税；所选币种汇率越高，完税价、12%关税、从价消费税、14%增值税及人民币结果通常越高。EUR汇率直接影响0.15 €/cc从量消费税；USD汇率影响USD 120起手续费，TJS汇率影响固定生态费折KZT。",
        freight: "运保费计入完税价格，会推高12%关税、从价消费税和14%增值税；固定生态费10,800 TJS不随运保费变化，清关手续费按USD 120下限计入且实际可能上浮，需另行确认。",
        fx: "CNY、USD、EUR、RUB任一汇率变化，会影响完税价、从价税、人民币结果。EUR汇率用于0.15 €/cc从量消费税；USD汇率用于USD 120起清关手续费；TJS汇率用于10,800 TJS生态费折KZT。"
      },
      TM: {
        overview: "个人与商业进口同一口径：关税按车龄分档，不足1年2%、满1年不足2年10%、满2年不足3年25%、满3年不足4年40%、满4年及以上50%，并同时与USD/cc从量额择高；非纯电另征0.30 USD/cc消费税，所有车辆征15%增值税及完税价0.2%手续费，回收费未单列暂按0。纯电专项豁免须另行确认。",
        age: "车龄直接决定关税档：不足1年2%且0.10 USD/cc；满1年不足2年10%且0.30 USD/cc；满2年不足3年25%且0.50 USD/cc；满3年不足4年40%且1.00 USD/cc；满4年及以上50%且1.50 USD/cc。每档均按完税价比例与USD/cc从量额两者取高；消费税、增值税不随车龄变化。",
        clearance: "清关日越晚，车龄越大，可能依次跨过1、2、3、4年关税档，从价税率从2%最高升至50%，USD/cc从量额也从0.10升至1.50。清关年份不是2027时仅作趋势参考；汇率采用当前官方快照，正式申报以清关日汇率为准。",
        quantity: "总税费按“单车税费 × 数量”线性放大；土库曼斯坦对个人与商业适用同一公式，数量不改变档位。个人自用申报多辆仍会提示可能被认定为商业进口，需提前确认用途口径。",
        use: "个人自用与商业进口适用同一官方税率口径：按车龄分档关税、非纯电0.30 USD/cc消费税、15%增值税及0.2%手续费。用途切换不改变本计算器公式；个人多辆仍可能被认定商业进口。",
        fuel: "燃油/柴油/混动：按车龄分档关税，另征0.30 USD/cc消费税、15%增值税、0.2%手续费；混动按内燃机排量估算。纯电：消费税按0，但关税和15%增值税仍按公式估算；官方是否有电动车专项豁免须另行确认。",
        engineCc: "关税每档同时与USD/cc从量额择高：不足1年0.10、满1–2年0.30、满2–3年0.50、满3–4年1.00、满4年及以上1.50 USD/cc；排量越大从量额越高。非纯电另征0.30 USD/cc消费税，因此排量同时放大关税从量下限和消费税。纯电排量按0、消费税0，回收费未单列。",
        horsepower: "土库曼斯坦当前规则不按最大功率计税，功率不直接改变税额；税费取决于车龄、排量、动力类型和完税价，非纯电消费税固定0.30 USD/cc。",
        steering: "不直接改变税额；土库曼斯坦当前计算器准入规则未拦截右舵乘用车，可正常测算。实际进口和登记要求请在发运前核实。",
        emission: "不直接改变税额。土库曼斯坦当前计算器未按排放档设置税率或准入拦截，但正式进口仍需核实当地排放、认证和登记要求。",
        unitPrice: "关税每档按完税价比例与USD/cc从量额择高，从价比例为2%–50%随车龄上升；非纯电按（完税价＋关税＋消费税）×15%征增值税，手续费为完税价×0.2%。完税价越高，从价关税、增值税和手续费同步上升。纯电专项豁免未默认适用。",
        currency: "成交币种按当前官方快照折KZT后计税；所选币种汇率越高，完税价、从价关税、15%增值税、0.2%手续费及人民币结果通常越高。USD汇率还直接影响USD/cc从量关税（0.10–1.50）和非纯电0.30 USD/cc消费税；TMT为当地本币参考。",
        freight: "运保费计入完税价格，会推高从价关税、15%增值税及0.2%手续费；非纯电0.30 USD/cc消费税按排量固定，不随运保费变化。",
        fx: "CNY、USD、EUR、RUB任一汇率变化，会影响完税价、从价关税、15%增值税、0.2%手续费及人民币结果。USD汇率直接影响0.10–1.50 USD/cc从量关税和非纯电0.30 USD/cc消费税；TMT汇率用于当地本币结果参考。"
      }
    },

    sources: [
      {
        title: "哈萨克斯坦国家收入委员会：个人自用车辆统一税率表",
        url: "https://www.gov.kz/org/kgd/activities/10380?lang=ru",
        note: "个人自用车辆按车龄、排量、完税价格确定综合税额。"
      },
      {
        title: "哈萨克斯坦国家收入委员会：2026 年消费税变化",
        url: "https://www.gov.kz/org/kgd-kostanay/press/news/details/1213829?lang=ru",
        note: "自 2026 年起，价值达到 18,000 MRP 的乘用车适用 10% 奢侈消费税。"
      },
      {
        title: "哈萨克斯坦国家收入委员会：2027 年主要计算指标",
        url: "https://www.gov.kz/org/kgd-kostanay/press/news/details/1353760?lang=ru",
        note: "自 2027-01-01 起用于税费、罚款和规费的月计算指标（MRP）为 4,693 KZT；用于社会给付的指标仍为 4,325 KZT。"
      },
      {
        title: "哈萨克斯坦生产者责任延伸运营方：车辆回收费费率",
        url: "https://recycle.kz/ru/transportnye",
        note: "乘用车回收费＝50 MRP × 排量系数；纯电乘用车系数为 0，混动车按内燃机排量。"
      },
      {
        title: "哈萨克斯坦国家银行：官方汇率",
        url: "https://nationalbank.kz/rss/rates_all.xml",
        note: "页面汇率快照日期为 2027-01-02；正式申报应使用清关日官方汇率。"
      },
      {
        title: "Calk.kz：商业进口车辆税费口径（第三方交叉校验）",
        url: "https://calk.kz/calculator/customs-clearance/",
        note: "用于交叉核对商业进口中 15% 关税、较老车辆最低从量税、消费税和增值税计征顺序。"
      }
    ],

    countrySources: {
      KG: [
        {
          title: "吉尔吉斯斯坦国家海关：汽车关税与税收说明",
          url: "https://www.customs.gov.kg/site/ru/master/customskg/news/gts-kr-izmenenij-v-stavkah-poshlin-i-nalogov-na-avto-net",
          note: "官方说明现行汽车关税和税收政策。"
        },
        {
          title: "欧亚经济联盟：第 87 章统一关税表（2026-01-22 版）",
          url: "https://eec.eaeunion.org/comission/department/catr/ett/ru.2022/ru.87_2022_22.01.2026.pdf",
          note: "商业进口车辆的 20% 从价税、从量下限及超过 7 年车辆的税率。"
        },
        {
          title: "LandedCar：吉尔吉斯斯坦车辆税费口径（官方来源逐项核验）",
          url: "https://landedcar.com/landed/en/kg",
          note: "交叉核对个人统一税率、纯电配额状态、0.4% 海关手续费及 12% 增值税处理方式。"
        }
      ],
      RU: [
        {
          title: "俄罗斯联邦海关署：个人自用车辆关税与税收",
          url: "https://customs.gov.ru/fiz/pravila-peremeshheniya-tovarov/transportnye-sredstva/vvoz-transportnyx-sredstv-dlya-lichnogo-pol-zovaniya/stavki-tamozhennyx-poshlin,-nalogov-v-otnoshenii-transportnyx-sredstv-dlya-lichnogo-pol-zovaniya",
          note: "个人自用车辆统一综合税率的官方入口。"
        },
        {
          title: "欧亚经济联盟：第 87 章统一关税表（2026-01-22 版）",
          url: "https://eec.eaeunion.org/comission/department/catr/ett/ru.2022/ru.87_2022_22.01.2026.pdf",
          note: "商业进口新车、3–7 年及超过 7 年燃油车的关税和从量下限。"
        },
        {
          title: "俄罗斯联邦官方公报：2026-11-30 第 363-FZ 号联邦法",
          url: "http://publication.pravo.gov.ru/document/0001202611300083",
          note: "修订税法典第193条，自2027-01-01起适用新一轮乘用车功率消费税税率。"
        },
        {
          title: "俄罗斯联邦官方公报：2025-11-01 第1713号政府决议",
          url: "http://publication.pravo.gov.ru/document/0001202511010019",
          note: "修订第1291号决议，规定2025–2030年乘用车按功率和排量适用的回收费系数；当前采用2027年栏。"
        },
        {
          title: "LandedCar：俄罗斯车辆税费口径（官方来源逐项核验）",
          url: "https://landedcar.com/landed/en/ru",
          note: "交叉核对 22% 增值税、2027 年功率消费税与回收费系数、2027 年清关费分档及个人优惠费率。"
        }
      ],
      BY: [
        {
          title: "白俄罗斯国家海关委员会",
          url: "https://www.customs.gov.by/",
          note: "白俄罗斯海关制度与车辆通关手续官方入口。"
        },
        {
          title: "欧亚经济联盟：第 87 章统一关税表（2026-01-22 版）",
          url: "https://eec.eaeunion.org/comission/department/catr/ett/ru.2022/ru.87_2022_22.01.2026.pdf",
          note: "商业进口车辆的欧亚经济联盟共同关税及旧车从量税率。"
        },
        {
          title: "WangdaCar：白俄罗斯车辆进口指南（2027 更新）",
          url: "https://wangdacar.com/blog/import-cars-from-china-to-belarus-guide",
          note: "用于交叉核对白俄罗斯功率消费税、20% 增值税及个人和商业回收处理费表（第三方口径）。"
        },
        {
          title: "НЭГ：白俄罗斯 2027 年海关手续费调整说明",
          url: "https://neg.by/novosti/otkrytj/s-2027-goda-v-belarusi-uvelichatsya-stavki-tamozhennykh-sborov/",
          note: "依据2006年第443号总统令修订：自2027-01-01起第87章商业进口手续费由120 BYN上调至135 BYN；个人自用附录2费率未调整。"
        }
      ],
      UZ: [
        {
          title: "LandedCar：乌兹别克斯坦 2026 车辆税费口径",
          url: "https://landedcar.com/landed/en/uz",
          note: "完整列出并核验 PP-3818、PP-58、第 254 条增值税规则及第 347 号回收费决议。"
        },
        {
          title: "乌兹别克斯坦国家海关委员会",
          url: "https://customs.uz/",
          note: "海关制度、税则与申报规定的官方入口。"
        },
        {
          title: "乌兹别克斯坦国家立法数据库 Lex.uz",
          url: "https://lex.uz/",
          note: "总统决议、内阁决议及技术法规的官方文本来源。"
        }
      ],
      TJ: [
        {
          title: "塔吉克斯坦政府海关服务",
          url: "https://customs.tj/",
          note: "海关制度、法规与个人通关信息官方入口。"
        },
        {
          title: "WangdaCar：塔吉克斯坦 2026 车辆进口指南",
          url: "https://wangdacar.com/blog/import-cars-from-china-to-tajikistan-guide",
          note: "用于核对 12% 关税、双条件消费税、14% 增值税、10,800 TJS 生态费及 2013 年以前车辆限制（第三方口径）。"
        }
      ],
      TM: [
        {
          title: "土库曼斯坦国家海关：进口关税表",
          url: "https://customs.gov.tm/en/customs-info/customs-fees/duties",
          note: "第 61 项列出新车及满 1、2、3、4 年车辆的从价税率与每立方厘米最低税额。"
        },
        {
          title: "土库曼斯坦国家海关：消费税税率",
          url: "https://customs.gov.tm/en/customs-info/customs-fees/excices",
          note: "乘用车消费税为每立方厘米排量 0.30 美元。"
        },
        {
          title: "土库曼斯坦国家海关：进口关税计算器",
          url: "https://customs.gov.tm/en/tariff-calc/import",
          note: "官方说明海关手续费按 0.2% 计收；最终金额以海关审核为准。"
        }
      ]
    }
  };
});

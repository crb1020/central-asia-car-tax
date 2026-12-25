(function (root, factory) {
  const rules = factory();
  if (typeof module === "object" && module.exports) module.exports = rules;
  root.TariffRules = rules;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  return {
    meta: {
      version: "2026.12.23",
      country: "MULTI",
      ruleYear: 2026,
      updatedAt: "2026-12-25",
      disclaimer:
        "结果为税费预估，不构成海关、税务或法律意见。海关核价、车辆归类、个人自用认定及选择适用制度均可能改变最终金额。"
    },

    rates: {
      mrp: 4325,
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
      date: "2026-12-25",
      source: "哈萨克斯坦国家银行（NBRK）官方汇率快照",
      sourceUrl: "https://nationalbank.kz/rss/rates_all.xml",
      currencies: {
        CNY: { label: "人民币 CNY", kztPerUnit: 68.76, symbol: "¥" },
        USD: { label: "美元 USD", kztPerUnit: 459.23, symbol: "$" },
        EUR: { label: "欧元 EUR", kztPerUnit: 490.69, symbol: "€" },
        RUB: { label: "卢布 RUB", kztPerUnit: 5.57, symbol: "₽" },
        KGS: { label: "吉尔吉斯斯坦索姆 KGS", kztPerUnit: 5.25, symbol: "с" },
        BYN: { label: "白俄罗斯卢布 BYN", kztPerUnit: 152.96, symbol: "Br" },
        TJS: { label: "塔吉克斯坦索莫尼 TJS", kztPerUnit: 49.92, symbol: "ЅМ" },
        UZS: { label: "乌兹别克斯坦苏姆 UZS", kztPerUnit: 0.0381, symbol: "so'm" },
        TMT: { label: "土库曼斯坦马纳特 TMT", kztPerUnit: 131.208571, symbol: "m" },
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
          title: "是否持有 2026 年纯电/增程车免税配额",
          help: "配额仅免除关税，12% 进口增值税仍计提；须有主管机关配额文件。"
        },
        note: "个人燃油及混动车适用欧亚经济联盟统一综合税率；纯电及增程车按关税加增值税处理，2026 年免税配额默认选择没有。"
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
          { maxHp: 150, value: 64, label: "91–150 hp" },
          { maxHp: 200, value: 613, label: "151–200 hp" },
          { maxHp: 300, value: 1004, label: "201–300 hp" },
          { maxHp: 400, value: 1711, label: "301–400 hp" },
          { maxHp: 500, value: 1771, label: "401–500 hp" },
          { maxHp: null, value: 1829, label: "超过 500 hp" }
        ],
        recyclingRub: {
          base: 20000,
          personalUnder3: 3400,
          personalOver3: 5200,
          commercialByCc: [
            { maxCc: 1000, newValue: 307000, usedValue: 457000, label: "不超过 1,000 cc" },
            { maxCc: 2000, newValue: 422000, usedValue: 626000, label: "1,001–2,000 cc" },
            { maxCc: 3000, newValue: 634000, usedValue: 941000, label: "2,001–3,000 cc" },
            { maxCc: 3500, newValue: 1140000, usedValue: 1690000, label: "3,001–3,500 cc" },
            { maxCc: null, newValue: 1620000, usedValue: 2400000, label: "超过 3,500 cc" }
          ]
        },
        note: "个人燃油车在排量不超过 3.0L、功率不超过 160hp 且一年一辆使用时适用低额回收费；否则适用商业回收费表。"
      },
      BY: {
        name: "白俄罗斯",
        currency: "BYN",
        currencySymbol: "Br",
        vatRate: 0.2,
        customFeeByn: 120,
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
          title: "是否持有 2026 年纯电车免税配额",
          help: "配额内可免关税和进口增值税；混动车不适用，配额车辆存在对俄罗斯、哈萨克斯坦转让限制。"
        },
        note: "个人自用燃油及混动车适用欧亚经济联盟统一综合税率；纯电配额默认选择没有，此时按 15% 关税估算。"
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
        title: "哈萨克斯坦生产者责任延伸运营方：车辆回收费费率",
        url: "https://recycle.kz/ru/transportnye",
        note: "乘用车回收费＝50 MRP × 排量系数；纯电乘用车系数为 0，混动车按内燃机排量。"
      },
      {
        title: "哈萨克斯坦国家银行：官方汇率",
        url: "https://nationalbank.kz/rss/rates_all.xml",
        note: "页面汇率快照日期为 2026-12-25；正式申报应使用清关日官方汇率。"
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
          title: "LandedCar：俄罗斯 2026 车辆税费口径",
          url: "https://landedcar.com/landed/en/ru",
          note: "交叉核对 22% 增值税、功率消费税、2026 清关费分档及 2025-12-01 起回收费规则。"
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
          title: "WangdaCar：白俄罗斯 2026 车辆进口指南",
          url: "https://wangdacar.com/blog/import-cars-from-china-to-belarus-guide",
          note: "用于核对白俄罗斯功率消费税、20% 增值税及 2026-04-29 起个人和商业回收处理费表（第三方口径）。"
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

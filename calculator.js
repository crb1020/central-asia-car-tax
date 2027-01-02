(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.TariffEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const DAY_MS = 86400000;

  function roundMoney(value) {
    return Math.round((value + Number.EPSILON) * 100) / 100;
  }

  function makeUtcDate(year, month, day) {
    return Date.UTC(year, month - 1, day);
  }

  function parseIsoDate(value, label) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value));
    if (!match) {
      throw new Error(`请选择有效的${label}。`);
    }
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const timestamp = makeUtcDate(year, month, day);
    const parsed = new Date(timestamp);
    if (
      parsed.getUTCFullYear() !== year ||
      parsed.getUTCMonth() !== month - 1 ||
      parsed.getUTCDate() !== day
    ) {
      throw new Error(`请选择有效的${label}。`);
    }
    return { year, month, day, timestamp };
  }

  function vinModelYear(vin) {
    const years = {
      A: 2010, B: 2011, C: 2012, D: 2013, E: 2014, F: 2015, G: 2016,
      H: 2017, J: 2018, K: 2019, L: 2020, M: 2021, N: 2022, P: 2023,
      R: 2024, S: 2025, T: 2026
    };
    return years[String(vin).charAt(9)] || null;
  }

  function getVehicleAge(manufactureDate, clearanceDate) {
    const manufactured = parseIsoDate(manufactureDate, "制造日期");
    const clearance = parseIsoDate(clearanceDate, "计划清关日期");
    const manufacturedAt = manufactured.timestamp;
    const clearanceAt = clearance.timestamp;
    if (clearanceAt < manufacturedAt) {
      throw new Error("计划清关日期不能早于制造日期。");
    }

    let completedYears = clearance.year - manufactured.year;
    const anniversary = makeUtcDate(
      manufactured.year + completedYears,
      manufactured.month,
      manufactured.day
    );
    if (clearanceAt < anniversary) completedYears -= 1;

    return {
      manufactured,
      clearance,
      completedYears,
      exactYears: (clearanceAt - manufacturedAt) / (365.25 * DAY_MS),
      days: Math.floor((clearanceAt - manufacturedAt) / DAY_MS),
      isMoreThan: function (years) {
        return (
          clearanceAt >
          makeUtcDate(
            manufactured.year + years,
            manufactured.month,
            manufactured.day
          )
        );
      }
    };
  }

  function pickByMaximum(items, amount, maximumKey) {
    for (const item of items) {
      if (item[maximumKey] === null || amount <= item[maximumKey]) return item;
    }
    return items[items.length - 1];
  }

  function recyclingCoefficient(rules, fuel, engineCc) {
    if (fuel === "ev") return rules.recycling.electricCoefficient;
    return pickByMaximum(
      rules.recycling.engineCoefficients,
      engineCc,
      "maxCc"
    ).coefficient;
  }

  function recyclingDetails(rules, fuel, engineCc) {
    const coefficient = recyclingCoefficient(rules, fuel, engineCc);
    const baseKzt = rules.recycling.baseMrp * rules.rates.mrp;
    const matchingBracket =
      fuel === "ev"
        ? null
        : pickByMaximum(rules.recycling.engineCoefficients, engineCc, "maxCc");

    return {
      baseKzt,
      coefficient,
      amountKzt: baseKzt * coefficient,
      bracketLabel:
        fuel === "ev" ? "纯电乘用车（非混动）" : matchingBracket.label
    };
  }

  function calculatePersonal(rules, context) {
    const { valueKzt, valueEur, engineCc, fuel, eurRate, age } = context;
    const customsFee = rules.rates.customsFeeMrp * rules.rates.mrp;
    const recycling = recyclingDetails(rules, fuel, engineCc);
    const lines = [];
    let aggregateTax;

    if (fuel === "ev") {
      const duty = valueKzt * rules.rates.electricDutyRate;
      const vat = (valueKzt + duty) * rules.rates.vatRate;
      aggregateTax = duty + vat;
      lines.push({
        key: "duty",
        label: "进口关税",
        amountKzt: duty,
        formula: `完税价格 × ${formatPercent(rules.rates.electricDutyRate)}`
      });
      lines.push({
        key: "vat",
        label: "进口增值税",
        amountKzt: vat,
        formula: `（完税价格＋关税）× ${formatPercent(rules.rates.vatRate)}`
      });
      lines.push({
        key: "excise",
        label: "消费税",
        amountKzt: 0,
        formula: "纯电乘用车不按排量计征；达奢侈消费税门槛时需由海关复核"
      });
    } else if (!age.isMoreThan(3)) {
      const bracket = pickByMaximum(
        rules.personal.notOver3ValueBracketsEur,
        valueEur,
        "maxEur"
      );
      const adValorem = valueKzt * bracket.percent;
      const specific = bracket.minEurPerCc * engineCc * eurRate;
      aggregateTax = Math.max(adValorem, specific);
      lines.push({
        key: "aggregate",
        label: "个人自用综合税额",
        amountKzt: aggregateTax,
        formula:
          `max（完税价格 × ${formatPercent(bracket.percent)}, ` +
          `${bracket.minEurPerCc} €/cc × 排量）；价格档：${bracket.label}`
      });
      lines.push({
        key: "excise",
        label: "关税及进口税拆分",
        amountKzt: 0,
        formula: "个人自用综合税额已替代分项关税、消费税和进口增值税",
        informational: true
      });
    } else {
      const overThree = !age.isMoreThan(5);
      const brackets = overThree
        ? rules.personal.over3To5EngineBrackets
        : rules.personal.over5EngineBrackets;
      const bracket = pickByMaximum(brackets, engineCc, "maxCc");
      aggregateTax = bracket.eurPerCc * engineCc * eurRate;
      lines.push({
        key: "aggregate",
        label: "个人自用综合税额",
        amountKzt: aggregateTax,
        formula:
          `${bracket.eurPerCc} €/cc × ${engineCc} cc × 欧元汇率；` +
          `${overThree ? "超过 3 年且不超过 5 年" : "超过 5 年"}，${bracket.label}`
      });
      lines.push({
        key: "excise",
        label: "关税及进口税拆分",
        amountKzt: 0,
        formula: "个人自用综合税额已替代分项关税、消费税和进口增值税",
        informational: true
      });
    }

    lines.push({
      key: "customsFee",
      label: "海关手续费",
      amountKzt: customsFee,
      formula: `${rules.rates.customsFeeMrp} × MRP（${rules.rates.mrp} KZT）`
    });
    lines.push({
      key: "recycling",
      label: "回收处理费",
      amountKzt: recycling.amountKzt,
      formula:
        `${rules.recycling.baseMrp} × MRP × ${recycling.coefficient}；` +
        `${recycling.bracketLabel}`
    });

    const importCharges = roundMoney(aggregateTax);
    const customsAndRecycling = roundMoney(customsFee + recycling.amountKzt);
    return {
      importCharges,
      customsAndRecycling,
      totalFees: roundMoney(importCharges + customsAndRecycling),
      lines,
      recycling,
      ageBand:
        fuel === "ev"
          ? "纯电车清关规则"
          : !age.isMoreThan(3)
            ? "不超过 3 年"
            : age.isMoreThan(5)
              ? "超过 5 年"
              : "超过 3 年且不超过 5 年"
    };
  }

  function calculateCommercialDuty(rules, context) {
    const { valueKzt, engineCc, fuel, eurRate, age } = context;
    const baseDuty = valueKzt * rules.rates.commercialBaseDutyRate;

    if (
      fuel === "ev" ||
      !age.isMoreThan(rules.rates.commercialOldCarAgeExclusiveYears)
    ) {
      return {
        duty: baseDuty,
        formula: `完税价格 × ${formatPercent(rules.rates.commercialBaseDutyRate)}`
      };
    }

    if (fuel === "petrol" && engineCc > 1500 && engineCc <= 3000) {
      const rawDuty = Math.max(
        baseDuty,
        engineCc *
          rules.rates.commercialOldCarMidPetrolMinEurPerCc *
          eurRate
      );
      const cap = valueKzt * 0.18;
      const duty = Math.min(rawDuty, cap);
      return {
        duty,
        formula:
          `max（15% 完税价格，0.5 €/cc × 排量）且不超过完税价格的 18%；` +
          "汽油车 1,501–3,000 cc、车龄超过 7 年"
      };
    }

    const minDuty =
      engineCc *
      rules.rates.commercialOldCarOtherMinEurPerCc *
      eurRate;
    const duty = Math.max(baseDuty, minDuty);
    return {
      duty,
      formula:
        `max（15% 完税价格，0.6 €/cc × 排量）；` +
        "其他车龄超过 7 年的燃油或混动乘用车"
    };
  }

  function calculateCommercial(rules, context) {
    const { valueKzt, engineCc, fuel } = context;
    const customsFee = rules.rates.customsFeeMrp * rules.rates.mrp;
    const dutyDetails = calculateCommercialDuty(rules, context);
    const engineExcise =
      fuel !== "ev" && engineCc > rules.rates.engineExciseMinCcExclusive
        ? engineCc * rules.rates.engineExciseKztPerCc
        : 0;
    const luxuryThreshold =
      rules.rates.luxuryExciseThresholdMrp * rules.rates.mrp;
    const luxuryExcise =
      valueKzt >= luxuryThreshold
        ? valueKzt * rules.rates.luxuryExciseRate
        : 0;
    const excise = engineExcise + luxuryExcise;
    const vatBase = valueKzt + dutyDetails.duty + excise + customsFee;
    const vat = vatBase * rules.rates.vatRate;
    const recycling = recyclingDetails(rules, fuel, engineCc);

    const lines = [
      {
        key: "duty",
        label: "进口关税",
        amountKzt: dutyDetails.duty,
        formula: dutyDetails.formula
      },
      {
        key: "engineExcise",
        label: "排量消费税",
        amountKzt: engineExcise,
        formula:
          engineExcise > 0
            ? `${engineCc} cc × ${rules.rates.engineExciseKztPerCc} KZT/cc；排量超过 3,000 cc`
            : "排量不超过 3,000 cc 或为纯电车"
      },
      {
        key: "luxuryExcise",
        label: "奢侈消费税",
        amountKzt: luxuryExcise,
        formula:
          luxuryExcise > 0
            ? `完税价格 × 10%；达到 ${formatNumber(luxuryThreshold)} KZT（18,000 MRP）`
            : `未达到 ${formatNumber(luxuryThreshold)} KZT（18,000 MRP）`
      },
      {
        key: "vat",
        label: "进口增值税",
        amountKzt: vat,
        formula:
          `（完税价格＋关税＋消费税＋海关手续费）× ` +
          formatPercent(rules.rates.vatRate)
      },
      {
        key: "customsFee",
        label: "海关手续费",
        amountKzt: customsFee,
        formula: `${rules.rates.customsFeeMrp} × MRP（${rules.rates.mrp} KZT）`
      },
      {
        key: "recycling",
        label: "回收处理费",
        amountKzt: recycling.amountKzt,
        formula:
          `${rules.recycling.baseMrp} × MRP × ${recycling.coefficient}；` +
          `${recycling.bracketLabel}`
      }
    ];

    const importCharges = roundMoney(
      dutyDetails.duty + engineExcise + luxuryExcise + vat
    );
    const customsAndRecycling = roundMoney(
      customsFee + recycling.amountKzt
    );
    return {
      importCharges,
      customsAndRecycling,
      totalFees: roundMoney(importCharges + customsAndRecycling),
      lines,
      recycling,
      ageBand:
        context.age.isMoreThan(rules.rates.commercialOldCarAgeExclusiveYears)
          ? "超过 7 年"
          : "不超过 7 年"
    };
  }

  function currencyKzt(rules, currency) {
    return rules.fx.currencies[currency].kztPerUnit;
  }

  function pickMaximum(items, value, key) {
    return pickByMaximum(items, value, key);
  }

  function eaeuUsedRate(age, fuel, engineCc, valueKzt, eurRate) {
    const bands =
      fuel === "diesel"
        ? {
            mid: [
              { maxCc: 1500, euro: 0.32 },
              { maxCc: 2500, euro: 0.4 },
              { maxCc: null, euro: 0.8 }
            ],
            old: [
              { maxCc: 1500, euro: 1.5 },
              { maxCc: 2500, euro: 2.2 },
              { maxCc: null, euro: 3.2 }
            ]
          }
        : {
            mid: [
              { maxCc: 1000, euro: 0.36 },
              { maxCc: 1500, euro: 0.4 },
              { maxCc: 1800, euro: 0.36 },
              { maxCc: 3000, euro: 0.44 },
              { maxCc: null, euro: 0.8 }
            ],
            old: [
              { maxCc: 1000, euro: 1.4 },
              { maxCc: 1500, euro: 1.5 },
              { maxCc: 1800, euro: 1.6 },
              { maxCc: 3000, euro: 2.2 },
              { maxCc: null, euro: 3.2 }
            ]
          };

    if (!age.isMoreThan(3)) {
      return {
        duty: valueKzt * 0.15,
        formula: "完税价格 × 15%（欧亚经济联盟新车税率）"
      };
    }
    if (!age.isMoreThan(7)) {
      const band = pickMaximum(bands.mid, engineCc, "maxCc");
      const specific = band.euro * engineCc * eurRate;
      return {
        duty: Math.max(valueKzt * 0.2, specific),
        formula:
          `max（完税价格 × 20%，${band.euro} €/cc × ${engineCc} cc × 欧元汇率）；` +
          (fuel === "diesel" ? "柴油" : "汽油及按燃油口径估算的混动车") +
          "，超过 3 年且不超过 7 年"
      };
    }
    const band = pickMaximum(bands.old, engineCc, "maxCc");
    return {
      duty: band.euro * engineCc * eurRate,
      formula:
        `${band.euro} €/cc × ${engineCc} cc × 欧元汇率；` +
        (fuel === "diesel" ? "柴油" : "汽油及按燃油口径估算的混动车") +
        "，超过 7 年"
    };
  }

  function unifiedPersonalPayment(rules, context) {
    const { valueKzt, valueEur, engineCc, fuel, eurRate, age } = context;
    if (fuel === "ev") return null;

    if (!age.isMoreThan(3)) {
      const bracket = pickMaximum(
        rules.personal.notOver3ValueBracketsEur,
        valueEur,
        "maxEur"
      );
      const adValorem = valueKzt * bracket.percent;
      const specific = bracket.minEurPerCc * engineCc * eurRate;
      return {
        amountKzt: Math.max(adValorem, specific),
        formula:
          `max（完税价格 × ${formatPercent(bracket.percent)}，` +
          `${bracket.minEurPerCc} €/cc × ${engineCc} cc × 欧元汇率）；${bracket.label}`
      };
    }

    const overThree = !age.isMoreThan(5);
    const brackets = overThree
      ? rules.personal.over3To5EngineBrackets
      : rules.personal.over5EngineBrackets;
    const bracket = pickMaximum(brackets, engineCc, "maxCc");
    return {
      amountKzt: bracket.eurPerCc * engineCc * eurRate,
      formula:
        `${bracket.eurPerCc} €/cc × ${engineCc} cc × 欧元汇率；` +
        `${overThree ? "超过 3 年且不超过 5 年" : "超过 5 年"}，${bracket.label}`
    };
  }

  function personalAgeLabel(age) {
    if (!age.isMoreThan(3)) return "不超过 3 年";
    if (!age.isMoreThan(5)) return "超过 3 年且不超过 5 年";
    return "超过 5 年";
  }

  function makeCountryResult(options) {
    const importCharges = roundMoney(options.importCharges);
    const customsAndRecycling = roundMoney(
      options.customsAndRecycling || 0
    );
    return {
      importCharges,
      customsAndRecycling,
      totalFees: roundMoney(importCharges + customsAndRecycling),
      lines: options.lines,
      recycling: options.recycling || {
        amountKzt: 0,
        coefficient: 0,
        bracketLabel: "未单列"
      },
      ageBand: options.ageBand
    };
  }

  function calculateKyrgyzstan(rules, context, input) {
    const profile = rules.countryProfiles.KG;
    const customsFee = context.valueKzt * profile.customsFeeRate;
    const personalUnified =
      input.personalUse && context.fuel !== "ev"
        ? unifiedPersonalPayment(rules, context)
        : null;
    const lines = [];

    if (personalUnified) {
      lines.push({
        key: "aggregate",
        label: "个人自用综合税额",
        amountKzt: personalUnified.amountKzt,
        formula: personalUnified.formula
      });
      lines.push({
        key: "customsFee",
        label: "海关手续费",
        amountKzt: customsFee,
        formula: `完税价格 × ${formatPercent(profile.customsFeeRate)}`
      });
      lines.push({
        key: "recycling",
        label: "车辆回收处理费",
        amountKzt: 0,
        formula: "当前未核实到全国统一的乘用车回收费表，暂按 0 列示并提示复核"
      });
      return makeCountryResult({
        importCharges: personalUnified.amountKzt,
        customsAndRecycling: customsFee,
        lines,
        ageBand: personalAgeLabel(context.age)
      });
    }

    let duty;
    let dutyFormula;
    if (context.fuel === "ev") {
      const quotaDutyRate = input.hasQuota
        ? profile.quotaPolicy.dutyRate
        : profile.electricDutyRate;
      duty = context.valueKzt * quotaDutyRate;
      dutyFormula = input.hasQuota
        ? "已选择“有免税配额”：关税 0%；配额仅免除关税"
        : `已选择“没有免税配额”：纯电/增程按商业口径估算，完税价格 × ${formatPercent(profile.electricDutyRate)}`;
    } else {
      const dutyDetails = eaeuUsedRate(
        context.age,
        context.fuel,
        context.engineCc,
        context.valueKzt,
        context.eurRate
      );
      duty = dutyDetails.duty;
      dutyFormula = dutyDetails.formula;
    }
    const vatBase = context.valueKzt + duty;
    const vat = vatBase * profile.vatRate;
    lines.push({
      key: "duty",
      label: "进口关税",
      amountKzt: duty,
      formula: dutyFormula
    });
    lines.push({
      key: "vat",
      label: "进口增值税",
      amountKzt: vat,
      formula: `（完税价格＋关税）× ${formatPercent(profile.vatRate)}`
    });
    lines.push({
      key: "customsFee",
      label: "海关手续费",
      amountKzt: customsFee,
      formula: `完税价格 × ${formatPercent(profile.customsFeeRate)}`
    });
    lines.push({
      key: "recycling",
      label: "车辆回收处理费",
      amountKzt: 0,
      formula: "当前未核实到全国统一的乘用车回收费表，暂按 0 列示并提示复核"
    });
    return makeCountryResult({
      importCharges: duty + vat,
      customsAndRecycling: customsFee,
      lines,
      ageBand:
        context.fuel === "ev"
          ? input.hasQuota
            ? "纯电/增程免税配额口径"
            : "纯电/增程配额未适用"
          : context.age.isMoreThan(7)
            ? "超过 7 年"
            : context.age.isMoreThan(3)
              ? "超过 3 年且不超过 7 年"
              : "不超过 3 年"
    });
  }

  function selectHpBracket(brackets, horsepower) {
    return pickMaximum(brackets, horsepower, "maxHp");
  }

  function selectRecyclingPowerBand(recycling, horsepower) {
    const powerKw = horsepower * 0.735499;
    let index = recycling.powerMaxKw.findIndex(
      (maxKw) => maxKw === null || powerKw <= maxKw + 0.000001
    );
    if (index < 0) index = recycling.powerLabels.length - 1;
    return { index, label: recycling.powerLabels[index] };
  }

  function calculateRussia(rules, context, input) {
    const profile = rules.countryProfiles.RU;
    const rubRate = currencyKzt(rules, "RUB");
    const valueRub = context.valueKzt / rubRate;
    const feeBracket = pickMaximum(
      profile.customFeeBracketsRub,
      valueRub,
      "maxRub"
    );
    const customsFee = feeBracket.valueRub * rubRate;
    const isElectric = context.fuel === "ev";
    const hpBracket = selectHpBracket(
      profile.exciseRubPerHp,
      context.horsepower
    );
    const fuelExcise = hpBracket.value * context.horsepower * rubRate;
    const personalRecyclingEligible =
      input.personalUse &&
      input.quantity === 1 &&
      ((!isElectric &&
        context.engineCc <= 3000 &&
        context.horsepower <= 160) ||
        (isElectric && context.horsepower <= 80));

    let recycling;
    let recyclingLabel;
    const powerBand = selectRecyclingPowerBand(
      profile.recyclingRub,
      context.horsepower
    );
    if (personalRecyclingEligible) {
      recycling = context.age.isMoreThan(3)
        ? profile.recyclingRub.personalOver3
        : profile.recyclingRub.personalUnder3;
      recyclingLabel = "个人自用优惠费率";
    } else if (isElectric) {
      const coefficients = context.age.isMoreThan(3)
        ? profile.recyclingRub.electricUsedCoefficients
        : profile.recyclingRub.electricNewCoefficients;
      recycling = Math.round(
        coefficients[powerBand.index] * profile.recyclingRub.base * 100
      ) / 100;
      recyclingLabel = `纯电/增程回收费率表：${powerBand.label}`;
    } else {
      const bracket =
        profile.recyclingRub.combustionByCc.find(
          (item) => item.maxCc === null || context.engineCc <= item.maxCc
        ) || profile.recyclingRub.combustionByCc.at(-1);
      const coefficients = context.age.isMoreThan(3)
        ? bracket.usedCoefficients
        : bracket.newCoefficients;
      recycling = Math.round(
        coefficients[powerBand.index] * profile.recyclingRub.base * 100
      ) / 100;
      recyclingLabel = `${bracket.label}，${powerBand.label}`;
    }
    const recyclingKzt = recycling * rubRate;

    if (input.personalUse && !isElectric) {
      const unified = unifiedPersonalPayment(rules, context);
      return makeCountryResult({
        importCharges: unified.amountKzt,
        customsAndRecycling: customsFee + recyclingKzt,
        lines: [
          {
            key: "aggregate",
            label: "个人自用综合税额",
            amountKzt: unified.amountKzt,
            formula: unified.formula
          },
          {
            key: "customsFee",
            label: "海关手续费",
            amountKzt: customsFee,
            formula: `按申报卢布价值分档：${formatNumber(feeBracket.valueRub)} RUB`
          },
          {
            key: "recycling",
            label: "回收处理费",
            amountKzt: recyclingKzt,
            formula: `${recyclingLabel}：${formatNumber(recycling)} RUB`
          }
        ],
        ageBand: personalAgeLabel(context.age),
        recycling: {
          amountKzt: recyclingKzt,
          coefficient: recycling / profile.recyclingRub.base,
          bracketLabel: recyclingLabel
        }
      });
    }

    let duty;
    let dutyFormula;
    let excise;
    if (isElectric) {
      duty = context.valueKzt * 0.15;
      dutyFormula = "纯电车组合申报：完税价格 × 15%";
      excise = fuelExcise;
    } else if (input.personalUse) {
      duty = context.valueKzt * 0.15;
      dutyFormula = "个人纯电组合申报：完税价格 × 15%";
      excise = fuelExcise;
    } else {
      const dutyDetails = eaeuUsedRate(
        context.age,
        context.fuel,
        context.engineCc,
        context.valueKzt,
        context.eurRate
      );
      duty = dutyDetails.duty;
      dutyFormula = dutyDetails.formula;
      excise = fuelExcise;
    }

    const vatBase =
      context.valueKzt + duty + excise + (input.personalUse ? customsFee : customsFee);
    const vat = vatBase * profile.vatRate;
    const lines = [
      {
        key: "duty",
        label: "进口关税",
        amountKzt: duty,
        formula: dutyFormula
      },
      {
        key: "excise",
        label: "功率消费税",
        amountKzt: excise,
        formula:
          excise > 0
            ? `${formatNumber(hpBracket.value)} RUB/hp × ${context.horsepower} hp`
            : `不超过 90 hp（${hpBracket.label}）`
      },
      {
        key: "vat",
        label: "进口增值税",
        amountKzt: vat,
        formula: `（完税价格＋关税＋消费税＋海关手续费）× ${formatPercent(profile.vatRate)}`
      },
      {
        key: "customsFee",
        label: "海关手续费",
        amountKzt: customsFee,
        formula: `按申报卢布价值分档：${formatNumber(feeBracket.valueRub)} RUB`
      },
      {
        key: "recycling",
        label: "回收处理费",
        amountKzt: recyclingKzt,
        formula: `${recyclingLabel}：${formatNumber(recycling)} RUB`
      }
    ];
    return makeCountryResult({
      importCharges: duty + excise + vat,
      customsAndRecycling: customsFee + recyclingKzt,
      lines,
      ageBand: isElectric
        ? "纯电车组合申报"
        : context.age.isMoreThan(7)
          ? "超过 7 年"
          : context.age.isMoreThan(3)
            ? "超过 3 年且不超过 7 年"
            : "不超过 3 年",
      recycling: {
        amountKzt: recyclingKzt,
        coefficient: recycling / profile.recyclingRub.base,
        bracketLabel: recyclingLabel
      }
    });
  }

  function calculateBelarus(rules, context, input) {
    const profile = rules.countryProfiles.BY;
    const bynRate = currencyKzt(rules, "BYN");
    const customsFeeByn = input.personalUse
      ? profile.customFeeBynPersonal
      : profile.customFeeBynCommercial;
    const customsFee = customsFeeByn * bynRate;
    const isElectric = context.fuel === "ev";
    const hpBracket = selectHpBracket(
      profile.exciseBynPerHp,
      context.horsepower
    );
    let recycling;
    let recyclingLabel;
    if (input.personalUse) {
      recycling = context.age.isMoreThan(3)
        ? profile.recyclingByn.personalOver3
        : profile.recyclingByn.personalUnder3;
      recyclingLabel = "个人自用固定费率";
    } else if (isElectric) {
      recycling = context.age.isMoreThan(3)
        ? profile.recyclingByn.electricUsed
        : profile.recyclingByn.electricNew;
      recyclingLabel = "纯电商业费率";
    } else {
      const bracket = pickMaximum(
        profile.recyclingByn.commercialByCc,
        context.engineCc,
        "maxCc"
      );
      recycling = context.age.isMoreThan(3)
        ? bracket.usedValue
        : bracket.newValue;
      recyclingLabel = `商业回收费表，${bracket.label}`;
    }
    const recyclingKzt = recycling * bynRate;

    if (input.personalUse && !isElectric) {
      const unified = unifiedPersonalPayment(rules, context);
      return makeCountryResult({
        importCharges: unified.amountKzt,
        customsAndRecycling: customsFee + recyclingKzt,
        lines: [
          {
            key: "aggregate",
            label: "个人自用综合税额",
            amountKzt: unified.amountKzt,
            formula: unified.formula
          },
          {
            key: "customsFee",
            label: "海关手续费",
            amountKzt: customsFee,
            formula: `${formatNumber(customsFeeByn)} BYN`
          },
          {
            key: "recycling",
            label: "回收处理费",
            amountKzt: recyclingKzt,
            formula: `${recyclingLabel}：${formatNumber(recycling)} BYN`
          }
        ],
        ageBand: personalAgeLabel(context.age),
        recycling: {
          amountKzt: recyclingKzt,
          coefficient: 0,
          bracketLabel: recyclingLabel
        }
      });
    }

    let duty;
    let dutyFormula;
    let excise = 0;
    let vat = 0;
    if (isElectric) {
      const quotaDutyRate = input.hasQuota
        ? profile.quotaPolicy.dutyRate
        : 0.15;
      duty = context.valueKzt * quotaDutyRate;
      dutyFormula = input.hasQuota
        ? "已选择“有免税配额”：关税 0%"
        : "已选择“没有免税配额”：纯电车按欧亚经济联盟 15% 关税估算";
      vat = input.hasQuota
        ? 0
        : input.personalUse
          ? 0
          : (context.valueKzt + duty) * profile.vatRate;
    } else {
      const dutyDetails = eaeuUsedRate(
        context.age,
        context.fuel,
        context.engineCc,
        context.valueKzt,
        context.eurRate
      );
      duty = dutyDetails.duty;
      dutyFormula = dutyDetails.formula;
      if (!input.personalUse) {
        excise = hpBracket.value * context.horsepower * bynRate;
        vat = (context.valueKzt + duty + excise) * profile.vatRate;
      }
    }
    const lines = [
      {
        key: "duty",
        label: "进口关税",
        amountKzt: duty,
        formula: dutyFormula
      },
      {
        key: "excise",
        label: "功率消费税",
        amountKzt: excise,
        formula: input.personalUse
          ? "个人自用综合税额已包含相关税费"
          : `${formatNumber(hpBracket.value)} BYN/hp × ${context.horsepower} hp`
      },
      {
        key: "vat",
        label: "进口增值税",
        amountKzt: vat,
        formula: isElectric
          ? input.hasQuota
            ? "配额内纯电车免进口增值税"
            : input.personalUse
              ? "个人纯电车进口增值税现行豁免"
              : `（完税价格＋关税）× ${formatPercent(profile.vatRate)}；未选择免税配额`
          : input.personalUse
            ? "个人自用综合税额已包含，不另征"
            : `（完税价格＋关税＋消费税）× ${formatPercent(profile.vatRate)}`
      },
      {
        key: "customsFee",
        label: "海关手续费",
        amountKzt: customsFee,
        formula: `${formatNumber(customsFeeByn)} BYN`
      },
      {
        key: "recycling",
        label: "回收处理费",
        amountKzt: recyclingKzt,
        formula: `${recyclingLabel}：${formatNumber(recycling)} BYN`
      }
    ];
    return makeCountryResult({
      importCharges: duty + excise + vat,
      customsAndRecycling: customsFee + recyclingKzt,
      lines,
      ageBand: isElectric
        ? input.hasQuota
          ? "纯电免税配额口径"
          : "纯电配额未适用"
        : context.age.isMoreThan(7)
          ? "超过 7 年"
          : context.age.isMoreThan(3)
            ? "超过 3 年且不超过 7 年"
            : "不超过 3 年",
      recycling: {
        amountKzt: recyclingKzt,
        coefficient: 0,
        bracketLabel: recyclingLabel
      }
    });
  }

  function uzbekNewPerCc(fuel, engineCc) {
    if (fuel === "diesel") {
      if (engineCc <= 1500) return { rate: 15, usdPerCc: 0.6, label: "柴油不超过 1,500 cc" };
      if (engineCc <= 2500) return { rate: 15, usdPerCc: 0.8, label: "柴油 1,501–2,500 cc" };
      return { rate: 15, usdPerCc: 1.25, label: "柴油超过 2,500 cc" };
    }
    if (engineCc <= 1000) return { rate: 15, usdPerCc: 0.4, label: "汽油不超过 1,000 cc" };
    if (engineCc <= 1500) return { rate: 15, usdPerCc: 0.6, label: "汽油 1,001–1,500 cc" };
    if (engineCc <= 1800) return { rate: 15, usdPerCc: 0.8, label: "汽油 1,501–1,800 cc" };
    if (engineCc <= 3000) return { rate: 15, usdPerCc: 1, label: "汽油 1,801–3,000 cc" };
    return { rate: 15, usdPerCc: 1.25, label: "汽油超过 3,000 cc" };
  }

  function calculateUzbekistan(rules, context) {
    const profile = rules.countryProfiles.UZ;
    const usdRate = currencyKzt(rules, "USD");
    const uzsRate = currencyKzt(rules, "UZS");
    const valueUsd = context.valueKzt / usdRate;
    const isElectric = context.fuel === "ev";
    const isHybrid = context.fuel === "hybrid";
    let duty;
    let dutyFormula;

    if (isElectric) {
      duty = 0;
      dutyFormula = "纯电动车关税 0%";
    } else if (isHybrid) {
      const rate = context.age.isMoreThan(1) ? 0.3 : 0.15;
      duty = context.valueKzt * rate;
      dutyFormula =
        `混动车完税价格 × ${formatPercent(rate)}；` +
        (context.age.isMoreThan(1) ? "超过 1 年按 30%" : "不超过 1 年按 15%");
    } else if (!context.age.isMoreThan(1)) {
      const band = uzbekNewPerCc(context.fuel, context.engineCc);
      const specific = band.usdPerCc * context.engineCc * usdRate;
      duty = context.valueKzt * (band.rate / 100) + specific;
      dutyFormula =
        `完税价格 × ${band.rate}%＋${band.usdPerCc} USD/cc × ${context.engineCc} cc；${band.label}`;
    } else if (!context.age.isMoreThan(3)) {
      let usdPerCc;
      if (context.engineCc <= 1000) usdPerCc = 1.8;
      else if (context.engineCc <= 1500) usdPerCc = 2;
      else if (context.engineCc <= 3000) usdPerCc = 2.5;
      else usdPerCc = 3;
      duty =
        context.valueKzt * 0.3 +
        usdPerCc * context.engineCc * usdRate;
      dutyFormula =
        `完税价格 × 30%＋${usdPerCc} USD/cc × ${context.engineCc} cc；超过 1 年且不超过 3 年`;
    } else {
      duty =
        context.valueKzt * 0.4 +
        3 * context.engineCc * usdRate;
      dutyFormula =
        `完税价格 × 40%＋3 USD/cc × ${context.engineCc} cc；超过 3 年`;
    }

    const vat = (context.valueKzt + duty) * profile.vatRate;
    let recyclingBrv;
    let recyclingLabel;
    if (isElectric) {
      recyclingBrv = context.age.isMoreThan(3)
        ? profile.electricRecyclingBrv.over3
        : profile.electricRecyclingBrv.under3;
      recyclingLabel = "纯电车 BRV 回收费";
    } else {
      const bracket = pickMaximum(
        profile.recyclingBrv,
        context.engineCc,
        "maxCc"
      );
      recyclingBrv = context.age.isMoreThan(3)
        ? bracket.over3
        : bracket.under3;
      recyclingLabel = `排量及车龄系数，${bracket.label}`;
    }
    const recycling = recyclingBrv * profile.brv * uzsRate;
    const feeBracket = pickMaximum(
      profile.customsFeeBrvBrackets,
      valueUsd,
      "maxUsd"
    );
    const customsFee = feeBracket.valueBrv * profile.brv * uzsRate;

    const lines = [
      {
        key: "duty",
        label: "进口关税",
        amountKzt: duty,
        formula: dutyFormula
      },
      {
        key: "vat",
        label: "进口增值税",
        amountKzt: vat,
        formula: `（完税价格＋关税）× ${formatPercent(profile.vatRate)}`
      },
      {
        key: "recycling",
        label: "回收处理费",
        amountKzt: recycling,
        formula: `${formatNumber(recyclingBrv)} × BRV（${formatNumber(profile.brv)} UZS）；${recyclingLabel}`
      },
      {
        key: "customsFee",
        label: "清关手续费",
        amountKzt: customsFee,
        formula: `${formatNumber(feeBracket.valueBrv)} × BRV；申报价值约 USD ${formatNumber(valueUsd)}`
      }
    ];
    return makeCountryResult({
      importCharges: duty + vat,
      customsAndRecycling: recycling + customsFee,
      lines,
      ageBand: isElectric
        ? "纯电车税率"
        : isHybrid
          ? context.age.isMoreThan(1)
            ? "混动超过 1 年"
            : "混动不超过 1 年"
          : !context.age.isMoreThan(1)
            ? "不超过 1 年（新车口径）"
            : !context.age.isMoreThan(3)
              ? "超过 1 年且不超过 3 年"
              : "超过 3 年",
      recycling: {
        amountKzt: recycling,
        coefficient: recyclingBrv,
        bracketLabel: recyclingLabel
      }
    });
  }

  function calculateTajikistan(rules, context, input) {
    const profile = rules.countryProfiles.TJ;
    const usdRate = currencyKzt(rules, "USD");
    const tjsRate = currencyKzt(rules, "TJS");
    const isElectric = context.fuel === "ev";
    const duty = isElectric ? 0 : context.valueKzt * profile.dutyRate;
    const excise = isElectric
      ? 0
      : Math.max(
          (context.valueKzt + duty) * profile.exciseAdValoremRate,
          profile.exciseEurPerCc * context.engineCc * context.eurRate
        );
    const vat = isElectric
      ? 0
      : (context.valueKzt + duty + excise) * profile.vatRate;
    const ecoFee = profile.ecoFeeTjs * tjsRate;
    const customsFee = profile.customsFeeUsdMin * usdRate;
    const lines = [
      {
        key: "duty",
        label: "进口关税",
        amountKzt: duty,
        formula: isElectric
          ? "纯电车现行政策：0%"
          : `完税价格 × ${formatPercent(profile.dutyRate)}`
      },
      {
        key: "excise",
        label: "消费税",
        amountKzt: excise,
        formula: isElectric
          ? "纯电车现行政策：0%"
          : `max（（完税价格＋关税）× 10%，0.15 €/cc × ${context.engineCc} cc）`
      },
      {
        key: "vat",
        label: "进口增值税",
        amountKzt: vat,
        formula: isElectric
          ? "纯电车现行政策：0%"
          : `（完税价格＋关税＋消费税）× ${formatPercent(profile.vatRate)}`
      },
      {
        key: "recycling",
        label: "生态费",
        amountKzt: ecoFee,
        formula: `${formatNumber(profile.ecoFeeTjs)} TJS（固定额）`
      },
      {
        key: "customsFee",
        label: "清关手续费下限",
        amountKzt: customsFee,
        formula: "按 USD 120 下限计入；公开口径为 USD 120–450"
      }
    ];
    return makeCountryResult({
      importCharges: duty + excise + vat,
      customsAndRecycling: ecoFee + customsFee,
      lines,
      ageBand: isElectric ? "纯电车优惠口径" : "统一进口税率",
      recycling: {
        amountKzt: ecoFee,
        coefficient: 0,
        bracketLabel: "固定生态费"
      }
    });
  }

  function calculateTurkmenistan(rules, context) {
    const profile = rules.countryProfiles.TM;
    const usdRate = currencyKzt(rules, "USD");
    let bracket;
    if (!context.age.isMoreThan(1)) bracket = profile.dutyAgeBrackets[0];
    else if (!context.age.isMoreThan(2)) bracket = profile.dutyAgeBrackets[1];
    else if (!context.age.isMoreThan(3)) bracket = profile.dutyAgeBrackets[2];
    else if (!context.age.isMoreThan(4)) bracket = profile.dutyAgeBrackets[3];
    else bracket = profile.dutyAgeBrackets[4];

    const specific = bracket.usdPerCc * context.engineCc * usdRate;
    const duty = Math.max(context.valueKzt * bracket.rate, specific);
    const isElectric = context.fuel === "ev";
    const excise = isElectric
      ? 0
      : profile.exciseUsdPerCc * context.engineCc * usdRate;
    const vat = (context.valueKzt + duty + excise) * profile.vatRate;
    const customsFee = context.valueKzt * profile.customsFeeRate;
    const lines = [
      {
        key: "duty",
        label: "进口关税",
        amountKzt: duty,
        formula:
          `max（完税价格 × ${formatPercent(bracket.rate)}，` +
          `${bracket.usdPerCc} USD/cc × ${context.engineCc} cc）；${bracket.label}`
      },
      {
        key: "excise",
        label: "消费税",
        amountKzt: excise,
        formula: isElectric
          ? "排量为 0；专项电动车豁免未默认适用"
          : `0.30 USD/cc × ${context.engineCc} cc`
      },
      {
        key: "vat",
        label: "进口增值税",
        amountKzt: vat,
        formula: `（完税价格＋关税＋消费税）× ${formatPercent(profile.vatRate)}`
      },
      {
        key: "customsFee",
        label: "海关手续费",
        amountKzt: customsFee,
        formula: `完税价格 × ${formatPercent(profile.customsFeeRate)}`
      },
      {
        key: "recycling",
        label: "车辆回收处理费",
        amountKzt: 0,
        formula: "官方现行关税表未单列；如另有环保或道路基金费用需由本地报关行确认"
      }
    ];
    return makeCountryResult({
      importCharges: duty + excise + vat,
      customsAndRecycling: customsFee,
      lines,
      ageBand: bracket.label
    });
  }

  function policyBasis(country, line, fuel) {
    const basis = {
      KZ: {
        aggregate: "欧亚经济委员会理事会第107号决定（附件2表2第3项）——个人自用车辆统一税率",
        duty:
          fuel === "ev"
            ? "哈萨克斯坦WTO减让清单（欧亚经济委员会理事会第59号决定及2026年修订）"
            : "哈萨克斯坦WTO减让清单（欧亚经济委员会理事会第59号决定）",
        excise:
          fuel === "ev"
            ? "哈萨克斯坦乘用车消费税口径：纯电车不按排量计征"
            : "个人自用统一税率内部构成说明，不另行分项计征",
        engineExcise: "哈萨克斯坦税法典第537条——超过3,000 cc乘用车排量消费税",
        luxuryExcise: "哈萨克斯坦现行税法典第536/537条——18,000 MRP奢侈消费税",
        vat: "哈萨克斯坦税法典第466条、第503条——16%进口增值税",
        customsFee: "哈萨克斯坦政府2018年第171号决议——6 MRP海关手续费",
        recycling: "哈萨克斯坦生产者责任延伸车辆回收费率（Zhasyl Damu）"
      },
      KG: {
        aggregate: "欧亚经济委员会理事会第107号决定（附件2表2第3项）——个人自用车辆统一税率",
        duty:
          fuel === "ev"
            ? "欧亚经济委员会理事会第111号及第79号决定、欧亚经济联盟关税表——纯电/增程配额与基准税率"
            : "欧亚经济联盟统一关税表第87章（2026-01-22版）",
        vat: "吉尔吉斯税务法典第310条及12%标准增值税率",
        customsFee: "吉尔吉斯国家海关车辆税费口径——完税价格0.4%手续费",
        recycling: "吉尔吉斯乘用车全国统一回收费率尚未核实，当前暂按0"
      },
      RU: {
        aggregate: "欧亚经济委员会理事会第107号决定（附件2表2第3项）——个人自用车辆统一税率",
        duty:
          fuel === "ev"
            ? "欧亚经济联盟关税表第87章及俄罗斯纯电车组合申报口径"
            : "欧亚经济联盟统一关税表第87章（2026-01-22版）",
        excise: "俄罗斯税法典第193条（第363-FZ号联邦法修订）——2027年乘用车功率消费税",
        vat: "俄罗斯增值税规则（联邦法第425-FZ号）——22%",
        customsFee: "俄罗斯政府第1637号决议及第1638号修订——现行海关手续费",
        recycling: "俄罗斯政府第1291号决议及第1713号修订——2027年按排量与功率回收费系数"
      },
      BY: {
        aggregate: "欧亚经济委员会理事会第107号决定（附件2表2第3项）——个人自用车辆统一税率",
        duty:
          fuel === "ev"
            ? "欧亚经济联盟关税表及白俄罗斯纯电免税配额政策"
            : "欧亚经济联盟统一关税表第87章（2026-01-22版）",
        excise: "白俄罗斯税法典——按最大功率计征的乘用车消费税",
        vat: "白俄罗斯税法典——20%进口增值税及纯电配额政策",
        customsFee: "白俄罗斯第443号总统令——个人自用120 BYN、2027年商业进口135 BYN",
        recycling: "白俄罗斯第195号决议及现行车辆回收费率"
      },
      UZ: {
        duty:
          "乌兹别克斯坦总统决议PP-3818附件1（经2026-02-11第PP-58号决议修订）",
        vat: "乌兹别克斯坦税法典第254条——12%进口增值税",
        recycling:
          "乌兹别克斯坦内阁第347号决议；纯电车适用第52/2025号决议及BRV 440,000 UZS",
        customsFee: "乌兹别克斯坦内阁第55号决议附件1——按申报价值分档的清关手续费"
      },
      TJ: {
        duty: "塔吉克斯坦2026年进口乘用车关税公开口径——CIF完税价格12%",
        excise: "塔吉克斯坦2026年乘用车消费税公开口径——从价10%与0.15 EUR/cc择高",
        vat: "塔吉克斯坦2026年14%进口增值税公开口径",
        recycling: "塔吉克斯坦进口车辆固定生态费公开口径——10,800 TJS",
        customsFee: "塔吉克斯坦清关手续费公开区间USD 120–450；当前按USD 120下限"
      },
      TM: {
        duty: "土库曼斯坦国家海关进口关税表第61项——按车龄从价税率及每cc最低税额",
        excise: "土库曼斯坦国家海关消费税税率表——乘用车0.30 USD/cc",
        vat: "土库曼斯坦15%进口增值税口径",
        customsFee: "土库曼斯坦国家海关官方计算器——0.2%海关手续费",
        recycling: "土库曼斯坦国家海关现行公开表未单列乘用车回收处理费"
      }
    };
    return basis[country][line.key] || "当前国家适用规则与公开口径";
  }

  function calculate(input, rules) {
    if (!rules) throw new Error("缺少税率规则。");
    if (!rules.countries[input.country] || !rules.countries[input.country].active) {
      throw new Error("请选择当前已开放的目的国。");
    }

    const quantity = Number(input.quantity);
    const unitPrice = Number(input.unitPrice);
    const freightInsurance = Number(input.freightInsurance || 0);
    const manufactureDate = String(input.manufactureDate || "");
    const engineCc = input.fuel === "ev" ? 0 : Number(input.engineCc);
    const horsepower = Number(input.horsepower || 0);
    const fx = rules.fx.currencies[input.currency];

    if (!fx) throw new Error("请选择有效币种。");
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new Error("数量必须为大于等于 1 的整数。");
    }
    if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
      throw new Error("请输入大于 0 的单辆成交价。");
    }
    if (!Number.isFinite(freightInsurance) || freightInsurance < 0) {
      throw new Error("运保费不能为负数。");
    }
    if (input.fuel !== "ev" && (!Number.isInteger(engineCc) || engineCc <= 0)) {
      throw new Error("燃油或混动车辆请输入大于 0 的整数排量。");
    }
    if (
      (input.country === "RU" ||
        (input.country === "BY" && !input.personalUse)) &&
      (!Number.isFinite(horsepower) || horsepower <= 0)
    ) {
      throw new Error("俄罗斯或白俄罗斯商业进口需要填写大于 0 的最大功率（hp）。");
    }

    const age = getVehicleAge(
      manufactureDate,
      input.clearanceDate
    );
    const kztPerUnit = Number(fx.kztPerUnit);
    if (!Number.isFinite(kztPerUnit) || kztPerUnit <= 0) {
      throw new Error("所选币种汇率无效。");
    }
    const eurRate = Number(rules.fx.currencies.EUR.kztPerUnit);
    const customsValueOriginal = unitPrice + freightInsurance;
    const valueKzt = customsValueOriginal * kztPerUnit;
    const context = {
      valueKzt,
      valueEur: valueKzt / eurRate,
      engineCc,
      fuel: input.fuel,
      eurRate,
      age,
      horsepower
    };

    const personal = Boolean(input.personalUse);
    const countryProfile = rules.countryProfiles[input.country];
    const quotaEligible = Boolean(
      countryProfile.quotaPolicy &&
      countryProfile.quotaPolicy.fuel.includes(input.fuel)
    );
    const hasQuota = Boolean(input.hasQuota && quotaEligible);
    const normalizedInput = {
      ...input,
      personalUse: personal,
      quantity,
      engineCc,
      horsepower,
      hasQuota
    };
    let result;
    if (input.country === "KZ") {
      result = personal
        ? calculatePersonal(rules, context)
        : calculateCommercial(rules, context);
    } else if (input.country === "KG") {
      result = calculateKyrgyzstan(rules, context, normalizedInput);
    } else if (input.country === "RU") {
      result = calculateRussia(rules, context, normalizedInput);
    } else if (input.country === "BY") {
      result = calculateBelarus(rules, context, normalizedInput);
    } else if (input.country === "UZ") {
      result = calculateUzbekistan(rules, context, normalizedInput);
    } else if (input.country === "TJ") {
      result = calculateTajikistan(rules, context, normalizedInput);
    } else {
      result = calculateTurkmenistan(rules, context, normalizedInput);
    }
    const warnings = [
      "车龄按制造日期与计划清关日期逐日计算；请确保制造日期与车辆铭牌、登记文件一致。",
      "结果不含检测认证、牌照注册、仓储、代理、保险、滞港、改装或境内运输费用。"
    ];
    const steering = input.steering === "rhd" ? "rhd" : "lhd";
    const emission = input.emission || "unknown";
    const vin = String(input.vin || "").trim().toUpperCase();
    const blockingIssues = [];

    if (
      steering === "rhd" &&
      ["KZ", "BY", "UZ", "TJ"].includes(input.country)
    ) {
      blockingIssues.push(
        `${rules.countries[input.country].name}当前准入规则不允许右舵乘用车进口或登记。`
      );
    }
    if (
      ["UZ", "TJ"].includes(input.country) &&
      emission === "euro3"
    ) {
      blockingIssues.push(
        `${rules.countries[input.country].name}要求达到 Euro 4 / 国四及以上排放标准。`
      );
    }
    if (input.country === "TJ" && age.manufactured.year < 2013) {
      blockingIssues.push(
        "塔吉克斯坦禁止制造年份早于 2013 年的车辆进口。"
      );
    }

    let detectedVinYear = null;
    if (vin) {
      if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(vin)) {
        warnings.unshift(
          "VIN 应为 17 位字母和数字，且不能包含 I、O、Q；请核对后重新填写。"
        );
      } else {
        detectedVinYear = vinModelYear(vin);
        if (
          detectedVinYear &&
          detectedVinYear !== age.manufactured.year
        ) {
          warnings.unshift(
            `VIN 第 10 位对应车型年份 ${detectedVinYear} 年，与铭牌制造年份 ${age.manufactured.year} 年不一致；请核对年款与铭牌。`
          );
        }
      }
    }
    if (
      ["UZ", "TJ"].includes(input.country) &&
      emission === "unknown"
    ) {
      warnings.unshift(
        `${rules.countries[input.country].name}要求确认 Euro 4 / 国四及以上排放标准；当前未选择排放标准，请在发运前核实。`
      );
    }

    if (personal && quantity > 1) {
      warnings.unshift(
        "个人自用方式进口多辆车可能被认定为商业进口；提交申报前应取得海关预判。"
      );
    }
    if (
      input.country === "KZ" &&
      personal &&
      valueKzt >= rules.rates.luxuryExciseThresholdMrp * rules.rates.mrp
    ) {
      warnings.unshift(
        "该车达到 18,000 MRP 奢侈消费税门槛，个人自用综合税额是否已完全覆盖该项税负需由海关复核。"
      );
    }
    if (String(input.clearanceDate).slice(0, 4) !== String(rules.meta.ruleYear)) {
      warnings.unshift(
        `当前内置规则版本为 ${rules.meta.ruleYear} 年，所选清关日期不在该年度，结果仅供趋势参考。`
      );
    }
    if (
      !personal &&
      ["KZ", "KG", "RU", "BY"].includes(input.country)
    ) {
      warnings.unshift(
        "商业进口口径依据公开税目、官方法条名称及第三方计算器交叉校验；首次实单建议让报关行复核税号和税率。"
      );
    }
    if (input.country === "KG") {
      warnings.unshift(
        hasQuota
          ? "已按持有吉尔吉斯斯坦官方免税配额计算：关税为 0%，但配额车辆不得转让给哈萨克斯坦、俄罗斯居民或相关企业。"
          : "已选择“没有免税配额”；吉尔吉斯斯坦车辆回收费全国口径尚未核实，可能影响最终总额。"
      );
      if (age.isMoreThan(10)) {
        warnings.unshift("公开指南显示车龄超过 10 年的车辆可能被限制永久进口，请先向海关确认。");
      }
    }
    if (input.country === "RU") {
      warnings.unshift(
        "俄罗斯个人低额回收费要求一年一辆、排量不超过 3.0L 且功率不超过 160hp；纯电按 30 分钟功率 80hp 阈值复核。"
      );
      if (personal && quantity > 1) {
        warnings.unshift(
          "本结果对多辆个人进口全部采用商业回收费表，避免重复套用每人优惠费率。"
        );
      }
    }
    if (input.country === "BY") {
      warnings.unshift(
        hasQuota
          ? "已按持有白俄罗斯有效纯电免税配额计算：关税及配额内进口增值税为 0%；配额车辆对俄罗斯、哈萨克斯坦有转让限制。"
          : "已选择“没有免税配额”，白俄罗斯纯电结果按 15% 关税估算；个人纯电进口增值税按现行豁免计 0。"
      );
    }
    if (input.hasQuota && !quotaEligible) {
      warnings.unshift(
        "“是否有免税配额”仅适用于吉尔吉斯斯坦、白俄罗斯的纯电车辆，本次输入未按配额计算。"
      );
    }
    if (input.country === "UZ") {
      warnings.unshift(
        "乌兹别克斯坦个人与商业进口采用同一套估算税表；车辆必须为左舵且满足欧 4 及以上排放要求。"
      );
    }
    if (input.country === "TJ") {
      warnings.unshift(
        "塔吉克斯坦清关手续费按 USD 120 下限计入，公开区间为 USD 120–450；10,800 TJS 生态费为固定估算项。"
      );
      if (Number(manufactureDate.slice(0, 4)) < 2013) {
        warnings.unshift(
          "制造年份早于 2013 年的车辆按现行公开指南不得进口；以下仅为假设税费，不可据此发运。"
        );
      }
    }
    if (input.country === "TM") {
      warnings.unshift(
        "土库曼斯坦存在车辆颜色、车龄及总统特许等非税限制；纯电车专项豁免未默认适用。"
      );
    }

    const kztPerCny = Number(rules.fx.currencies.CNY.kztPerUnit);
    const toCny = function (kztAmount) {
      return roundMoney(kztAmount / kztPerCny);
    };
    const perVehicle = {
      customsValueKzt: roundMoney(valueKzt),
      importChargesKzt: result.importCharges,
      customsAndRecyclingKzt: result.customsAndRecycling,
      totalFeesKzt: result.totalFees,
      totalLandedKzt: roundMoney(valueKzt + result.totalFees),
      customsValueCny: toCny(valueKzt),
      importChargesCny: toCny(result.importCharges),
      customsAndRecyclingCny: toCny(result.customsAndRecycling),
      totalFeesCny: toCny(result.totalFees),
      totalLandedCny: toCny(valueKzt + result.totalFees)
    };
    const total = {
      customsValueKzt: roundMoney(valueKzt * quantity),
      importChargesKzt: roundMoney(result.importCharges * quantity),
      customsAndRecyclingKzt: roundMoney(
        result.customsAndRecycling * quantity
      ),
      totalFeesKzt: roundMoney(result.totalFees * quantity),
      totalLandedKzt: roundMoney((valueKzt + result.totalFees) * quantity),
      customsValueCny: toCny(valueKzt * quantity),
      importChargesCny: toCny(result.importCharges * quantity),
      customsAndRecyclingCny: toCny(result.customsAndRecycling * quantity),
      totalFeesCny: toCny(result.totalFees * quantity),
      totalLandedCny: toCny((valueKzt + result.totalFees) * quantity)
    };

    return {
      input: {
        ...input,
        quantity,
        engineCc,
        personalUse: personal,
        hasQuota,
        customsValueOriginal
      },
      mode: personal ? "personal" : "commercial",
      country: input.country,
      countryName: rules.countries[input.country].name,
      countryProfile: rules.countryProfiles[input.country],
      sources:
        input.country === "KZ"
          ? rules.sources
          : rules.countrySources[input.country],
      currency: input.currency,
      currencyMeta: fx,
      localPerCny:
        Number(rules.fx.currencies.CNY.kztPerUnit) /
        Number(
          rules.fx.currencies[rules.countryProfiles[input.country].currency]
            .kztPerUnit
        ),
      kztPerUnit,
      kztPerCny,
      eurRate,
      eurPerCny: eurRate / kztPerCny,
      valueKzt,
      valueEur: valueKzt / eurRate,
      age,
      ageBand: result.ageBand,
      recycling: result.recycling,
      lines: result.lines.map(function (line) {
        return {
          ...line,
          amountKzt: roundMoney(line.amountKzt),
          totalKzt: roundMoney(line.amountKzt * quantity),
          amountCny: toCny(line.amountKzt),
          totalCny: toCny(line.amountKzt * quantity),
          policy: policyBasis(input.country, line, context.fuel)
        };
      }),
      perVehicle,
      total,
      warnings,
      blockingIssues,
      eligibility: {
        eligible: blockingIssues.length === 0,
        steering,
        emission,
        vinModelYear: detectedVinYear
      },
      rulesVersion: rules.meta.version,
      ruleYear: rules.meta.ruleYear
    };
  }

  function formatNumber(value) {
    return new Intl.NumberFormat("zh-CN", {
      maximumFractionDigits: 2
    }).format(Number(value));
  }

  function formatPercent(value) {
    return `${Math.round(Number(value) * 10000) / 100}%`;
  }

  return {
    calculate,
    getVehicleAge,
    recyclingCoefficient,
    formatNumber,
    formatPercent,
    roundMoney
  };
});

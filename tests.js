"use strict";

const assert = require("node:assert/strict");
const rules = require("./rules.js");
const engine = require("./calculator.js");
const CNY = rules.fx.currencies.CNY.kztPerUnit;
const USD = rules.fx.currencies.USD.kztPerUnit;
const EUR = rules.fx.currencies.EUR.kztPerUnit;
const RUB = rules.fx.currencies.RUB.kztPerUnit;
const BYN = rules.fx.currencies.BYN.kztPerUnit;
const TJS = rules.fx.currencies.TJS.kztPerUnit;
const UZS = rules.fx.currencies.UZS.kztPerUnit;
const KZ_FEE = rules.rates.customsFeeMrp * rules.rates.mrp;
const KZ_RECYCLE_5 = rules.recycling.baseMrp * rules.rates.mrp * 5;
const PERSONAL_OLD_TAX = 5 * 2494 * EUR;

function baseInput(overrides) {
  return {
    country: "KZ",
    brand: "Toyota",
    model: "Camry",
    manufactureDate: "2020-01-01",
    clearanceDate: "2027-01-02",
    fuel: "petrol",
    engineCc: 2494,
    quantity: 1,
    personalUse: true,
    unitPrice: 6885000,
    freightInsurance: 0,
    currency: "KZT",
    ...overrides
  };
}

function near(actual, expected, tolerance = 0.02) {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `expected ${expected}, received ${actual}`
  );
}

const age = engine.getVehicleAge("2020-12-01", "2023-12-01");
assert.equal(age.isMoreThan(3), false);
assert.equal(
  engine.getVehicleAge("2020-12-02", "2023-12-02").isMoreThan(3),
  false
);
assert.equal(
  engine.getVehicleAge("2020-12-02", "2023-12-03").isMoreThan(3),
  true
);
assert.deepEqual(
  [1000, 2000, 3000, 3001, 5000].map((cc) =>
    engine.recyclingCoefficient(rules, "petrol", cc)
  ),
  [1.5, 3.5, 5, 11.5, 11.5]
);
assert.equal(engine.recyclingCoefficient(rules, "ev", 0), 0);
assert.equal(engine.recyclingCoefficient(rules, "hybrid", 2000), 3.5);

const personalOld = engine.calculate(baseInput(), rules);
near(personalOld.lines.find((line) => line.key === "aggregate").amountKzt, PERSONAL_OLD_TAX);
near(personalOld.total.totalFeesKzt, PERSONAL_OLD_TAX + KZ_FEE + KZ_RECYCLE_5);
near(personalOld.total.totalFeesCny, (PERSONAL_OLD_TAX + KZ_FEE + KZ_RECYCLE_5) / CNY);
near(personalOld.perVehicle.totalFeesCny, (PERSONAL_OLD_TAX + KZ_FEE + KZ_RECYCLE_5) / CNY);
near(
  personalOld.lines.find((line) => line.key === "aggregate").amountCny,
  PERSONAL_OLD_TAX / CNY
);
near(personalOld.total.customsValueCny, 6885000 / CNY);
near(personalOld.eurPerCny, EUR / CNY, 0.000001);
assert.equal(personalOld.mode, "personal");
assert.equal(personalOld.ageBand, "超过 5 年");
assert.ok(personalOld.lines.every((line) => line.policy && line.policy.length > 5));
assert.ok(
  personalOld.lines.find((line) => line.key === "aggregate").policy.includes("第107号决定")
);

const personalNew = engine.calculate(
  baseInput({
    manufactureDate: "2025-01-01",
    engineCc: 2000,
    unitPrice: 10000 * EUR
  }),
  rules
);
near(personalNew.lines.find((line) => line.key === "aggregate").amountKzt, 3.5 * 2000 * EUR);

const personalEv = engine.calculate(
  baseInput({
    fuel: "ev",
    engineCc: 0,
    manufactureDate: "2024-01-01",
    unitPrice: 100000,
    currency: "CNY"
  }),
  rules
);
const personalEvTax = 100000 * CNY * rules.rates.vatRate;
near(personalEv.perVehicle.importChargesKzt, personalEvTax);
near(personalEv.perVehicle.totalFeesKzt, personalEvTax + KZ_FEE);
assert.equal(
  personalEv.lines.find((line) => line.key === "duty").amountKzt,
  0
);
assert.equal(personalEv.recycling.amountKzt, 0);

const commercialYoung = engine.calculate(
  baseInput({ personalUse: false }),
  rules
);
const youngDuty = 6885000 * 0.15;
const youngVat = (6885000 + youngDuty + KZ_FEE) * rules.rates.vatRate;
near(commercialYoung.lines.find((line) => line.key === "duty").amountKzt, youngDuty);
near(commercialYoung.lines.find((line) => line.key === "vat").amountKzt, youngVat);
near(commercialYoung.total.totalFeesKzt, youngDuty + youngVat + KZ_FEE + KZ_RECYCLE_5);

const commercialOld = engine.calculate(
  baseInput({
    personalUse: false,
    manufactureDate: "2018-01-01",
    unitPrice: 3672000
  }),
  rules
);
const oldDuty = Math.max(3672000 * 0.15, 0.5 * EUR * 2494);
near(commercialOld.lines.find((line) => line.key === "duty").amountKzt, oldDuty);
near(
  commercialOld.lines.find((line) => line.key === "vat").amountKzt,
  (3672000 + oldDuty + KZ_FEE) * rules.rates.vatRate
);
assert.equal(commercialOld.ageBand, "超过 7 年");

const commercialLuxury = engine.calculate(
  baseInput({
    personalUse: false,
    manufactureDate: "2025-01-01",
    engineCc: 4000,
    unitPrice: 90000000
  }),
  rules
);
near(commercialLuxury.lines.find((line) => line.key === "duty").amountKzt, 13500000);
near(commercialLuxury.lines.find((line) => line.key === "engineExcise").amountKzt, 400000);
near(commercialLuxury.lines.find((line) => line.key === "luxuryExcise").amountKzt, 9000000);
near(commercialLuxury.recycling.amountKzt, 2698475);

const quantityThree = engine.calculate(
  baseInput({
    personalUse: false,
    quantity: 3
  }),
  rules
);
near(quantityThree.total.totalFeesKzt, commercialYoung.total.totalFeesKzt * 3);
near(quantityThree.total.totalLandedKzt, commercialYoung.perVehicle.totalLandedKzt * 3);
near(
  quantityThree.total.totalFeesCny,
  commercialYoung.total.totalFeesKzt * 3 / CNY
);
near(
  quantityThree.lines.find((line) => line.key === "duty").totalCny,
  youngDuty * 3 / CNY
);

for (const country of ["KZ", "KG", "UZ", "TJ", "TM", "RU", "BY"]) {
  assert.equal(rules.countries[country].active, true);
  assert.ok(rules.countryProfiles[country]);
  assert.ok(
    (country === "KZ" ? rules.sources : rules.countrySources[country]).length >= 2
  );
}

const kgPersonal = engine.calculate(
  baseInput({ country: "KG", personalUse: true }),
  rules
);
assert.equal(kgPersonal.country, "KG");
near(kgPersonal.total.totalFeesKzt, PERSONAL_OLD_TAX + 6885000 * 0.004);
assert.equal(kgPersonal.countryProfile.currency, "KGS");

const kgCommercial = engine.calculate(
  baseInput({
    country: "KG",
    personalUse: false,
    manufactureDate: "2021-01-01"
  }),
  rules
);
near(kgCommercial.lines.find((line) => line.key === "duty").amountKzt, 1377000);
near(kgCommercial.lines.find((line) => line.key === "vat").amountKzt, 991440);

const ruPersonalLowPower = engine.calculate(
  baseInput({ country: "RU", personalUse: true, horsepower: 150 }),
  rules
);
near(ruPersonalLowPower.perVehicle.totalFeesKzt, PERSONAL_OLD_TAX + 13541 * RUB + 5200 * RUB);
const ruPersonalHighPower = engine.calculate(
  baseInput({ country: "RU", personalUse: true, horsepower: 218 }),
  rules
);
near(ruPersonalHighPower.lines.find((line) => line.key === "recycling").amountKzt, 3851800 * RUB);

const ruCommercial = engine.calculate(
  baseInput({ country: "RU", personalUse: false, horsepower: 218 }),
  rules
);
near(ruCommercial.lines.find((line) => line.key === "excise").amountKzt, 1069 * 218 * RUB);
near(ruCommercial.lines.find((line) => line.key === "recycling").amountKzt, 3851800 * RUB);
assert.equal(ruCommercial.countryProfile.vatRate, 0.22);

const uzPersonal = engine.calculate(
  baseInput({ country: "UZ", personalUse: true }),
  rules
);
const uzCommercial = engine.calculate(
  baseInput({ country: "UZ", personalUse: false }),
  rules
);
near(uzPersonal.total.totalFeesKzt, uzCommercial.total.totalFeesKzt);
near(uzPersonal.lines.find((line) => line.key === "recycling").amountKzt, 330 * 440000 * UZS);

const tjPersonal = engine.calculate(
  baseInput({ country: "TJ", personalUse: true }),
  rules
);
const tjCommercial = engine.calculate(
  baseInput({ country: "TJ", personalUse: false }),
  rules
);
near(tjPersonal.total.totalFeesKzt, tjCommercial.total.totalFeesKzt);
near(tjPersonal.lines.find((line) => line.key === "recycling").amountKzt, 10800 * TJS);

const tmPersonal = engine.calculate(
  baseInput({ country: "TM", personalUse: true }),
  rules
);
near(tmPersonal.lines.find((line) => line.key === "duty").amountKzt, 6885000 * 0.5);
near(tmPersonal.lines.find((line) => line.key === "excise").amountKzt, 0.3 * 2494 * USD);

const byPersonal = engine.calculate(
  baseInput({ country: "BY", personalUse: true }),
  rules
);
near(byPersonal.total.totalFeesKzt, PERSONAL_OLD_TAX + 120 * BYN + 1282.02 * BYN);
const byCommercial = engine.calculate(
  baseInput({ country: "BY", personalUse: false, horsepower: 218 }),
  rules
);
near(byCommercial.lines.find((line) => line.key === "excise").amountKzt, 1507 * 218 * BYN);
near(byCommercial.lines.find((line) => line.key === "customsFee").amountKzt, 135 * BYN);
near(byCommercial.lines.find((line) => line.key === "recycling").amountKzt, 107322.94 * BYN);

const kgEvNoQuota = engine.calculate(
  baseInput({ country: "KG", fuel: "ev", engineCc: 0, hasQuota: false }),
  rules
);
const kgEvWithQuota = engine.calculate(
  baseInput({ country: "KG", fuel: "ev", engineCc: 0, hasQuota: true }),
  rules
);
near(kgEvNoQuota.lines.find((line) => line.key === "duty").amountKzt, 6885000 * 0.15);
assert.equal(kgEvWithQuota.lines.find((line) => line.key === "duty").amountKzt, 0);
near(kgEvWithQuota.lines.find((line) => line.key === "vat").amountKzt, 6885000 * 0.12);
assert.equal(kgEvWithQuota.input.hasQuota, true);
assert.ok(kgEvWithQuota.warnings.some((warning) => warning.includes("官方免税配额")));

const byEvNoQuota = engine.calculate(
  baseInput({
    country: "BY",
    fuel: "ev",
    engineCc: 0,
    personalUse: false,
    horsepower: 218,
    hasQuota: false
  }),
  rules
);
const byEvWithQuota = engine.calculate(
  baseInput({
    country: "BY",
    fuel: "ev",
    engineCc: 0,
    personalUse: false,
    horsepower: 218,
    hasQuota: true
  }),
  rules
);
near(byEvNoQuota.lines.find((line) => line.key === "duty").amountKzt, 6885000 * 0.15);
near(byEvNoQuota.lines.find((line) => line.key === "vat").amountKzt, 7917750 * 0.2);
assert.equal(byEvWithQuota.lines.find((line) => line.key === "duty").amountKzt, 0);
assert.equal(byEvWithQuota.lines.find((line) => line.key === "vat").amountKzt, 0);

const quotaIgnored = engine.calculate(
  baseInput({ country: "KZ", fuel: "ev", engineCc: 0, hasQuota: true }),
  rules
);
assert.equal(quotaIgnored.input.hasQuota, false);
assert.ok(quotaIgnored.warnings.some((warning) => warning.includes("仅适用于")));

const rhdBlocked = engine.calculate(
  baseInput({ country: "KZ", steering: "rhd" }),
  rules
);
assert.equal(rhdBlocked.eligibility.eligible, false);
assert.ok(rhdBlocked.blockingIssues.some((issue) => issue.includes("右舵")));

const emissionBlocked = engine.calculate(
  baseInput({ country: "UZ", emission: "euro3" }),
  rules
);
assert.equal(emissionBlocked.eligibility.eligible, false);
assert.ok(emissionBlocked.blockingIssues.some((issue) => issue.includes("Euro 4")));

const oldTajikBlocked = engine.calculate(
  baseInput({
    country: "TJ",
    manufactureDate: "2012-12-31",
    emission: "euro4"
  }),
  rules
);
assert.equal(oldTajikBlocked.eligibility.eligible, false);
assert.ok(oldTajikBlocked.blockingIssues.some((issue) => issue.includes("2013")));

const eligibleTajik = engine.calculate(
  baseInput({
    country: "TJ",
    manufactureDate: "2013-01-01",
    emission: "euro4"
  }),
  rules
);
assert.equal(eligibleTajik.eligibility.eligible, true);

const vinMismatch = engine.calculate(
  baseInput({ vin: "LSVAB1234T2345678" }),
  rules
);
assert.equal(vinMismatch.eligibility.vinModelYear, 2026);
assert.ok(vinMismatch.warnings.some((warning) => warning.includes("VIN")));

assert.ok(rules.vehicleTemplates.length >= 8);
assert.ok(rules.vehicleTemplates.every((item) => item.brand && item.model));
assert.ok(
  rules.vehicleTemplates.filter((item) => item.brand === "Toyota").length >= 6
);
assert.ok(
  rules.vehicleTemplates.filter((item) => item.brand === "Li Auto").length >= 5
);
assert.ok(
  rules.vehicleTemplates.filter((item) => item.brand === "BYD").length >= 8
);

assert.equal(rules.meta.ruleYear, 2027);
assert.equal(rules.rates.mrp, 4693);
assert.equal(rules.countryProfiles.RU.exciseRubPerHp[1].value, 68);
assert.equal(rules.countryProfiles.RU.exciseRubPerHp.at(-1).value, 1948);
assert.equal(rules.countryProfiles.RU.recyclingRub.combustionByCc[1].newCoefficients[0], 44.04);
assert.equal(rules.countryProfiles.BY.customFeeBynPersonal, 120);
assert.equal(rules.countryProfiles.BY.customFeeBynCommercial, 135);

const impactKeys = [
  "overview",
  "age",
  "clearance",
  "quantity",
  "use",
  "fuel",
  "engineCc",
  "horsepower",
  "steering",
  "emission",
  "unitPrice",
  "currency",
  "freight",
  "fx"
];
for (const code of Object.keys(rules.countries)) {
  const guide = rules.impactGuides[code];
  assert.ok(guide, `Missing impact guide for ${code}`);
  for (const key of impactKeys) {
    assert.ok(
      typeof guide[key] === "string" && guide[key].length > 20,
      `Incomplete impact guide ${code}.${key}`
    );
  }
}

console.log("All calculator tests passed.");

(function () {
  "use strict";

  const snapshot = clone(TariffRules);
  let activeRules = clone(snapshot);
  let latestResult = null;
  let recalcTimer = 0;

  const form = document.getElementById("calcForm");
  const resultRoot = document.getElementById("resultRoot");
  const toast = document.getElementById("toast");
  const fuelSelect = document.getElementById("fuel");
  const engineCcInput = document.getElementById("engineCc");

  const paramBindings = [
    ["fxCNY", (rules, value) => { rules.fx.currencies.CNY.kztPerUnit = value; }],
    ["fxUSD", (rules, value) => { rules.fx.currencies.USD.kztPerUnit = value; }],
    ["fxEUR", (rules, value) => { rules.fx.currencies.EUR.kztPerUnit = value; }],
    ["fxRUB", (rules, value) => { rules.fx.currencies.RUB.kztPerUnit = value; }]
  ];

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function numberValue(id, label, options) {
    const value = Number(byId(id).value);
    const min = options && typeof options.min === "number" ? options.min : 0;
    if (!Number.isFinite(value) || value < min) {
      throw new Error(`${label}数值无效。`);
    }
    return value;
  }

  function populateYears() {
    const select = byId("manufactureYear");
    const newest = Math.max(2026, new Date().getFullYear());
    const fragment = document.createDocumentFragment();
    for (let year = newest; year >= 1990; year -= 1) {
      const option = document.createElement("option");
      option.value = String(year);
      option.textContent = `${year} 年`;
      fragment.appendChild(option);
    }
    select.appendChild(fragment);
    select.value = "2020";
  }

  function setParamDefaults() {
    byId("fxCNY").value = snapshot.fx.currencies.CNY.kztPerUnit;
    byId("fxUSD").value = snapshot.fx.currencies.USD.kztPerUnit;
    byId("fxEUR").value = snapshot.fx.currencies.EUR.kztPerUnit;
    byId("fxRUB").value = snapshot.fx.currencies.RUB.kztPerUnit;
  }

  function updateActiveRulesFromControls() {
    activeRules = clone(snapshot);
    const values = {};
    for (const [id, setter] of paramBindings) {
      const raw = byId(id).value;
      const value = Number(raw);
      if (!Number.isFinite(value)) throw new Error("高级参数中存在无效数值。");
      values[id] = value;
      setter(activeRules, value);
    }

    if (
      values.fxCNY <= 0 ||
      values.fxUSD <= 0 ||
      values.fxEUR <= 0 ||
      values.fxRUB <= 0
    ) {
      throw new Error("汇率必须大于 0。");
    }
  }

  function syncFuelState() {
    const isElectric = fuelSelect.value === "ev";
    engineCcInput.disabled = isElectric;
    engineCcInput.required = !isElectric;
    if (isElectric) {
      engineCcInput.setAttribute("aria-describedby", "engineEvHint");
    } else {
      engineCcInput.removeAttribute("aria-describedby");
    }
    syncQuotaState();
  }

  function syncQuotaState() {
    const field = byId("quotaField");
    const checkbox = byId("hasQuota");
    const country = byId("country").value;
    const profile = snapshot.countryProfiles[country];
    const policy = profile && profile.quotaPolicy;

    if (!policy) {
      field.hidden = true;
      checkbox.checked = false;
      checkbox.disabled = true;
      return;
    }

    const eligible = policy.fuel.includes(byId("fuel").value);
    field.hidden = false;
    checkbox.disabled = !eligible;
    if (!eligible) checkbox.checked = false;
    byId("quotaTitle").textContent = policy.title || "是否有免税配额";
    byId("quotaHelp").textContent = eligible
      ? policy.help
      : "仅纯电动车适用；当前动力类型不适用。";
  }

  function collectInput() {
    const brand = byId("brand").value.trim();
    const model = byId("model").value.trim();
    if (!brand || !model) throw new Error("请填写品牌和车型。");

    return {
      country: byId("country").value,
      brand,
      model,
      manufactureYear: Number(byId("manufactureYear").value),
      manufactureMonth: Number(byId("manufactureMonth").value),
      clearanceDate: byId("clearanceDate").value,
      quantity: Number(byId("quantity").value),
      personalUse: byId("personalUse").checked,
      hasQuota:
        !byId("hasQuota").disabled && byId("hasQuota").checked,
      fuel: byId("fuel").value,
      engineCc:
        byId("fuel").value === "ev" ? 0 : Number(engineCcInput.value),
      horsepower: Number(byId("horsepower").value || 0),
      unitPrice: Number(byId("unitPrice").value),
      freightInsurance: Number(byId("freightInsurance").value || 0),
      currency: byId("currency").value
    };
  }

  function calculateAndRender() {
    try {
      updateActiveRulesFromControls();
      const input = collectInput();
      latestResult = TariffEngine.calculate(input, activeRules);
      renderResult(latestResult);
    } catch (error) {
      latestResult = null;
      renderError(error.message || "无法完成计算，请检查输入。");
    }
  }

  function scheduleRecalculation() {
    window.clearTimeout(recalcTimer);
    recalcTimer = window.setTimeout(calculateAndRender, 70);
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function formatCny(value) {
    return new Intl.NumberFormat("zh-CN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(Number(value));
  }

  function formatRate(value) {
    return new Intl.NumberFormat("zh-CN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 4
    }).format(Number(value));
  }

  function formatPlain(value) {
    return new Intl.NumberFormat("zh-CN", {
      maximumFractionDigits: 0
    }).format(Math.round(Number(value)));
  }

  function renderResult(result) {
    const modeLabel = result.mode === "personal" ? "个人自用" : "商业进口";
    const contextBadge = `${result.countryName} · ${modeLabel}`;
    const localCurrency = result.countryProfile.currency;
    const localRateChip =
      localCurrency === "KZT"
        ? ""
        : `<span class="cny-equivalent">本币汇率：1 CNY ≈ ${formatRate(result.localPerCny)} ${escapeHtml(localCurrency)}</span>`;
    const fuelLabels = {
      petrol: "汽油",
      diesel: "柴油",
      hybrid: "混动 / 插混",
      ev: "纯电动"
    };
    const visibleLines = result.lines.filter((line) => !line.informational);
    const quantityNote =
      result.input.quantity > 1
        ? `主金额已按 ${result.input.quantity} 辆合计，下方为单车明细。`
        : "以下拆分为单辆金额。";

    const breakdownHtml = visibleLines
      .map(
        (line) => `
          <div class="breakdown-row">
            <span>${escapeHtml(line.label)}<small>${escapeHtml(line.formula)}</small></span>
            <strong>¥${formatCny(line.amountCny)}</strong>
          </div>`
      )
      .join("");

    const formulaHtml = result.lines
      .map(
        (line) => `
          <li>
            <strong>${escapeHtml(line.label)} · ¥${formatCny(line.amountCny)} CNY / 辆</strong>
            ${escapeHtml(line.formula)}
          </li>`
      )
      .join("");

    const warningsHtml = result.warnings
      .map((warning) => `<li>${escapeHtml(warning)}</li>`)
      .join("");

    const engineLabel =
      result.input.fuel === "ev"
        ? "无内燃机排量"
        : `${formatPlain(result.input.engineCc)} cc`;

    resultRoot.innerHTML = `
      <div class="result-content">
        <h2 id="result-title" class="sr-only">税费结果</h2>
        <div class="result-topline">
          <span class="result-kicker">${escapeHtml(result.countryName)} · Estimated import fees</span>
          <span class="mode-badge">${escapeHtml(contextBadge)}</span>
        </div>

        <div class="result-total">
          <small>预估应缴税费（人民币） · ${result.input.quantity} 辆合计</small>
          <strong><span class="currency-symbol">¥</span>${formatCny(result.total.totalFeesCny)}<span class="currency-label">CNY</span></strong>
          <div class="rate-chips">
            <span class="cny-equivalent">计算汇率：1 CNY = ${formatRate(result.kztPerCny)} KZT</span>
            ${localRateChip}
            <span class="cny-equivalent">欧元折算：1 EUR ≈ ${formatRate(result.eurPerCny)} CNY</span>
          </div>
        </div>

        <div class="result-summary">
          <div>
            <span>完税价格（总）</span>
            <strong>¥${formatCny(result.total.customsValueCny)}</strong>
          </div>
          <div>
            <span>单车税费</span>
            <strong>¥${formatCny(result.perVehicle.totalFeesCny)}</strong>
          </div>
          <div>
            <span>含税落地（总）</span>
            <strong>¥${formatCny(result.total.totalLandedCny)}</strong>
          </div>
        </div>

        <div class="result-summary" aria-label="车辆计算结果摘要">
          <div>
            <span>车辆</span>
            <strong title="${escapeHtml(result.input.brand)} ${escapeHtml(result.input.model)}">${escapeHtml(result.input.brand)} ${escapeHtml(result.input.model)}</strong>
          </div>
          <div>
            <span>动力 / 车龄</span>
            <strong>${fuelLabels[result.input.fuel]} · ${result.age.completedYears} 年</strong>
          </div>
          <div>
            <span>排量 / 适用档</span>
            <strong>${engineLabel} · ${escapeHtml(result.ageBand)}</strong>
          </div>
        </div>

        <div class="breakdown">
          <h3>单车税费明细</h3>
          ${breakdownHtml}
          <div class="breakdown-row total">
            <span>单车合计税费<small>${quantityNote}</small></span>
            <strong>¥${formatCny(result.perVehicle.totalFeesCny)}</strong>
          </div>
        </div>

        <div class="result-details">
          <details>
            <summary>查看计算过程与规则适用</summary>
            <ul class="formula-list">${formulaHtml}</ul>
          </details>
          <ul class="warning-list">${warningsHtml}</ul>
        </div>

        <div class="result-footer">
          <small>
            ${escapeHtml(result.countryName)}规则 ${escapeHtml(result.rulesVersion)} · 汇率快照 ${escapeHtml(activeRules.fx.date)}<br />
            1 CNY = ${formatRate(result.kztPerCny)} KZT · 金额已折算为人民币<br />
            海关核价与最终归类优先
          </small>
          <div class="result-actions">
            <button type="button" class="result-button" id="copyResult">复制结果</button>
            <button type="button" class="result-button" id="printResult">打印</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderError(message) {
    resultRoot.innerHTML = `
      <div class="result-error">
        <h2 id="result-title" class="sr-only">税费结果</h2>
        <span class="result-error-mark">!</span>
        <h2>暂时无法计算</h2>
        <p>${escapeHtml(message)}</p>
      </div>
    `;
  }

  function renderSources(countryCode) {
    const list = byId("sourcesList");
    const sources =
      countryCode === "KZ"
        ? snapshot.sources
        : snapshot.countrySources[countryCode];
    list.innerHTML = sources
      .map(
        (source) => `
          <li>
            <a class="source-link" href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">
              <span>
                <strong>${escapeHtml(source.title)}</strong>
                <small>${escapeHtml(source.note)}</small>
              </span>
            </a>
          </li>`
      )
      .join("");
  }

  function buildCopyText(result) {
    const modeLabel = result.mode === "personal" ? "个人自用" : "商业进口";
    const lines = result.lines
      .filter((line) => !line.informational)
      .map(
        (line) =>
          `- ${line.label}：¥${formatCny(line.amountCny)} CNY / 辆`
      )
      .join("\n");

    return [
      `车辆：${result.input.brand} ${result.input.model}`,
      `目的国：${result.countryName}｜模式：${modeLabel}｜数量：${result.input.quantity} 辆`,
      `预估应缴税费合计：¥${formatCny(result.total.totalFeesCny)} CNY`,
      `含税落地成本合计：¥${formatCny(result.total.totalLandedCny)} CNY`,
      "",
      "单车税费明细：",
      lines,
      "",
      `计算汇率：1 CNY = ${formatRate(result.kztPerCny)} KZT｜1 EUR ≈ ${formatRate(result.eurPerCny)} CNY` +
        (result.countryProfile.currency === "KZT"
          ? ""
          : `｜1 CNY ≈ ${formatRate(result.localPerCny)} ${result.countryProfile.currency}`),
      `规则版本：${result.rulesVersion}｜汇率快照：${activeRules.fx.date}`,
      "提示：本结果为预估值，最终以海关核价、车辆归类及审核结果为准。"
    ].join("\n");
  }

  async function copyLatestResult() {
    if (!latestResult) return;
    const text = buildCopyText(latestResult);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();
      }
      showToast("计算结果已复制到剪贴板");
    } catch (error) {
      showToast("浏览器未允许复制，请改用打印保存");
    }
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function restoreSample() {
    byId("country").value = "KZ";
    byId("brand").value = "Toyota";
    byId("model").value = "Camry";
    byId("manufactureYear").value = "2020";
    byId("manufactureMonth").value = "1";
    byId("clearanceDate").value = "2026-12-23";
    byId("quantity").value = "1";
    byId("personalUse").checked = true;
    byId("hasQuota").checked = false;
    byId("fuel").value = "petrol";
    byId("engineCc").value = "2494";
    byId("horsepower").value = "218";
    byId("unitPrice").value = "80000";
    byId("currency").value = "CNY";
    byId("freightInsurance").value = "0";
    syncFuelState();
    calculateAndRender();
    showToast("已恢复示例车辆");
  }

  function bindEvents() {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      calculateAndRender();
    });
    form.addEventListener("input", function (event) {
      if (event.target.id === "fuel") syncFuelState();
      scheduleRecalculation();
    });
    form.addEventListener("change", function (event) {
      if (event.target.id === "fuel") syncFuelState();
      if (event.target.id === "country") renderSources(event.target.value);
      if (event.target.id === "country") {
        byId("hasQuota").checked = false;
        syncQuotaState();
      }
      scheduleRecalculation();
    });
    byId("resetParams").addEventListener("click", () => {
      setParamDefaults();
      calculateAndRender();
      showToast("已恢复官方汇率快照");
    });
    byId("fillSample").addEventListener("click", restoreSample);
    resultRoot.addEventListener("click", (event) => {
      if (event.target.closest("#copyResult")) copyLatestResult();
      if (event.target.closest("#printResult")) window.print();
    });
  }

  populateYears();
  setParamDefaults();
  renderSources(byId("country").value);
  syncFuelState();
  bindEvents();
  calculateAndRender();
})();

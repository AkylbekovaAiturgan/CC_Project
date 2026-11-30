(() => {
  "use strict";
  const API_URL = "https://open.er-api.com/v6/latest/USD";
  const CACHE_KEY = "currency-converter:rates";
  const CACHE_TTL = 60 * 60 * 1000; // 1 час

  const CURRENCIES = [
    "USD", "EUR", "GBP", "JPY", "CNY", "CHF", "CAD", "AUD", "NZD", "RUB",
    "KGS", "KZT", "UZS", "TRY", "AED", "INR", "KRW", "PLN", "SEK", "NOK",
  ];

  const $ = (id) => document.getElementById(id);
  const el = {
    amount: $("amount"), result: $("result"),
    from: $("from"), to: $("to"), swap: $("swap"),
    summaryValue: $("summaryValue"), summaryText: $("summaryText"),
    rate: $("rate"), updated: $("updated"),
  };

  const state = { rates: null, updatedAt: null };

  const nf = (n, min = 2, max = 2) =>
    new Intl.NumberFormat("ru-RU", { minimumFractionDigits: min, maximumFractionDigits: max }).format(n);
  const digitsFor = (n) => (n !== 0 && Math.abs(n) < 0.01 ? 6 : 2);
  const toInputValue = (n) => String(Number(n.toFixed(digitsFor(n))));

  function fillSelects() {
    for (const select of [el.from, el.to]) {
      select.innerHTML = CURRENCIES.map((c) => `<option value="${c}">${c}</option>`).join("");
    }
    el.from.value = "USD";
    el.to.value = "EUR";
  }

  const getRate = (from, to) => state.rates[to] / state.rates[from];

  function render(source = "amount") {
    if (!state.rates) return;
    const from = el.from.value, to = el.to.value;
    const rate = getRate(from, to);

    if (source === "result") {
      const value = parseFloat(el.result.value);
      el.amount.value = Number.isFinite(value) ? toInputValue(value / rate) : "";
    } else {
      const value = parseFloat(el.amount.value);
      el.result.value = Number.isFinite(value) ? toInputValue(value * rate) : "";
    }

    const amount = parseFloat(el.amount.value);
    const result = parseFloat(el.result.value);
    const d = digitsFor(result);

    if (Number.isFinite(amount) && Number.isFinite(result)) {
      el.summaryValue.textContent = nf(result, d, d);
      el.summaryText.textContent = `${nf(amount, 0, 6)} ${from} = ${nf(result, d, d)} ${to}`;
    } else {
      el.summaryValue.textContent = "—";
      el.summaryText.innerHTML = "&nbsp;";
    }

    el.rate.classList.remove("is-error");
    el.rate.textContent = `Курс: 1 ${from} = ${rate.toFixed(4)} ${to}`;
  }

  function showUpdated() {
    if (!state.updatedAt) return;
    el.updated.textContent = "Последнее обновление " + new Date(state.updatedAt).toLocaleString("ru-RU");
  }

  function readCache() {
    try {
      return JSON.parse(localStorage.getItem(CACHE_KEY));
    } catch {
      return null;
    }
  }

  async function loadRates() {
    const cached = readCache();
    if (cached && Date.now() - cached.savedAt < CACHE_TTL) {
      state.rates = cached.rates;
      state.updatedAt = cached.updatedAt;
      return;
    }
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (data.result !== "success") throw new Error("API error");
      state.rates = data.rates;
      state.updatedAt = data.time_last_update_unix * 1000;
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({
          rates: state.rates, updatedAt: state.updatedAt, savedAt: Date.now(),
        }));
      } catch {}
    } catch (err) {
      if (cached) { 
        state.rates = cached.rates;
        state.updatedAt = cached.updatedAt;
        return;
      }
      throw err;
    }
  }

  function swapCurrencies() {
    [el.from.value, el.to.value] = [el.to.value, el.from.value];
    render("amount");
  }

  async function init() {
    fillSelects();
    try {
      await loadRates();
    } catch {
      el.rate.classList.add("is-error");
      el.rate.textContent = "Не удалось загрузить курсы. Проверьте интернет и обновите страницу.";
      return;
    }
    el.amount.addEventListener("input", () => render("amount"));
    el.result.addEventListener("input", () => render("result"));
    el.from.addEventListener("change", () => render("amount"));
    el.to.addEventListener("change", () => render("amount"));
    el.swap.addEventListener("click", swapCurrencies);
    render("amount");
    showUpdated();
  }

  init();
})();

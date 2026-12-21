(() => {
  const select = document.querySelector('#price-currency');
  if (!select) return;
  const status = document.querySelector('#rate-status');
  let rates = { JPY: 1 };
  let date = '';
  function render() {
    const currency = select.value;
    const rate = rates[currency];
    document.querySelectorAll('[data-yen]').forEach(element => {
      element.textContent = rate ? new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(Number(element.dataset.yen) * rate) : 'Conversion unavailable';
    });
    status.textContent = currency === 'JPY' ? 'Base prices in Japanese yen.' : rate ? 'Indicative conversion · rate dated ' + date : 'Unable to load exchange rates. Select JPY to see base prices.';
  }
  select.addEventListener('change', render);
  document.addEventListener('prices-updated', render);
  async function refresh() {
    try {
      const response = await fetch('https://api.frankfurter.dev/v1/latest?base=JPY', { signal: AbortSignal.timeout(10000) });
      if (!response.ok) throw new Error('Rates unavailable');
      const data = await response.json();
      if (data.base !== 'JPY' || !data.rates || !data.date) throw new Error('Invalid rates');
      rates = { ...data.rates, JPY: 1 };
      date = data.date;
    } catch {}
    render();
  }
  refresh();
  setInterval(refresh, 3600000);
})();

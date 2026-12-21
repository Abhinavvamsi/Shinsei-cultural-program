(() => {
  const form = document.querySelector('[data-calendar="individual"]');
  if (!form) return;
  const month = form.querySelector('#travel-month');
  const year = form.querySelector('#travel-year');
  const submit = form.querySelector('[type="submit"]');
  const message = document.createElement('p');
  message.setAttribute('role', 'status');
  message.className = 'availability-note monthly-slots';
  message.style.cssText = 'padding:16px 18px;margin:12px 0 20px;border:1px solid #edcad4;border-radius:16px;background:#fff0f4;font-weight:600;line-height:1.6';
  form.querySelector('.calendar-jump').after(message);
  let sequence = 0;
  let remaining = null;
  const key = () => year.value && month.value ? year.value + '-' + month.value.padStart(2, '0') : '';
  async function refresh() {
    const current = ++sequence;
    remaining = null;
    form.dataset.fullyBooked = 'false';
    submit.disabled = false;
    if (!key()) { message.textContent = 'Choose a month and year to see available batch slots.'; return; }
    const selectedMonth = month.selectedOptions[0].textContent + ' ' + year.value;
    message.textContent = 'Checking batch availability…';
    try {
      const response = await fetch('/api/availability?month=' + key(), { cache: 'no-store', signal: AbortSignal.timeout(10000) });
      if (!response.ok) throw new Error();
      const data = await response.json();
      if (current !== sequence) return;
      remaining = data.remaining;
      message.textContent = selectedMonth + ': ';
      message.textContent += remaining === null ? 'Batch availability for this month is awaiting confirmation. You can send an enquiry.' :
        remaining === 0 ? 'This month is fully booked. Please choose another month.' :
        remaining + ' ' + (remaining === 1 ? 'batch slot available' : 'batch slots available') + ' · 1–4 participants per batch. Enquiries do not reserve a batch.';
      form.dataset.fullyBooked = String(remaining === 0);
      submit.disabled = remaining === 0;
    } catch {
      if (current === sequence) message.textContent = 'Live batch availability is unavailable. The team will confirm availability with your enquiry.';
    }
  }
  month.addEventListener('change', refresh);
  year.addEventListener('change', refresh);
  form.addEventListener('change', () => { if (remaining === 0) submit.disabled = true; });
  form.querySelector('#clear-dates').addEventListener('click', refresh);
  form.addEventListener('submit', event => {
    if (remaining === 0) { event.preventDefault(); event.stopImmediatePropagation(); }
  }, true);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  setInterval(refresh, 60000);
  refresh();
})();

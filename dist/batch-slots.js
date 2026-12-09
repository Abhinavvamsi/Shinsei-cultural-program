(() => {
  const form = document.querySelector('[data-calendar="individual"]');
  if (!form) return;
  const month = form.querySelector('#travel-month');
  const year = form.querySelector('#travel-year');
  const submit = form.querySelector('[type="submit"]');
  const message = document.createElement('p');
  message.setAttribute('role', 'status');
  message.className = 'availability-note';
  form.querySelector('.calendar-selection').after(message);
  let sequence = 0;
  let remaining = null;
  const key = () => year.value && month.value ? year.value + '-' + month.value.padStart(2, '0') : '';
  async function refresh() {
    const current = ++sequence;
    remaining = null;
    if (!key()) { message.textContent = 'Choose a month to see available batches.'; return; }
    message.textContent = 'Checking batch availability…';
    try {
      const response = await fetch('/api/availability?month=' + key(), { cache: 'no-store', signal: AbortSignal.timeout(10000) });
      if (!response.ok) throw new Error();
      const data = await response.json();
      if (current !== sequence) return;
      remaining = data.remaining;
      message.textContent = remaining === null ? 'Batch availability for this month is awaiting confirmation. You can send an enquiry.' :
        remaining === 0 ? 'This month is fully booked. Please choose another month.' :
        remaining + ' program ' + (remaining === 1 ? 'batch available' : 'batches available') + ' · 1–4 participants per batch. Enquiries do not reserve a batch.';
      if (remaining === 0) submit.disabled = true;
    } catch {
      if (current === sequence) message.textContent = 'Live batch availability is unavailable. The team will confirm availability with your enquiry.';
    }
  }
  form.addEventListener('change', refresh);
  form.querySelector('#clear-dates').addEventListener('click', refresh);
  form.addEventListener('submit', event => {
    if (remaining === 0) { event.preventDefault(); event.stopImmediatePropagation(); }
  }, true);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  setInterval(refresh, 60000);
  refresh();
})();

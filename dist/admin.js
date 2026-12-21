let credential = '';
const form = document.querySelector('#batch-form');
const status = document.querySelector('#admin-status');
const month = document.querySelector('#admin-month');
const remaining = document.querySelector('#remaining');
async function request(options = {}) {
  const response = await fetch('/api/availability?month=' + month.value, options);
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
}
window.addEventListener('load', async () => {
  try {
    const response = await fetch('/api/availability?config=1');
    const config = await response.json();
    if (!config.clientId || !window.google) throw new Error('Google sign-in needs deployment configuration.');
    google.accounts.id.initialize({ client_id: config.clientId, callback: result => {
      credential = result.credential;
      form.hidden = false;
      document.dispatchEvent(new CustomEvent('admin-auth', {detail:true}));
      status.textContent = 'Signed in. Only authorized administrators can save changes.';
    } });
    google.accounts.id.renderButton(document.querySelector('#google-signin'), { theme: 'outline', size: 'large' });
    status.textContent = 'Sign in with your approved Google account.';
  } catch { status.textContent = 'Admin setup is required. Open this page on the configured deployment.'; }
});
document.querySelector('#load-month').onclick = async () => {
  if (!month.reportValidity()) return;
  try {
    const data = await request();
    remaining.value = data.remaining ?? '';
    status.textContent = data.remaining === null ? 'This month has no published count yet.' : data.remaining + ' batches currently available.';
  } catch (error) { status.textContent = error.message; }
};
form.onsubmit = async event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const button = form.querySelector('[type="submit"]');
  button.disabled = true;
  try {
    const data = await request({ method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + credential }, body: JSON.stringify({ month: month.value, remaining: Number(remaining.value) }) });
    status.textContent = 'Saved ' + data.remaining + ' available batches for ' + data.month + '.';
  } catch (error) { status.textContent = error.message; }
  finally { button.disabled = false; }
};
document.querySelector('#sign-out').onclick = () => {
  credential = '';
  document.dispatchEvent(new CustomEvent('admin-auth', {detail:false}));
  form.reset();
  form.hidden = true;
  google.accounts.id.disableAutoSelect();
  status.textContent = 'Signed out.';
};

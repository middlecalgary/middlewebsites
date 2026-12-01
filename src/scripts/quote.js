// Quote form: sends to the form service set in Site settings, then goes to /thank-you.
const form = document.getElementById('quote-form');
const status = document.getElementById('form-status');
const endpoint = form.dataset.endpoint;
const email = form.dataset.email;

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(form);
  if (data.get('_gotcha')) return; // spam bot

  // No form service configured yet: open the visitor's email app, pre-filled.
  if (!endpoint) {
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Phone: ${data.get('phone') || ''}`,
      `Business: ${data.get('business')} (${data.get('business_type')})`,
      `Current website: ${data.get('current_website') || ''}`,
      `Needs: ${data.get('need')}`,
      '',
      data.get('message') || '',
    ].join('\n');
    window.location.href = `mailto:${email}?subject=${encodeURIComponent('Quote request from ' + data.get('name'))}&body=${encodeURIComponent(body)}`;
    status.className = 'form-status ok';
    status.textContent = `Opening your email app… if nothing happens, email ${email} directly.`;
    return;
  }

  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  status.className = 'form-status';
  status.textContent = 'Sending…';
  try {
    const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error('bad response');
    window.location.href = '/thank-you/';
  } catch {
    btn.disabled = false;
    status.className = 'form-status err';
    status.textContent = `Sorry, something went wrong. Please email ${email} instead.`;
  }
});

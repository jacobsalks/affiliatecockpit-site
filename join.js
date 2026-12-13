/* Launch list sign-up. Sends the form to the Affiliate Cockpit server and shows the answer in place.
 * Without this script the form still works: the server saves it and sends the visitor back to #joined or #join-error. */
(() => {
  const forms = document.querySelectorAll('form.join');
  for (const form of forms) {
    const msg = form.querySelector('.join-msg');
    const btn = form.querySelector('button[type=submit]');
    const label = btn.textContent;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (btn.disabled) return;
      msg.classList.remove('bad'); msg.textContent = '';
      btn.disabled = true; btn.textContent = 'Adding you…';
      let ok = false, text = 'Something went wrong. Please try again, or email jake@affiliatecockpit.app.';
      try {
        const r = await fetch(form.action, { method: 'POST', headers: { accept: 'application/json' }, body: new URLSearchParams(new FormData(form)) });
        const d = await r.json().catch(() => ({}));
        ok = r.ok && d.ok;
        if (!ok && d.error) text = d.error;
      } catch (_) { text = 'We couldn\'t reach the server. Check your connection and try again.'; }
      if (ok) {
        for (const f of forms) { f.classList.add('done'); f.querySelector('.join-msg').textContent = "You're on the list! We'll email you as soon as Affiliate Cockpit opens."; }
      } else {
        msg.classList.add('bad'); msg.textContent = text;
        btn.disabled = false; btn.textContent = label;
      }
    });
  }
  // "Notify me" links: jump to the form and put the cursor in the email box.
  const email = document.getElementById('join-email');
  for (const a of document.querySelectorAll('a[href="#join"]')) {
    a.addEventListener('click', () => { if (email && !email.closest('.done')) setTimeout(() => email.focus({ preventScroll: true }), 350); });
  }
})();

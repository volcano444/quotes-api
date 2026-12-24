(function () {
  'use strict';

  /* ── Theme toggle ─────────────────────────────────────── */

  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');

  // Restore saved theme, else follow system preference
  const saved = localStorage.getItem('theme');
  if (saved === 'dark' || saved === 'light') {
    root.setAttribute('data-theme', saved);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    root.setAttribute('data-theme', 'dark');
  }

  toggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  /* ── Copy buttons ─────────────────────────────────────── */

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    }
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      let text = '';
      if (btn.dataset.copy) {
        text = btn.dataset.copy;
      } else if (btn.dataset.copyTarget) {
        const el = document.getElementById(btn.dataset.copyTarget);
        if (el) text = el.textContent;
      }
      if (!text) return;

      const original = btn.textContent;
      const ok = await copyText(text);
      btn.textContent = ok ? 'Copied' : 'Failed';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove('copied');
      }, 1500);
    });
  });

  /* ── Live fetch ───────────────────────────────────────── */

  const fetchBtn = document.getElementById('fetch-btn');
  const liveOutput = document.getElementById('live-output');

  // Use relative path when served from the same origin; fall back to
  // production URL when opened as a local file.
  const API_URL = (location.protocol === 'file:' || location.hostname === 'localhost')
    ? 'https://quotes-api-wheat.vercel.app/api/quotes/today'
    : location.origin + '/api/quotes/today';

  fetchBtn.addEventListener('click', async () => {
    fetchBtn.disabled = true;
    const original = fetchBtn.textContent;
    fetchBtn.textContent = 'Fetching…';
    liveOutput.classList.remove('error');
    liveOutput.textContent = 'GET ' + API_URL + '\n\n…';

    try {
      const res = await fetch(API_URL, { cache: 'no-store' });
      const data = await res.json();
      liveOutput.textContent = JSON.stringify(data, null, 2);
    } catch (err) {
      liveOutput.classList.add('error');
      liveOutput.textContent = 'Request failed: ' + err.message;
    } finally {
      fetchBtn.disabled = false;
      fetchBtn.textContent = original;
    }
  });
})();
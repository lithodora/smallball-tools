/* 🕐 Times picker (Slip, Dec 6): shared times show in Eastern by default, with your own time beside them.
   Pick your own time zone or Automatic (this device's clock) here; it's saved on this device ('sbx-tz').
   The pages' own etWhen() read the same key. */
(function () {
  'use strict';
  var KEY = 'sbx-tz', L = [['', 'Eastern (ET)'], ['auto', 'Automatic (this device)'], ['America/Chicago', 'Central'], ['America/Denver', 'Mountain'], ['America/Phoenix', 'Arizona'], ['America/Los_Angeles', 'Pacific'], ['America/Anchorage', 'Alaska'], ['Pacific/Honolulu', 'Hawaii'], ['America/Halifax', 'Atlantic'], ['Europe/London', 'UK'], ['Europe/Berlin', 'Central Europe'], ['Australia/Sydney', 'Sydney'], ['UTC', 'UTC']];
  function cur() { try { var v = localStorage.getItem(KEY) || ''; for (var i = 0; i < L.length; i++) if (L[i][0] === v) return v; } catch (e) { } return ''; }
  function mount() {
    if (document.getElementById('sbx-tzp')) return;
    var w = document.createElement('div'); w.id = 'sbx-tzp';
    w.style.cssText = 'margin:22px auto 18px;text-align:center;font:13px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;opacity:.8';
    var lab = document.createElement('label'); lab.textContent = '🕐 Times shown in ';
    var s = document.createElement('select'); s.setAttribute('aria-label', 'Time zone for times on this site');
    s.style.cssText = 'font:inherit;background:transparent;color:inherit;border:1px solid currentColor;border-radius:8px;padding:3px 6px';
    var c = cur();
    for (var i = 0; i < L.length; i++) { var o = document.createElement('option'); o.value = L[i][0]; o.textContent = L[i][1]; o.style.color = '#111'; if (L[i][0] === c) o.selected = true; s.appendChild(o); }
    s.onchange = function () { try { if (s.value) localStorage.setItem(KEY, s.value); else localStorage.removeItem(KEY); } catch (e) { } location.reload(); };
    lab.appendChild(s); w.appendChild(lab); document.body.appendChild(w);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();

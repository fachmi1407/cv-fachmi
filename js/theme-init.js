/* Pre-paint theme & motion initializer (external file for strict CSP compatibility) */
(function () {
  'use strict';
  try {
    var saved = localStorage.getItem('cv-fachmi-theme');
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
    }
    var motion = localStorage.getItem('cv-fachmi-motion');
    if (motion === 'paused') {
      document.documentElement.setAttribute('data-motion', 'paused');
    }
  } catch (_) {}
})();

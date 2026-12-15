/* Pre-paint theme initializer (external file for strict CSP compatibility) */
(function () {
  'use strict';
  try {
    var saved = localStorage.getItem('cv-fachmi-theme');
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  } catch (_) {}
})();

/* ==========================================================================
   MAIN ENTRY POINT — Bootstrap Cohesive Modules & Service Worker
   ========================================================================== */
(function (global) {
  'use strict';

  const App = (global.PortfolioApp = global.PortfolioApp || {});

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (global.location.protocol !== 'http:' && global.location.protocol !== 'https:') return;

    global.addEventListener('load', function () {
      navigator.serviceWorker.register('service-worker.js').catch(function () {});
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.documentElement.classList.add('js-enabled');

    if (App.ui) App.ui.init();
    if (App.portfolio) App.portfolio.init();
    if (App.charts) App.charts.init();
    if (App.contact) App.contact.init();
    if (App.exporter) App.exporter.init();
  });

  registerServiceWorker();
})(window);

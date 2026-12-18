/* ==========================================================================
   UI SHELL — Theme, Fixed ScrollSpy, Progress Bar, Drawer, Reveal & Toast
   ========================================================================== */
(function (global) {
  'use strict';

  const App = (global.PortfolioApp = global.PortfolioApp || {});
  const THEME_KEY = 'cv-fachmi-theme';
  const MOTION_KEY = 'cv-fachmi-motion';
  let toastTimer = null;

  App.toast = {
    show: function (message) {
      const el = document.getElementById('toastMessage');
      if (!el) return;
      el.textContent = message;
      el.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        el.classList.remove('is-visible');
      }, 2600);
    }
  };

  function applyTheme(theme, persist) {
    document.documentElement.setAttribute('data-theme', theme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      const isSupernova = document.documentElement.getAttribute('data-palette') === 'supernova';
      const darkColor = isSupernova ? '#0a0508' : '#05060f';
      metaTheme.setAttribute('content', theme === 'light' ? '#f5f1e8' : darkColor);
    }

    const btn = document.getElementById('themeToggleBtn');
    if (btn) {
      const isLight = theme === 'light';
      btn.setAttribute('aria-pressed', String(isLight));
      btn.setAttribute('aria-label', isLight ? 'Ubah ke mode gelap' : 'Ubah ke mode terang');
      btn.setAttribute('title', isLight ? 'Mode Gelap' : 'Mode Terang');
      const sun = btn.querySelector('.icon-sun');
      const moon = btn.querySelector('.icon-moon');
      if (sun) sun.classList.toggle('is-hidden', isLight);
      if (moon) moon.classList.toggle('is-hidden', !isLight);
    }

    if (persist) {
      try {
        global.localStorage.setItem(THEME_KEY, theme);
      } catch (_) {}
    }

    if (App.charts && typeof App.charts.updateTheme === 'function') {
      App.charts.updateTheme();
    }
  }

  function initTheme() {
    let preferred = 'dark';
    try {
      const saved = global.localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') preferred = saved;
    } catch (_) {}

    applyTheme(preferred, false);

    const btn = document.getElementById('themeToggleBtn');
    if (btn) {
      btn.addEventListener('click', function () {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next, true);
        App.toast.show(next === 'light' ? 'Tema terang aktif' : 'Tema gelap aktif');
      });
    }
  }

  function initMotionToggle() {
    const btn = document.getElementById('motionToggleBtn');
    if (!btn) return;

    function applyMotion(paused, persist) {
      if (paused) {
        document.documentElement.setAttribute('data-motion', 'paused');
        document.querySelectorAll('.reveal').forEach(function (el) {
          el.classList.add('is-visible');
        });
      } else {
        document.documentElement.removeAttribute('data-motion');
      }

      btn.setAttribute('aria-pressed', String(paused));
      btn.textContent = paused ? 'Putar animasi' : 'Jeda animasi';

      if (persist) {
        try {
          global.localStorage.setItem(MOTION_KEY, paused ? 'paused' : 'running');
        } catch (_) {}
      }
    }

    let isPaused = false;
    try {
      const saved = global.localStorage.getItem(MOTION_KEY);
      if (saved === 'paused') {
        isPaused = true;
      } else if (saved === 'running') {
        isPaused = false;
      } else if (global.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        isPaused = true;
      }
    } catch (_) {}

    applyMotion(isPaused, false);

    btn.addEventListener('click', function () {
      const nextPaused = document.documentElement.getAttribute('data-motion') !== 'paused';
      applyMotion(nextPaused, true);
      App.toast.show(nextPaused ? 'Animasi dijeda' : 'Animasi diaktifkan');
    });
  }

  function initMobileDrawer() {
    const toggleBtn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileDrawer');
    if (!toggleBtn || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      toggleBtn.setAttribute('aria-expanded', String(open));
      toggleBtn.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    }

    toggleBtn.addEventListener('click', function () {
      setOpen(!drawer.classList.contains('is-open'));
    });

    drawer.querySelectorAll('a, button').forEach(function (item) {
      item.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
        toggleBtn.focus();
      }
    });
  }

  function initExportDropdown() {
    const trigger = document.getElementById('navExportBtn');
    const menu = document.getElementById('navExportMenu');
    if (!trigger || !menu) return;

    function setOpen(open) {
      menu.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
    }

    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(!menu.classList.contains('is-open'));
    });

    menu.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('click', function (e) {
      if (!menu.contains(e.target) && e.target !== trigger) setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        setOpen(false);
        trigger.focus();
      }
    });
  }

  function initScrollFeatures() {
    const navLinks = Array.from(document.querySelectorAll('.nav-links .nav-link[href^="#"]'));
    const sections = navLinks
      .map(function (link) {
        const el = document.getElementById(link.getAttribute('href').slice(1));
        return el ? { link: link, el: el } : null;
      })
      .filter(Boolean);

    const progressBar = document.getElementById('readingProgressBar');
    const backToTopBtn = document.getElementById('backToTopBtn');
    const prefersReduced = global.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let ticking = false;

    function onScrollFrame() {
      ticking = false;
      const scrollY = global.scrollY;
      const docHeight = document.documentElement.scrollHeight - global.innerHeight;

      // 1. Deterministic ScrollSpy (handles arbitrarily tall sections accurately)
      if (sections.length) {
        const offset = 130;
        let activeItem = sections[0];
        if (docHeight > 0 && scrollY >= docHeight - 24) {
          activeItem = sections[sections.length - 1];
        } else {
          for (let i = 0; i < sections.length; i++) {
            const top = sections[i].el.getBoundingClientRect().top;
            if (top <= offset) {
              activeItem = sections[i];
            }
          }
        }
        sections.forEach(function (item) {
          item.link.classList.toggle('is-active', item === activeItem);
        });
      }

      // 2. Reading Progress Bar (GPU-only scaleX)
      if (progressBar && !prefersReduced) {
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
        progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      }

      // 3. Back to Top visibility
      if (backToTopBtn) {
        backToTopBtn.classList.toggle('is-visible', scrollY > 420);
      }
    }

    global.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          ticking = true;
          global.requestAnimationFrame(onScrollFrame);
        }
      },
      { passive: true }
    );

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', function () {
        global.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
      });
    }

    onScrollFrame();
  }

  function initReveal() {
    const targets = Array.from(document.querySelectorAll('.reveal'));
    if (!targets.length) return;

    const prefersReduced = global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in global)) {
      targets.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  App.ui = {
    init: function () {
      initTheme();
      initMotionToggle();
      initMobileDrawer();
      initExportDropdown();
      initScrollFeatures();
      initReveal();
    }
  };
})(window);

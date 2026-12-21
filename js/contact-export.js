/* ==========================================================================
   CONTACT & EXPORT — Click-to-Reveal, Form, GitHub Repos, PDF & Word Export
   ========================================================================== */
(function (global) {
  'use strict';

  const App = (global.PortfolioApp = global.PortfolioApp || {});
  const revealState = { email: false, phone: false };

  function esc(str) {
    return App.utils.escapeHtml(str);
  }

  function getRealEmail() {
    const c = App.data.profile.contactEncoded;
    return c.emailUser + '@' + c.emailDomain;
  }

  function getRealPhone() {
    return App.data.profile.contactEncoded.phoneParts.join('');
  }

  function getFormattedPhone() {
    return App.data.profile.contactEncoded.phoneParts.join('-');
  }

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.className = 'sr-only';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      if (App.toast) App.toast.show(label + ' berhasil disalin');
    } catch (_) {
      if (App.toast) App.toast.show('Gagal menyalin ' + label);
    }
  }

  function renderRevealItem(type) {
    const c = App.data.profile.contactEncoded;
    const isRevealed = revealState[type];
    const valueEl = document.getElementById(type === 'email' ? 'contactEmailValue' : 'contactPhoneValue');
    const toggleBtn = document.getElementById(type === 'email' ? 'toggleEmailBtn' : 'togglePhoneBtn');
    const directLink = document.getElementById(type === 'email' ? 'directEmailLink' : 'directPhoneLink');
    const heroEl = document.getElementById(type === 'email' ? 'heroEmailText' : 'heroPhoneText');

    const text =
      type === 'email'
        ? isRevealed
          ? getRealEmail()
          : c.emailMasked
        : isRevealed
          ? getFormattedPhone()
          : c.phoneMasked;

    if (valueEl) {
      valueEl.classList.toggle('is-masked', !isRevealed);
      valueEl.textContent = text;
    }
    if (heroEl) heroEl.textContent = text;

    if (toggleBtn) {
      toggleBtn.textContent = isRevealed ? 'Sembunyikan' : 'Tampilkan';
      toggleBtn.setAttribute('aria-expanded', String(isRevealed));
    }

    if (directLink) {
      if (isRevealed) {
        directLink.hidden = false;
        directLink.href = type === 'email' ? 'mailto:' + getRealEmail() : 'tel:' + getRealPhone();
      } else {
        directLink.hidden = true;
        directLink.removeAttribute('href');
      }
    }
  }

  function initClickToReveal() {
    renderRevealItem('email');
    renderRevealItem('phone');

    const toggleEmailBtn = document.getElementById('toggleEmailBtn');
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const togglePhoneBtn = document.getElementById('togglePhoneBtn');
    const copyPhoneBtn = document.getElementById('copyPhoneBtn');

    if (toggleEmailBtn) {
      toggleEmailBtn.addEventListener('click', function () {
        revealState.email = !revealState.email;
        renderRevealItem('email');
      });
    }
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', function () {
        copyText(getRealEmail(), 'Email');
      });
    }
    if (togglePhoneBtn) {
      togglePhoneBtn.addEventListener('click', function () {
        revealState.phone = !revealState.phone;
        renderRevealItem('phone');
      });
    }
    if (copyPhoneBtn) {
      copyPhoneBtn.addEventListener('click', function () {
        copyText(getRealPhone(), 'Nomor telepon');
      });
    }

    let prevEmail = false;
    let prevPhone = false;
    global.addEventListener('beforeprint', function () {
      prevEmail = revealState.email;
      prevPhone = revealState.phone;
      revealState.email = true;
      revealState.phone = true;
      renderRevealItem('email');
      renderRevealItem('phone');
    });
    global.addEventListener('afterprint', function () {
      revealState.email = prevEmail;
      revealState.phone = prevPhone;
      renderRevealItem('email');
      renderRevealItem('phone');
    });
  }

  function renderGitHubRepos(repos) {
    const listEl = document.getElementById('ghReposList');
    if (!listEl || !Array.isArray(repos) || !repos.length) return;
    listEl.innerHTML = repos
      .slice(0, 4)
      .map(function (repo) {
        return `
          <li>
            <a class="github-repo-link" href="${esc(repo.html_url || 'https://github.com/fachmi1407')}" target="_blank" rel="noopener noreferrer">
              <span class="github-repo-name">${esc(repo.name)}</span>
              <span class="github-repo-meta">${esc(repo.language || 'Repository')}</span>
            </a>
          </li>
        `;
      })
      .join('');
    listEl.classList.remove('is-hidden');
  }

  function initGitHubSummary() {
    const repoCountEl = document.getElementById('ghReposCount');
    const followersEl = document.getElementById('ghFollowersCount');
    if (!repoCountEl || !followersEl) return;

    const CACHE_KEY = 'cv-fachmi-gh-stats-v2';
    try {
      const cached = global.sessionStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (typeof parsed.public_repos === 'number') {
          repoCountEl.textContent = parsed.public_repos + ' Public Repos';
          followersEl.textContent = (parsed.followers || 0) + ' Followers';
        }
        if (Array.isArray(parsed.repos) && parsed.repos.length) renderGitHubRepos(parsed.repos);
        return;
      }
    } catch (_) {}

    if (global.location.protocol === 'file:') return;

    Promise.all([
      fetch('https://api.github.com/users/fachmi1407', {
        headers: { Accept: 'application/vnd.github+json' }
      }).then(function (r) {
        return r.ok ? r.json() : null;
      }),
      fetch('https://api.github.com/users/fachmi1407/repos?sort=updated&per_page=4', {
        headers: { Accept: 'application/vnd.github+json' }
      }).then(function (r) {
        return r.ok ? r.json() : null;
      })
    ])
      .then(function (results) {
        const user = results[0];
        const repos = Array.isArray(results[1]) ? results[1] : [];
        if (user && typeof user.public_repos === 'number') {
          repoCountEl.textContent = user.public_repos + ' Public Repos';
          followersEl.textContent = (user.followers || 0) + ' Followers';
        }
        if (repos.length) renderGitHubRepos(repos);
        if (user || repos.length) {
          try {
            global.sessionStorage.setItem(
              CACHE_KEY,
              JSON.stringify({
                public_repos: user ? user.public_repos : undefined,
                followers: user ? user.followers || 0 : 0,
                repos: repos.slice(0, 4).map(function (r) {
                  return { name: r.name, language: r.language, html_url: r.html_url };
                })
              })
            );
          } catch (_) {}
        }
      })
      .catch(function () {});
  }

  /* ---------- Word & PDF Export ---------- */
  function blobToDataURL(blob) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onloadend = function () {
        resolve(reader.result);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  async function inlineImage(img) {
    const src = img.getAttribute('src');
    if (!src || src.startsWith('data:')) return;
    try {
      const response = await fetch(src);
      if (!response.ok) return;
      const blob = await response.blob();
      if (blob && blob.size > 0) img.src = await blobToDataURL(blob);
    } catch (_) {}
  }

  async function exportWordDoc() {
    if (App.toast) App.toast.show('Menyiapkan file Word (.doc)...');
    const mainEl = document.getElementById('main-content');
    if (!mainEl) return;

    const chartSnapshots = new Map();
    mainEl.querySelectorAll('[data-echart][id]').forEach(function (chartHost) {
      const dataUrl =
        App.charts && typeof App.charts.getSnapshotDataUrl === 'function'
          ? App.charts.getSnapshotDataUrl(chartHost.id)
          : null;
      if (dataUrl) {
        chartSnapshots.set(chartHost.id, dataUrl);
      } else {
        const innerCanvas = chartHost.querySelector('canvas');
        try {
          if (innerCanvas && innerCanvas.width > 0 && innerCanvas.height > 0) {
            chartSnapshots.set(chartHost.id, innerCanvas.toDataURL('image/png'));
          }
        } catch (_) {}
      }
    });

    const clone = mainEl.cloneNode(true);

    clone.querySelectorAll('[data-echart][id]').forEach(function (clonedHost) {
      const dataUrl = chartSnapshots.get(clonedHost.id);
      if (dataUrl) {
        const img = document.createElement('img');
        img.src = dataUrl;
        img.alt = clonedHost.getAttribute('aria-label') || 'Grafik portfolio';
        img.width = 520;
        clonedHost.replaceWith(img);
      } else {
        clonedHost.remove();
      }
    });

    const email = getRealEmail();
    const phone = getFormattedPhone();
    ['#heroEmailText', '#contactEmailValue'].forEach(function (sel) {
      const el = clone.querySelector(sel);
      if (el) el.textContent = email;
    });
    ['#heroPhoneText', '#contactPhoneValue'].forEach(function (sel) {
      const el = clone.querySelector(sel);
      if (el) el.textContent = phone;
    });

    clone.querySelectorAll('.skill-group').forEach(function (g) {
      g.classList.add('is-open');
    });
    clone.querySelectorAll('.cert-card.is-collapsed-item').forEach(function (c) {
      c.classList.remove('is-hidden', 'is-collapsed-item');
    });

    // Targeted icon/chrome stripping (preserves non-icon content SVGs)
    const stripSelectors = [
      '.cosmic-backdrop',
      '.motion-toggle',
      '.hero-actions',
      '.filter-bar',
      '.exp-controls',
      '.project-detail-btn',
      '.cert-card-actions',
      '.cert-footer-actions',
      '.contact-reveal-actions',
      '.github-card',
      'noscript',
      'script',
      '.btn svg',
      '.hero-meta svg',
      '.contact-reveal-label svg',
      '.social-link-card svg',
      '.skill-chevron'
    ];
    clone.querySelectorAll(stripSelectors.join(',')).forEach(function (el) {
      el.remove();
    });

    // Unwrap <picture> so Word uses the PNG fallback directly
    clone.querySelectorAll('picture').forEach(function (pic) {
      const img = pic.querySelector('img');
      if (img) pic.replaceWith(img);
    });

    await Promise.all(Array.from(clone.querySelectorAll('img')).map(inlineImage));

    const wordStyles = `
      <style>
        body { font-family: Calibri, Arial, sans-serif; color: #1a1814; background: #ffffff; line-height: 1.45; font-size: 10.5pt; }
        h1 { font-size: 18pt; margin-bottom: 4px; color: #1a1814; }
        h2 { font-size: 13pt; margin-top: 16px; margin-bottom: 6px; color: #b83a0c; border-bottom: 1px solid #d6d1c4; padding-bottom: 4px; }
        h3 { font-size: 11pt; margin-top: 10px; margin-bottom: 4px; color: #1a1814; }
        p, li { color: #3a352d; }
        ul { margin: 4px 0 8px 18px; }
        .badge, .tag, .skill-chip { display: inline-block; margin-right: 6px; font-size: 9pt; color: #1a1814; }
        .profile-photo { width: 84px; height: 84px; border-radius: 50%; }
        .project-card, .cert-card, .capability-card, .featured-project-row, .skill-group { margin-bottom: 10px; padding: 8px; border-bottom: 1px solid #d6d1c4; }
        a { color: #b83a0c; text-decoration: none; }
      </style>
    `;

    const html = `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>${document.title}</title>${wordStyles}</head><body>${clone.innerHTML}</body></html>`;
    const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CV-Muhammad-Fadillah-Fachmi.doc';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);

    if (App.toast) App.toast.show('File CV Word (.doc) berhasil diunduh');
  }

  App.contact = {
    init: function () {
      initClickToReveal();
      initGitHubSummary();
    }
  };

  App.exporter = {
    init: function () {
      document.querySelectorAll('[data-action="export-pdf"]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          global.print();
        });
      });
      document.querySelectorAll('[data-action="export-word"]').forEach(function (btn) {
        btn.addEventListener('click', exportWordDoc);
      });
    },
    exportWordDoc: exportWordDoc
  };
})(window);

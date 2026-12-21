/* ==========================================================================
   PORTFOLIO SECTIONS — Skills Hub, Experience Timeline/Modal & Certs Lightbox
   ========================================================================== */
(function (global) {
  'use strict';

  const App = (global.PortfolioApp = global.PortfolioApp || {});
  const CERT_COMPACT_LIMIT = 6;

  function esc(str) {
    return App.utils.escapeHtml(str);
  }

  /* ---------- 1. Skills Hub ---------- */
  function initSkills() {
    const filterContainer = document.getElementById('skillFilterBar');
    const accordionContainer = document.getElementById('skillAccordionList');
    if (!filterContainer || !accordionContainer || !App.data) return;

    const categories = App.data.skills;
    let activeFilter = 'all';

    function renderFilters() {
      const total = categories.reduce(function (sum, cat) {
        return sum + cat.items.length;
      }, 0);

      const buttons = [
        `<button type="button" class="filter-pill ${activeFilter === 'all' ? 'is-active' : ''}" data-skill-filter="all">Semua (${total})</button>`
      ].concat(
        categories.map(function (cat) {
          return `<button type="button" class="filter-pill ${activeFilter === cat.id ? 'is-active' : ''}" data-skill-filter="${cat.id}">${esc(cat.shortLabel)} (${cat.items.length})</button>`;
        })
      );

      filterContainer.innerHTML = buttons.join('');
    }

    function renderAccordions() {
      const visible =
        activeFilter === 'all'
          ? categories
          : categories.filter(function (cat) {
              return cat.id === activeFilter;
            });

      accordionContainer.innerHTML = visible
        .map(function (cat, idx) {
          const isOpen = activeFilter !== 'all' || idx === 0;
          const panelId = 'skill-panel-' + cat.id;
          const chips = cat.items
            .map(function (skill) {
              return `<li class="skill-chip">${esc(skill)}</li>`;
            })
            .join('');

          return `
            <div class="skill-group ${isOpen ? 'is-open' : ''}" data-skill-group="${cat.id}">
              <button
                type="button"
                class="skill-group-trigger"
                aria-expanded="${isOpen}"
                aria-controls="${panelId}"
              >
                <span class="skill-group-title">${esc(cat.label)}</span>
                <span class="skill-group-meta">
                  <span class="skill-count">${cat.items.length} keahlian</span>
                  <svg class="skill-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </span>
              </button>
              <div class="skill-group-panel" id="${panelId}">
                <div class="skill-group-panel-inner">
                  <ul class="skill-chips">${chips}</ul>
                </div>
              </div>
            </div>
          `;
        })
        .join('');
    }

    filterContainer.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-skill-filter]');
      if (!btn) return;
      activeFilter = btn.getAttribute('data-skill-filter');
      renderFilters();
      renderAccordions();
    });

    accordionContainer.addEventListener('click', function (e) {
      const trigger = e.target.closest('.skill-group-trigger');
      if (!trigger) return;
      const group = trigger.closest('.skill-group');
      const nextOpen = !group.classList.contains('is-open');
      group.classList.toggle('is-open', nextOpen);
      trigger.setAttribute('aria-expanded', String(nextOpen));
    });

    renderFilters();
    renderAccordions();
  }

  /* ---------- 2. Projects Timeline & Detail Modal ---------- */
  function buildArchitectureSvg(nodes) {
    if (!Array.isArray(nodes) || !nodes.length) return '';
    const boxW = 142;
    const boxH = 62;
    const gap = 26;
    const padX = 12;
    const totalW = padX * 2 + nodes.length * boxW + (nodes.length - 1) * gap;
    const totalH = 90;

    const shapes = nodes
      .map(function (label, idx) {
        const x = padX + idx * (boxW + gap);
        const y = 14;
        const words = String(label).split(' ');
        const mid = Math.ceil(words.length / 2);
        const twoLines = words.length > 2 || label.length > 16;
        const line1 = twoLines ? words.slice(0, mid).join(' ') : label;
        const line2 = twoLines ? words.slice(mid).join(' ') : '';
        const textHtml = line2
          ? `<text x="${x + boxW / 2}" y="${y + 26}" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600">${esc(line1)}</text>
             <text x="${x + boxW / 2}" y="${y + 44}" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600">${esc(line2)}</text>`
          : `<text x="${x + boxW / 2}" y="${y + 35}" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600">${esc(line1)}</text>`;

        const arrow =
          idx < nodes.length - 1
            ? `<line x1="${x + boxW + 2}" y1="${y + boxH / 2}" x2="${x + boxW + gap - 6}" y2="${y + boxH / 2}" stroke="var(--color-primary)" stroke-width="1.5" />
               <polygon points="${x + boxW + gap - 8},${y + boxH / 2 - 4} ${x + boxW + gap - 1},${y + boxH / 2} ${x + boxW + gap - 8},${y + boxH / 2 + 4}" fill="var(--color-primary)" />`
            : '';

        return `
          <rect x="${x}" y="${y}" width="${boxW}" height="${boxH}" rx="4" fill="var(--color-primary-soft)" stroke="var(--color-primary)" stroke-width="1.25" />
          ${textHtml}
          ${arrow}
        `;
      })
      .join('');

    return `<svg viewBox="0 0 ${totalW} ${totalH}" role="img" aria-label="Alur arsitektur logis: ${esc(nodes.join(' -> '))}">${shapes}</svg>`;
  }

  function initProjects() {
    const filterBar = document.getElementById('projectFilterBar');
    const searchInput = document.getElementById('projectSearchInput');
    const timelineEl = document.getElementById('projectTimeline');
    const featuredListEl = document.getElementById('featuredProjectsList');
    const modalBackdrop = document.getElementById('projectModal');
    if (!filterBar || !timelineEl || !modalBackdrop || !App.data) return;

    const allProjects = App.data.projects;
    let activeCategory = 'all';
    let searchTerm = '';
    let filteredProjects = allProjects.slice();
    let modalProjects = filteredProjects;
    let activeModalIndex = -1;
    let lastFocusedEl = null;

    const featuredOrder = [
      { id: 'bri-edm-dto-platform-2026', label: 'BRI EDM–DTO Data Platform Observability (IYKRA)' },
      { id: 'btn-huawei-nac-2026', label: 'Hardening & NAC Switch Huawei — Bank BTN' },
      { id: 'okd-openshift-2025', label: 'OKD OpenShift + Jenkins' },
      { id: 'nextcloud-2025', label: 'Nextcloud Private Cloud EFSS' },
      { id: 'pwa-pjpur-2024-2025', label: 'PWA PJPUR GitLab CI/CD' },
      { id: 'ccms-v3-2026', label: 'CCMS v3 Production' },
      { id: 'migrasi-unhan-2020', label: 'Migrasi Aplikasi Perpustakaan Unhan (Proxmox HA & CentOS 7)' }
    ];

    function renderFeaturedProjects() {
      if (!featuredListEl) return;
      featuredListEl.innerHTML = featuredOrder
        .map(function (entry, idx) {
          const project = allProjects.find(function (p) {
            return p.id === entry.id;
          });
          const num = String(idx + 1).padStart(2, '0');
          const title = entry.label;
          const stack = project && Array.isArray(project.stack) && project.stack.length
            ? project.stack.join(' · ')
            : '';
          const outcome = project && (project.outcome || project.result || project.summary)
            ? project.outcome || project.result || project.summary
            : '';
          const year = project && project.year ? project.year : '';

          return `
            <li class="featured-project-row">
              <span class="featured-project-num">${num}</span>
              <div class="featured-project-main">
                <h3 class="featured-project-title">
                  <button type="button" class="featured-project-trigger" data-open-project="${esc(entry.id)}">
                    ${esc(title)}
                  </button>
                </h3>
                <p class="featured-project-stack">${esc(stack)}</p>
              </div>
              <span class="featured-project-outcome">${esc(outcome)}</span>
              <span class="featured-project-year">${esc(year)}</span>
            </li>
          `;
        })
        .join('');
    }

    const categories = [
      { id: 'all', label: 'Semua' },
      { id: 'featured', label: 'Utama' },
      { id: 'devops-cloud', label: 'DevOps & Cloud' },
      { id: 'infrastructure', label: 'Infrastructure' },
      { id: 'qa-maintenance', label: 'QA & Maintenance' },
      { id: 'programming', label: 'Programming' }
    ];

    function renderFilters() {
      filterBar.innerHTML = categories
        .map(function (cat) {
          const count =
            cat.id === 'all'
              ? allProjects.length
              : cat.id === 'featured'
                ? allProjects.filter(function (p) {
                    return p.featured;
                  }).length
                : allProjects.filter(function (p) {
                    return p.category === cat.id;
                  }).length;
          return `<button type="button" class="filter-pill ${activeCategory === cat.id ? 'is-active' : ''}" data-project-cat="${cat.id}">${cat.label} (${count})</button>`;
        })
        .join('');
    }

    function applyFilters() {
      const q = searchTerm.trim().toLowerCase();
      filteredProjects = allProjects.filter(function (p) {
        const catMatch =
          activeCategory === 'all' ||
          (activeCategory === 'featured' ? Boolean(p.featured) : p.category === activeCategory);
        if (!catMatch) return false;
        if (!q) return true;
        const haystack = [
          p.year,
          p.role,
          p.company || '',
          p.organization || '',
          p.title,
          p.summary,
          p.categoryLabel,
          p.stack.join(' '),
          p.responsibilities.join(' ')
        ]
          .join(' ')
          .toLowerCase();
        return haystack.indexOf(q) !== -1;
      });

      renderTimeline();
    }

    function renderTimeline() {
      if (!filteredProjects.length) {
        timelineEl.innerHTML =
          '<div class="empty-state"><p>Tidak ada proyek yang cocok dengan filter atau kata kunci pencarian.</p></div>';
        return;
      }

      timelineEl.innerHTML = filteredProjects
        .map(function (project) {
          const previewItems = project.responsibilities
            .map(function (item) {
              return `<li>${esc(item)}</li>`;
            })
            .join('');

          const tags = project.stack
            .map(function (tech) {
              return `<li class="tag">${esc(tech)}</li>`;
            })
            .join('');

          const featuredBadge = project.featured
            ? '<span class="badge badge-featured">Proyek Utama</span>'
            : '';

          const orgMeta =
            project.company || project.organization
              ? `<p class="project-org-meta">${project.company ? `<strong>${esc(project.company)}</strong>` : ''}${project.company && project.organization ? ' · ' : ''}${project.organization ? esc(project.organization) : ''}</p>`
              : '';

          return `
            <article class="project-card" data-project-id="${esc(project.id)}">
              <div class="project-card-top">
                <div class="project-badges">
                  <span class="badge badge-mono">${esc(project.year)}</span>
                  <span class="project-role-text">${esc(project.role)}</span>
                  ${featuredBadge}
                </div>
                <span class="muted text-xs">${esc(project.categoryLabel)}</span>
              </div>
              <h3>${esc(project.title)}</h3>
              ${orgMeta}
              <p class="project-summary">${esc(project.summary)}</p>
              <ul class="project-highlights">${previewItems}</ul>
              <div class="project-card-footer">
                <ul class="tag-list">${tags}</ul>
                <button
                  type="button"
                  class="btn btn-secondary btn-sm project-detail-btn"
                  data-open-project="${esc(project.id)}"
                >
                  <span>Detail Proyek</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>
              </div>
            </article>
          `;
        })
        .join('');
    }

    const titleEl = document.getElementById('projectModalTitle');
    const orgEl = document.getElementById('projectModalOrg');
    const badgesEl = document.getElementById('projectModalBadges');
    const summaryEl = document.getElementById('projectModalSummary');
    const challengeWrap = document.getElementById('projectModalChallengeWrap');
    const challengeEl = document.getElementById('projectModalChallenge');
    const solutionWrap = document.getElementById('projectModalSolutionWrap');
    const solutionEl = document.getElementById('projectModalSolution');
    const archWrap = document.getElementById('projectModalArchWrap');
    const archDiagram = document.getElementById('projectModalArchDiagram');
    const respEl = document.getElementById('projectModalResponsibilities');
    const stackEl = document.getElementById('projectModalStack');
    const closeBtn = document.getElementById('projectModalClose');
    const prevBtn = document.getElementById('projectModalPrev');
    const nextBtn = document.getElementById('projectModalNext');

    function populateModal(index) {
      const project = modalProjects[index];
      if (!project) return;
      activeModalIndex = index;

      titleEl.textContent = project.title;
      if (orgEl) {
        const hasOrg = Boolean(project.company || project.organization);
        orgEl.classList.toggle('is-hidden', !hasOrg);
        orgEl.innerHTML = hasOrg
          ? `${project.company ? `<strong>${esc(project.company)}</strong>` : ''}${project.company && project.organization ? ' · ' : ''}${project.organization ? esc(project.organization) : ''}`
          : '';
      }
      badgesEl.innerHTML = `
        <span class="badge badge-mono">${esc(project.year)}</span>
        <span class="project-role-text">${esc(project.role)}</span>
        ${project.featured ? '<span class="badge badge-featured">Proyek Utama</span>' : ''}
      `;
      summaryEl.textContent = project.summary;

      if (challengeWrap && challengeEl) {
        challengeWrap.classList.toggle('is-hidden', !project.challenge);
        challengeEl.textContent = project.challenge || '';
      }

      if (solutionWrap && solutionEl) {
        solutionWrap.classList.toggle('is-hidden', !project.solution);
        solutionEl.textContent = project.solution || '';
      }

      if (archWrap && archDiagram) {
        const hasArch = Array.isArray(project.architectureNodes) && project.architectureNodes.length > 0;
        archWrap.classList.toggle('is-hidden', !hasArch);
        archDiagram.innerHTML = hasArch ? buildArchitectureSvg(project.architectureNodes) : '';
      }

      respEl.innerHTML = project.responsibilities
        .map(function (r) {
          return `<li>${esc(r)}</li>`;
        })
        .join('');
      stackEl.innerHTML = project.stack
        .map(function (s) {
          return `<li class="tag">${esc(s)}</li>`;
        })
        .join('');

      prevBtn.disabled = index <= 0;
      nextBtn.disabled = index >= modalProjects.length - 1;
    }

    function openModal(projectId) {
      modalProjects = filteredProjects;
      let idx = modalProjects.findIndex(function (p) {
        return p.id === projectId;
      });
      if (idx === -1) {
        modalProjects = allProjects;
        idx = modalProjects.findIndex(function (p) {
          return p.id === projectId;
        });
      }
      if (idx === -1) return;

      lastFocusedEl = document.activeElement;
      populateModal(idx);
      modalBackdrop.classList.add('is-open');
      modalBackdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function closeModal() {
      modalBackdrop.classList.remove('is-open');
      modalBackdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
        lastFocusedEl.focus();
      }
    }

    filterBar.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-project-cat]');
      if (!btn) return;
      activeCategory = btn.getAttribute('data-project-cat');
      renderFilters();
      applyFilters();
    });

    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        searchTerm = e.target.value;
        applyFilters();
      });
    }

    timelineEl.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-open-project]');
      if (!btn) return;
      openModal(btn.getAttribute('data-open-project'));
    });

    if (featuredListEl) {
      featuredListEl.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-open-project]');
        if (!btn) return;
        openModal(btn.getAttribute('data-open-project'));
      });
    }

    closeBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', function (e) {
      if (e.target === modalBackdrop) closeModal();
    });

    prevBtn.addEventListener('click', function () {
      if (activeModalIndex > 0) populateModal(activeModalIndex - 1);
    });

    nextBtn.addEventListener('click', function () {
      if (activeModalIndex < modalProjects.length - 1) populateModal(activeModalIndex + 1);
    });

    document.addEventListener('keydown', function (e) {
      if (!modalBackdrop.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowLeft' && activeModalIndex > 0) populateModal(activeModalIndex - 1);
      else if (e.key === 'ArrowRight' && activeModalIndex < modalProjects.length - 1) populateModal(activeModalIndex + 1);
      else if (e.key === 'Tab') App.a11y.trapFocus(modalBackdrop, e);
    });

    renderFeaturedProjects();
    renderFilters();
    applyFilters();
  }

  /* ---------- 3. Certifications Gallery & Focus-Trapped Lightbox ---------- */
  function initCertifications() {
    const filterBar = document.getElementById('certFilterBar');
    const gridEl = document.getElementById('certGrid');
    const toggleWrap = document.getElementById('certToggleWrap');
    const toggleBtn = document.getElementById('certToggleBtn');
    const lightbox = document.getElementById('certLightbox');
    if (!filterBar || !gridEl || !lightbox || !App.data) return;

    const allCerts = App.data.certifications;
    let activeCategory = 'all';
    let showAll = false;
    let lastFocused = null;

    const categories = [
      { id: 'all', label: 'Semua' },
      { id: 'redhat', label: 'Red Hat' },
      { id: 'cloud-containers', label: 'Cloud & Containers' },
      { id: 'security-network', label: 'Security & Network' },
      { id: 'dev-db', label: 'Development & DB' }
    ];

    function renderFilters() {
      filterBar.innerHTML = categories
        .map(function (cat) {
          const count =
            cat.id === 'all'
              ? allCerts.length
              : allCerts.filter(function (c) {
                  return c.category === cat.id;
                }).length;
          return `<button type="button" class="filter-pill ${activeCategory === cat.id ? 'is-active' : ''}" data-cert-cat="${cat.id}">${cat.label} (${count})</button>`;
        })
        .join('');
    }

    function renderGrid() {
      const visible =
        activeCategory === 'all'
          ? allCerts
          : allCerts.filter(function (c) {
              return c.category === activeCategory;
            });

      const shouldCollapse = activeCategory === 'all' && !showAll && visible.length > CERT_COMPACT_LIMIT;

      gridEl.innerHTML = visible
        .map(function (cert, idx) {
          const encodedHref = encodeURI(cert.file);
          const isImg = cert.type === 'image';
          const collapsedClass =
            shouldCollapse && idx >= CERT_COMPACT_LIMIT ? ' is-hidden is-collapsed-item' : '';

          const previewBtn = isImg
            ? `<button type="button" class="btn btn-secondary btn-sm" data-lightbox-src="${esc(encodedHref)}" data-lightbox-title="${esc(cert.title)}" data-lightbox-issuer="${esc(cert.issuer + ' • ' + cert.year)}">Pratinjau</button>`
            : '';

          return `
            <article class="cert-card${collapsedClass}">
              <div>
                <div class="cert-card-meta">
                  <span class="cert-year">${esc(cert.year)}</span>
                  <span>${isImg ? 'GAMBAR' : 'PDF'}</span>
                </div>
                <h3>${esc(cert.title)}</h3>
                <p class="cert-issuer">${esc(cert.issuer)}</p>
              </div>
              <div class="cert-card-actions">
                ${previewBtn}
                <a
                  class="btn btn-ghost btn-sm"
                  href="${esc(encodedHref)}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Buka Sertifikat</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </a>
              </div>
            </article>
          `;
        })
        .join('');

      if (toggleWrap && toggleBtn) {
        const showToggle = activeCategory === 'all' && visible.length > CERT_COMPACT_LIMIT;
        toggleWrap.classList.toggle('is-hidden', !showToggle);
        toggleBtn.setAttribute('aria-expanded', String(showAll));
        toggleBtn.textContent = showAll
          ? 'Tampilkan Lebih Ringkas'
          : 'Lihat Semua ' + visible.length + ' Sertifikat';
      }
    }

    const lbTitle = document.getElementById('certLightboxTitle');
    const lbSubtitle = document.getElementById('certLightboxSubtitle');
    const lbImg = document.getElementById('certLightboxImg');
    const lbOpenLink = document.getElementById('certLightboxOpen');
    const lbClose = document.getElementById('certLightboxClose');

    function openLightbox(src, title, subtitle) {
      lastFocused = document.activeElement;
      lbTitle.textContent = title;
      lbSubtitle.textContent = subtitle;
      lbImg.src = src;
      lbImg.alt = title;
      lbOpenLink.href = src;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      lbClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      lbImg.removeAttribute('src');
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    filterBar.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-cert-cat]');
      if (!btn) return;
      activeCategory = btn.getAttribute('data-cert-cat');
      renderFilters();
      renderGrid();
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        showAll = !showAll;
        renderGrid();
      });
    }

    gridEl.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-lightbox-src]');
      if (!btn) return;
      openLightbox(
        btn.getAttribute('data-lightbox-src'),
        btn.getAttribute('data-lightbox-title'),
        btn.getAttribute('data-lightbox-issuer')
      );
    });

    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'Tab') App.a11y.trapFocus(lightbox, e);
    });

    renderFilters();
    renderGrid();
  }

  App.portfolio = {
    init: function () {
      initSkills();
      initProjects();
      initCertifications();
    }
  };
})(window);

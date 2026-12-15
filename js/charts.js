/* ==========================================================================
   CHARTS — Theme-Aware Chart.js Radar & Bar Visualizations + Offline Fallback
   ========================================================================== */
(function (global) {
  'use strict';

  const App = (global.PortfolioApp = global.PortfolioApp || {});
  let skillChartInstance = null;
  let experienceChartInstance = null;

  function getThemeColors() {
    const styles = getComputedStyle(document.documentElement);
    return {
      grid: styles.getPropertyValue('--chart-grid').trim() || 'rgba(56, 189, 248, 0.14)',
      tick: styles.getPropertyValue('--chart-tick').trim() || '#94a3b8',
      label: styles.getPropertyValue('--chart-label').trim() || '#e2e8f0',
      fill: styles.getPropertyValue('--chart-fill').trim() || 'rgba(14, 165, 233, 0.24)',
      stroke: styles.getPropertyValue('--chart-stroke').trim() || '#38bdf8',
      bar: styles.getPropertyValue('--chart-bar').trim() || 'rgba(0, 114, 255, 0.72)',
      barActive: styles.getPropertyValue('--chart-bar-active').trim() || 'rgba(34, 211, 238, 0.9)',
      tooltipBg: styles.getPropertyValue('--chart-tooltip-bg').trim() || 'rgba(6, 14, 31, 0.95)'
    };
  }

  function renderFallbackBars(containerId, items, maxValue) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.classList.add('is-visible');
    el.innerHTML = items
      .map(function (item) {
        return `
          <div class="fallback-bar-row">
            <div class="flex-between">
              <span>${item.label}</span>
              <strong>${item.value}</strong>
            </div>
            <progress class="fallback-progress" value="${item.value}" max="${maxValue}"></progress>
          </div>
        `;
      })
      .join('');
  }

  function initSkillChart(colors) {
    const canvas = document.getElementById('skillChart');
    if (!canvas || !App.data) return;

    const labels = App.data.skills.map(function (s) {
      return s.shortLabel;
    });
    const counts = App.data.skills.map(function (s) {
      return s.items.length;
    });

    if (typeof global.Chart === 'undefined') {
      canvas.classList.add('is-hidden');
      renderFallbackBars(
        'skillChartFallback',
        App.data.skills.map(function (s) {
          return { label: s.label, value: s.items.length };
        }),
        20
      );
      return;
    }

    const ctx = canvas.getContext('2d');
    skillChartInstance = new global.Chart(ctx, {
      type: 'radar',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Jumlah Skill',
            data: counts,
            backgroundColor: colors.fill,
            borderColor: colors.stroke,
            borderWidth: 2,
            pointBackgroundColor: colors.stroke,
            pointBorderColor: '#ffffff',
            pointHoverBackgroundColor: '#ffffff',
            pointHoverBorderColor: colors.stroke
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        scales: {
          r: {
            beginAtZero: true,
            max: 20,
            ticks: {
              stepSize: 5,
              color: colors.tick,
              backdropColor: 'transparent'
            },
            grid: { color: colors.grid },
            angleLines: { color: colors.grid },
            pointLabels: {
              color: colors.label,
              font: { size: 12, weight: '600' }
            }
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: colors.tooltipBg,
            titleColor: '#f8fafc',
            bodyColor: '#e2e8f0',
            borderColor: colors.stroke,
            borderWidth: 1
          }
        }
      }
    });
  }

  function initExperienceChart(colors) {
    const canvas = document.getElementById('experienceChart');
    if (!canvas || !App.data) return;

    const years = App.data.experienceByYear.map(function (item) {
      return item.year;
    });
    const counts = App.data.experienceByYear.map(function (item) {
      return item.count;
    });

    if (typeof global.Chart === 'undefined') {
      canvas.classList.add('is-hidden');
      renderFallbackBars(
        'experienceChartFallback',
        App.data.experienceByYear.map(function (item) {
          return { label: 'Tahun ' + item.year, value: item.count };
        }),
        3
      );
      return;
    }

    const ctx = canvas.getContext('2d');
    const barColors = years.map(function (_, idx) {
      return idx === years.length - 1 ? colors.barActive : colors.bar;
    });

    experienceChartInstance = new global.Chart(ctx, {
      type: 'bar',
      data: {
        labels: years,
        datasets: [
          {
            label: 'Jumlah Proyek',
            data: counts,
            backgroundColor: barColors,
            borderColor: colors.stroke,
            borderWidth: 1,
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            max: 3,
            ticks: {
              stepSize: 1,
              color: colors.tick
            },
            grid: { color: colors.grid }
          },
          x: {
            ticks: { color: colors.tick },
            grid: { display: false }
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: colors.tooltipBg,
            titleColor: '#f8fafc',
            bodyColor: '#e2e8f0',
            borderColor: colors.stroke,
            borderWidth: 1
          }
        }
      }
    });
  }

  App.charts = {
    init: function () {
      const colors = getThemeColors();
      initSkillChart(colors);
      initExperienceChart(colors);
    },

    updateTheme: function () {
      const colors = getThemeColors();

      if (skillChartInstance) {
        const ds = skillChartInstance.data.datasets[0];
        ds.backgroundColor = colors.fill;
        ds.borderColor = colors.stroke;
        ds.pointBackgroundColor = colors.stroke;
        ds.pointHoverBorderColor = colors.stroke;

        const r = skillChartInstance.options.scales.r;
        r.ticks.color = colors.tick;
        r.grid.color = colors.grid;
        r.angleLines.color = colors.grid;
        r.pointLabels.color = colors.label;
        skillChartInstance.options.plugins.tooltip.backgroundColor = colors.tooltipBg;
        skillChartInstance.update();
      }

      if (experienceChartInstance) {
        const ds = experienceChartInstance.data.datasets[0];
        ds.backgroundColor = ds.data.map(function (_, idx) {
          return idx === ds.data.length - 1 ? colors.barActive : colors.bar;
        });
        ds.borderColor = colors.stroke;
        experienceChartInstance.options.scales.y.ticks.color = colors.tick;
        experienceChartInstance.options.scales.y.grid.color = colors.grid;
        experienceChartInstance.options.scales.x.ticks.color = colors.tick;
        experienceChartInstance.options.plugins.tooltip.backgroundColor = colors.tooltipBg;
        experienceChartInstance.update();
      }
    }
  };
})(window);

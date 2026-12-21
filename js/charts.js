/* ==========================================================================
   CHARTS — Theme-Aware Apache ECharts Radar & Bar Visualizations + Fallback
   ========================================================================== */
(function (global) {
  'use strict';

  const App = (global.PortfolioApp = global.PortfolioApp || {});
  let skillChartInstance = null;
  let experienceChartInstance = null;
  let resizeTimer = null;

  function isMotionReduced() {
    if (document.documentElement.getAttribute('data-motion') === 'paused') return true;
    return Boolean(
      global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function getThemeColors() {
    const styles = getComputedStyle(document.documentElement);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    return {
      isLight: isLight,
      bg: styles.getPropertyValue('--color-bg').trim() || (isLight ? '#f5f1e8' : '#05060f'),
      grid: styles.getPropertyValue('--chart-grid').trim() || 'rgba(255, 255, 255, 0.14)',
      tick: styles.getPropertyValue('--chart-tick').trim() || '#a8a2c2',
      label: styles.getPropertyValue('--chart-label').trim() || '#ece9f7',
      fill: styles.getPropertyValue('--chart-fill').trim() || 'rgba(242, 184, 114, 0.2)',
      stroke: styles.getPropertyValue('--chart-stroke').trim() || '#f2b872',
      bar: styles.getPropertyValue('--chart-bar').trim() || 'rgba(242, 184, 114, 0.46)',
      barActive: styles.getPropertyValue('--chart-bar-active').trim() || 'rgba(242, 184, 114, 0.92)',
      tooltipBg: styles.getPropertyValue('--chart-tooltip-bg').trim() || 'rgba(5, 6, 15, 0.96)',
      tooltipText: isLight ? '#fdfbf7' : '#ece9f7',
      fontMono: styles.getPropertyValue('--font-mono').trim() || "'JetBrains Mono', monospace"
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

  function buildSkillOption(colors) {
    const skills = App.data.skills;
    const counts = skills.map(function (s) {
      return s.items.length;
    });
    const maxVal = Math.max(20, Math.ceil(Math.max.apply(null, counts) / 5) * 5);
    const indicators = skills.map(function (s) {
      return { name: s.shortLabel, max: maxVal };
    });

    return {
      animation: !isMotionReduced(),
      animationDuration: 520,
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        confine: true,
        backgroundColor: colors.tooltipBg,
        borderColor: colors.stroke,
        borderWidth: 1,
        padding: [10, 12],
        textStyle: {
          color: colors.tooltipText,
          fontFamily: colors.fontMono,
          fontSize: 12
        },
        formatter: function () {
          const rows = skills
            .map(function (s) {
              return (
                '<div style="display:flex;justify-content:space-between;gap:14px;line-height:1.6;">' +
                '<span>' + App.utils.escapeHtml(s.shortLabel) + '</span>' +
                '<strong style="color:' + colors.stroke + ';">' + s.items.length + '</strong>' +
                '</div>'
              );
            })
            .join('');
          return (
            '<div style="margin-bottom:6px;letter-spacing:0.06em;text-transform:uppercase;font-size:10px;opacity:0.8;">Distribusi Keahlian</div>' +
            rows
          );
        }
      },
      radar: {
        shape: 'polygon',
        center: ['50%', '50%'],
        radius: '56%',
        splitNumber: 4,
        indicator: indicators,
        axisName: {
          color: colors.label,
          fontFamily: colors.fontMono,
          fontSize: 11,
          fontWeight: 500,
          lineHeight: 15,
          formatter: function (name) {
            if (name === 'Quality Assurance') return 'Quality\nAssurance';
            if (name === 'Network & Security') return 'Network &\nSecurity';
            if (name === 'Programming & Tools') return 'Programming\n& Tools';
            return name;
          }
        },
        axisNameGap: 10,
        splitLine: {
          lineStyle: {
            color: colors.grid,
            width: 1
          }
        },
        splitArea: {
          show: false
        },
        axisLine: {
          lineStyle: {
            color: colors.grid,
            width: 1
          }
        }
      },
      series: [
        {
          name: 'Distribusi Keahlian',
          type: 'radar',
          symbol: 'circle',
          symbolSize: 6,
          data: [
            {
              value: counts,
              name: 'Jumlah Keahlian',
              lineStyle: {
                color: colors.stroke,
                width: 1.8
              },
              itemStyle: {
                color: colors.bg,
                borderColor: colors.stroke,
                borderWidth: 2
              },
              areaStyle: {
                color: colors.fill
              },
              emphasis: {
                lineStyle: {
                  width: 2.4
                },
                itemStyle: {
                  color: colors.stroke
                }
              }
            }
          ]
        }
      ]
    };
  }

  function buildExperienceOption(colors) {
    const years = App.data.experienceByYear.map(function (item) {
      return item.year;
    });
    const counts = App.data.experienceByYear.map(function (item) {
      return item.count;
    });
    const yMax = Math.max(4, Math.max.apply(null, counts) + 1);

    const dataPoints = counts.map(function (val, idx) {
      const isLatest = idx === counts.length - 1;
      return {
        value: val,
        itemStyle: {
          color: isLatest ? colors.barActive : colors.bar,
          borderColor: colors.stroke,
          borderWidth: 1,
          borderRadius: [2, 2, 0, 0]
        }
      };
    });

    return {
      animation: !isMotionReduced(),
      animationDuration: 520,
      backgroundColor: 'transparent',
      grid: {
        top: 22,
        right: 12,
        bottom: 24,
        left: 28,
        containLabel: false
      },
      tooltip: {
        trigger: 'axis',
        confine: true,
        axisPointer: {
          type: 'line',
          lineStyle: {
            color: colors.stroke,
            width: 1,
            type: 'dashed'
          }
        },
        backgroundColor: colors.tooltipBg,
        borderColor: colors.stroke,
        borderWidth: 1,
        padding: [8, 12],
        textStyle: {
          color: colors.tooltipText,
          fontFamily: colors.fontMono,
          fontSize: 12
        },
        formatter: function (params) {
          const item = Array.isArray(params) ? params[0] : params;
          if (!item) return '';
          return (
            '<div style="font-size:11px;opacity:0.8;">Tahun ' +
            App.utils.escapeHtml(item.name) +
            '</div><strong style="color:' +
            colors.stroke +
            ';">' +
            item.value +
            ' Proyek</strong>'
          );
        }
      },
      xAxis: {
        type: 'category',
        data: years,
        axisLine: {
          lineStyle: { color: colors.grid }
        },
        axisTick: { show: false },
        axisLabel: {
          color: colors.tick,
          fontFamily: colors.fontMono,
          fontSize: 11,
          margin: 8
        }
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: yMax,
        interval: 1,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: {
          color: colors.tick,
          fontFamily: colors.fontMono,
          fontSize: 10
        },
        splitLine: {
          lineStyle: {
            color: colors.grid,
            type: 'dashed'
          }
        }
      },
      series: [
        {
          name: 'Jumlah Proyek',
          type: 'bar',
          barMaxWidth: 32,
          data: dataPoints,
          label: {
            show: true,
            position: 'top',
            distance: 5,
            color: colors.label,
            fontFamily: colors.fontMono,
            fontSize: 11
          },
          emphasis: {
            itemStyle: {
              color: colors.barActive,
              borderColor: colors.stroke
            }
          }
        }
      ]
    };
  }

  function initSkillChart(colors) {
    const container = document.getElementById('skillChart');
    if (!container || !App.data) return;

    if (typeof global.echarts === 'undefined') {
      container.classList.add('is-hidden');
      const maxSkillCount = Math.max(
        20,
        Math.ceil(
          Math.max.apply(
            null,
            App.data.skills.map(function (s) {
              return s.items.length;
            })
          ) / 5
        ) * 5
      );
      renderFallbackBars(
        'skillChartFallback',
        App.data.skills.map(function (s) {
          return { label: s.label, value: s.items.length };
        }),
        maxSkillCount
      );
      return;
    }

    skillChartInstance = global.echarts.init(container, null, { renderer: 'canvas' });
    skillChartInstance.setOption(buildSkillOption(colors));
  }

  function initExperienceChart(colors) {
    const container = document.getElementById('experienceChart');
    if (!container || !App.data) return;

    if (typeof global.echarts === 'undefined') {
      container.classList.add('is-hidden');
      const expMax = Math.max(
        4,
        Math.max.apply(
          null,
          App.data.experienceByYear.map(function (item) {
            return item.count;
          })
        ) + 1
      );
      renderFallbackBars(
        'experienceChartFallback',
        App.data.experienceByYear.map(function (item) {
          return { label: 'Tahun ' + item.year, value: item.count };
        }),
        expMax
      );
      return;
    }

    experienceChartInstance = global.echarts.init(container, null, { renderer: 'canvas' });
    experienceChartInstance.setOption(buildExperienceOption(colors));
  }

  function resizeCharts() {
    if (skillChartInstance) skillChartInstance.resize();
    if (experienceChartInstance) experienceChartInstance.resize();
  }

  function bindLifecycle() {
    global.addEventListener(
      'resize',
      function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resizeCharts, 100);
      },
      { passive: true }
    );

    global.addEventListener('beforeprint', resizeCharts);

    if ('ResizeObserver' in global) {
      const ro = new ResizeObserver(function () {
        resizeCharts();
      });
      ['skillChart', 'experienceChart'].forEach(function (id) {
        const el = document.getElementById(id);
        if (el) ro.observe(el);
      });
    }

    if ('MutationObserver' in global) {
      const mo = new MutationObserver(function () {
        App.charts.updateTheme();
      });
      mo.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-palette', 'data-motion']
      });
    }
  }

  App.charts = {
    init: function () {
      const colors = getThemeColors();
      initSkillChart(colors);
      initExperienceChart(colors);
      bindLifecycle();
    },

    updateTheme: function () {
      const colors = getThemeColors();
      if (skillChartInstance) {
        skillChartInstance.setOption(buildSkillOption(colors), true);
      }
      if (experienceChartInstance) {
        experienceChartInstance.setOption(buildExperienceOption(colors), true);
      }
    },

    getSnapshotDataUrl: function (containerId) {
      const el = document.getElementById(containerId);
      if (!el || typeof global.echarts === 'undefined') return null;
      const instance = global.echarts.getInstanceByDom(el);
      if (!instance) return null;
      try {
        return instance.getDataURL({
          type: 'png',
          pixelRatio: 2,
          backgroundColor: '#ffffff'
        });
      } catch (_) {
        return null;
      }
    }
  };
})(window);

/**
 * OceanGuard – Impact Page Interactivity
 * Handles interactive research storytelling tabs, illustrative trend chart,
 * connected ocean future cycle diagram, and ambient underwater lighting.
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Section 4: Impact Through Research Interactive Hub
     ------------------------------------------------------------------------ */
  function initResearchHub() {
    var pillars = {
      observations: {
        badge: '01 · Field Observation',
        title: 'Marine Ecosystem Observations',
        desc: 'Direct underwater and coastal observations capture how species interact with reefs, currents, and seasonal habitat shifts.',
      },
      biodiversity: {
        badge: '02 · Species Records',
        title: 'Biodiversity Documentation',
        desc: 'Structured species surveys document marine richness, indicator organisms, and food-web relationships across changing habitats.',
      },
      monitoring: {
        badge: '03 · Ocean Sensors',
        title: 'Oceanographic Monitoring',
        desc: 'Tracking water temperature, salinity, dissolved oxygen, and current patterns reveals how physical ocean dynamics evolve.',
      },
      interpretation: {
        badge: '04 · Synthesis',
        title: 'Environmental Data Interpretation',
        desc: 'Interpreting multi-season observations turns raw ocean measurements into clear ecological context for conservation planning.',
      },
      sharing: {
        badge: '05 · Public Stewardship',
        title: 'Scientific Knowledge Sharing',
        desc: 'Sharing accessible marine findings empowers educators, coastal communities, and advocates to support healthier oceans.',
      },
    };

    var buttons = document.querySelectorAll('.og-imp-research-node');
    var badgeEl = document.getElementById('ogResearchPillarBadge');
    var titleEl = document.getElementById('ogResearchPillarTitle');
    var descEl = document.getElementById('ogResearchPillarDesc');
    if (!buttons.length || !badgeEl || !titleEl || !descEl) return;

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-pillar');
        var item = pillars[key];
        if (!item) return;

        buttons.forEach(function (b) {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');

        badgeEl.textContent = item.badge;
        titleEl.textContent = item.title;
        descEl.textContent = item.desc;
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Section 6: Understanding Change Over Time (Illustrative SVG Chart)
     ------------------------------------------------------------------------ */
  function initTrendChart() {
    var topics = {
      temperature: {
        title: 'Sea Surface Temperature Pattern (Illustrative)',
        summary:
          'Illustrative curve showing how gradual upper-ocean warming can influence thermal stress windows across sensitive reef and coastal zones.',
        unit: 'Illustrative Thermal Index',
        points: [34, 42, 49, 58, 68, 78],
      },
      acidity: {
        title: 'Ocean Acidity Awareness Pattern (Illustrative)',
        summary:
          'Illustrative visualization demonstrating how dissolved carbon uptake can shift carbonate chemistry relevant to shell-forming marine life.',
        unit: 'Illustrative Chemistry Shift',
        points: [28, 36, 44, 52, 60, 69],
      },
      biodiversity: {
        title: 'Marine Biodiversity Observation Pattern (Illustrative)',
        summary:
          'Illustrative curve highlighting how habitat protection and consistent monitoring can support recovery in observed reef and nursery zones.',
        unit: 'Illustrative Observation Index',
        points: [40, 44, 50, 59, 69, 77],
      },
      coastal: {
        title: 'Coastal Ecosystem Resilience Pattern (Illustrative)',
        summary:
          'Illustrative pattern showing how mangrove and estuary conservation efforts relate to shoreline stability over multi-year cycles.',
        unit: 'Illustrative Resilience Index',
        points: [46, 49, 55, 62, 70, 76],
      },
      pollution: {
        title: 'Marine Pollution Mitigation Pattern (Illustrative)',
        summary:
          'Illustrative trend representing how coastal waste reduction and community awareness can lower nearshore debris pressure.',
        unit: 'Illustrative Pressure Index',
        points: [74, 68, 60, 51, 43, 35],
      },
    };

    var tabs = document.querySelectorAll('.og-imp-chart-tab');
    var lineEl = document.getElementById('ogChartLine');
    var areaEl = document.getElementById('ogChartArea');
    var pointsGroup = document.getElementById('ogChartPoints');
    var titleEl = document.getElementById('ogChartTitle');
    var summaryEl = document.getElementById('ogChartSummary');
    var unitEl = document.getElementById('ogChartUnit');
    var chartSvg = document.getElementById('ogTrendChart');

    if (!tabs.length || !lineEl || !areaEl || !pointsGroup || !chartSvg) return;

    var xCoords = [64, 196, 328, 460, 592, 720];
    var yMin = 36;
    var yMax = 238;

    function mapY(val) {
      return Math.round(yMax - (val / 100) * (yMax - yMin));
    }

    function buildSmoothPath(coords) {
      if (!coords.length) return '';
      var d = 'M ' + coords[0].x + ' ' + coords[0].y;
      for (var i = 1; i < coords.length; i++) {
        var prev = coords[i - 1];
        var curr = coords[i];
        var cx = (prev.x + curr.x) / 2;
        d += ' C ' + cx + ' ' + prev.y + ', ' + cx + ' ' + curr.y + ', ' + curr.x + ' ' + curr.y;
      }
      return d;
    }

    function renderTopic(key, animate) {
      var data = topics[key];
      if (!data) return;

      titleEl.textContent = data.title;
      summaryEl.textContent = data.summary;
      unitEl.textContent = data.unit;

      var coords = data.points.map(function (val, idx) {
        return { x: xCoords[idx], y: mapY(val) };
      });

      var linePath = buildSmoothPath(coords);
      var areaPath =
        linePath +
        ' L ' +
        coords[coords.length - 1].x +
        ' ' +
        yMax +
        ' L ' +
        coords[0].x +
        ' ' +
        yMax +
        ' Z';

      lineEl.setAttribute('d', linePath);
      areaEl.setAttribute('d', areaPath);

      pointsGroup.innerHTML = '';
      coords.forEach(function (pt) {
        var circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', String(pt.x));
        circle.setAttribute('cy', String(pt.y));
        circle.setAttribute('r', '5.5');
        pointsGroup.appendChild(circle);
      });

      if (animate && typeof lineEl.getTotalLength === 'function') {
        var len = lineEl.getTotalLength();
        lineEl.style.transition = 'none';
        lineEl.style.strokeDasharray = String(len);
        lineEl.style.strokeDashoffset = String(len);
        void lineEl.getBoundingClientRect();
        lineEl.style.transition = 'stroke-dashoffset 1.15s cubic-bezier(0.16, 1, 0.3, 1)';
        lineEl.style.strokeDashoffset = '0';
      }
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var topicKey = tab.getAttribute('data-topic');
        tabs.forEach(function (t) {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
        renderTopic(topicKey, true);
      });
    });

    var hasDrawn = false;
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && !hasDrawn) {
              hasDrawn = true;
              renderTopic('temperature', true);
              observer.unobserve(chartSvg);
            }
          });
        },
        { threshold: 0.25 }
      );
      observer.observe(chartSvg);
    } else {
      renderTopic('temperature', false);
    }
  }

  /* ------------------------------------------------------------------------
     3. Section 8: A Connected Ocean Future Interactive Cycle
     ------------------------------------------------------------------------ */
  function initConnectedCycle() {
    var labels = {
      research: '01 · Research',
      understanding: '02 · Understanding',
      awareness: '03 · Awareness',
      action: '04 · Action',
    };

    var stageWrap = document.getElementById('ogConnectedCycle');
    var cards = document.querySelectorAll('.og-imp-cycle-card');
    var arcs = document.querySelectorAll('.og-imp-cycle-arc');
    var spokes = document.querySelectorAll('.og-imp-cycle-spoke');
    var activeLabelEl = document.getElementById('ogCycleActiveLabel');

    if (!stageWrap || !cards.length) return;

    var selectedKey = 'research';

    function highlightCycleStage(key) {
      arcs.forEach(function (arc) {
        arc.classList.toggle('is-highlighted', arc.getAttribute('data-arc') === key);
      });
      spokes.forEach(function (spoke) {
        spoke.classList.toggle('is-highlighted', spoke.getAttribute('data-spoke') === key);
      });
      if (activeLabelEl && labels[key]) {
        activeLabelEl.textContent = labels[key];
      }
    }

    cards.forEach(function (card) {
      var key = card.getAttribute('data-cycle');

      card.addEventListener('mouseenter', function () {
        highlightCycleStage(key);
      });

      card.addEventListener('mouseleave', function () {
        highlightCycleStage(selectedKey);
      });

      card.addEventListener('click', function () {
        selectedKey = key;
        cards.forEach(function (c) {
          c.classList.toggle('is-active', c.getAttribute('data-cycle') === key);
        });
        highlightCycleStage(key);
      });
    });

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              stageWrap.classList.add('is-visible');
              observer.unobserve(stageWrap);
            }
          });
        },
        { threshold: 0.2 }
      );
      observer.observe(stageWrap);
    } else {
      stageWrap.classList.add('is-visible');
    }
  }

  /* ------------------------------------------------------------------------
     4. Ambient Underwater Rays & Bubbles for Impact Sections
     ------------------------------------------------------------------------ */
  function initImpactAmbient() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    var selectors = ['#impact-hero', '#ecosystems-matter', '#make-a-difference .og-final-cta-panel'];
    selectors.forEach(function (sel) {
      var container = document.querySelector(sel);
      if (!container || container.querySelector('.og-ambient-layer')) return;

      var layer = document.createElement('div');
      layer.className = 'og-ambient-layer';
      layer.setAttribute('aria-hidden', 'true');

      var rays = document.createElement('div');
      rays.className = 'og-ambient-rays';
      layer.appendChild(rays);

      for (var i = 0; i < 5; i++) {
        var bubble = document.createElement('span');
        bubble.className = 'og-ambient-bubble';
        bubble.style.setProperty('--ab-size', (8 + i * 2.5).toFixed(1) + 'px');
        bubble.style.setProperty('--ab-x', (12 + i * 18) + '%');
        bubble.style.setProperty('--ab-dur', (12 + i * 2) + 's');
        bubble.style.setProperty('--ab-del', (-i * 2.2) + 's');
        bubble.style.setProperty('--ab-drift', (i % 2 === 0 ? 18 : -18) + 'px');
        bubble.style.setProperty('--ab-op', '0.55');
        layer.appendChild(bubble);
      }

      container.insertBefore(layer, container.firstChild);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initImpactAmbient();
    initResearchHub();
    initTrendChart();
    initConnectedCycle();
  });
})();

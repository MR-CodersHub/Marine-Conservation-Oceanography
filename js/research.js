/**
 * OceanGuard – Research Page Interactivity
 * Handles interactive research areas, methods timeline highlighting,
 * illustrative ocean data chart, topic preview modal, and ambient effects.
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Section 3: Interactive Research Areas
     ------------------------------------------------------------------------ */
  function initResearchAreas() {
    var cards = document.querySelectorAll('.og-res-area-card');
    if (!cards.length) return;

    cards.forEach(function (card) {
      function activate() {
        cards.forEach(function (c) {
          c.classList.remove('is-expanded');
        });
        card.classList.add('is-expanded');
      }

      card.addEventListener('click', activate);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Section 4: Research Methods Timeline Highlight
     ------------------------------------------------------------------------ */
  function initMethodsTimeline() {
    var steps = document.querySelectorAll('.og-res-method-step');
    if (!steps.length) return;

    steps.forEach(function (step) {
      step.addEventListener('mouseenter', function () {
        steps.forEach(function (s) {
          s.classList.remove('is-active');
        });
        step.classList.add('is-active');
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Section 6: Illustrative Ocean Data Chart
     ------------------------------------------------------------------------ */
  function initResearchDataChart() {
    var datasets = {
      sst: {
        title: 'Sea Surface Temperature Pattern (Illustrative)',
        summary:
          'Illustrative visualization showing how seasonal and multi-year upper-ocean warming windows are tracked across marine monitoring regions.',
        metric: 'Illustrative Relative Scale',
        points: [36, 44, 52, 60, 71, 79],
      },
      ph: {
        title: 'Ocean Acidity & pH Balance Pattern (Illustrative)',
        summary:
          'Illustrative curve demonstrating how surface carbonate chemistry shifts are monitored alongside atmospheric carbon uptake.',
        metric: 'Illustrative Chemistry Index',
        points: [30, 38, 46, 54, 62, 70],
      },
      bio: {
        title: 'Marine Biodiversity Observation Pattern (Illustrative)',
        summary:
          'Illustrative trend representing species richness observations across protected reef and coastal nursery zones.',
        metric: 'Illustrative Diversity Index',
        points: [42, 47, 53, 61, 68, 76],
      },
      quality: {
        title: 'Water Quality Indicator Pattern (Illustrative)',
        summary:
          'Illustrative profile showing dissolved oxygen and water-clarity observations across nearshore monitoring stations.',
        metric: 'Illustrative Clarity Index',
        points: [48, 52, 57, 63, 69, 75],
      },
      coastal: {
        title: 'Coastal & Habitat Change Pattern (Illustrative)',
        summary:
          'Illustrative curve highlighting how mangrove and estuarine restoration efforts relate to shoreline stability over time.',
        metric: 'Illustrative Habitat Index',
        points: [45, 50, 56, 63, 71, 78],
      },
    };

    var tabs = document.querySelectorAll('.og-res-data-tab');
    var svgEl = document.getElementById('ogResChartSvg');
    var lineEl = document.getElementById('ogResChartLine');
    var areaEl = document.getElementById('ogResChartArea');
    var pointsGroup = document.getElementById('ogResChartPoints');
    var titleEl = document.getElementById('ogResChartTitle');
    var descEl = document.getElementById('ogResChartDesc');
    var metricEl = document.getElementById('ogResChartMetric');

    if (!tabs.length || !svgEl || !lineEl || !areaEl || !pointsGroup) return;

    var xCoords = [64, 196, 328, 460, 592, 720];
    var yMin = 32;
    var yMax = 232;

    function mapY(val) {
      return Math.round(yMax - (val / 100) * (yMax - yMin));
    }

    function buildCurve(coords) {
      var d = 'M ' + coords[0].x + ' ' + coords[0].y;
      for (var i = 1; i < coords.length; i++) {
        var prev = coords[i - 1];
        var curr = coords[i];
        var cx = (prev.x + curr.x) / 2;
        d += ' C ' + cx + ' ' + prev.y + ', ' + cx + ' ' + curr.y + ', ' + curr.x + ' ' + curr.y;
      }
      return d;
    }

    function render(key, animate) {
      var item = datasets[key];
      if (!item) return;

      titleEl.textContent = item.title;
      descEl.textContent = item.summary;
      metricEl.textContent = item.metric;

      var coords = item.points.map(function (val, idx) {
        return { x: xCoords[idx], y: mapY(val) };
      });

      var linePath = buildCurve(coords);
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
        var key = tab.getAttribute('data-indicator');
        tabs.forEach(function (t) {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
        render(key, true);
      });
    });

    var drawn = false;
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && !drawn) {
              drawn = true;
              render('sst', true);
              observer.unobserve(svgEl);
            }
          });
        },
        { threshold: 0.25 }
      );
      observer.observe(svgEl);
    } else {
      render('sst', false);
    }
  }

  /* ------------------------------------------------------------------------
     4. Section 9: Explore More Research Modal (Sample Topic Previews)
     ------------------------------------------------------------------------ */
  function initTopicModal() {
    var topics = {
      'ocean-science': {
        title: 'How Ocean Currents Shape Marine Climates',
        meta: 'Ocean Science & Discoveries · Sample Topic Preview',
        body: 'Surface and deep-water currents redistribute heat across the globe, drive nutrient-rich coastal upwelling, and influence seasonal patterns across marine ecosystems.',
      },
      'ecosystem-studies': {
        title: 'Understanding Coral Reef Biodiversity',
        meta: 'Marine Ecosystem Studies · Sample Topic Preview',
        body: 'Coral reefs provide three-dimensional shelter for countless marine species. Observing water temperature, light availability, and herbivore balance helps clarify reef resilience.',
      },
      'env-observations': {
        title: 'Tracking Coastal Water Quality Signals',
        meta: 'Environmental Research & Observations · Sample Topic Preview',
        body: 'Regular nearshore observations of salinity, dissolved oxygen, pH, and coastal debris reveal how watersheds and human coastal activity interact with marine life.',
      },
    };

    var modalEl = document.getElementById('ogResearchTopicModal');
    if (!modalEl || typeof bootstrap === 'undefined') return;

    var modal = new bootstrap.Modal(modalEl);
    var titleEl = document.getElementById('ogTopicModalTitle');
    var metaEl = document.getElementById('ogTopicModalMeta');
    var bodyEl = document.getElementById('ogTopicModalBody');

    document.querySelectorAll('.js-explore-topic').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = topics[btn.getAttribute('data-topic-id')];
        if (!item) return;
        titleEl.textContent = item.title;
        metaEl.textContent = item.meta;
        bodyEl.textContent = item.body;
        modal.show();
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Ambient Underwater Light Rays & Bubbles
     ------------------------------------------------------------------------ */
  function initResearchAmbient() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    var targets = ['#research-hero', '#research-ecosystems', '#research-cta .og-final-cta-panel'];
    targets.forEach(function (sel) {
      var el = document.querySelector(sel);
      if (!el || el.querySelector('.og-ambient-layer')) return;

      var layer = document.createElement('div');
      layer.className = 'og-ambient-layer';
      layer.setAttribute('aria-hidden', 'true');

      var rays = document.createElement('div');
      rays.className = 'og-ambient-rays';
      layer.appendChild(rays);

      for (var i = 0; i < 5; i++) {
        var bubble = document.createElement('span');
        bubble.className = 'og-ambient-bubble';
        bubble.style.setProperty('--ab-size', (8 + i * 2.4).toFixed(1) + 'px');
        bubble.style.setProperty('--ab-x', (10 + i * 19) + '%');
        bubble.style.setProperty('--ab-dur', (12 + i * 1.8) + 's');
        bubble.style.setProperty('--ab-del', (-i * 2.4) + 's');
        bubble.style.setProperty('--ab-drift', (i % 2 === 0 ? 16 : -16) + 'px');
        bubble.style.setProperty('--ab-op', '0.52');
        layer.appendChild(bubble);
      }

      el.insertBefore(layer, el.firstChild);
    });
  }

  /* ------------------------------------------------------------------------
     6. Section 2: Ocean Science Discovery Lab & 4-Stage Pathway
     ------------------------------------------------------------------------ */
  function initDiscoveryLab() {
    var pathway = document.getElementById('ogLabPathway');
    var stages = document.querySelectorAll('.og-lab-stage');
    var floatLabels = document.querySelectorAll('.og-lab-float-label');
    var markers = document.querySelectorAll('.og-lab-marker');
    var activeFocusEl = document.getElementById('ogLabActiveFocus');
    var labPanel = document.getElementById('ogDiscoveryLab');

    if (!pathway || !stages.length) return;

    var stageOrder = ['observe', 'measure', 'analyze', 'understand'];
    var stageNames = {
      observe: '01 · Observe',
      measure: '02 · Measure',
      analyze: '03 · Analyze',
      understand: '04 · Understand',
    };
    var currentIdx = 0;
    var userInteracting = false;
    var cycleTimer = null;

    function setActiveStage(key) {
      stages.forEach(function (s) {
        s.classList.toggle('is-active', s.getAttribute('data-stage') === key);
      });
      floatLabels.forEach(function (l) {
        l.classList.toggle('is-active', l.getAttribute('data-stage') === key);
      });
      markers.forEach(function (m) {
        m.classList.toggle('is-highlighted', m.getAttribute('data-marker') === key);
      });
      if (activeFocusEl && stageNames[key]) {
        activeFocusEl.textContent = stageNames[key];
      }
      var idx = stageOrder.indexOf(key);
      if (idx !== -1) currentIdx = idx;
    }

    function bindInteractive(el, attr) {
      var key = el.getAttribute(attr);
      el.addEventListener('mouseenter', function () {
        userInteracting = true;
        setActiveStage(key);
      });
      el.addEventListener('mouseleave', function () {
        userInteracting = false;
      });
      el.addEventListener('click', function () {
        setActiveStage(key);
      });
      el.addEventListener('focus', function () {
        setActiveStage(key);
      });
    }

    stages.forEach(function (s) {
      bindInteractive(s, 'data-stage');
    });
    floatLabels.forEach(function (l) {
      bindInteractive(l, 'data-stage');
    });

    function startPulseCycle() {
      if (cycleTimer) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }
      cycleTimer = window.setInterval(function () {
        if (userInteracting) return;
        currentIdx = (currentIdx + 1) % stageOrder.length;
        setActiveStage(stageOrder[currentIdx]);
      }, 2400);
    }

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              pathway.classList.add('is-visible');
              startPulseCycle();
              observer.unobserve(pathway);
            }
          });
        },
        { threshold: 0.2 }
      );
      observer.observe(labPanel || pathway);
    } else {
      pathway.classList.add('is-visible');
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initResearchAmbient();
    initDiscoveryLab();
    initResearchAreas();
    initMethodsTimeline();
    initResearchDataChart();
    initTopicModal();
  });
})();

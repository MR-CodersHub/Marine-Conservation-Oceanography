/**
 * OceanGuard – Marine Research Command Centre (User Dashboard)
 * Centralized Vanilla JS data store with safe localStorage persistence,
 * CRUD operations, SVG charts, sample CSV export, and sidebar navigation.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'og_research_workspace_v1';

  function getDefaultState() {
    return {
      projects: [
        {
          id: 'PRJ-101',
          title: 'Coral Reef Ecosystem Monitoring',
          category: 'Coral Reef Ecology',
          location: 'Gulf of Mannar (Sample)',
          startDate: '2026-01-15',
          endDate: '2026-09-30',
          status: 'Active',
          progress: 64,
          desc: 'Illustrative reef transect and thermal-stress observation track.',
        },
        {
          id: 'PRJ-102',
          title: 'Coastal Water Quality Assessment',
          category: 'Coastal Water Quality',
          location: 'Chennai Coast (Sample)',
          startDate: '2026-02-04',
          endDate: '2026-10-15',
          status: 'Data Collection',
          progress: 48,
          desc: 'Sample coastal turbidity, salinity, and dissolved-oxygen monitoring.',
        },
        {
          id: 'PRJ-103',
          title: 'Marine Biodiversity Observation',
          category: 'Marine Biodiversity',
          location: 'Andaman Sea (Sample)',
          startDate: '2026-03-10',
          endDate: '2026-11-20',
          status: 'Analysis',
          progress: 72,
          desc: 'Illustrative species richness and pelagic indicator documentation.',
        },
        {
          id: 'PRJ-104',
          title: 'Ocean Current and Circulation Study',
          category: 'Physical Oceanography',
          location: 'Bay of Bengal (Sample)',
          startDate: '2026-04-01',
          endDate: '2026-12-10',
          status: 'Planning',
          progress: 25,
          desc: 'Sample surface-current drift and boundary-layer pattern study.',
        },
        {
          id: 'PRJ-105',
          title: 'Marine Pollution Assessment',
          category: 'Marine Pollution',
          location: 'Coromandel Coast (Sample)',
          startDate: '2025-11-12',
          endDate: '2026-06-30',
          status: 'Completed',
          progress: 100,
          desc: 'Illustrative shoreline microplastic and debris accumulation audit.',
        },
        {
          id: 'PRJ-106',
          title: 'Deep-Sea Ecosystem Exploration',
          category: 'Deep-Sea Exploration',
          location: 'Indian Ocean Basin (Sample)',
          startDate: '2026-05-05',
          endDate: '2027-01-30',
          status: 'Active',
          progress: 38,
          desc: 'Sample benthic imaging and deep twilight-zone habitat review.',
        },
      ],
      activities: [
        {
          id: 'ACT-201',
          name: 'Coral Reef Monitoring',
          category: 'Coral Reef Monitoring',
          location: 'Palk Bay (Sample)',
          date: '2026-08-18',
          status: 'Ongoing',
          project: 'PRJ-101',
          img: 'https://images.unsplash.com/photo-1764831007634-772ea781ce50?auto=format&fit=crop&w=800&q=80',
          desc: 'Illustrative photogrammetry and coral-cover observation session.',
        },
        {
          id: 'ACT-202',
          name: 'Mangrove Ecosystem Assessment',
          category: 'Mangrove Ecosystem Assessment',
          location: 'Pichavaram (Sample)',
          date: '2026-07-29',
          status: 'Documented',
          project: 'PRJ-102',
          img: 'https://images.unsplash.com/photo-1717292741426-d050f4f25503?auto=format&fit=crop&w=800&q=80',
          desc: 'Sample shoreline mangrove root-zone biodiversity documentation.',
        },
        {
          id: 'ACT-203',
          name: 'Coastal Cleanup Documentation',
          category: 'Coastal Cleanup Documentation',
          location: 'Marina Coast (Sample)',
          date: '2026-06-14',
          status: 'Completed',
          project: 'PRJ-105',
          img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
          desc: 'Illustrative coastal debris sorting and shoreline audit log.',
        },
      ],
      surveys: [
        {
          id: 'SRV-301',
          name: 'Reef Fish Transect A',
          type: 'Coral Reef Survey',
          location: 'Gulf of Mannar (Sample)',
          date: '2026-08-22',
          project: 'PRJ-101',
          observer: 'Sample Team A',
          status: 'Logged',
          desc: 'Illustrative visual census of reef-associated fish species.',
          summary: 'Sample transect log for demonstration purposes.',
        },
        {
          id: 'SRV-302',
          name: 'Nearshore Salinity Profile',
          type: 'Coastal Water Quality Survey',
          location: 'Chennai Coast (Sample)',
          date: '2026-09-02',
          project: 'PRJ-102',
          observer: 'Sample Team B',
          status: 'Pending Review',
          desc: 'Illustrative surface-to-midwater salinity and pH sampling.',
          summary: 'Awaiting demonstration review.',
        },
        {
          id: 'SRV-303',
          name: 'Estuarine Plastics Audit',
          type: 'Marine Pollution Survey',
          location: 'Adyar Estuary (Sample)',
          date: '2026-07-11',
          project: 'PRJ-105',
          observer: 'Sample Team C',
          status: 'Verified',
          desc: 'Illustrative shoreline litter categorization record.',
          summary: 'Completed sample demonstration record.',
        },
      ],
      datasets: [
        {
          id: 'DS-401',
          name: 'Surface Thermal Index (Sample)',
          category: 'Sea Surface Temperature',
          period: 'Jan–Jun 2026',
          region: 'Bay of Bengal (Sample)',
          format: 'CSV',
          updated: '2026-09-01',
          status: 'Sample Dataset',
          isLocalUpload: false,
        },
        {
          id: 'DS-402',
          name: 'Coastal Salinity & pH Series (Sample)',
          category: 'Ocean Acidity',
          period: 'Jan–Jun 2026',
          region: 'Coromandel Shelf (Sample)',
          format: 'CSV',
          updated: '2026-08-25',
          status: 'Sample Dataset',
          isLocalUpload: false,
        },
        {
          id: 'DS-403',
          name: 'Reef Biodiversity Checklist (Sample)',
          category: 'Marine Biodiversity',
          period: 'Q1–Q2 2026',
          region: 'Gulf of Mannar (Sample)',
          format: 'JSON',
          updated: '2026-08-12',
          status: 'Sample Dataset',
          isLocalUpload: false,
        },
        {
          id: 'DS-404',
          name: 'Dissolved Oxygen Coastal Log (Sample)',
          category: 'Dissolved Oxygen',
          period: 'Q2 2026',
          region: 'Chennai Coast (Sample)',
          format: 'CSV',
          updated: '2026-08-05',
          status: 'Sample Dataset',
          isLocalUpload: false,
        },
      ],
      logs: [
        {
          id: 'LOG-1',
          icon: 'bi-folder2-open',
          action: 'Sample workspace initialized with demonstration research projects',
          record: 'PRJ-101 – PRJ-106',
          time: 'Sample Entry',
          status: 'Demo Ready',
        },
        {
          id: 'LOG-2',
          icon: 'bi-clipboard-data',
          action: 'Sample marine survey logs loaded for exploration',
          record: 'SRV-301 – SRV-303',
          time: 'Sample Entry',
          status: 'Logged',
        },
      ],
    };
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.projects)) return parsed;
      }
    } catch (e) {}
    var def = getDefaultState();
    saveState(def);
    return def;
  }

  function saveState(next) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {}
  }

  var state = loadState();
  var modalEl = document.getElementById('ogDashModal');
  var modal = modalEl && typeof bootstrap !== 'undefined' ? new bootstrap.Modal(modalEl) : null;
  var modalTitle = document.getElementById('ogDashModalTitle');
  var modalBody = document.getElementById('ogDashModalBody');

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function addLog(icon, action, record, status) {
    var now = new Date();
    var timeStr = now.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ' · ' +
      now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
    state.logs.unshift({
      id: 'LOG-' + Date.now(),
      icon: icon,
      action: action,
      record: record,
      time: timeStr,
      status: status,
    });
    if (state.logs.length > 12) state.logs.length = 12;
  }

  /* ------------------------------------------------------------------------
     1. Date & Overview Metrics
     ------------------------------------------------------------------------ */
  function initDateDisplay() {
    var now = new Date();
    var formatted = now.toLocaleDateString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    var datePill = document.getElementById('ogDashDatePill');
    var topDate = document.getElementById('ogDashTopDate');
    var monthYear = document.getElementById('ogDashMonthYear');
    if (datePill) datePill.textContent = formatted;
    if (topDate) topDate.textContent = formatted;
    if (monthYear) {
      monthYear.textContent = now.toLocaleDateString(undefined, { month: 'short', year: 'numeric' }).toUpperCase();
    }
  }

  function initHeaderControls() {
    var themeBtn = document.getElementById('ogDashThemeToggle');
    if (themeBtn) {
      function syncThemeIcon() {
        var isLight = (document.documentElement.getAttribute('data-theme') || 'dark') === 'light';
        var icon = themeBtn.querySelector('i');
        if (icon) icon.className = isLight ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
      }
      syncThemeIcon();
      themeBtn.addEventListener('click', function () {
        var current = document.documentElement.getAttribute('data-theme') || 'dark';
        var next = current === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        try {
          localStorage.setItem('theme', next);
        } catch (e) {}
        syncThemeIcon();
      });
    }

    var logoutBtn = document.getElementById('ogDashLogoutBtn');
    var logoutModalEl = document.getElementById('ogLogoutModal');
    if (logoutBtn && logoutModalEl && typeof bootstrap !== 'undefined') {
      var logoutModal = new bootstrap.Modal(logoutModalEl);
      logoutBtn.addEventListener('click', function () {
        logoutModal.show();
      });
    }
  }

  function updateMetrics() {
    var pendingCount =
      state.projects.filter(function (p) { return p.status === 'Planning'; }).length +
      state.surveys.filter(function (s) { return s.status === 'Pending Review'; }).length;

    var values = {
      projects: state.projects.length,
      observations: 6, // 6 oceanographic parameter series tracked
      activities: state.activities.length,
      surveys: state.surveys.length,
      datasets: state.datasets.length,
      pending: pendingCount,
    };

    document.querySelectorAll('.og-dash-metric-val').forEach(function (el) {
      var key = el.getAttribute('data-metric');
      el.textContent = String(values[key] != null ? values[key] : 0);
    });
  }

  /* ------------------------------------------------------------------------
     2. Research Projects CRUD
     ------------------------------------------------------------------------ */
  function renderProjects() {
    var grid = document.getElementById('ogProjectsGrid');
    if (!grid) return;
    var q = (document.getElementById('ogProjectSearch').value || '').toLowerCase().trim();
    var cat = document.getElementById('ogProjectCatFilter').value;
    var status = document.getElementById('ogProjectStatusFilter').value;
    var sort = document.getElementById('ogProjectSort').value;

    var list = state.projects.filter(function (p) {
      var matchQ =
        !q ||
        p.title.toLowerCase().indexOf(q) !== -1 ||
        p.id.toLowerCase().indexOf(q) !== -1 ||
        p.location.toLowerCase().indexOf(q) !== -1;
      var matchCat = cat === 'all' || p.category === cat;
      var matchStatus = status === 'all' || p.status === status;
      return matchQ && matchCat && matchStatus;
    });

    list.sort(function (a, b) {
      if (sort === 'title') return a.title.localeCompare(b.title);
      if (sort === 'oldest') return a.startDate.localeCompare(b.startDate);
      return b.startDate.localeCompare(a.startDate);
    });

    if (!list.length) {
      grid.innerHTML = '<p class="text-white-50 mb-0">No matching demonstration research projects found.</p>';
      return;
    }

    grid.innerHTML = list
      .map(function (p) {
        return (
          '<article class="og-dash-record-card">' +
          '<div class="og-dash-record-top">' +
          '<span class="og-dash-id-badge">' + esc(p.id) + '</span>' +
          '<span class="og-dash-status-tag">' + esc(p.status) + '</span>' +
          '</div>' +
          '<h3>' + esc(p.title) + '</h3>' +
          '<div class="og-dash-record-meta">' + esc(p.category) + ' · ' + esc(p.location) + '<br/>' +
          esc(p.startDate) + ' → ' + esc(p.endDate) + '</div>' +
          '<p class="og-dash-record-desc">' + esc(p.desc) + '</p>' +
          '<div class="og-dash-progress-track" title="Sample Progress: ' + Number(p.progress || 0) + '%">' +
          '<div class="og-dash-progress-bar" style="width:' + Math.min(100, Math.max(0, Number(p.progress || 0))) + '%;"></div>' +
          '</div>' +
          '<div class="og-dash-card-actions">' +
          '<button type="button" class="og-dash-mini-btn js-prj-view" data-id="' + esc(p.id) + '">View Details</button>' +
          '<button type="button" class="og-dash-mini-btn js-prj-edit" data-id="' + esc(p.id) + '">Edit</button>' +
          '<button type="button" class="og-dash-mini-btn og-dash-mini-btn--danger js-prj-del" data-id="' + esc(p.id) + '">Delete</button>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function openProjectForm(existing) {
    if (!modal || !modalBody) return;
    var isEdit = Boolean(existing);
    modalTitle.textContent = isEdit ? 'Edit Research Project (Demo)' : 'Add New Research Project (Demo)';
    var p = existing || {
      id: 'PRJ-' + Math.floor(200 + Math.random() * 799),
      title: '',
      category: 'Coral Reef Ecology',
      location: '',
      startDate: '2026-09-01',
      endDate: '2027-03-01',
      status: 'Planning',
      progress: 15,
      desc: '',
    };

    modalBody.innerHTML =
      '<form id="ogPrjModalForm" class="row g-3">' +
      '<div class="col-md-4"><label class="form-label small">Project ID *</label><input class="og-dash-input" name="id" required value="' + esc(p.id) + '"' + (isEdit ? ' readonly' : '') + '/></div>' +
      '<div class="col-md-8"><label class="form-label small">Project Title *</label><input class="og-dash-input" name="title" required value="' + esc(p.title) + '"/></div>' +
      '<div class="col-md-6"><label class="form-label small">Research Category *</label><select class="og-dash-input" name="category">' +
      ['Coral Reef Ecology', 'Coastal Water Quality', 'Marine Biodiversity', 'Physical Oceanography', 'Marine Pollution', 'Deep-Sea Exploration']
        .map(function (c) { return '<option' + (p.category === c ? ' selected' : '') + '>' + c + '</option>'; }).join('') +
      '</select></div>' +
      '<div class="col-md-6"><label class="form-label small">Study Location *</label><input class="og-dash-input" name="location" required value="' + esc(p.location) + '"/></div>' +
      '<div class="col-md-4"><label class="form-label small">Start Date *</label><input type="date" class="og-dash-input" name="startDate" required value="' + esc(p.startDate) + '"/></div>' +
      '<div class="col-md-4"><label class="form-label small">Completion Date *</label><input type="date" class="og-dash-input" name="endDate" required value="' + esc(p.endDate) + '"/></div>' +
      '<div class="col-md-4"><label class="form-label small">Status *</label><select class="og-dash-input" name="status">' +
      ['Planning', 'Active', 'Data Collection', 'Analysis', 'Completed']
        .map(function (s) { return '<option' + (p.status === s ? ' selected' : '') + '>' + s + '</option>'; }).join('') +
      '</select></div>' +
      '<div class="col-12"><label class="form-label small">Project Description *</label><textarea rows="3" class="og-dash-input" name="desc" required>' + esc(p.desc) + '</textarea></div>' +
      '<div class="col-12 text-end"><button type="submit" class="og-btn og-btn--white">' + (isEdit ? 'Save Changes' : 'Add Project') + '</button></div>' +
      '</form>';

    modal.show();
    document.getElementById('ogPrjModalForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(e.target);
      var next = {
        id: String(fd.get('id')).trim(),
        title: String(fd.get('title')).trim(),
        category: String(fd.get('category')),
        location: String(fd.get('location')).trim(),
        startDate: String(fd.get('startDate')),
        endDate: String(fd.get('endDate')),
        status: String(fd.get('status')),
        progress: fd.get('status') === 'Completed' ? 100 : isEdit ? p.progress : 20,
        desc: String(fd.get('desc')).trim(),
      };
      if (isEdit) {
        var idx = state.projects.findIndex(function (x) { return x.id === p.id; });
        if (idx !== -1) state.projects[idx] = next;
        addLog('bi-pencil-square', 'Research project updated', next.id + ' · ' + next.title, next.status);
      } else {
        state.projects.unshift(next);
        addLog('bi-folder-plus', 'New research project created', next.id + ' · ' + next.title, next.status);
      }
      saveState(state);
      refreshAll();
      modal.hide();
    });
  }

  /* ------------------------------------------------------------------------
     3. Oceanographic Observations Interactive SVG Chart
     ------------------------------------------------------------------------ */
  function initObservationsChart() {
    var params = {
      sst: {
        title: 'Sea Surface Temperature (Illustrative Sample)',
        desc: 'Sample seasonal surface temperature pattern for demonstration visualization.',
        unit: '°C (Sample)',
        vals6: [27.4, 28.1, 28.9, 29.4, 28.7, 28.2],
        vals12: [26.8, 27.1, 27.6, 28.2, 28.8, 29.4, 29.1, 28.7, 28.4, 27.9, 27.3, 27.0],
      },
      salinity: {
        title: 'Ocean Salinity (Illustrative Sample)',
        desc: 'Sample coastal-to-shelf salinity profile in Practical Salinity Units.',
        unit: 'PSU (Sample)',
        vals6: [33.8, 34.1, 34.4, 34.2, 33.9, 34.0],
        vals12: [33.6, 33.8, 34.0, 34.2, 34.5, 34.3, 34.0, 33.7, 33.5, 33.8, 34.1, 34.2],
      },
      oxygen: {
        title: 'Dissolved Oxygen (Illustrative Sample)',
        desc: 'Sample upper-layer dissolved oxygen observation series.',
        unit: 'mg/L (Sample)',
        vals6: [6.4, 6.2, 6.0, 5.9, 6.1, 6.3],
        vals12: [6.6, 6.5, 6.3, 6.1, 5.9, 5.8, 6.0, 6.1, 6.2, 6.4, 6.5, 6.6],
      },
      ph: {
        title: 'Ocean pH (Illustrative Sample)',
        desc: 'Sample surface seawater pH balance series for educational display.',
        unit: 'pH (Sample)',
        vals6: [8.08, 8.07, 8.06, 8.05, 8.06, 8.07],
        vals12: [8.09, 8.08, 8.08, 8.07, 8.06, 8.05, 8.05, 8.06, 8.07, 8.07, 8.08, 8.08],
      },
      depth: {
        title: 'Water Depth Profile (Illustrative Sample)',
        desc: 'Sample transect depth readings across coastal shelf stations.',
        unit: 'm (Sample)',
        vals6: [18, 26, 42, 55, 38, 24],
        vals12: [14, 19, 25, 32, 44, 58, 52, 40, 31, 24, 20, 16],
      },
      current: {
        title: 'Current Velocity (Illustrative Sample)',
        desc: 'Sample surface boundary current speed series.',
        unit: 'm/s (Sample)',
        vals6: [0.42, 0.55, 0.68, 0.61, 0.49, 0.44],
        vals12: [0.38, 0.42, 0.48, 0.56, 0.65, 0.71, 0.64, 0.54, 0.47, 0.43, 0.40, 0.39],
      },
    };

    var currentParam = 'sst';
    var rangeEl = document.getElementById('ogObsRange');
    var svgEl = document.getElementById('ogObsChartSvg');
    var summaryEl = document.getElementById('ogObsSummaryCards');
    var tooltipEl = document.getElementById('ogObsTooltip');
    var titleEl = document.getElementById('ogObsChartTitle');
    var descEl = document.getElementById('ogObsChartDesc');
    if (!svgEl || !summaryEl) return;

    function drawObs() {
      var p = params[currentParam];
      var vals = rangeEl.value === '12m' ? p.vals12 : p.vals6;
      titleEl.textContent = p.title;
      descEl.textContent = p.desc;

      var min = Math.min.apply(null, vals);
      var max = Math.max.apply(null, vals);
      var avg = (vals.reduce(function (a, b) { return a + b; }, 0) / vals.length).toFixed(2);

      summaryEl.innerHTML =
        '<div class="og-dash-obs-stat"><small>Latest Sample</small><strong>' + vals[vals.length - 1] + ' ' + p.unit + '</strong></div>' +
        '<div class="og-dash-obs-stat"><small>Sample Average</small><strong>' + avg + ' ' + p.unit + '</strong></div>' +
        '<div class="og-dash-obs-stat"><small>Sample Range</small><strong>' + min + ' – ' + max + '</strong></div>';

      var padX = 48;
      var padY = 26;
      var w = 760 - padX * 2;
      var h = 210 - padY;
      var span = max - min || 1;

      var coords = vals.map(function (v, idx) {
        return {
          x: Math.round(padX + (idx / (vals.length - 1)) * w),
          y: Math.round(padY + h - ((v - min) / span) * (h - 24)),
          v: v,
          label: 'P' + (idx + 1),
        };
      });

      var d = coords.map(function (c, i) { return (i === 0 ? 'M ' : 'L ') + c.x + ' ' + c.y; }).join(' ');
      var area = d + ' L ' + coords[coords.length - 1].x + ' ' + (padY + h) + ' L ' + coords[0].x + ' ' + (padY + h) + ' Z';

      svgEl.innerHTML =
        '<defs><linearGradient id="ogObsArea" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#56ccf2" stop-opacity="0.34"/>' +
        '<stop offset="100%" stop-color="#56ccf2" stop-opacity="0.02"/>' +
        '</linearGradient></defs>' +
        '<path d="' + area + '" fill="url(#ogObsArea)"/>' +
        '<path d="' + d + '" fill="none" stroke="#56ccf2" stroke-width="3" stroke-linecap="round"/>' +
        coords.map(function (c) {
          return '<circle class="og-obs-pt" data-val="' + c.v + ' ' + p.unit + '" data-lbl="' + c.label +
            '" cx="' + c.x + '" cy="' + c.y + '" r="6" fill="#04101f" stroke="#56ccf2" stroke-width="3" style="cursor:pointer;"/>';
        }).join('');

      svgEl.querySelectorAll('.og-obs-pt').forEach(function (pt) {
        pt.addEventListener('mouseenter', function () {
          tooltipEl.textContent = pt.getAttribute('data-lbl') + ': ' + pt.getAttribute('data-val');
        });
      });
    }

    document.querySelectorAll('#ogObsParamTabs .og-dash-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('#ogObsParamTabs .og-dash-tab').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        currentParam = btn.getAttribute('data-param');
        drawObs();
      });
    });
    rangeEl.addEventListener('change', drawObs);
    drawObs();
  }

  /* ------------------------------------------------------------------------
     4. Conservation Activities & Survey Records CRUD
     ------------------------------------------------------------------------ */
  function renderActivities() {
    var grid = document.getElementById('ogActivitiesGrid');
    if (!grid) return;
    var q = (document.getElementById('ogActivitySearch').value || '').toLowerCase().trim();
    var cat = document.getElementById('ogActivityCatFilter').value;
    var status = document.getElementById('ogActivityStatusFilter').value;

    var list = state.activities.filter(function (a) {
      var matchQ = !q || a.name.toLowerCase().indexOf(q) !== -1 || a.id.toLowerCase().indexOf(q) !== -1 || a.location.toLowerCase().indexOf(q) !== -1;
      return matchQ && (cat === 'all' || a.category === cat) && (status === 'all' || a.status === status);
    });

    if (!list.length) {
      grid.innerHTML = '<p class="text-white-50 mb-0">No matching demonstration conservation activities.</p>';
      return;
    }

    grid.innerHTML = list
      .map(function (a) {
        return (
          '<article class="og-dash-activity-card">' +
          '<div class="og-dash-activity-media"><img src="' + esc(a.img) + '" alt="' + esc(a.name) + '" loading="lazy"/></div>' +
          '<div class="og-dash-activity-body">' +
          '<div class="og-dash-record-top"><span class="og-dash-id-badge">' + esc(a.id) + '</span><span class="og-dash-status-tag">' + esc(a.status) + '</span></div>' +
          '<h3>' + esc(a.name) + '</h3>' +
          '<div class="og-dash-record-meta">' + esc(a.category) + ' · ' + esc(a.location) + ' · ' + esc(a.date) + '</div>' +
          '<p class="og-dash-record-desc">' + esc(a.desc) + '</p>' +
          '<div class="og-dash-card-actions">' +
          '<button type="button" class="og-dash-mini-btn js-act-edit" data-id="' + esc(a.id) + '">Edit</button>' +
          '<button type="button" class="og-dash-mini-btn og-dash-mini-btn--danger js-act-del" data-id="' + esc(a.id) + '">Delete</button>' +
          '</div></div></article>'
        );
      })
      .join('');
  }

  function openActivityForm(existing) {
    if (!modal || !modalBody) return;
    var isEdit = Boolean(existing);
    var a = existing || {
      id: 'ACT-' + Math.floor(300 + Math.random() * 699),
      name: '',
      category: 'Coral Reef Monitoring',
      location: '',
      date: '2026-09-10',
      status: 'Planned',
      project: 'PRJ-101',
      img: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=800&q=80',
      desc: '',
    };
    modalTitle.textContent = isEdit ? 'Edit Conservation Activity (Demo)' : 'Add Conservation Activity (Demo)';
    modalBody.innerHTML =
      '<form id="ogActModalForm" class="row g-3">' +
      '<div class="col-md-4"><label class="form-label small">Activity ID *</label><input class="og-dash-input" name="id" required value="' + esc(a.id) + '"' + (isEdit ? ' readonly' : '') + '/></div>' +
      '<div class="col-md-8"><label class="form-label small">Activity Name *</label><input class="og-dash-input" name="name" required value="' + esc(a.name) + '"/></div>' +
      '<div class="col-md-6"><label class="form-label small">Category *</label><select class="og-dash-input" name="category">' +
      ['Coral Reef Monitoring', 'Mangrove Ecosystem Assessment', 'Coastal Cleanup Documentation', 'Marine Biodiversity Surveys', 'Habitat Restoration Monitoring', 'Marine Pollution Observation']
        .map(function (c) { return '<option' + (a.category === c ? ' selected' : '') + '>' + c + '</option>'; }).join('') +
      '</select></div>' +
      '<div class="col-md-6"><label class="form-label small">Location *</label><input class="og-dash-input" name="location" required value="' + esc(a.location) + '"/></div>' +
      '<div class="col-md-6"><label class="form-label small">Date *</label><input type="date" class="og-dash-input" name="date" required value="' + esc(a.date) + '"/></div>' +
      '<div class="col-md-6"><label class="form-label small">Status *</label><select class="og-dash-input" name="status">' +
      ['Planned', 'Ongoing', 'Documented', 'Completed'].map(function (s) { return '<option' + (a.status === s ? ' selected' : '') + '>' + s + '</option>'; }).join('') +
      '</select></div>' +
      '<div class="col-12"><label class="form-label small">Description *</label><textarea rows="3" class="og-dash-input" name="desc" required>' + esc(a.desc) + '</textarea></div>' +
      '<div class="col-12 text-end"><button type="submit" class="og-btn og-btn--white">' + (isEdit ? 'Save Changes' : 'Add Activity') + '</button></div>' +
      '</form>';
    modal.show();
    document.getElementById('ogActModalForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(e.target);
      var next = {
        id: String(fd.get('id')).trim(),
        name: String(fd.get('name')).trim(),
        category: String(fd.get('category')),
        location: String(fd.get('location')).trim(),
        date: String(fd.get('date')),
        status: String(fd.get('status')),
        project: a.project,
        img: a.img,
        desc: String(fd.get('desc')).trim(),
      };
      if (isEdit) {
        var idx = state.activities.findIndex(function (x) { return x.id === a.id; });
        if (idx !== -1) state.activities[idx] = next;
        addLog('bi-pencil-square', 'Conservation activity updated', next.id + ' · ' + next.name, next.status);
      } else {
        state.activities.unshift(next);
        addLog('bi-shield-plus', 'Conservation activity documented', next.id + ' · ' + next.name, next.status);
      }
      saveState(state);
      refreshAll();
      modal.hide();
    });
  }

  function renderSurveys() {
    var tbody = document.getElementById('ogSurveysTbody');
    if (!tbody) return;
    var q = (document.getElementById('ogSurveySearch').value || '').toLowerCase().trim();
    var type = document.getElementById('ogSurveyTypeFilter').value;
    var status = document.getElementById('ogSurveyStatusFilter').value;
    var sort = document.getElementById('ogSurveySort').value;

    var list = state.surveys.filter(function (s) {
      var matchQ = !q || s.name.toLowerCase().indexOf(q) !== -1 || s.id.toLowerCase().indexOf(q) !== -1 || s.observer.toLowerCase().indexOf(q) !== -1;
      return matchQ && (type === 'all' || s.type === type) && (status === 'all' || s.status === status);
    });
    list.sort(function (a, b) {
      return sort === 'oldest' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date);
    });

    if (!list.length) {
      tbody.innerHTML = '<tr><td colspan="9" class="text-center text-white-50">No matching survey records.</td></tr>';
      return;
    }

    tbody.innerHTML = list
      .map(function (s) {
        return (
          '<tr>' +
          '<td><span class="og-dash-id-badge">' + esc(s.id) + '</span></td>' +
          '<td><strong>' + esc(s.name) + '</strong></td>' +
          '<td>' + esc(s.type) + '</td>' +
          '<td>' + esc(s.location) + '</td>' +
          '<td>' + esc(s.date) + '</td>' +
          '<td>' + esc(s.project) + '</td>' +
          '<td>' + esc(s.observer) + '</td>' +
          '<td><span class="og-dash-status-tag">' + esc(s.status) + '</span></td>' +
          '<td><div class="d-flex gap-1">' +
          '<button type="button" class="og-dash-mini-btn js-srv-view" data-id="' + esc(s.id) + '">View</button>' +
          '<button type="button" class="og-dash-mini-btn js-srv-edit" data-id="' + esc(s.id) + '">Edit</button>' +
          '<button type="button" class="og-dash-mini-btn og-dash-mini-btn--danger js-srv-del" data-id="' + esc(s.id) + '">Delete</button>' +
          '</div></td>' +
          '</tr>'
        );
      })
      .join('');
  }

  function openSurveyForm(existing) {
    if (!modal || !modalBody) return;
    var isEdit = Boolean(existing);
    var s = existing || {
      id: 'SRV-' + Math.floor(400 + Math.random() * 599),
      name: '',
      type: 'Marine Biodiversity Survey',
      location: '',
      date: '2026-09-12',
      project: 'PRJ-101',
      observer: '',
      status: 'Pending Review',
      desc: '',
      summary: '',
    };
    modalTitle.textContent = isEdit ? 'Edit Survey Record (Demo)' : 'Add Survey Record (Demo)';
    modalBody.innerHTML =
      '<form id="ogSrvModalForm" class="row g-3">' +
      '<div class="col-md-4"><label class="form-label small">Survey ID *</label><input class="og-dash-input" name="id" required value="' + esc(s.id) + '"' + (isEdit ? ' readonly' : '') + '/></div>' +
      '<div class="col-md-8"><label class="form-label small">Survey Name *</label><input class="og-dash-input" name="name" required value="' + esc(s.name) + '"/></div>' +
      '<div class="col-md-6"><label class="form-label small">Survey Type *</label><select class="og-dash-input" name="type">' +
      ['Marine Biodiversity Survey', 'Coral Reef Survey', 'Coastal Water Quality Survey', 'Marine Pollution Survey', 'Habitat Assessment', 'Oceanographic Field Survey']
        .map(function (t) { return '<option' + (s.type === t ? ' selected' : '') + '>' + t + '</option>'; }).join('') +
      '</select></div>' +
      '<div class="col-md-6"><label class="form-label small">Study Location *</label><input class="og-dash-input" name="location" required value="' + esc(s.location) + '"/></div>' +
      '<div class="col-md-4"><label class="form-label small">Survey Date *</label><input type="date" class="og-dash-input" name="date" required value="' + esc(s.date) + '"/></div>' +
      '<div class="col-md-4"><label class="form-label small">Associated Project</label><input class="og-dash-input" name="project" value="' + esc(s.project) + '"/></div>' +
      '<div class="col-md-4"><label class="form-label small">Observer Name *</label><input class="og-dash-input" name="observer" required value="' + esc(s.observer) + '"/></div>' +
      '<div class="col-md-6"><label class="form-label small">Status *</label><select class="og-dash-input" name="status">' +
      ['Pending Review', 'Logged', 'Verified'].map(function (st) { return '<option' + (s.status === st ? ' selected' : '') + '>' + st + '</option>'; }).join('') +
      '</select></div>' +
      '<div class="col-12"><label class="form-label small">Observation Summary *</label><textarea rows="2" class="og-dash-input" name="summary" required>' + esc(s.summary) + '</textarea></div>' +
      '<div class="col-12 text-end"><button type="submit" class="og-btn og-btn--white">' + (isEdit ? 'Save Survey' : 'Add Survey') + '</button></div>' +
      '</form>';
    modal.show();
    document.getElementById('ogSrvModalForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(e.target);
      var next = {
        id: String(fd.get('id')).trim(),
        name: String(fd.get('name')).trim(),
        type: String(fd.get('type')),
        location: String(fd.get('location')).trim(),
        date: String(fd.get('date')),
        project: String(fd.get('project')).trim() || '—',
        observer: String(fd.get('observer')).trim(),
        status: String(fd.get('status')),
        desc: s.desc || 'Demonstration survey entry.',
        summary: String(fd.get('summary')).trim(),
      };
      if (isEdit) {
        var idx = state.surveys.findIndex(function (x) { return x.id === s.id; });
        if (idx !== -1) state.surveys[idx] = next;
        addLog('bi-pencil-square', 'Marine survey record updated', next.id + ' · ' + next.name, next.status);
      } else {
        state.surveys.unshift(next);
        addLog('bi-clipboard-plus', 'Marine survey record added', next.id + ' · ' + next.name, next.status);
      }
      saveState(state);
      refreshAll();
      modal.hide();
    });
  }

  /* ------------------------------------------------------------------------
     5. Environmental Datasets & Local Upload Preview
     ------------------------------------------------------------------------ */
  function renderDatasets() {
    var grid = document.getElementById('ogDatasetsGrid');
    if (!grid) return;
    var q = (document.getElementById('ogDatasetSearch').value || '').toLowerCase().trim();
    var cat = document.getElementById('ogDatasetCatFilter').value;

    var list = state.datasets.filter(function (d) {
      var matchQ = !q || d.name.toLowerCase().indexOf(q) !== -1 || d.id.toLowerCase().indexOf(q) !== -1 || d.region.toLowerCase().indexOf(q) !== -1;
      return matchQ && (cat === 'all' || d.category === cat);
    });

    grid.innerHTML = list
      .map(function (d) {
        return (
          '<article class="og-dash-record-card">' +
          '<div class="og-dash-record-top"><span class="og-dash-id-badge">' + esc(d.id) + ' · ' + esc(d.format) + '</span>' +
          '<span class="og-dash-status-tag">' + esc(d.status) + '</span></div>' +
          '<h3>' + esc(d.name) + '</h3>' +
          '<div class="og-dash-record-meta">' + esc(d.category) + ' · ' + esc(d.region) + '<br/>Period: ' + esc(d.period) + ' · Updated: ' + esc(d.updated) + '</div>' +
          '<div class="og-dash-card-actions">' +
          '<button type="button" class="og-dash-mini-btn js-ds-view" data-id="' + esc(d.id) + '">View Details</button>' +
          '<button type="button" class="og-dash-mini-btn js-ds-csv" data-id="' + esc(d.id) + '">Download Sample CSV</button>' +
          '</div></article>'
        );
      })
      .join('');
  }

  function initDatasetUpload() {
    var dropZone = document.getElementById('ogUploadDropZone');
    var fileInput = document.getElementById('ogDatasetFileInput');
    var browseBtn = document.getElementById('ogDatasetBrowseBtn');
    var statusEl = document.getElementById('ogUploadStatus');
    if (!dropZone || !fileInput) return;

    function handleFile(file) {
      if (!file) return;
      var ext = (file.name.split('.').pop() || '').toLowerCase();
      if (['csv', 'json', 'geojson'].indexOf(ext) === -1) {
        statusEl.textContent = 'Unsupported file type. Please select a .csv, .json, or .geojson file.';
        return;
      }
      var newDs = {
        id: 'DS-' + Math.floor(500 + Math.random() * 499),
        name: file.name + ' (Local Preview)',
        category: 'Coastal Water Quality',
        period: 'Local File',
        region: 'Browser Session',
        format: ext.toUpperCase(),
        updated: new Date().toISOString().slice(0, 10),
        status: 'Local Demo File',
        isLocalUpload: true,
      };
      state.datasets.unshift(newDs);
      addLog('bi-cloud-upload', 'Environmental dataset queued locally (demo)', file.name, 'Local Preview');
      saveState(state);
      refreshAll();
      statusEl.textContent = 'Validated "' + file.name + '" (' + Math.max(1, Math.round(file.size / 1024)) + ' KB) and added to local demonstration records.';
    }

    browseBtn.addEventListener('click', function () { fileInput.click(); });
    fileInput.addEventListener('change', function () {
      if (fileInput.files && fileInput.files[0]) handleFile(fileInput.files[0]);
    });
    dropZone.addEventListener('dragover', function (e) {
      e.preventDefault();
      dropZone.classList.add('is-dragover');
    });
    dropZone.addEventListener('dragleave', function () { dropZone.classList.remove('is-dragover'); });
    dropZone.addEventListener('drop', function (e) {
      e.preventDefault();
      dropZone.classList.remove('is-dragover');
      if (e.dataTransfer && e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
    });
  }

  /* ------------------------------------------------------------------------
     6. Live Research Analytics Charts (Reflect Current Workspace Records)
     ------------------------------------------------------------------------ */
  function renderBarGroup(elId, items, key) {
    var el = document.getElementById(elId);
    if (!el) return;
    var counts = {};
    items.forEach(function (it) {
      var k = it[key] || 'Other';
      counts[k] = (counts[k] || 0) + 1;
    });
    var keys = Object.keys(counts);
    var max = Math.max(1, Math.max.apply(null, keys.map(function (k) { return counts[k]; })));
    el.innerHTML = keys
      .map(function (k) {
        var pct = Math.round((counts[k] / max) * 100);
        return (
          '<div class="og-dash-bar-row">' +
          '<span class="text-truncate" title="' + esc(k) + '">' + esc(k) + '</span>' +
          '<div class="og-dash-bar-track"><div class="og-dash-bar-fill" style="width:' + pct + '%;"></div></div>' +
          '<strong>' + counts[k] + '</strong>' +
          '</div>'
        );
      })
      .join('');
  }

  function renderAnalytics() {
    renderBarGroup('ogChartProjectsCat', state.projects, 'category');
    renderBarGroup('ogChartSurveyType', state.surveys, 'type');
    renderBarGroup('ogChartDatasetDist', state.datasets, 'category');

    // Observations mini line chart
    var obsSvg = document.getElementById('ogChartObsTrend');
    if (obsSvg) {
      obsSvg.innerHTML =
        '<polyline fill="none" stroke="#56ccf2" stroke-width="3" points="20,130 90,108 160,92 230,74 300,56 360,42"/>' +
        '<circle cx="20" cy="130" r="4" fill="#56ccf2"/><circle cx="160" cy="92" r="4" fill="#56ccf2"/><circle cx="360" cy="42" r="4" fill="#56ccf2"/>' +
        '<text x="20" y="158" fill="#8bbcd6" font-size="11">Sample 6-Month Observation Index</text>';
    }

    // Conservation Activities Doughnut
    var doughEl = document.getElementById('ogChartActStatus');
    if (doughEl) {
      var counts = {};
      state.activities.forEach(function (a) { counts[a.status] = (counts[a.status] || 0) + 1; });
      var total = Math.max(1, state.activities.length);
      var palette = ['#56ccf2', '#155c99', '#a5e8fc', '#0d4377'];
      var offset = 0;
      var circ = 2 * Math.PI * 44;
      var keys = Object.keys(counts);

      var segs = keys.map(function (k, idx) {
        var len = (counts[k] / total) * circ;
        var svgSeg = '<circle cx="60" cy="60" r="44" fill="none" stroke="' + palette[idx % palette.length] +
          '" stroke-width="14" stroke-dasharray="' + len.toFixed(1) + ' ' + circ.toFixed(1) +
          '" stroke-dashoffset="' + (-offset).toFixed(1) + '"/>';
        offset += len;
        return svgSeg;
      }).join('');

      var legend = keys.map(function (k, idx) {
        return '<div class="og-dash-legend-item"><span class="og-dash-legend-swatch" style="background:' +
          palette[idx % palette.length] + ';"></span><span>' + esc(k) + ' (' + counts[k] + ')</span></div>';
      }).join('');

      doughEl.innerHTML =
        '<svg width="120" height="120" viewBox="0 0 120 120" style="transform:rotate(-90deg)">' + segs + '</svg>' +
        '<div class="og-dash-legend-list">' + legend + '</div>';
    }
  }

  function renderActivityLog() {
    var el = document.getElementById('ogActivityTimeline');
    if (!el) return;
    el.innerHTML = state.logs
      .map(function (l) {
        return (
          '<div class="og-dash-timeline-item">' +
          '<div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-1">' +
          '<strong><i class="bi ' + esc(l.icon) + ' text-info me-2" aria-hidden="true"></i>' + esc(l.action) + '</strong>' +
          '<span class="og-dash-status-tag">' + esc(l.status) + '</span>' +
          '</div>' +
          '<div class="small text-white-50">' + esc(l.record) + ' · ' + esc(l.time) + '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  function refreshAll() {
    updateMetrics();
    renderProjects();
    renderActivities();
    renderSurveys();
    renderDatasets();
    renderAnalytics();
    renderActivityLog();
  }

  /* ------------------------------------------------------------------------
     7. Event Delegation, Sidebar & Quick Actions
     ------------------------------------------------------------------------ */
  function initInteractions() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('button');
      if (!btn) return;
      var id = btn.getAttribute('data-id');

      if (btn.id === 'ogAddProjectBtn') return openProjectForm(null);
      if (btn.id === 'ogAddActivityBtn') return openActivityForm(null);
      if (btn.id === 'ogAddSurveyBtn') return openSurveyForm(null);

      if (btn.classList.contains('js-prj-edit')) {
        return openProjectForm(state.projects.find(function (x) { return x.id === id; }));
      }
      if (btn.classList.contains('js-prj-view')) {
        var prj = state.projects.find(function (x) { return x.id === id; });
        if (!prj || !modal) return;
        modalTitle.textContent = prj.id + ' · ' + prj.title;
        modalBody.innerHTML = '<p><strong>Category:</strong> ' + esc(prj.category) + '</p><p><strong>Location:</strong> ' +
          esc(prj.location) + '</p><p><strong>Status:</strong> ' + esc(prj.status) + '</p><p>' + esc(prj.desc) + '</p>';
        return modal.show();
      }
      if (btn.classList.contains('js-prj-del')) {
        if (!window.confirm('Delete demonstration project ' + id + '?')) return;
        state.projects = state.projects.filter(function (x) { return x.id !== id; });
        addLog('bi-trash', 'Demonstration project removed', id, 'Removed');
        saveState(state);
        return refreshAll();
      }

      if (btn.classList.contains('js-act-edit')) {
        return openActivityForm(state.activities.find(function (x) { return x.id === id; }));
      }
      if (btn.classList.contains('js-act-del')) {
        if (!window.confirm('Delete demonstration activity ' + id + '?')) return;
        state.activities = state.activities.filter(function (x) { return x.id !== id; });
        addLog('bi-trash', 'Demonstration activity removed', id, 'Removed');
        saveState(state);
        return refreshAll();
      }

      if (btn.classList.contains('js-srv-view')) {
        var srv = state.surveys.find(function (x) { return x.id === id; });
        if (!srv || !modal) return;
        modalTitle.textContent = srv.id + ' · ' + srv.name;
        modalBody.innerHTML = '<p><strong>Type:</strong> ' + esc(srv.type) + '</p><p><strong>Observer:</strong> ' +
          esc(srv.observer) + '</p><p><strong>Summary:</strong> ' + esc(srv.summary) + '</p>';
        return modal.show();
      }
      if (btn.classList.contains('js-srv-edit')) {
        return openSurveyForm(state.surveys.find(function (x) { return x.id === id; }));
      }
      if (btn.classList.contains('js-srv-del')) {
        if (!window.confirm('Delete demonstration survey ' + id + '?')) return;
        state.surveys = state.surveys.filter(function (x) { return x.id !== id; });
        addLog('bi-trash', 'Demonstration survey removed', id, 'Removed');
        saveState(state);
        return refreshAll();
      }

      if (btn.classList.contains('js-ds-view')) {
        var ds = state.datasets.find(function (x) { return x.id === id; });
        if (!ds || !modal) return;
        modalTitle.textContent = ds.id + ' · ' + ds.name;
        modalBody.innerHTML = '<p><strong>Category:</strong> ' + esc(ds.category) + '</p><p><strong>Region:</strong> ' +
          esc(ds.region) + '</p><p><strong>Status:</strong> ' + esc(ds.status) + '</p>';
        return modal.show();
      }
      if (btn.classList.contains('js-ds-csv')) {
        var dItem = state.datasets.find(function (x) { return x.id === id; });
        if (!dItem) return;
        var csv = 'id,name,category,region,period,note\n' +
          [dItem.id, '"' + dItem.name + '"', dItem.category, '"' + dItem.region + '"', dItem.period, 'Illustrative Sample Data'].join(',');
        var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = dItem.id.toLowerCase() + '-sample.csv';
        a.click();
        return;
      }

      if (btn.classList.contains('js-quick-action')) {
        var act = btn.getAttribute('data-action');
        if (act === 'new-project') return openProjectForm(null);
        if (act === 'new-activity') return openActivityForm(null);
        if (act === 'new-survey') return openSurveyForm(null);
        if (act === 'goto-obs') return document.getElementById('dash-observations').scrollIntoView({ behavior: 'smooth' });
        if (act === 'upload-dataset') return document.getElementById('ogUploadDropZone').scrollIntoView({ behavior: 'smooth' });
        if (act === 'goto-analytics') return document.getElementById('dash-analytics').scrollIntoView({ behavior: 'smooth' });
      }
    });

    ['ogProjectSearch', 'ogProjectCatFilter', 'ogProjectStatusFilter', 'ogProjectSort'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('input', renderProjects);
    });
    ['ogActivitySearch', 'ogActivityCatFilter', 'ogActivityStatusFilter'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('input', renderActivities);
    });
    ['ogSurveySearch', 'ogSurveyTypeFilter', 'ogSurveyStatusFilter', 'ogSurveySort'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('input', renderSurveys);
    });
    ['ogDatasetSearch', 'ogDatasetCatFilter'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('input', renderDatasets);
    });

    var resetBtn = document.getElementById('ogResetDemoBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (!window.confirm('Reset workspace to initial sample demonstration records?')) return;
        state = getDefaultState();
        saveState(state);
        refreshAll();
      });
    }
  }

  function initSidebar() {
    var layout = document.getElementById('ogDashLayout');
    var sidebar = document.getElementById('ogDashSidebar');
    var collapseBtn = document.getElementById('ogSidebarCollapse');
    var mobileOpen = document.getElementById('ogDashMobileOpen');
    var mobileClose = document.getElementById('ogDashMobileClose');
    var backdrop = document.getElementById('ogDashBackdrop');
    var navLinks = document.querySelectorAll('.og-dash-nav-link');

    if (collapseBtn && layout) {
      collapseBtn.addEventListener('click', function () {
        layout.classList.toggle('is-collapsed');
      });
    }

    function setMobile(open) {
      if (!sidebar || !backdrop) return;
      sidebar.classList.toggle('is-mobile-open', open);
      backdrop.classList.toggle('is-open', open);
      if (mobileOpen) mobileOpen.setAttribute('aria-expanded', String(open));
    }

    if (mobileOpen) mobileOpen.addEventListener('click', function () { setMobile(true); });
    if (mobileClose) mobileClose.addEventListener('click', function () { setMobile(false); });
    if (backdrop) backdrop.addEventListener('click', function () { setMobile(false); });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.forEach(function (l) { l.classList.remove('is-active'); });
        link.classList.add('is-active');
        setMobile(false);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initDateDisplay();
    initHeaderControls();
    initSidebar();
    initObservationsChart();
    initDatasetUpload();
    initInteractions();
    refreshAll();
  });
})();

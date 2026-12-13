/**
 * OceanGuard – Blue Planet Page Interactivity (5 Sections)
 * Handles Section 1 (Video Hero 3D Parallax & Particles),
 * Section 3 (Native WebGL 3D Living Ocean Globe, Current Pathways & Ecosystem Markers),
 * Section 4 (Life Beneath the Blue Species Modal), and Ambient Underwater Effects.
 */
(function () {
  'use strict';

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isFinePointer =
    window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     0. Section 1: 5D Shark Cinematic Entrance
     ------------------------------------------------------------------------ */
  function initSharkHeader() {
    var section = document.getElementById('bp-page-header');
    var canvas = document.getElementById('ogSharkCanvas');
    if (!section || !canvas || !canvas.getContext || prefersReducedMotion) return;

    var ctx = canvas.getContext('2d');
    var width = 0;
    var height = 0;
    var dpr = 1;
    var isVisible = true;
    var rafId = null;

    var camX = 0;
    var camY = 0;
    var targetCamX = 0;
    var targetCamY = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = section.clientWidth;
      height = section.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    // Preload all 3 consistent shark views
    var sharkImgs = {
      side: new Image(),
      turn: new Image(),
      front: new Image(),
    };
    var loadedCount = 0;
    function onImgLoad() {
      loadedCount++;
    }
    sharkImgs.side.onload = onImgLoad;
    sharkImgs.turn.onload = onImgLoad;
    sharkImgs.front.onload = onImgLoad;
    sharkImgs.side.src = 'components/shark-side-34.png';
    sharkImgs.turn.src = 'components/shark-turn-front.png';
    sharkImgs.front.src = 'components/shark.png';

    // Multi-depth particles & bubbles
    var isCompact = width < 768;
    var bgParticles = [];
    var fgBubbles = [];
    var bgCount = isCompact ? 28 : 65;
    var fgCount = isCompact ? 8 : 18;

    for (var i = 0; i < bgCount; i++) {
      bgParticles.push({
        x: Math.random(),
        y: Math.random(),
        r: 0.9 + Math.random() * 2.1,
        vy: 0.00018 + Math.random() * 0.00035,
        vx: (Math.random() - 0.5) * 0.00015,
        a: 0.14 + Math.random() * 0.32,
      });
    }

    for (var j = 0; j < fgCount; j++) {
      fgBubbles.push({
        x: Math.random(),
        y: Math.random(),
        r: 2.5 + Math.random() * 6.5,
        vy: 0.00045 + Math.random() * 0.0008,
        wobble: Math.random() * Math.PI * 2,
        a: 0.16 + Math.random() * 0.28,
      });
    }

    if (isFinePointer) {
      section.addEventListener('mousemove', function (e) {
        var r = section.getBoundingClientRect();
        targetCamX = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
        targetCamY = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
      });
      section.addEventListener('mouseleave', function () {
        targetCamX = 0;
        targetCamY = 0;
      });
    }

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function clamp01(v) {
      return Math.max(0, Math.min(1, v));
    }

    // Draw shark with realistic sinusoidal tail/body undulation for side & turning views
    function drawSwimmingShark(img, cx, cy, drawW, drawH, alpha, timeSec, flexAmount, rollRad) {
      if (!img.complete || !img.naturalWidth || alpha <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(cx, cy);
      if (rollRad) ctx.rotate(rollRad);

      if (flexAmount > 0.01) {
        var strips = 24;
        var sw = img.naturalWidth / strips;
        var dw = drawW / strips;
        for (var s = 0; s < strips; s++) {
          var u = s / strips; // 0 = head/left, 1 = tail/right
          var tailFactor = Math.max(0, (u - 0.28) / 0.72);
          var dy = Math.sin(timeSec * 3.8 - u * 4.4) * (drawH * 0.055) * tailFactor * flexAmount;
          ctx.drawImage(
            img,
            s * sw,
            0,
            sw + 1,
            img.naturalHeight,
            -drawW * 0.5 + s * dw,
            -drawH * 0.5 + dy,
            dw + 0.8,
            drawH
          );
        }
      } else {
        ctx.drawImage(img, -drawW * 0.5, -drawH * 0.5, drawW, drawH);
      }
      ctx.restore();
    }

    var startTime = null;

    function render(now) {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }
      if (!startTime) startTime = now;
      var elapsed = (now - startTime) / 1000; // seconds

      // Smooth camera parallax (auto gentle drift on mobile, pointer on desktop)
      if (!isFinePointer) {
        targetCamX = Math.sin(elapsed * 0.45) * 0.35;
        targetCamY = Math.cos(elapsed * 0.35) * 0.25;
      }
      camX += (targetCamX - camX) * 0.05;
      camY += (targetCamY - camY) * 0.05;

      // 1. Deep Ocean Gradient Background
      var bgGrad = ctx.createRadialGradient(
        width * 0.38 - camX * 18,
        height * 0.12 - camY * 12,
        width * 0.04,
        width * 0.5,
        height * 0.55,
        Math.max(width, height) * 0.95
      );
      bgGrad.addColorStop(0, '#0d4170');
      bgGrad.addColorStop(0.45, '#051c36');
      bgGrad.addColorStop(1, '#020b17');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Soft Volumetric Light Rays from Surface
      ctx.save();
      for (var r = 0; r < 5; r++) {
        var rayX = width * (0.18 + r * 0.14) - camX * 22 + Math.sin(elapsed * 0.4 + r) * 18;
        var rayGrad = ctx.createLinearGradient(rayX, 0, rayX + width * 0.12, height * 0.88);
        rayGrad.addColorStop(0, 'rgba(125, 211, 252, 0.09)');
        rayGrad.addColorStop(0.6, 'rgba(56, 189, 248, 0.03)');
        rayGrad.addColorStop(1, 'rgba(2, 11, 23, 0)');
        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(rayX - 30, 0);
        ctx.lineTo(rayX + 60, 0);
        ctx.lineTo(rayX + width * 0.22, height);
        ctx.lineTo(rayX + width * 0.04, height);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // 3. Distant Suspended Particles
      bgParticles.forEach(function (p) {
        p.y -= p.vy;
        p.x += p.vx;
        if (p.y < -0.02) p.y = 1.02;
        if (p.x < -0.02) p.x = 1.02;
        if (p.x > 1.02) p.x = -0.02;
        var px = p.x * width - camX * 16;
        var py = p.y * height - camY * 12;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(165, 232, 252, ' + p.a + ')';
        ctx.fill();
      });

      // 4. Continuous Floating Relay Shark Documentary Sequence (8.4s per pass)
      var baseDim = Math.min(width * 0.92, height * 1.18);
      if (width < 768) baseDim = width * 0.96;

      var cycleDur = 9.0;
      var cycleT = elapsed % cycleDur;

      // Timeline normalization within each relay pass
      var t1 = clamp01(cycleT / 1.2);                       // Phase 1: 0.0 -> 1.2s (deep distance right)
      var t2 = clamp01((cycleT - 1.1) / 1.9);               // Phase 2: 1.1 -> 3.0s (emerge from right)
      var t3 = clamp01((cycleT - 2.9) / 1.8);               // Phase 3: 2.9 -> 4.7s (turn toward camera)
      var t4 = clamp01((cycleT - 4.6) / 1.8);               // Phase 4: 4.6 -> 6.4s (extreme close-up zoom)
      var t5 = clamp01((cycleT - 5.6) / 2.0);               // Phase 5: 5.6 -> 7.6s (sweep fully off left at full zoom)

      var e1 = easeInOutCubic(t1);
      var e2 = easeInOutCubic(t2);
      var e3 = easeInOutCubic(t3);
      var e4 = easeInOutCubic(t4);
      var e5 = easeInOutCubic(t5);

      // Horizontal sweep: enters from right (1.02w) -> center -> sweeps completely off left (-1.58w)
      var cx =
        width * (1.02 - e1 * 0.16 - e2 * 0.30 - e3 * 0.16 - e4 * 0.40 - e5 * 1.58) -
        camX * 28;
      // Vertical floating relay bobbing
      var cy =
        height * (0.48 + e2 * 0.04 + e4 * 0.03) +
        Math.sin(elapsed * 1.85) * (height * 0.022) -
        camY * 20;

      // Deep zoom progression: distant 0.18 -> mid 0.62 -> turning 1.24 -> extreme close-up 3.10
      var scaleFactor =
        0.18 +
        e1 * 0.08 +
        e2 * 0.38 +
        e3 * 0.60 +
        e4 * 1.65 +
        e5 * 0.21 +
        Math.sin(elapsed * 2.1) * 0.018;

      // Keep full opacity while sweeping off the left edge; only reset after clearing screen
      var exitFade = 1 - clamp01((cycleT - 7.5) / 0.4);
      var sideAlpha = clamp01(Math.min(1, t1 * 1.15) * (1 - clamp01(t3 * 1.15))) * exitFade;
      var turnAlpha = clamp01((t3 - 0.1) / 0.9) * exitFade;

      if (loadedCount >= 1 && exitFade > 0.01) {
        // Subtle underwater shadow underneath shark
        ctx.save();
        var shadowGrad = ctx.createRadialGradient(cx, cy + baseDim * scaleFactor * 0.24, 10, cx, cy + baseDim * scaleFactor * 0.24, baseDim * scaleFactor * 0.42);
        shadowGrad.addColorStop(0, 'rgba(1, 6, 14, ' + (0.42 * Math.max(sideAlpha, turnAlpha)) + ')');
        shadowGrad.addColorStop(1, 'rgba(1, 6, 14, 0)');
        ctx.fillStyle = shadowGrad;
        ctx.fillRect(cx - baseDim * 1.4, cy, baseDim * 2.8, baseDim * 1.4);
        ctx.restore();

        var floatRoll = Math.sin(elapsed * 1.5) * 0.025;

        // Draw Side 3/4 view (Phases 1-2)
        if (sharkImgs.side.complete && sharkImgs.side.naturalWidth) {
          var sRatio = sharkImgs.side.naturalHeight / sharkImgs.side.naturalWidth;
          var sw = baseDim * scaleFactor * 1.15;
          var sh = sw * sRatio;
          drawSwimmingShark(sharkImgs.side, cx, cy, sw, sh, sideAlpha, elapsed, 1.0, floatRoll - 0.04 * (1 - e3));
        }

        // Draw 3/4 Turning Close-up view (Phases 3-4 sweeping off left)
        if (sharkImgs.turn.complete && sharkImgs.turn.naturalWidth) {
          var tRatio = sharkImgs.turn.naturalHeight / sharkImgs.turn.naturalWidth;
          var tw = baseDim * scaleFactor * 1.04;
          var th = tw * tRatio;
          drawSwimmingShark(sharkImgs.turn, cx, cy, tw, th, turnAlpha, elapsed, 0.65, floatRoll - 0.02 - e4 * 0.04);
        }
      }

      // 5. Foreground Out-of-Focus Bubbles Passing in Front of Shark
      fgBubbles.forEach(function (b) {
        b.y -= b.vy;
        b.wobble += 0.03;
        if (b.y < -0.05) {
          b.y = 1.05;
          b.x = Math.random();
        }
        var bx = b.x * width + Math.sin(b.wobble) * 10 - camX * 48;
        var by = b.y * height - camY * 38;
        ctx.beginPath();
        ctx.arc(bx, by, b.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(186, 230, 253, ' + (b.a * 0.35) + ')';
        ctx.fill();
        ctx.strokeStyle = 'rgba(186, 230, 253, ' + b.a + ')';
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      rafId = window.requestAnimationFrame(render);
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        isVisible = Boolean(entries[0] && entries[0].isIntersecting);
        if (isVisible && !rafId) rafId = window.requestAnimationFrame(render);
      });
      io.observe(section);
    } else {
      rafId = window.requestAnimationFrame(render);
    }

    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && isVisible && !rafId) {
        rafId = window.requestAnimationFrame(render);
      }
    });
  }

  /* ------------------------------------------------------------------------
     1. Section 2: Ocean Portal Video Optimization & 3D Parallax
     ------------------------------------------------------------------------ */
  function initHeroParallax() {
    var hero = document.getElementById('bp-ocean-portal');
    var video = document.getElementById('ogBpPortalVideo');
    var layers = document.querySelectorAll('.og-bp-layer');
    var heroInner = hero ? hero.querySelector('.og-bp-hero-inner') : null;
    if (!hero) return;

    if (video) {
      video.muted = true;
      if (prefersReducedMotion) {
        video.pause();
      } else if ('IntersectionObserver' in window) {
        var vidIo = new IntersectionObserver(function (entries) {
          if (entries[0] && entries[0].isIntersecting) {
            video.play().catch(function () {});
          } else {
            video.pause();
          }
        });
        vidIo.observe(hero);
      }
    }

    if (prefersReducedMotion) return;

    if (heroInner) {
      window.addEventListener(
        'scroll',
        function () {
          var y = Math.min(260, Math.max(0, window.scrollY || 0));
          heroInner.style.transform = 'translate3d(0, ' + (y * 0.14).toFixed(1) + 'px, 0)';
        },
        { passive: true }
      );
    }

    if (!isFinePointer || !layers.length) return;

    var active = true;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        active = Boolean(entries[0] && entries[0].isIntersecting);
      });
      io.observe(hero);
    }

    hero.addEventListener('mousemove', function (e) {
      if (!active) return;
      var rect = hero.getBoundingClientRect();
      var nx = (e.clientX - rect.left) / rect.width - 0.5;
      var ny = (e.clientY - rect.top) / rect.height - 0.5;

      layers.forEach(function (layer) {
        var depth = parseFloat(layer.getAttribute('data-depth') || '0.2');
        var tx = (-nx * 36 * depth).toFixed(1);
        var ty = (-ny * 24 * depth).toFixed(1);
        layer.style.transform = 'translate3d(' + tx + 'px, ' + ty + 'px, 0)';
      });
    });

    hero.addEventListener('mouseleave', function () {
      layers.forEach(function (layer) {
        layer.style.transform = '';
      });
    });
  }

  function initHeroParticles() {
    if (prefersReducedMotion) return;
    var canvas = document.getElementById('ogBpHeroCanvas');
    var hero = document.getElementById('bp-ocean-portal');
    if (!canvas || !hero || !canvas.getContext) return;

    var ctx = canvas.getContext('2d');
    var count = window.innerWidth < 768 ? 16 : 36;
    var particles = [];
    var isVisible = true;
    var rafId = null;

    function resize() {
      canvas.width = hero.clientWidth;
      canvas.height = hero.clientHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (var i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 1.2 + Math.random() * 2.5,
        vy: 0.25 + Math.random() * 0.5,
        vx: (Math.random() - 0.5) * 0.28,
        a: 0.2 + Math.random() * 0.45,
      });
    }

    function draw() {
      if (!isVisible) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(function (p) {
        p.y -= p.vy;
        p.x += p.vx;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(165, 232, 252, ' + p.a + ')';
        ctx.fill();
      });
      rafId = window.requestAnimationFrame(draw);
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        isVisible = Boolean(entries[0] && entries[0].isIntersecting);
        if (isVisible && !rafId) draw();
      });
      io.observe(hero);
    } else {
      draw();
    }
  }

  /* ------------------------------------------------------------------------
     2. Section 3: Native WebGL 3D Living Ocean Globe
     ------------------------------------------------------------------------ */
  function createEarthTextureCanvas() {
    var c = document.createElement('canvas');
    c.width = 1024;
    c.height = 512;
    var ctx = c.getContext('2d');

    // Deep ocean gradient
    var oceanGrad = ctx.createLinearGradient(0, 0, 0, 512);
    oceanGrad.addColorStop(0, '#0a335c');
    oceanGrad.addColorStop(0.25, '#072a52');
    oceanGrad.addColorStop(0.5, '#09386b');
    oceanGrad.addColorStop(0.75, '#072a52');
    oceanGrad.addColorStop(1, '#0b365e');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, 1024, 512);

    // Subtle bathymetry bands
    ctx.fillStyle = 'rgba(86, 204, 242, 0.08)';
    for (var i = 0; i < 18; i++) {
      ctx.beginPath();
      ctx.ellipse((i * 113) % 1024, 90 + ((i * 71) % 330), 90, 28, 0.3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Simplified equirectangular continent polygons (lon -180..180, lat 90..-90)
    var continents = [
      // North America
      [[-168, 65], [-140, 70], [-95, 72], [-75, 62], [-55, 50], [-70, 42], [-80, 32], [-82, 24], [-97, 26], [-95, 18], [-84, 10], [-78, 8], [-92, 14], [-105, 20], [-115, 32], [-125, 48], [-145, 60]],
      // Greenland
      [[-52, 60], [-42, 60], [-22, 70], [-20, 82], [-50, 82], [-68, 76]],
      // South America
      [[-78, 9], [-68, 12], [-50, 2], [-35, -6], [-39, -18], [-48, -28], [-58, -38], [-66, -54], [-74, -52], [-73, -36], [-71, -18], [-80, -4]],
      // Europe
      [[-10, 36], [4, 38], [18, 40], [28, 41], [40, 46], [58, 60], [42, 68], [26, 71], [10, 62], [4, 52], [-6, 48]],
      // Africa
      [[-17, 15], [-6, 35], [10, 37], [32, 31], [43, 12], [51, 11], [41, -2], [40, -16], [33, -26], [20, -35], [15, -24], [12, -6], [8, 4], [-8, 5]],
      // Madagascar
      [[44, -25], [47, -25], [50, -13], [46, -15]],
      // Asia
      [[30, 42], [42, 42], [60, 45], [60, 68], [95, 74], [140, 72], [176, 66], [160, 56], [142, 48], [128, 40], [120, 32], [110, 20], [104, 2], [98, 16], [90, 22], [80, 10], [72, 20], [60, 25], [48, 30], [36, 34]],
      // Japan
      [[131, 32], [137, 35], [141, 41], [145, 44], [140, 43], [134, 36]],
      // Indonesia / Maritime Continent
      [[96, 5], [105, -6], [116, -8], [118, 1], [110, 2]],
      [[132, -2], [148, -6], [146, -10], [134, -6]],
      // Australia
      [[114, -22], [128, -14], [136, -12], [144, -14], [153, -28], [148, -38], [136, -35], [122, -34], [114, -28]],
      // Antarctica
      [[-180, -72], [-120, -74], [-60, -66], [0, -70], [60, -68], [120, -67], [180, -72], [180, -90], [-180, -90]],
    ];

    function lonToX(lon) {
      return ((lon + 180) / 360) * 1024;
    }
    function latToY(lat) {
      return ((90 - lat) / 180) * 512;
    }

    // Coastal cyan shelf glow
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(86, 204, 242, 0.36)';
    ctx.lineWidth = 10;
    continents.forEach(function (poly) {
      ctx.beginPath();
      poly.forEach(function (pt, idx) {
        var x = lonToX(pt[0]);
        var y = latToY(pt[1]);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.stroke();
    });

    // Continent fills
    ctx.fillStyle = '#1b506e';
    ctx.strokeStyle = 'rgba(165, 232, 252, 0.45)';
    ctx.lineWidth = 1.6;
    continents.forEach(function (poly) {
      ctx.beginPath();
      poly.forEach(function (pt, idx) {
        var x = lonToX(pt[0]);
        var y = latToY(pt[1]);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });

    return c;
  }

  function initLivingGlobe() {
    var stage = document.getElementById('ogGlobeStage');
    var glCanvas = document.getElementById('ogEarthWebGL');
    var overlayCanvas = document.getElementById('ogEarthOverlay');
    var fallback = document.getElementById('ogGlobeFallback');
    var markerEls = document.querySelectorAll('.og-bp-globe-marker');
    var infoPanel = document.getElementById('ogGlobeInfoPanel');
    var locTypeEl = document.getElementById('ogLocType');
    var locTitleEl = document.getElementById('ogLocTitle');
    var locDescEl = document.getElementById('ogLocDesc');
    var locCloseBtn = document.getElementById('ogLocClose');
    var zoomInBtn = document.getElementById('ogGlobeZoomIn');
    var zoomOutBtn = document.getElementById('ogGlobeZoomOut');
    var resetBtn = document.getElementById('ogGlobeReset');

    if (!stage || !glCanvas || !overlayCanvas) return;

    var locations = {
      gbr: {
        lat: -18.29,
        lon: 147.7,
        type: 'Coral Reef Ecosystem',
        title: 'Great Barrier Reef',
        desc: "The world's largest coral reef system along northeastern Australia, supporting rich marine biodiversity and complex reef habitats.",
      },
      amazon: {
        lat: 0.0,
        lon: -50.0,
        type: 'Coastal & Estuarine Ecosystem',
        title: 'Amazon River Estuary',
        desc: 'Where vast freshwater discharge meets the Atlantic Ocean, creating nutrient-rich coastal plumes and mangrove-lined shorelines.',
      },
      sargasso: {
        lat: 28.0,
        lon: -66.0,
        type: 'Open-Ocean Ecosystem',
        title: 'Sargasso Sea',
        desc: 'A unique open-ocean region in the North Atlantic bounded by circulating ocean currents and drifting Sargassum seaweed habitats.',
      },
      mariana: {
        lat: 11.37,
        lon: 142.59,
        type: 'Deep-Sea Ecosystem',
        title: 'Mariana Trench',
        desc: 'The deepest known trench in the western Pacific Ocean, illustrating extreme deep-sea pressure, darkness, and specialized life.',
      },
      sundarbans: {
        lat: 21.95,
        lon: 89.18,
        type: 'Mangrove Ecosystem',
        title: 'Sundarbans',
        desc: 'One of the largest tidal mangrove ecosystems on Earth, stabilizing delta shorelines and sheltering coastal marine nurseries.',
      },
    };

    var currents = [
      [[-10, -35], [15, -60], [35, -68], [48, -32], [32, -16], [10, -24]], // North Atlantic Gyre
      [[10, 130], [28, 135], [40, 165], [35, -140], [16, -125], [8, 160]],  // North Pacific Gyre
      [[-10, -90], [-30, -78], [-44, -120], [-36, 175], [-18, 155]],       // South Pacific Current
      [[12, 62], [-8, 78], [-26, 48], [-16, 38]],                          // Indian Ocean Current
    ];

    var gl = glCanvas.getContext('webgl', { antialias: true, alpha: true }) ||
             glCanvas.getContext('experimental-webgl', { antialias: true, alpha: true });

    if (!gl) {
      glCanvas.classList.add('d-none');
      overlayCanvas.classList.add('d-none');
      if (fallback) fallback.classList.remove('d-none');
      return;
    }

    // Compile Shaders
    var vsSource = [
      'attribute vec3 aPos;',
      'attribute vec3 aNorm;',
      'attribute vec2 aUv;',
      'uniform mat4 uMvp;',
      'uniform mat3 uNormalMat;',
      'varying vec3 vNorm;',
      'varying vec2 vUv;',
      'void main(void) {',
      '  vNorm = normalize(uNormalMat * aNorm);',
      '  vUv = aUv;',
      '  gl_Position = uMvp * vec4(aPos, 1.0);',
      '}',
    ].join('\n');

    var fsSource = [
      'precision mediump float;',
      'varying vec3 vNorm;',
      'varying vec2 vUv;',
      'uniform sampler2D uTex;',
      'uniform vec3 uLightDir;',
      'void main(void) {',
      '  vec3 n = normalize(vNorm);',
      '  vec3 l = normalize(uLightDir);',
      '  float diff = max(dot(n, l), 0.0);',
      '  vec3 base = texture2D(uTex, vUv).rgb;',
      '  vec3 viewDir = vec3(0.0, 0.0, 1.0);',
      '  vec3 halfDir = normalize(l + viewDir);',
      '  float spec = pow(max(dot(n, halfDir), 0.0), 28.0) * 0.38;',
      '  float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 3.0);',
      '  vec3 col = base * (0.28 + diff * 0.85) + vec3(0.34, 0.8, 0.95) * (spec + fresnel * 0.48);',
      '  gl_FragColor = vec4(col, 1.0);',
      '}',
    ].join('\n');

    function compileShader(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    }

    var prog = gl.createProgram();
    gl.attachShader(prog, compileShader(gl.VERTEX_SHADER, vsSource));
    gl.attachShader(prog, compileShader(gl.FRAGMENT_SHADER, fsSource));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    // Build UV Sphere
    var latBands = 48;
    var lonBands = 64;
    var positions = [];
    var normals = [];
    var uvs = [];
    var indices = [];

    for (var lat = 0; lat <= latBands; lat++) {
      var theta = (lat * Math.PI) / latBands;
      var sinT = Math.sin(theta);
      var cosT = Math.cos(theta);
      for (var lon = 0; lon <= lonBands; lon++) {
        var phi = (lon * 2 * Math.PI) / lonBands;
        var sinP = Math.sin(phi);
        var cosP = Math.cos(phi);
        var x = cosP * sinT;
        var y = cosT;
        var z = sinP * sinT;
        positions.push(x, y, z);
        normals.push(x, y, z);
        uvs.push(1 - lon / lonBands, lat / latBands);
      }
    }

    for (var la = 0; la < latBands; la++) {
      for (var lo = 0; lo < lonBands; lo++) {
        var first = la * (lonBands + 1) + lo;
        var second = first + lonBands + 1;
        indices.push(first, second, first + 1, second, second + 1, first + 1);
      }
    }

    function makeBuf(data, type, itemSize, attrName) {
      var buf = gl.createBuffer();
      gl.bindBuffer(type, buf);
      gl.bufferData(type, data, gl.STATIC_DRAW);
      if (attrName) {
        var loc = gl.getAttribLocation(prog, attrName);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, itemSize, gl.FLOAT, false, 0, 0);
      }
      return buf;
    }

    makeBuf(new Float32Array(positions), gl.ARRAY_BUFFER, 3, 'aPos');
    makeBuf(new Float32Array(normals), gl.ARRAY_BUFFER, 3, 'aNorm');
    makeBuf(new Float32Array(uvs), gl.ARRAY_BUFFER, 2, 'aUv');
    makeBuf(new Uint16Array(indices), gl.ELEMENT_ARRAY_BUFFER);

    // Upload Procedural Earth Texture
    var texCanvas = createEarthTextureCanvas();
    var tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, texCanvas);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    var uMvpLoc = gl.getUniformLocation(prog, 'uMvp');
    var uNormLoc = gl.getUniformLocation(prog, 'uNormalMat');
    var uLightLoc = gl.getUniformLocation(prog, 'uLightDir');

    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);

    // Camera & Rotation State
    var yaw = -2.1;
    var pitch = 0.22;
    var zoom = 3.0;
    var targetYaw = yaw;
    var targetPitch = pitch;
    var targetZoom = zoom;
    var isDragging = false;
    var lastX = 0;
    var lastY = 0;
    var lastInteractTime = 0;
    var lightX = 0.65;
    var lightY = 0.45;

    var oCtx = overlayCanvas.getContext('2d');
    var width = 0;
    var height = 0;

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = stage.clientWidth;
      height = stage.clientHeight;
      glCanvas.width = Math.floor(width * dpr);
      glCanvas.height = Math.floor(height * dpr);
      overlayCanvas.width = Math.floor(width * dpr);
      overlayCanvas.height = Math.floor(height * dpr);
      oCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gl.viewport(0, 0, glCanvas.width, glCanvas.height);
    }
    resize();
    window.addEventListener('resize', resize);

    function latLonToVec3(lat, lon) {
      var phi = (90 - lat) * (Math.PI / 180);
      var theta = (lon + 180) * (Math.PI / 180);
      return [
        -Math.sin(phi) * Math.cos(theta),
        Math.cos(phi),
        Math.sin(phi) * Math.sin(theta),
      ];
    }

    function rotateVec(v, yAng, pAng) {
      var cy = Math.cos(yAng);
      var sy = Math.sin(yAng);
      var x1 = v[0] * cy - v[2] * sy;
      var z1 = v[0] * sy + v[2] * cy;
      var cp = Math.cos(pAng);
      var sp = Math.sin(pAng);
      var y2 = v[1] * cp - z1 * sp;
      var z2 = v[1] * sp + z1 * cp;
      return [x1, y2, z2];
    }

    function projectPoint(v) {
      var aspect = width / Math.max(1, height);
      var fov = 0.78; // ~45 deg
      var f = 1.0 / Math.tan(fov / 2);
      var zCam = v[2] - zoom;
      if (zCam >= -0.1) return null;
      var ndcX = (v[0] * (f / aspect)) / -zCam;
      var ndcY = (v[1] * f) / -zCam;
      return {
        x: (ndcX * 0.5 + 0.5) * width,
        y: (0.5 - ndcY * 0.5) * height,
        z: v[2],
      };
    }

    function buildMatrices() {
      var aspect = width / Math.max(1, height);
      var fov = 0.78;
      var f = 1.0 / Math.tan(fov / 2);
      var near = 0.1;
      var far = 20.0;
      var nf = 1 / (near - far);

      var proj = [
        f / aspect, 0, 0, 0,
        0, f, 0, 0,
        0, 0, (far + near) * nf, -1,
        0, 0, 2 * far * near * nf, 0,
      ];

      var cy = Math.cos(yaw);
      var sy = Math.sin(yaw);
      var cp = Math.cos(pitch);
      var sp = Math.sin(pitch);

      // ModelView = Translate(0,0,-zoom) * Rx(pitch) * Ry(yaw)
      var mv = [
        cy, sy * sp, -sy * cp, 0,
        0, cp, sp, 0,
        sy, -cy * sp, cy * cp, 0,
        0, 0, -zoom, 1,
      ];

      var mvp = new Float32Array(16);
      for (var r = 0; r < 4; r++) {
        for (var c = 0; c < 4; c++) {
          mvp[c * 4 + r] =
            proj[0 * 4 + r] * mv[c * 4 + 0] +
            proj[1 * 4 + r] * mv[c * 4 + 1] +
            proj[2 * 4 + r] * mv[c * 4 + 2] +
            proj[3 * 4 + r] * mv[c * 4 + 3];
        }
      }

      var normMat = new Float32Array([
        mv[0], mv[1], mv[2],
        mv[4], mv[5], mv[6],
        mv[8], mv[9], mv[10],
      ]);

      return { mvp: mvp, normMat: normMat };
    }

    // Drag & Touch Interaction
    function startDrag(x, y) {
      isDragging = true;
      lastX = x;
      lastY = y;
      lastInteractTime = performance.now();
      stage.classList.add('is-dragging');
    }

    function moveDrag(x, y) {
      if (!isDragging) return;
      var dx = x - lastX;
      var dy = y - lastY;
      lastX = x;
      lastY = y;
      targetYaw += dx * 0.0065;
      targetPitch = Math.max(-1.1, Math.min(1.1, targetPitch + dy * 0.0065));
      lastInteractTime = performance.now();
    }

    function endDrag() {
      isDragging = false;
      stage.classList.remove('is-dragging');
    }

    stage.addEventListener('mousedown', function (e) {
      if (e.target.closest('button, aside')) return;
      startDrag(e.clientX, e.clientY);
    });
    window.addEventListener('mousemove', function (e) {
      if (isDragging) moveDrag(e.clientX, e.clientY);
      else if (isFinePointer) {
        var r = stage.getBoundingClientRect();
        if (e.clientY >= r.top && e.clientY <= r.bottom) {
          lightX = 0.35 + ((e.clientX - r.left) / Math.max(1, r.width)) * 0.7;
          lightY = 0.7 - ((e.clientY - r.top) / Math.max(1, r.height)) * 0.5;
        }
      }
    });
    window.addEventListener('mouseup', endDrag);

    stage.addEventListener(
      'touchstart',
      function (e) {
        if (e.target.closest('button, aside') || !e.touches[0]) return;
        startDrag(e.touches[0].clientX, e.touches[0].clientY);
      },
      { passive: true }
    );
    window.addEventListener(
      'touchmove',
      function (e) {
        if (isDragging && e.touches[0]) moveDrag(e.touches[0].clientX, e.touches[0].clientY);
      },
      { passive: true }
    );
    window.addEventListener('touchend', endDrag);

    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', function () {
        targetZoom = Math.max(2.15, targetZoom - 0.3);
        lastInteractTime = performance.now();
      });
    }
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', function () {
        targetZoom = Math.min(4.2, targetZoom + 0.3);
        lastInteractTime = performance.now();
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        targetYaw = -2.1;
        targetPitch = 0.22;
        targetZoom = 3.0;
      });
    }

    // Location Marker Clicks
    markerEls.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-loc');
        var loc = locations[key];
        if (!loc) return;

        markerEls.forEach(function (m) {
          m.classList.toggle('is-active', m.getAttribute('data-loc') === key);
        });
        locTypeEl.textContent = loc.type;
        locTitleEl.textContent = loc.title;
        locDescEl.textContent = loc.desc;
        infoPanel.classList.remove('is-collapsed');

        // Rotate globe smoothly toward selected marker
        targetYaw = -(loc.lon + 90) * (Math.PI / 180);
        targetPitch = Math.max(-0.9, Math.min(0.9, loc.lat * (Math.PI / 180)));
        lastInteractTime = performance.now();
      });
    });

    if (locCloseBtn && infoPanel) {
      locCloseBtn.addEventListener('click', function () {
        infoPanel.classList.add('is-collapsed');
      });
    }

    var isVisible = true;
    var rafId = null;

    function render(now) {
      if (!isVisible) {
        rafId = null;
        return;
      }

      if (!prefersReducedMotion && !isDragging && now - lastInteractTime > 1800) {
        targetYaw += 0.0022;
      }

      yaw += (targetYaw - yaw) * 0.08;
      pitch += (targetPitch - pitch) * 0.08;
      zoom += (targetZoom - zoom) * 0.1;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      var mats = buildMatrices();
      gl.uniformMatrix4fv(uMvpLoc, false, mats.mvp);
      gl.uniformMatrix3fv(uNormLoc, false, mats.normMat);
      gl.uniform3f(uLightLoc, lightX, lightY, 0.72);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);

      // Draw Current Pathways & Project 3D Markers onto Overlay
      oCtx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        currents.forEach(function (path, pIdx) {
          var pts = [];
          path.forEach(function (coord) {
            var v = rotateVec(latLonToVec3(coord[0], coord[1]), yaw, pitch);
            if (v[2] > 0.05) {
              var pr = projectPoint([v[0] * 1.02, v[1] * 1.02, v[2] * 1.02]);
              if (pr) pts.push(pr);
            }
          });
          if (pts.length > 1) {
            oCtx.beginPath();
            pts.forEach(function (pt, i) {
              if (i === 0) oCtx.moveTo(pt.x, pt.y);
              else oCtx.lineTo(pt.x, pt.y);
            });
            oCtx.strokeStyle = 'rgba(86, 204, 242, 0.42)';
            oCtx.lineWidth = 2;
            oCtx.setLineDash([6, 6]);
            oCtx.lineDashOffset = -(now * 0.025 + pIdx * 18);
            oCtx.stroke();
            oCtx.setLineDash([]);

            // Glowing particle along current path
            var t = ((now * 0.00025 + pIdx * 0.25) % 1) * (pts.length - 1);
            var idx = Math.floor(t);
            var frac = t - idx;
            var a = pts[idx];
            var b = pts[Math.min(pts.length - 1, idx + 1)];
            var px = a.x + (b.x - a.x) * frac;
            var py = a.y + (b.y - a.y) * frac;
            oCtx.beginPath();
            oCtx.arc(px, py, 3.5, 0, Math.PI * 2);
            oCtx.fillStyle = '#a5e8fc';
            oCtx.fill();
          }
        });
      }

      markerEls.forEach(function (btn) {
        var key = btn.getAttribute('data-loc');
        var loc = locations[key];
        if (!loc) return;
        var v = rotateVec(latLonToVec3(loc.lat, loc.lon), yaw, pitch);
        var proj = v[2] > 0.14 ? projectPoint([v[0] * 1.03, v[1] * 1.03, v[2] * 1.03]) : null;
        if (proj) {
          btn.classList.remove('is-hidden');
          btn.style.left = proj.x.toFixed(1) + 'px';
          btn.style.top = proj.y.toFixed(1) + 'px';
        } else {
          btn.classList.add('is-hidden');
        }
      });

      rafId = window.requestAnimationFrame(render);
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        isVisible = Boolean(entries[0] && entries[0].isIntersecting);
        if (isVisible && !rafId) rafId = window.requestAnimationFrame(render);
      });
      io.observe(stage);
    } else {
      rafId = window.requestAnimationFrame(render);
    }
  }

  /* ------------------------------------------------------------------------
     3. Section 4: Life Beneath the Blue Species Discovery Modal
     ------------------------------------------------------------------------ */
  function initSpeciesShowcase() {
    var groups = {
      reef: {
        title: 'Coral Reef Residents',
        cat: 'Coral Reef Ecosystem',
        img: 'https://images.unsplash.com/photo-1572443490709-e57345f45939?auto=format&fit=crop&w=1100&q=80',
        intro: 'Sunlit coral reefs provide intricate shelter and feeding grounds for a remarkable variety of marine life.',
        species: [
          {
            name: 'Clownfish',
            fact: 'Live in mutualistic partnerships with sea anemones, using the anemone tentacles for shelter from predators.',
          },
          {
            name: 'Sea Turtles',
            fact: 'Migrate between coastal foraging grounds and nesting beaches, helping keep seagrass beds and reefs healthy.',
          },
          {
            name: 'Reef Fish',
            fact: 'Herbivorous reef fish graze algae off coral surfaces, creating space for young corals to settle and grow.',
          },
        ],
      },
      giants: {
        title: 'Giants of the Ocean',
        cat: 'Open Ocean Pelagic Realm',
        img: 'https://images.unsplash.com/photo-1698472505070-6d3b90afb530?auto=format&fit=crop&w=1100&q=80',
        intro: 'Large migratory marine animals travel across entire ocean basins following seasonal currents and plankton blooms.',
        species: [
          {
            name: 'Blue Whales',
            fact: 'The largest animals known to have lived on Earth, feeding primarily on dense swarms of tiny krill.',
          },
          {
            name: 'Humpback Whales',
            fact: 'Known for long seasonal migrations and complex acoustic songs that travel across underwater basins.',
          },
          {
            name: 'Manta Rays',
            fact: 'Graceful filter feeders that glide through open waters using wing-like pectoral fins.',
          },
        ],
      },
      deep: {
        title: 'Deep-Sea Discoveries',
        cat: 'Bathypelagic & Abyssal Zones',
        img: 'https://upload.wikimedia.org/wikipedia/commons/8/8c/Melanocetus_johnsonii.jpg',
        intro: 'Far below sunlit waters, deep-sea species thrive in cold, dark, high-pressure ocean environments.',
        species: [
          {
            name: 'Anglerfish',
            fact: 'Many deep-sea anglerfish carry a bioluminescent lure to attract prey in perpetual darkness.',
          },
          {
            name: 'Lanternfish',
            fact: 'Abundant mesopelagic fishes with light-producing photophores that participate in nightly vertical migrations.',
          },
          {
            name: 'Giant Squid',
            fact: 'Elusive deep-ocean cephalopods equipped with large eyes suited to detecting faint light in deep water.',
          },
        ],
      },
      wanderers: {
        title: 'Ocean Wanderers',
        cat: 'Coastal & Pelagic Currents',
        img: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=1100&q=80',
        intro: 'Swift swimmers and drifting organisms travel along coastal shelves and open-ocean currents.',
        species: [
          {
            name: 'Dolphins',
            fact: 'Social marine mammals that navigate and locate prey using echolocation clicks.',
          },
          {
            name: 'Sea Sharks',
            fact: 'Cartilaginous predators and filter feeders that help maintain balance across marine food webs.',
          },
          {
            name: 'Jellyfish',
            fact: 'Ancient gelatinous drifters that pulse through ocean currents from surface waters to deep layers.',
          },
        ],
      },
    };

    var modalEl = document.getElementById('ogBpSpeciesModal');
    if (!modalEl || typeof bootstrap === 'undefined') return;
    var modal = new bootstrap.Modal(modalEl);
    var titleEl = document.getElementById('ogSpeciesModalTitle');
    var imgEl = document.getElementById('ogSpeciesModalImg');
    var catEl = document.getElementById('ogSpeciesModalCat');
    var introEl = document.getElementById('ogSpeciesModalIntro');
    var cardsEl = document.getElementById('ogSpeciesModalCards');

    function openGroup(key) {
      var item = groups[key];
      if (!item) return;
      titleEl.textContent = item.title;
      imgEl.src = item.img;
      imgEl.alt = item.title;
      catEl.textContent = item.cat;
      introEl.textContent = item.intro;
      cardsEl.innerHTML = '';
      item.species.forEach(function (sp) {
        var card = document.createElement('div');
        card.className = 'og-bp-species-item';
        var h4 = document.createElement('h4');
        h4.textContent = sp.name;
        var p = document.createElement('p');
        p.textContent = sp.fact;
        card.appendChild(h4);
        card.appendChild(p);
        cardsEl.appendChild(card);
      });
      modal.show();
    }

    document.querySelectorAll('.js-species-open').forEach(function (panel) {
      panel.addEventListener('click', function () {
        openGroup(panel.getAttribute('data-group'));
      });
      panel.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openGroup(panel.getAttribute('data-group'));
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Ambient Bubbles & Light Rays for Sections 4 & 5
     ------------------------------------------------------------------------ */
  function initBluePlanetAmbient() {
    if (prefersReducedMotion) return;
    ['#bp-life-beneath', '#bp-protect-cta'].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (!el || el.querySelector('.og-ambient-layer')) return;

      var layer = document.createElement('div');
      layer.className = 'og-ambient-layer';
      layer.setAttribute('aria-hidden', 'true');

      var rays = document.createElement('div');
      rays.className = 'og-ambient-rays';
      layer.appendChild(rays);

      for (var i = 0; i < 5; i++) {
        var b = document.createElement('span');
        b.className = 'og-ambient-bubble';
        b.style.setProperty('--ab-size', (8 + i * 2.4).toFixed(1) + 'px');
        b.style.setProperty('--ab-x', (10 + i * 19) + '%');
        b.style.setProperty('--ab-dur', (12 + i * 1.8) + 's');
        b.style.setProperty('--ab-del', (-i * 2.3) + 's');
        b.style.setProperty('--ab-drift', (i % 2 === 0 ? 18 : -18) + 'px');
        b.style.setProperty('--ab-op', '0.52');
        layer.appendChild(b);
      }

      el.insertBefore(layer, el.firstChild);
    });
  }

  /* ------------------------------------------------------------------------
     5. Section 3: Dive Into the Blue – Scroll-Driven Submarine Descent
     ------------------------------------------------------------------------ */
  function initSubmarineDescent() {
    var section = document.getElementById('bp-submarine');
    var hud = document.getElementById('ogDepthHud');
    var hudFill = document.getElementById('ogDepthHudFill');
    var labels = document.querySelectorAll('.og-bp-depth-label');
    var scrollPrompt = document.getElementById('ogSubScrollPrompt');

    if (!section || !hud || !hudFill) return;

    var inView = false;
    var ticking = false;

    function updateDepth() {
      ticking = false;
      var rect = section.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      var total = Math.max(1, rect.height - vh * 0.4);
      var progress = Math.min(1, Math.max(0, (vh * 0.35 - rect.top) / total));

      hudFill.style.height = Math.max(12, Math.round(progress * 100)) + '%';

      var stage = 'surface';
      if (progress >= 0.66) stage = 'deep';
      else if (progress >= 0.33) stage = 'mid';

      section.setAttribute('data-depth-stage', stage);
      labels.forEach(function (lbl) {
        lbl.classList.toggle('is-active', lbl.getAttribute('data-depth-target') === stage);
      });

      if (scrollPrompt) {
        scrollPrompt.classList.toggle('is-faded', progress > 0.08);
      }
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(
        function (entries) {
          inView = Boolean(entries[0] && entries[0].isIntersecting);
          hud.classList.toggle('is-visible', inView);
          if (inView) updateDepth();
        },
        { threshold: 0.04 }
      );
      io.observe(section);
    }

    window.addEventListener(
      'scroll',
      function () {
        if (!inView || ticking) return;
        ticking = true;
        window.requestAnimationFrame(updateDepth);
      },
      { passive: true }
    );
  }

  document.addEventListener('DOMContentLoaded', function () {
    initSharkHeader();
    initHeroParallax();
    initHeroParticles();
    initSubmarineDescent();
    initLivingGlobe();
    initSpeciesShowcase();
    initBluePlanetAmbient();
  });
})();

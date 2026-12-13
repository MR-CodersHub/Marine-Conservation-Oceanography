/**
 * OceanGuard – Home Page Interactivity
 * Handles scroll-reveal animations, testimonial carousel controls,
 * research detail modal, and newsletter form validation.
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = document.querySelectorAll('.og-reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     2. Sample Testimonials Carousel
     ------------------------------------------------------------------------ */
  function initTestimonials() {
    const testimonials = [
      {
        quote: '“Open oceanographic data turns local conservation into measurable global progress.”',
        detail:
          'Collaborative reef monitoring and transparent field reporting help coastal teams respond faster to warming events and habitat shifts.',
        author: 'Dr. Elena Vance (Sample Quote)',
        role: 'Marine Ecologist & Coastal Advisor',
      },
      {
        quote: '“Sustained reef restoration gives damaged marine nurseries a fighting chance to recover.”',
        detail:
          'By combining coral propagation with water-quality tracking, community divers and scientists can protect biodiversity hotspots together.',
        author: 'Marcus Thorne (Sample Quote)',
        role: 'Field Diving Coordinator',
      },
      {
        quote: '“Understanding deep-water currents is essential to safeguarding coastal ecosystems.”',
        detail:
          'Long-term sensor arrays provide the baseline measurements needed to track ocean health across changing seasons.',
        author: 'Dr. Kenji Sato (Sample Quote)',
        role: 'Physical Oceanographer',
      },
    ];

    let currentIndex = 0;
    const headlineEl = document.getElementById('ogQuoteHeadline');
    const detailEl = document.getElementById('ogQuoteDetail');
    const authorEl = document.getElementById('ogQuoteAuthor');
    const roleEl = document.getElementById('ogQuoteRole');
    const prevBtn = document.getElementById('ogPrevTestimonial');
    const nextBtn = document.getElementById('ogNextTestimonial');

    if (!headlineEl || !prevBtn || !nextBtn) return;

    function renderSlide(index) {
      const panel = headlineEl.closest('.og-testimonials-panel');
      const item = testimonials[index];
      if (!panel) {
        headlineEl.textContent = item.quote;
        detailEl.textContent = item.detail;
        authorEl.textContent = item.author;
        roleEl.textContent = item.role;
        return;
      }

      panel.classList.add('og-quote-switching');
      setTimeout(function () {
        headlineEl.textContent = item.quote;
        detailEl.textContent = item.detail;
        authorEl.textContent = item.author;
        roleEl.textContent = item.role;
        panel.classList.remove('og-quote-switching');
      }, 210);
    }

    prevBtn.addEventListener('click', function () {
      currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
      renderSlide(currentIndex);
    });

    nextBtn.addEventListener('click', function () {
      currentIndex = (currentIndex + 1) % testimonials.length;
      renderSlide(currentIndex);
    });
  }

  /* ------------------------------------------------------------------------
     3. Featured Research Modal
     ------------------------------------------------------------------------ */
  function initResearchModal() {
    const studies = {
      'coral-reef': {
        title: 'Coral Reef Health Assessment',
        meta: 'Sample Research Entry · Field Monitoring',
        body: 'This sample study outlines longitudinal coral cover surveys, 3D photogrammetry mapping, and thermal stress observations used to evaluate reef recovery and guide coral nursery placement.',
      },
      'deep-sea': {
        title: 'Deep-Sea Biodiversity Study',
        meta: 'Sample Research Entry · Pelagic & Benthic',
        body: 'This sample study demonstrates how acoustic transects and remotely operated vehicle (ROV) imagery document deep-water species richness and fragile seafloor communities.',
      },
      'climate-temp': {
        title: 'Ocean Temperature & Climate Research',
        meta: 'Sample Research Entry · Sensor Arrays',
        body: 'This sample study tracks sea surface temperature anomalies, thermocline depth, and dissolved oxygen levels across coastal boundary currents to model ecological shifts.',
      },
      'plastic-analysis': {
        title: 'Marine Plastic Pollution Analysis',
        meta: 'Sample Research Entry · Water Quality',
        body: 'This sample study summarizes surface trawl sampling and coastal debris audits designed to identify microplastic accumulation zones and inform mitigation efforts.',
      },
    };

    const modalEl = document.getElementById('ogResearchModal');
    if (!modalEl || typeof bootstrap === 'undefined') return;

    const modal = new bootstrap.Modal(modalEl);
    const titleEl = document.getElementById('ogResearchModalTitle');
    const metaEl = document.getElementById('ogResearchModalMeta');
    const bodyEl = document.getElementById('ogResearchModalBody');

    document.querySelectorAll('.js-view-research').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.getAttribute('data-research-id');
        const study = studies[key];
        if (!study) return;

        titleEl.textContent = study.title;
        metaEl.textContent = study.meta;
        bodyEl.textContent = study.body;
        modal.show();
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Newsletter Form Validation
     ------------------------------------------------------------------------ */
  function initNewsletter() {
    const form = document.getElementById('ogNewsletterForm');
    const emailInput = document.getElementById('ogNewsletterEmail');
    const consentCheck = document.getElementById('ogNewsletterConsent');
    const feedback = document.getElementById('ogNewsletterFeedback');

    if (!form || !emailInput || !consentCheck || !feedback) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      feedback.className = 'og-newsletter-feedback';

      const emailValue = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(emailValue)) {
        feedback.textContent = 'Please enter a valid email address.';
        feedback.classList.add('og-newsletter-feedback--error');
        emailInput.focus();
        return;
      }

      if (!consentCheck.checked) {
        feedback.textContent = 'Please confirm your subscription preference above.';
        feedback.classList.add('og-newsletter-feedback--error');
        consentCheck.focus();
        return;
      }

      feedback.textContent = 'Thank you for subscribing! You are now registered for OceanGuard research updates.';
      feedback.classList.add('og-newsletter-feedback--success');
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     5. Video Playback Fallback Guard
     ------------------------------------------------------------------------ */
  function initVideoFallback() {
    document.querySelectorAll('video.og-bg-video, video.og-final-cta-bg').forEach(function (video) {
      video.addEventListener('error', function () {
        video.style.display = 'none';
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Interactive Underwater Bubbles & Web Audio Bubble Sound Engine
     ------------------------------------------------------------------------ */
  function initUnderwaterBubbles() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    var isTouchDevice =
      window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    var isLowPower = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2;
    var maxBubbles = isTouchDevice || isLowPower ? 14 : 28;

    var layer = document.createElement('div');
    layer.id = 'ogBubbleLayer';
    layer.className = 'og-bubble-layer';
    layer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(layer);

    /* --- Web Audio API Realistic Underwater Bubble Synthesizer --- */
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    var audioCtx = null;
    var masterGain = null;
    var soundEnabled = localStorage.getItem('soundEnabled') === 'true';
    var lastSoundTime = 0;
    var lastScrollSoundTime = 0;

    function ensureAudioContext() {
      if (!AudioCtx) return null;
      if (!audioCtx) {
        audioCtx = new AudioCtx();
        var compressor = audioCtx.createDynamicsCompressor();
        compressor.threshold.value = -14;
        compressor.ratio.value = 3;
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.65;
        masterGain.connect(compressor);
        compressor.connect(audioCtx.destination);
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(function () {});
      }
      return audioCtx;
    }

    function triggerSingleBubbleTone(delayOffset, volume) {
      if (!audioCtx || audioCtx.state !== 'running' || !masterGain) return;

      var startTime = audioCtx.currentTime + (delayOffset || 0);
      var dur = 0.11 + Math.random() * 0.055;
      var fStart = 300 + Math.random() * 220;
      var fEnd = fStart * (2.1 + Math.random() * 0.55);

      var osc = audioCtx.createOscillator();
      var filter = audioCtx.createBiquadFilter();
      var gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(fStart, startTime);
      osc.frequency.exponentialRampToValueAtTime(fEnd, startTime + dur);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1900, startTime);
      filter.Q.setValueAtTime(1.6, startTime);

      var peakGain = volume || 0.26 + Math.random() * 0.08;
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);

      osc.start(startTime);
      osc.stop(startTime + dur + 0.02);
      osc.onended = function () {
        osc.disconnect();
        filter.disconnect();
        gain.disconnect();
      };
    }

    function playBubbleSound(isScroll) {
      if (!soundEnabled) return;
      ensureAudioContext();
      if (!audioCtx || audioCtx.state !== 'running') return;

      var now = performance.now();

      if (isScroll) {
        if (now - lastScrollSoundTime < 380) return;
        lastScrollSoundTime = now;
        triggerSingleBubbleTone(0, 0.24);
        triggerSingleBubbleTone(0.075, 0.19);
        if (Math.random() > 0.4) {
          triggerSingleBubbleTone(0.15, 0.15);
        }
      } else {
        if (now - lastSoundTime < 240) return;
        lastSoundTime = now;
        triggerSingleBubbleTone(0, 0.24 + Math.random() * 0.08);
      }
    }

    window.addEventListener('og:sound-change', function (e) {
      soundEnabled = Boolean(e.detail && e.detail.enabled);
      if (soundEnabled && e.detail && e.detail.fromUserGesture) {
        var ctx = ensureAudioContext();
        if (ctx) {
          if (ctx.state === 'running') {
            triggerSingleBubbleTone(0, 0.28);
            triggerSingleBubbleTone(0.09, 0.22);
          } else {
            ctx.resume().then(function () {
              triggerSingleBubbleTone(0, 0.28);
              triggerSingleBubbleTone(0.09, 0.22);
            }).catch(function () {});
          }
        }
      }
    });

    if (soundEnabled) {
      var unlockAudio = function () {
        ensureAudioContext();
        document.removeEventListener('pointerdown', unlockAudio);
        document.removeEventListener('keydown', unlockAudio);
      };
      document.addEventListener('pointerdown', unlockAudio, { passive: true });
      document.addEventListener('keydown', unlockAudio, { passive: true });
    }

    /* --- Bubble DOM Spawner --- */
    function spawnBubble(x, y) {
      if (layer.childElementCount >= maxBubbles) return;

      var bubble = document.createElement('span');
      bubble.className = 'og-bubble';

      var size = (6 + Math.random() * 11).toFixed(1);
      var driftX = ((Math.random() - 0.5) * 44).toFixed(1);
      var riseY = (-(65 + Math.random() * 80)).toFixed(1);
      var duration = (1.35 + Math.random() * 1.1).toFixed(2);
      var opacity = (0.55 + Math.random() * 0.3).toFixed(2);

      bubble.style.left = x.toFixed(1) + 'px';
      bubble.style.top = y.toFixed(1) + 'px';
      bubble.style.setProperty('--bubble-size', size + 'px');
      bubble.style.setProperty('--drift-x', driftX + 'px');
      bubble.style.setProperty('--rise-y', riseY + 'px');
      bubble.style.setProperty('--bubble-duration', duration + 's');
      bubble.style.setProperty('--bubble-opacity', opacity);

      var cleaned = false;
      function removeBubble() {
        if (cleaned) return;
        cleaned = true;
        if (bubble.parentNode) {
          bubble.parentNode.removeChild(bubble);
        }
      }

      bubble.addEventListener('animationend', removeBubble, { once: true });
      setTimeout(removeBubble, parseFloat(duration) * 1000 + 120);

      layer.appendChild(bubble);
    }

    /* --- Mouse Movement Interaction --- */
    var lastMouseX = null;
    var lastMouseY = null;
    var lastSpawnX = 0;
    var lastSpawnY = 0;
    var lastMoveTime = 0;

    if (!isTouchDevice) {
      document.addEventListener(
        'mousemove',
        function (e) {
          var prevX = lastMouseX !== null ? lastMouseX : e.clientX;
          var prevY = lastMouseY !== null ? lastMouseY : e.clientY;
          lastMouseX = e.clientX;
          lastMouseY = e.clientY;

          var now = performance.now();
          if (now - lastMoveTime < 70) return;

          var dx = e.clientX - lastSpawnX;
          var dy = e.clientY - lastSpawnY;
          var dist = Math.hypot(dx, dy);
          if (dist < 24) return;

          lastMoveTime = now;
          lastSpawnX = e.clientX;
          lastSpawnY = e.clientY;

          var trailX = e.clientX - (e.clientX - prevX) * 0.35;
          var trailY = e.clientY - (e.clientY - prevY) * 0.35;
          var count = dist > 65 ? 2 : 1;

          for (var i = 0; i < count; i++) {
            spawnBubble(
              trailX + (Math.random() - 0.5) * 18,
              trailY + (Math.random() - 0.5) * 14
            );
          }

          if (dist >= 24) {
            playBubbleSound(false);
          }
        },
        { passive: true }
      );
    }

    /* --- Scroll Interaction --- */
    var lastScrollTime = 0;
    window.addEventListener(
      'scroll',
      function () {
        var now = performance.now();
        if (now - lastScrollTime < 115) return;
        lastScrollTime = now;

        var hasCursor =
          lastMouseX !== null &&
          lastMouseY !== null &&
          lastMouseX >= 0 &&
          lastMouseX <= window.innerWidth &&
          lastMouseY >= 0 &&
          lastMouseY <= window.innerHeight;

        var originX = hasCursor
          ? lastMouseX
          : window.innerWidth * (0.25 + Math.random() * 0.5);
        var originY = hasCursor
          ? lastMouseY
          : window.innerHeight * (0.68 + Math.random() * 0.2);

        var scrollCount = isTouchDevice || isLowPower ? 1 : 2 + (Math.random() > 0.5 ? 1 : 0);
        for (var i = 0; i < scrollCount; i++) {
          spawnBubble(
            originX + (Math.random() - 0.5) * 28,
            originY + (Math.random() - 0.5) * 18
          );
        }

        playBubbleSound(true);
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     7. Animated Underwater Splash Screen & Hero Cinematic Reveal Sync
     ------------------------------------------------------------------------ */
  function revealHeroContent() {
    document.querySelectorAll('.og-hero-reveal').forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  function initSplashScreen() {
    var splash = document.getElementById('ogSplash');
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!splash || reduced || sessionStorage.getItem('oceanguard-splash-seen') === '1') {
      if (splash && splash.parentNode) splash.parentNode.removeChild(splash);
      requestAnimationFrame(revealHeroContent);
      return;
    }

    sessionStorage.setItem('oceanguard-splash-seen', '1');

    setTimeout(function () {
      splash.classList.add('og-splash--hidden');
      revealHeroContent();

      var removed = false;
      function cleanup() {
        if (removed) return;
        removed = true;
        if (splash.parentNode) splash.parentNode.removeChild(splash);
      }
      splash.addEventListener('transitionend', cleanup, { once: true });
      setTimeout(cleanup, 850);
    }, 2950);
  }

  /* ------------------------------------------------------------------------
     8. Sample Metrics Number-Counting Animation
     ------------------------------------------------------------------------ */
  function initStatCounters() {
    var numbers = document.querySelectorAll('.og-stat-number');
    if (!numbers.length) return;

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) return;

    function animateValue(el, target, suffix) {
      var duration = 1250;
      var start = performance.now();

      function step(now) {
        var progress = Math.min((now - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = Math.round(target * eased);
        el.textContent = current + suffix;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target + suffix;
        }
      }

      requestAnimationFrame(step);
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var raw = el.textContent.trim();
          var match = raw.match(/^(\d+)(.*)$/);
          if (match) {
            animateValue(el, parseInt(match[1], 10), match[2] || '');
          }
          observer.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );

    numbers.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     9. Continuous Ambient Underwater Elements (Bubbles, Particles & Light Rays)
     ------------------------------------------------------------------------ */
  function initAmbientUnderwaterElements() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    var isCompact =
      (window.matchMedia && window.matchMedia('(max-width: 767.98px)').matches) ||
      (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);

    var targets = [
      { selector: '#hero', rays: true, bubbles: isCompact ? 4 : 7, particles: isCompact ? 3 : 5 },
      { selector: '#about', rays: true, bubbles: isCompact ? 4 : 7, particles: isCompact ? 3 : 5 },
      { selector: '.og-initiatives-panel', rays: false, bubbles: isCompact ? 3 : 5, particles: isCompact ? 2 : 4 },
      { selector: '#impact', rays: true, bubbles: isCompact ? 4 : 7, particles: isCompact ? 3 : 5 },
      { selector: '.og-research-panel', rays: false, bubbles: isCompact ? 3 : 6, particles: isCompact ? 3 : 5 },
      { selector: '.og-blue-planet-panel', rays: true, bubbles: isCompact ? 3 : 6, particles: isCompact ? 3 : 5 },
      { selector: '.og-testimonials-panel', rays: false, bubbles: isCompact ? 2 : 4, particles: isCompact ? 2 : 4 },
      { selector: '#about-hero', rays: true, bubbles: isCompact ? 4 : 7, particles: isCompact ? 3 : 5 },
      { selector: '#story .og-about-white-panel', rays: false, bubbles: isCompact ? 3 : 5, particles: isCompact ? 2 : 4 },
      { selector: '#mission', rays: true, bubbles: isCompact ? 4 : 6, particles: isCompact ? 3 : 5 },
      { selector: '.og-principles-panel', rays: true, bubbles: isCompact ? 3 : 5, particles: isCompact ? 3 : 4 },
      { selector: '#approach .og-about-white-panel', rays: false, bubbles: isCompact ? 3 : 5, particles: isCompact ? 2 : 4 },
      { selector: '.og-focus-panel', rays: false, bubbles: isCompact ? 3 : 6, particles: isCompact ? 3 : 5 },
      { selector: '#why-matters', rays: true, bubbles: isCompact ? 4 : 6, particles: isCompact ? 3 : 5 },
      { selector: '#initiatives-hero', rays: true, bubbles: isCompact ? 4 : 7, particles: isCompact ? 3 : 5 },
      { selector: '.og-priorities-panel', rays: false, bubbles: isCompact ? 3 : 5, particles: isCompact ? 3 : 4 },
      { selector: '#featured-initiatives .og-about-white-panel', rays: false, bubbles: isCompact ? 3 : 5, particles: isCompact ? 2 : 4 },
      { selector: '.og-process-panel', rays: true, bubbles: isCompact ? 3 : 6, particles: isCompact ? 3 : 5 },
      { selector: '#ecosystems', rays: true, bubbles: isCompact ? 4 : 6, particles: isCompact ? 3 : 5 },
      { selector: '#research-support .og-about-white-panel', rays: false, bubbles: isCompact ? 3 : 5, particles: isCompact ? 2 : 4 },
      { selector: '#conservation-principles', rays: false, bubbles: isCompact ? 3 : 5, particles: isCompact ? 2 : 4 },
    ];

    targets.forEach(function (cfg) {
      var container = document.querySelector(cfg.selector);
      if (!container || container.querySelector('.og-ambient-layer')) return;

      var layer = document.createElement('div');
      layer.className = 'og-ambient-layer';
      layer.setAttribute('aria-hidden', 'true');

      if (cfg.rays) {
        var rays = document.createElement('div');
        rays.className = 'og-ambient-rays';
        layer.appendChild(rays);
      }

      for (var b = 0; b < cfg.bubbles; b++) {
        var bubble = document.createElement('span');
        bubble.className = 'og-ambient-bubble';
        var size = (8 + Math.random() * 14).toFixed(1);
        var x = (5 + Math.random() * 90).toFixed(1);
        var dur = (11 + Math.random() * 8).toFixed(1);
        var del = (-Math.random() * 12).toFixed(2);
        var drift = ((Math.random() - 0.5) * 42).toFixed(1);
        var op = (0.48 + Math.random() * 0.3).toFixed(2);

        bubble.style.setProperty('--ab-size', size + 'px');
        bubble.style.setProperty('--ab-x', x + '%');
        bubble.style.setProperty('--ab-dur', dur + 's');
        bubble.style.setProperty('--ab-del', del + 's');
        bubble.style.setProperty('--ab-drift', drift + 'px');
        bubble.style.setProperty('--ab-op', op);
        layer.appendChild(bubble);
      }

      for (var p = 0; p < cfg.particles; p++) {
        var particle = document.createElement('span');
        particle.className = 'og-ambient-particle';
        var pSize = (4 + Math.random() * 3.5).toFixed(1);
        var px = (6 + Math.random() * 88).toFixed(1);
        var py = (10 + Math.random() * 80).toFixed(1);
        var pDur = (9 + Math.random() * 7).toFixed(1);
        var pDel = (-Math.random() * 8).toFixed(2);
        var dx = ((Math.random() - 0.5) * 44).toFixed(1);
        var dy = (-(20 + Math.random() * 32)).toFixed(1);

        particle.style.setProperty('--ap-size', pSize + 'px');
        particle.style.setProperty('--ap-x', px + '%');
        particle.style.setProperty('--ap-y', py + '%');
        particle.style.setProperty('--ap-dur', pDur + 's');
        particle.style.setProperty('--ap-del', pDel + 's');
        particle.style.setProperty('--ap-dx', dx + 'px');
        particle.style.setProperty('--ap-dy', dy + 'px');
        layer.appendChild(particle);
      }

      container.insertBefore(layer, container.firstChild);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initSplashScreen();
    initAmbientUnderwaterElements();
    initScrollReveal();
    initStatCounters();
    initTestimonials();
    initResearchModal();
    initNewsletter();
    initVideoFallback();
    initUnderwaterBubbles();
  });
})();

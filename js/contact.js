/**
 * OceanGuard – Contact Page Interactivity
 * Centralizes demonstration contact configuration, handles frontend form validation
 * with demonstration submission state, IST office-hours highlighting, and ambient effects.
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Centralized Demonstration Contact Configuration
     ------------------------------------------------------------------------ */
  var CONTACT_CONFIG = {
    centreName: 'OceanGuard Marine Research Centre',
    address: 'Coastal Research Avenue, Chennai, Tamil Nadu, India.',
    phoneDisplay: '+91 00000 00000',
    phoneHref: 'tel:+910000000000',
    email: 'hello@oceanguard.example',
    scheduleByDay: {
      0: { label: 'Sunday', hours: 'Closed (Demo Schedule)', open: false },
      1: { label: 'Monday', hours: '9:00 AM – 5:30 PM IST (Demo Schedule)', open: true },
      2: { label: 'Tuesday', hours: '9:00 AM – 5:30 PM IST (Demo Schedule)', open: true },
      3: { label: 'Wednesday', hours: '9:00 AM – 5:30 PM IST (Demo Schedule)', open: true },
      4: { label: 'Thursday', hours: '9:00 AM – 5:30 PM IST (Demo Schedule)', open: true },
      5: { label: 'Friday', hours: '9:00 AM – 5:30 PM IST (Demo Schedule)', open: true },
      6: { label: 'Saturday', hours: '9:00 AM – 1:00 PM IST (Demo Schedule)', open: true },
    },
  };

  function applyContactConfig() {
    var nameEl = document.getElementById('ogCfgCentreName');
    var addrEl = document.getElementById('ogCfgAddress');
    var phoneEl = document.getElementById('ogCfgPhone');
    var emailEl = document.getElementById('ogCfgEmail');

    if (nameEl) nameEl.textContent = CONTACT_CONFIG.centreName;
    if (addrEl) addrEl.textContent = CONTACT_CONFIG.address;
    if (phoneEl) {
      phoneEl.textContent = CONTACT_CONFIG.phoneDisplay;
      phoneEl.setAttribute('href', CONTACT_CONFIG.phoneHref);
    }
    if (emailEl) {
      emailEl.textContent = CONTACT_CONFIG.email;
      emailEl.setAttribute('href', 'mailto:' + CONTACT_CONFIG.email);
    }
  }

  /* ------------------------------------------------------------------------
     Social Demonstration Placeholders
     ------------------------------------------------------------------------ */
  function initDemoSocials() {
    var statusEl = document.getElementById('ogSocialDemoStatus');
    document.querySelectorAll('.js-demo-social').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        if (!statusEl) return;
        var net = btn.getAttribute('data-network') || 'Social';
        statusEl.textContent = net + ' link is a demonstration placeholder.';
      });
    });
  }

  /* ------------------------------------------------------------------------
     Contact Form Validation & Demonstration Submission
     ------------------------------------------------------------------------ */
  function initContactForm() {
    var form = document.getElementById('ogContactForm');
    var successPanel = document.getElementById('ogFormSuccess');
    var successName = document.getElementById('ogSuccessName');
    var submitBtn = document.getElementById('ogSubmitBtn');
    var resetBtn = document.getElementById('ogResetFormBtn');

    var fullName = document.getElementById('ogFullName');
    var email = document.getElementById('ogEmail');
    var phone = document.getElementById('ogPhone');
    var subject = document.getElementById('ogSubject');
    var message = document.getElementById('ogMessage');
    var consent = document.getElementById('ogConsent');

    var errors = {
      fullName: document.getElementById('ogFullNameError'),
      email: document.getElementById('ogEmailError'),
      phone: document.getElementById('ogPhoneError'),
      subject: document.getElementById('ogSubjectError'),
      message: document.getElementById('ogMessageError'),
      consent: document.getElementById('ogConsentError'),
    };

    if (!form || !successPanel) return;

    function setError(inputEl, errorEl, msg) {
      if (inputEl) inputEl.classList.toggle('is-invalid', Boolean(msg));
      if (errorEl) errorEl.textContent = msg || '';
      return !msg;
    }

    function validate() {
      var ok = true;
      var nameVal = fullName.value.trim();
      var emailVal = email.value.trim();
      var phoneVal = phone.value.trim();
      var subjectVal = subject.value.trim();
      var msgVal = message.value.trim();

      if (nameVal.length < 2) {
        ok = setError(fullName, errors.fullName, 'Please enter your full name.') && ok;
      } else {
        setError(fullName, errors.fullName, '');
      }

      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        ok = setError(email, errors.email, 'Please enter a valid email address.') && ok;
      } else {
        setError(email, errors.email, '');
      }

      if (phoneVal) {
        var phoneRegex = /^(\+?\d{1,4}[\s-]?)?(\(?\d{2,5}\)?[\s-]?)?[\d\s-]{6,14}$/;
        if (!phoneRegex.test(phoneVal)) {
          ok = setError(phone, errors.phone, 'Please enter a valid phone number (e.g. +91 98765 43210).') && ok;
        } else {
          setError(phone, errors.phone, '');
        }
      } else {
        setError(phone, errors.phone, '');
      }

      if (!subjectVal) {
        ok = setError(subject, errors.subject, 'Please select a subject.') && ok;
      } else {
        setError(subject, errors.subject, '');
      }

      if (msgVal.length < 10) {
        ok = setError(message, errors.message, 'Please enter a message (at least 10 characters).') && ok;
      } else {
        setError(message, errors.message, '');
      }

      if (!consent.checked) {
        ok = setError(null, errors.consent, 'Please confirm your consent to be contacted.') && ok;
      } else {
        setError(null, errors.consent, '');
      }

      return ok;
    }

    // Clear inline error as user types/changes
    [fullName, email, phone, subject, message].forEach(function (el) {
      el.addEventListener('input', function () {
        el.classList.remove('is-invalid');
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;

      var btnText = submitBtn.querySelector('.js-btn-text');
      submitBtn.disabled = true;
      if (btnText) btnText.textContent = 'Validating...';

      // Ready for future backend API integration (no personal data persisted in localStorage)
      window.setTimeout(function () {
        submitBtn.disabled = false;
        if (btnText) btnText.textContent = 'Send Message';
        if (successName) successName.textContent = fullName.value.trim();
        form.classList.add('d-none');
        successPanel.classList.remove('d-none');
      }, 450);
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        Object.keys(errors).forEach(function (k) {
          if (errors[k]) errors[k].textContent = '';
        });
        [fullName, email, phone, subject, message].forEach(function (el) {
          el.classList.remove('is-invalid');
        });
        successPanel.classList.add('d-none');
        form.classList.remove('d-none');
      });
    }
  }

  /* ------------------------------------------------------------------------
     IST Office Hours Current-Day Highlight
     ------------------------------------------------------------------------ */
  function initOfficeHours() {
    var statusEl = document.getElementById('ogTodayStatus');
    var dayCards = document.querySelectorAll('.og-cnt-day');
    if (!statusEl || !dayCards.length) return;

    // Determine current day in Indian Standard Time (Asia/Kolkata)
    var istNow = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
    var dayIdx = istNow.getDay(); // 0 = Sun .. 6 = Sat
    var todayInfo = CONTACT_CONFIG.scheduleByDay[dayIdx];

    dayCards.forEach(function (card) {
      var isToday = Number(card.getAttribute('data-day')) === dayIdx;
      card.classList.toggle('is-today', isToday);
    });

    if (todayInfo) {
      statusEl.innerHTML =
        '<i class="bi bi-calendar-check" aria-hidden="true"></i>' +
        '<span>Today (' +
        todayInfo.label +
        '): ' +
        todayInfo.hours +
        '</span>';
    }
  }

  /* ------------------------------------------------------------------------
     Ambient Underwater Rays & Bubbles
     ------------------------------------------------------------------------ */
  function initContactAmbient() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    ['#contact-hero', '#contact-cta'].forEach(function (sel) {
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
        b.style.setProperty('--ab-del', (-i * 2.2) + 's');
        b.style.setProperty('--ab-drift', (i % 2 === 0 ? 18 : -18) + 'px');
        b.style.setProperty('--ab-op', '0.52');
        layer.appendChild(b);
      }

      el.insertBefore(layer, el.firstChild);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyContactConfig();
    initDemoSocials();
    initContactForm();
    initOfficeHours();
    initContactAmbient();
  });
})();

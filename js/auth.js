/**
 * OceanGuard – Login & Sign Up Interactivity
 * Handles theme sync, back navigation, password visibility toggle,
 * demonstration social buttons, and frontend form validation.
 */
(function () {
  'use strict';

  function initAuthTheme() {
    var btn = document.getElementById('ogAuthThemeToggle');
    if (!btn) return;
    function sync() {
      var isLight = (document.documentElement.getAttribute('data-theme') || 'dark') === 'light';
      var icon = btn.querySelector('i');
      if (icon) icon.className = isLight ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
    }
    sync();
    btn.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme') || 'dark';
      var next = cur === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {}
      sync();
    });
  }

  function initBackButton() {
    var backBtn = document.getElementById('ogAuthBackBtn');
    if (!backBtn) return;
    backBtn.addEventListener('click', function (e) {
      if (window.history.length > 1 && document.referrer && document.referrer.indexOf(window.location.host) !== -1) {
        e.preventDefault();
        window.history.back();
      }
    });
  }

  function initPasswordToggles() {
    document.querySelectorAll('.js-pw-toggle').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-target');
        var input = document.getElementById(targetId);
        var icon = btn.querySelector('i');
        if (!input) return;
        var isPw = input.type === 'password';
        input.type = isPw ? 'text' : 'password';
        if (icon) icon.className = isPw ? 'bi bi-eye-slash' : 'bi bi-eye';
      });
    });
  }

  function initSocialButtons() {
    var note = document.getElementById('ogAuthSocialNote');
    document.querySelectorAll('.js-auth-social').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!note) return;
        var provider = btn.getAttribute('data-provider') || 'Social';
        note.textContent = provider + ' sign-in is a demonstration UI placeholder.';
      });
    });
  }

  function initAuthForm() {
    var form = document.getElementById('ogAuthForm');
    var success = document.getElementById('ogAuthSuccess');
    if (!form || !success) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;

      var nameEl = document.getElementById('ogAuthName');
      var nameErr = document.getElementById('ogAuthNameErr');
      if (nameEl && nameErr) {
        if (nameEl.value.trim().length < 2) {
          nameEl.classList.add('is-invalid');
          nameErr.textContent = 'Please enter your full name.';
          valid = false;
        } else {
          nameEl.classList.remove('is-invalid');
          nameErr.textContent = '';
        }
      }

      var emailEl = document.getElementById('ogAuthEmail');
      var emailErr = document.getElementById('ogAuthEmailErr');
      var emailOk = emailEl && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim());
      if (emailEl && emailErr) {
        if (!emailOk) {
          emailEl.classList.add('is-invalid');
          emailErr.textContent = 'Please enter a valid email address.';
          valid = false;
        } else {
          emailEl.classList.remove('is-invalid');
          emailErr.textContent = '';
        }
      }

      var pwEl = document.getElementById('ogAuthPassword');
      var pwErr = document.getElementById('ogAuthPasswordErr');
      if (pwEl && pwErr) {
        if (pwEl.value.length < 6) {
          pwEl.classList.add('is-invalid');
          pwErr.textContent = 'Password must be at least 6 characters.';
          valid = false;
        } else {
          pwEl.classList.remove('is-invalid');
          pwErr.textContent = '';
        }
      }

      var confirmEl = document.getElementById('ogAuthConfirm');
      var confirmErr = document.getElementById('ogAuthConfirmErr');
      if (confirmEl && confirmErr && pwEl) {
        if (confirmEl.value !== pwEl.value || !confirmEl.value) {
          confirmEl.classList.add('is-invalid');
          confirmErr.textContent = 'Passwords do not match.';
          valid = false;
        } else {
          confirmEl.classList.remove('is-invalid');
          confirmErr.textContent = '';
        }
      }

      if (!valid) return;
      form.classList.add('d-none');
      success.classList.remove('d-none');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initAuthTheme();
    initBackButton();
    initPasswordToggles();
    initSocialButtons();
    initAuthForm();
  });
})();

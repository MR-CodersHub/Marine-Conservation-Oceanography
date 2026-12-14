/**
 * OceanGuard Reusable Navbar Component
 * Renders the fixed top navigation bar into #navbar-mount with single-line desktop
 * layout, Dark/Light Mode theme toggle with localStorage persistence, and mobile drawer.
 */
(function () {
  'use strict';

  var THEME_KEY = 'theme';
  var SOUND_KEY = 'soundEnabled';

  function getSavedTheme() {
    return localStorage.getItem(THEME_KEY) || 'dark';
  }

  function isSoundSavedEnabled() {
    return localStorage.getItem(SOUND_KEY) === 'true';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);

    var buttons = document.querySelectorAll('.js-theme-toggle');
    buttons.forEach(function (btn) {
      var icon = btn.querySelector('i');
      var label = btn.querySelector('.js-theme-label');
      var isLight = theme === 'light';

      btn.setAttribute('aria-pressed', String(isLight));
      btn.setAttribute('aria-label', isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode');
      btn.setAttribute('title', isLight ? 'Light Mode (Click for Dark Mode)' : 'Dark Mode (Click for Light Mode)');

      if (icon) {
        icon.className = isLight ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
      }
      if (label) {
        label.textContent = isLight ? 'Light Mode' : 'Dark Mode';
      }
    });
  }

  function applySoundState(isEnabled, fromUserGesture) {
    localStorage.setItem(SOUND_KEY, String(Boolean(isEnabled)));

    document.querySelectorAll('.js-sound-toggle').forEach(function (btn) {
      var icon = btn.querySelector('i');
      var label = btn.querySelector('.js-sound-label');

      btn.setAttribute('aria-pressed', String(Boolean(isEnabled)));
      btn.setAttribute('aria-label', isEnabled ? 'Mute Bubble Sounds' : 'Enable Bubble Sounds');
      btn.setAttribute('title', isEnabled ? 'Bubble Sound: On (Click to Mute)' : 'Bubble Sound: Muted (Click to Enable)');

      if (icon) {
        icon.className = isEnabled ? 'bi bi-volume-up-fill' : 'bi bi-volume-mute-fill';
      }
      if (label) {
        label.textContent = isEnabled ? 'Sound: On' : 'Sound: Muted';
      }
    });

    window.dispatchEvent(
      new CustomEvent('og:sound-change', {
        detail: { enabled: Boolean(isEnabled), fromUserGesture: Boolean(fromUserGesture) },
      })
    );
  }

  function toggleSound() {
    applySoundState(!isSoundSavedEnabled(), true);
  }

  function toggleTheme() {
    var current = document.documentElement.getAttribute('data-theme') || getSavedTheme();
    applyTheme(current === 'light' ? 'dark' : 'light');
  }

  function renderNavbar() {
    var mount = document.getElementById('navbar-mount');
    if (!mount) return;

    var path = window.location.pathname.toLowerCase();
    var isAboutPage = path.endsWith('/about.html') || path.endsWith('\\about.html') || path === 'about.html';
    var isInitiativesPage =
      path.endsWith('/initiatives.html') || path.endsWith('\\initiatives.html') || path === 'initiatives.html';
    var isImpactPage = path.endsWith('/impact.html') || path.endsWith('\\impact.html') || path === 'impact.html';
    var isResearchPage =
      path.endsWith('/research.html') || path.endsWith('\\research.html') || path === 'research.html';
    var isBluePlanetPage =
      path.endsWith('/blue-planet.html') || path.endsWith('\\blue-planet.html') || path === 'blue-planet.html';
    var isContactPage = path.endsWith('/contact.html') || path.endsWith('\\contact.html') || path === 'contact.html';
    var isUserDashboardPage =
      path.endsWith('/user-dashboard.html') ||
      path.endsWith('\\user-dashboard.html') ||
      path === 'user-dashboard.html';
    var isHomePage =
      !isAboutPage &&
      !isInitiativesPage &&
      !isImpactPage &&
      !isResearchPage &&
      !isBluePlanetPage &&
      !isContactPage &&
      !isUserDashboardPage;
    var homePrefix = isHomePage ? '' : 'index.html';

    mount.innerHTML = `
      <header class="og-navbar d-flex align-items-center" role="banner">
        <div class="container-xl d-flex align-items-center justify-content-between">
          <a href="${homePrefix || '#hero'}" class="og-brand" aria-label="OceanGuard Home">
            <span class="og-brand-mark" aria-hidden="true">
              <img src="components/logo.png" alt="" class="og-brand-logo-img" />
            </span>
            <span>OceanGuard</span>
          </a>

          <nav class="d-none d-lg-block" aria-label="Primary Navigation">
            <ul class="og-nav-links">
              <li><a href="${isHomePage ? '#hero' : 'index.html'}" class="og-nav-link ${isHomePage ? 'active' : ''}">Home</a></li>
              <li><a href="about.html" class="og-nav-link ${isAboutPage ? 'active' : ''}">About</a></li>
              <li><a href="initiatives.html" class="og-nav-link ${isInitiativesPage ? 'active' : ''}">Initiatives</a></li>
              <li><a href="impact.html" class="og-nav-link ${isImpactPage ? 'active' : ''}">Impact</a></li>
              <li><a href="research.html" class="og-nav-link ${isResearchPage ? 'active' : ''}">Research</a></li>
              <li><a href="blue-planet.html" class="og-nav-link ${isBluePlanetPage ? 'active' : ''}">Blue Planet</a></li>
              <li><a href="contact.html" class="og-nav-link ${isContactPage ? 'active' : ''}">Contact</a></li>
            </ul>
          </nav>

          <div class="d-none d-lg-flex align-items-center gap-2">
            <button
              type="button"
              class="og-theme-toggle js-sound-toggle"
              aria-label="Enable Bubble Sounds"
              aria-pressed="false"
            >
              <i class="bi bi-volume-mute-fill" aria-hidden="true"></i>
            </button>
            <button
              type="button"
              class="og-theme-toggle js-theme-toggle"
              aria-label="Switch to Light Mode"
              aria-pressed="false"
            >
              <i class="bi bi-moon-stars-fill" aria-hidden="true"></i>
            </button>
            <a href="${homePrefix}#contact" class="og-nav-cta">Get Involved</a>
            <div class="dropdown">
              <button
                type="button"
                class="og-theme-toggle dropdown-toggle og-profile-toggle"
                id="ogProfileDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                aria-label="Profile Menu"
                title="Workspace & Account Menu"
              >
                <i class="bi bi-person-circle" aria-hidden="true"></i>
              </button>
              <ul class="dropdown-menu dropdown-menu-end og-profile-menu" aria-labelledby="ogProfileDropdown">
                <li><a class="dropdown-item" href="login.html">Login</a></li>
                <li><a class="dropdown-item" href="signup.html">Sign Up</a></li>
                <li><hr class="dropdown-divider" /></li>
                <li><a class="dropdown-item ${isUserDashboardPage ? 'active' : ''}" href="user-dashboard.html">Research Dashboard</a></li>
              </ul>
            </div>
          </div>

          <div class="d-flex d-lg-none align-items-center gap-2">
            <button
              type="button"
              class="og-theme-toggle js-sound-toggle"
              aria-label="Enable Bubble Sounds"
              aria-pressed="false"
            >
              <i class="bi bi-volume-mute-fill" aria-hidden="true"></i>
            </button>
            <button
              type="button"
              class="og-theme-toggle js-theme-toggle"
              aria-label="Switch to Light Mode"
              aria-pressed="false"
            >
              <i class="bi bi-moon-stars-fill" aria-hidden="true"></i>
            </button>
            <button
              type="button"
              class="og-navbar-toggler"
              id="ogNavToggle"
              aria-controls="ogMobileDrawer"
              aria-expanded="false"
              aria-label="Toggle navigation menu"
            >
              <i class="bi bi-list fs-4" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </header>

      <div id="ogMobileDrawer" class="og-mobile-drawer d-lg-none d-none" role="region" aria-label="Mobile Navigation">
        <ul class="list-unstyled d-flex flex-column gap-3 mb-3">
          <li><a href="${isHomePage ? '#hero' : 'index.html'}" class="og-nav-link d-block ${isHomePage ? 'active' : ''}">Home</a></li>
          <li><a href="about.html" class="og-nav-link d-block ${isAboutPage ? 'active' : ''}">About</a></li>
          <li><a href="initiatives.html" class="og-nav-link d-block ${isInitiativesPage ? 'active' : ''}">Initiatives</a></li>
          <li><a href="impact.html" class="og-nav-link d-block ${isImpactPage ? 'active' : ''}">Impact</a></li>
          <li><a href="research.html" class="og-nav-link d-block ${isResearchPage ? 'active' : ''}">Research</a></li>
          <li><a href="blue-planet.html" class="og-nav-link d-block ${isBluePlanetPage ? 'active' : ''}">Blue Planet</a></li>
          <li><a href="contact.html" class="og-nav-link d-block ${isContactPage ? 'active' : ''}">Contact</a></li>
        </ul>
        <div class="d-flex flex-column gap-2">
          <button type="button" class="og-nav-cta w-100 js-sound-toggle gap-2">
            <i class="bi bi-volume-mute-fill" aria-hidden="true"></i>
            <span class="js-sound-label">Sound: Muted</span>
          </button>
          <button type="button" class="og-nav-cta w-100 js-theme-toggle gap-2">
            <i class="bi bi-moon-stars-fill" aria-hidden="true"></i>
            <span class="js-theme-label">Dark Mode</span>
          </button>
          <a href="${homePrefix}#contact" class="og-nav-cta w-100">Get Involved</a>
          <a href="user-dashboard.html" class="og-nav-cta w-100 ${isUserDashboardPage ? 'active' : ''}">Research Dashboard</a>
          <div class="d-flex gap-2">
            <a href="login.html" class="og-nav-cta w-50">Login</a>
            <a href="signup.html" class="og-nav-cta w-50">Sign Up</a>
          </div>
        </div>
      </div>
    `;

    // Initialize saved theme and sound state, then bind toggle handlers
    applyTheme(getSavedTheme());
    applySoundState(isSoundSavedEnabled(), false);

    document.querySelectorAll('.js-theme-toggle').forEach(function (btn) {
      btn.addEventListener('click', toggleTheme);
    });

    document.querySelectorAll('.js-sound-toggle').forEach(function (btn) {
      btn.addEventListener('click', toggleSound);
    });

    var toggleBtn = document.getElementById('ogNavToggle');
    var drawer = document.getElementById('ogMobileDrawer');

    if (toggleBtn && drawer) {
      toggleBtn.addEventListener('click', function () {
        var isOpen = !drawer.classList.contains('d-none');
        drawer.classList.toggle('d-none', isOpen);
        toggleBtn.setAttribute('aria-expanded', String(!isOpen));
      });

      drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          drawer.classList.add('d-none');
          toggleBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderNavbar);
  } else {
    renderNavbar();
  }
})();

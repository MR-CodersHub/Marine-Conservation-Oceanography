/**
 * OceanGuard Reusable Footer Component
 * Renders the multi-column dark navy footer into #footer-mount.
 */
(function () {
  'use strict';

  function renderFooter() {
    const mount = document.getElementById('footer-mount');
    if (!mount) return;

    const path = window.location.pathname.toLowerCase();
    const isAboutPage = path.endsWith('/about.html') || path.endsWith('\\about.html') || path === 'about.html';
    const isInitiativesPage =
      path.endsWith('/initiatives.html') || path.endsWith('\\initiatives.html') || path === 'initiatives.html';
    const isImpactPage = path.endsWith('/impact.html') || path.endsWith('\\impact.html') || path === 'impact.html';
    const isResearchPage =
      path.endsWith('/research.html') || path.endsWith('\\research.html') || path === 'research.html';
    const isBluePlanetPage =
      path.endsWith('/blue-planet.html') || path.endsWith('\\blue-planet.html') || path === 'blue-planet.html';
    const isContactPage = path.endsWith('/contact.html') || path.endsWith('\\contact.html') || path === 'contact.html';
    const isUserDashboardPage =
      path.endsWith('/user-dashboard.html') ||
      path.endsWith('\\user-dashboard.html') ||
      path === 'user-dashboard.html';
    const isHomePage =
      !isAboutPage &&
      !isInitiativesPage &&
      !isImpactPage &&
      !isResearchPage &&
      !isBluePlanetPage &&
      !isContactPage &&
      !isUserDashboardPage;
    const homePrefix = isHomePage ? '' : 'index.html';

    mount.innerHTML = `
      <footer class="og-footer" role="contentinfo">
        <div class="og-footer-container og-reveal">
          <div class="row gy-5">
            <!-- Brand & Summary -->
            <div class="col-lg-4 col-md-6">
              <a href="${homePrefix || '#hero'}" class="og-brand" aria-label="OceanGuard Home">
                <span class="og-brand-mark" aria-hidden="true">
                  <img src="components/logo.png" alt="" class="og-brand-logo-img" />
                </span>
                <span>OceanGuard</span>
              </a>
              <p class="og-footer-desc">
                Advancing marine conservation, coral reef restoration, and oceanographic field research to safeguard ocean ecosystems for future generations.
              </p>
              <a href="${homePrefix}#research" class="og-btn og-btn--white">Explore Research</a>
            </div>

            <!-- Get in Touch -->
            <div class="col-lg-3 col-md-6">
              <h3 class="og-footer-col-title">Get in Touch</h3>
              <ul class="og-footer-list">
                <li><a href="mailto:research@oceanguard.org">research@oceanguard.org</a></li>
                <li><a href="tel:+18005550194">+1 (800) 555-0194</a></li>
                <li class="pt-2 text-white-50">
                  420 Coastal Observatory Way<br />
                  Monterey Bay, CA 93940
                </li>
              </ul>
            </div>

            <!-- Quick Links -->
            <div class="col-lg-2 col-md-6">
              <h3 class="og-footer-col-title">Quick Links</h3>
              <ul class="og-footer-list">
                <li><a href="${isHomePage ? '#hero' : 'index.html'}">Home</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="initiatives.html">Initiatives</a></li>
                <li><a href="impact.html">Impact</a></li>
                <li><a href="research.html">Research</a></li>
                <li><a href="contact.html">Contact</a></li>
              </ul>
            </div>

            <!-- Explore OceanGuard -->
            <div class="col-lg-3 col-md-6">
              <h3 class="og-footer-col-title">Explore OceanGuard</h3>
              <ul class="og-footer-list">
                <li><a href="${homePrefix}#initiatives">Marine Biodiversity</a></li>
                <li><a href="${homePrefix}#initiatives">Coral Reef Restoration</a></li>
                <li><a href="${homePrefix}#initiatives">Ocean Pollution Monitoring</a></li>
                <li><a href="${homePrefix}#research">Deep-Sea Studies</a></li>
                <li><a href="${homePrefix}#voices">Community Voices</a></li>
              </ul>
            </div>
          </div>

          <div class="og-footer-bottom">
            <div class="og-footer-legal">
              <a href="${homePrefix}#newsletter">Privacy Policy</a>
              <a href="${homePrefix}#research">Research Ethics</a>
            </div>

            <div class="og-footer-social" aria-label="Social Media Links">
              <a href="${homePrefix}#contact" class="og-social-icon" aria-label="Instagram">
                <i class="bi bi-instagram" aria-hidden="true"></i>
              </a>
              <a href="${homePrefix}#contact" class="og-social-icon" aria-label="LinkedIn">
                <i class="bi bi-linkedin" aria-hidden="true"></i>
              </a>
              <a href="${homePrefix}#contact" class="og-social-icon" aria-label="YouTube">
                <i class="bi bi-youtube" aria-hidden="true"></i>
              </a>
              <a href="${homePrefix}#contact" class="og-social-icon" aria-label="X / Twitter">
                <i class="bi bi-twitter-x" aria-hidden="true"></i>
              </a>
            </div>

            <div>
              &copy; 2026 OceanGuard Marine Conservation &amp; Oceanography. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderFooter);
  } else {
    renderFooter();
  }
})();

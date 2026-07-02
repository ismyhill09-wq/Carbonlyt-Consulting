// ── Inject shared nav & footer into every page

const NAV_HTML = `
<nav>
  <div class="container nav-inner">
    <a href="../index.html" class="nav-logo">
      <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="18" cy="18" r="10" stroke="#CCFF00" stroke-width="2.5" stroke-dasharray="48 12" stroke-linecap="round"/>
        <line x1="18" y1="4" x2="18" y2="0" stroke="#CCFF00" stroke-width="2" stroke-linecap="round"/>
        <line x1="29" y1="9" x2="32" y2="6" stroke="#CCFF00" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>
        <line x1="32" y1="18" x2="36" y2="18" stroke="#CCFF00" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>
        <circle cx="18" cy="18" r="3" fill="#CCFF00"/>
      </svg>
      Carbon<span>lyt</span>
    </a>
    <ul class="nav-links">
      <li><a href="../pages/about.html">About</a></li>
      <li><a href="../pages/services.html">Services</a></li>
      <li><a href="../pages/insights.html">Insights</a></li>
      <li><a href="../pages/contact.html">Contact</a></li>
    </ul>
    <a href="../pages/contact.html" class="nav-cta">Get Started</a>
    <button class="hamburger" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
  </div>
  <div class="mobile-menu">
    <a href="../pages/about.html">About</a>
    <a href="../pages/services.html">Services</a>
    <a href="../pages/insights.html">Insights</a>
    <a href="../pages/contact.html">Contact</a>
    <a href="../pages/contact.html" class="btn-primary" style="text-align:center;margin-top:0.5rem;">Get Started</a>
  </div>
</nav>`;

const FOOTER_HTML = `
<footer>
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="../index.html" class="nav-logo" style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.2rem;letter-spacing:-0.02em;display:flex;align-items:center;gap:8px;color:#F4FAF6;">
          <svg width="28" height="28" viewBox="0 0 36 36" fill="none">
            <circle cx="18" cy="18" r="10" stroke="#CCFF00" stroke-width="2.5" stroke-dasharray="48 12" stroke-linecap="round"/>
            <circle cx="18" cy="18" r="3" fill="#CCFF00"/>
          </svg>
          Carbon<span style="color:#CCFF00;">lyt</span>
        </a>
        <p>Lighting the path to zero. Global climate intelligence through consulting, analytics, and education.</p>
      </div>
      <div class="footer-col">
        <h4>Services</h4>
        <ul>
          <li><a href="../pages/services.html#consult">Consulting</a></li>
          <li><a href="../pages/services.html#analyse">Analytics</a></li>
          <li><a href="../pages/services.html#educate">Education</a></li>
          <li><a href="../pages/contact.html">Carbon Audit</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="../pages/about.html">About Us</a></li>
          <li><a href="../pages/insights.html">Insights</a></li>
          <li><a href="../pages/contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Connect</h4>
        <ul>
          <li><a href="#">LinkedIn</a></li>
          <li><a href="#">Medium</a></li>
          <li><a href="#">YouTube</a></li>
          <li><a href="#">Twitter/X</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2026 <span>Carbonlyt</span>. All rights reserved.</p>
      <p>Lighting the Path to Zero.</p>
    </div>
  </div>
</footer>`;

// Fix hrefs for root-level index.html
function fixRootLinks(html) {
  return html
    .replace(/href="\.\.\/index\.html"/g, 'href="index.html"')
    .replace(/href="\.\.\/pages\//g, 'href="pages/');
}

document.addEventListener('DOMContentLoaded', () => {
  const isRoot = !window.location.pathname.includes('/pages/');

  // Inject nav
  const navTarget = document.getElementById('nav-placeholder');
  if (navTarget) navTarget.outerHTML = isRoot ? fixRootLinks(NAV_HTML) : NAV_HTML;

  // Inject footer
  const footerTarget = document.getElementById('footer-placeholder');
  if (footerTarget) footerTarget.outerHTML = isRoot ? fixRootLinks(FOOTER_HTML) : FOOTER_HTML;
});

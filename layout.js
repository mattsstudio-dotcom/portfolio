// 1. Inject Shared Header & Footer Styles
const sharedStyles = document.createElement('style');
sharedStyles.textContent = `
  /* Pinned Top Header */
  .navbar {
    position: sticky;
    top: 0;
    z-index: 1000;
    background-color: #000000;
    color: #ffffff;
    width: 100%;
  }
  .nav-content {
    padding: 0.9rem 1.5rem;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
  }
  .brand-text {
    color: #ffffff;
    font-weight: 600;
    text-decoration: none;
    font-size: 1.5rem;
    justify-self: start;
  }
  .logo {
    display: flex;
    align-items: center;
    justify-self: center;
  }
  .logo img {
    height: 45px;
    width: auto;
    display: block;
  }
  .nav-links {
    justify-self: end;
  }
  .nav-links a {
    color: #ffffff;
    text-decoration: none;
    margin-left: 2rem;
    font-size: 1.5rem;
    font-weight: 500;
    transition: opacity 0.2s;
  }
  .nav-links a:hover { opacity: 0.7; }

  /* Bottom Contact Footer */
  .site-footer {
    background-color: #000000;
    color: #ffffff;
    width: 100%;
    padding: 3.5rem 2.5rem 2.5rem;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-top: auto;
  }
  .footer-heading {
    font-size: 1.75rem;
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: 0.35rem;
  }
  .footer-sub {
    font-size: 0.9rem;
    font-weight: 600;
    margin-bottom: 1.5rem;
  }
  .footer-email {
    font-size: 0.9rem;
    font-weight: 600;
  }
  .footer-email a {
    color: #ffffff;
    text-decoration: none;
  }
  .footer-email a:hover { text-decoration: underline; }
  .footer-social {
    color: #ffffff;
    display: inline-flex;
    transition: opacity 0.2s;
  }
  .footer-social:hover { opacity: 0.7; }

  @media (max-width: 600px) {
    .site-footer {
      padding: 2.5rem 1.5rem 2rem;
    }
    .footer-heading {
      font-size: 1.45rem;
    }
  }
`;
document.head.appendChild(sharedStyles);

// 2. Inject Header HTML
const headerTarget = document.getElementById('shared-header');
if (headerTarget) {
  headerTarget.outerHTML = `
    <nav class="navbar">
      <div class="nav-content">
        <a href="index.html" class="brand-text">Matt's Studio</a>
        <a href="index.html" class="logo">
          <img src="M LOGO WHITE.png" alt="Logo">
        </a>
        <div class="nav-links">
          <a href="index.html#projects">Projects</a>
          <a href="index.html#about">About</a>
        </div>
      </div>
    </nav>
  `;
}

// 3. Inject Footer HTML
const footerTarget = document.getElementById('shared-footer');
if (footerTarget) {
  footerTarget.outerHTML = `
    <footer class="site-footer">
      <div class="footer-info">
        <h2 class="footer-heading">Don’t be a stranger!</h2>
        <p class="footer-sub">Get in touch</p>
        <p class="footer-email">Enquiries: <a href="mailto:matthewlewis0605@gmail.com">matthewlewis0605@gmail.com</a></p>
      </div>
      <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" class="footer-social" aria-label="Instagram">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      </a>
    </footer>
  `;
}

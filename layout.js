(function () {
  const SHARED_CONFIG = {
    sidebarWidth: '260px',
    logoWidth: '48px',
    logoHeight: '48px',
    mobileBreakpoint: '768px'
  };

  function injectSharedStyles() {
    if (document.getElementById('shared-layout-styles')) return;
    const style = document.createElement('style');
    style.id = 'shared-layout-styles';
    style.textContent = `
      :root {
        --shared-sidebar-width: ${SHARED_CONFIG.sidebarWidth};
        --shared-logo-width: ${SHARED_CONFIG.logoWidth};
        --shared-logo-height: ${SHARED_CONFIG.logoHeight};
      }

      /* Fixed Left Sidebar */
      .sidebar {
        position: fixed;
        top: 0;
        left: 0;
        width: var(--shared-sidebar-width);
        height: 100vh;
        background-color: #111111;
        color: #ffffff;
        padding: 2.5rem 2rem;
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        z-index: 200;
      }

      .brand {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
      }

      .brand > a:first-child {
        display: block;
        width: var(--shared-logo-width);
        height: var(--shared-logo-height);
        flex-shrink: 0;
      }

      .brand img {
        width: var(--shared-logo-width);
        height: var(--shared-logo-height);
        object-fit: contain;
        display: block;
        flex-shrink: 0;
      }

      .site-name {
        font-family: 'Instrument Sans', sans-serif;
        font-size: 1.5rem;
        font-weight: 700;
        letter-spacing: -0.02em;
        line-height: 1.2;
        color: #ffffff;
        text-decoration: none;
        flex-shrink: 0;
      }

      .sidebar-description-link {
        text-decoration: none;
        display: block;
        flex-shrink: 0;
      }

      .sidebar-description-link .sidebar-description {
        color: #a3a3a3;
        font-size: 0.875rem;
        line-height: 1.5;
        margin-top: 0.25rem;
        max-width: 200px;
        min-height: 3.9375rem;
        transition: color 0.2s ease;
      }

      .sidebar-description-link:hover .sidebar-description,
      .sidebar-description-link.is-active .sidebar-description {
        color: #ffffff;
      }

      .nav-links {
        display: flex;
        flex-direction: column;
        gap: 0.85rem;
        margin-top: 4.5rem;
        flex-shrink: 0;
      }

      .nav-links a {
        color: #a3a3a3;
        text-decoration: none;
        font-size: 0.95rem;
        font-weight: 500;
        line-height: 1.4;
        transition: color 0.2s ease;
      }

      .nav-links a:hover,
      .nav-links a.is-active {
        color: #ffffff;
      }

      @media (max-width: ${SHARED_CONFIG.mobileBreakpoint}) {
        .sidebar {
          position: static;
          width: 100%;
          height: auto;
          flex-direction: row;
          align-items: center;
          padding: 1.25rem 1.5rem;
        }

        .nav-links {
          flex-direction: row;
          flex-wrap: wrap;
          margin-top: 0;
          gap: 1rem;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function injectSidebar() {
    injectSharedStyles();
  
    // Check if the current page is inside the Projects subfolder
    const inProjectsFolder = window.location.pathname.includes('/Projects/');
    const basePath = inProjectsFolder ? '../' : '';
  
    if (!document.querySelector('.sidebar')) {
      const sidebar = document.createElement('aside');
      sidebar.className = 'sidebar';
      sidebar.innerHTML = `
        <div>
          <div class="brand">
            <a href="${basePath}index.html">
              <img src="${basePath}Images/M LOGO WHITE.png" alt="Matt's Studio Logo" width="48" height="48" decoding="async" />
            </a>
            <a href="${basePath}index.html" class="site-name">Matt’s Studio</a>
            <a href="${basePath}About.html" class="sidebar-description-link">
              <p class="sidebar-description">
                Hi! I’m Matt, a practising Graphic Designer currently interested in opportunities for more experience... &rarr;
              </p>
            </a>
          </div>
          <nav class="nav-links" aria-label="Primary Navigation">
            <a href="${basePath}index.html">Projects</a>
            <a href="${basePath}Projects/ProjectOne.html">Lunar Translations</a>
            <a href="${basePath}Projects/ProjectTwo.html">Apex Archives</a>
            <a href="${basePath}Projects/ProjectThree.html">Chasers</a>
            <a href="${basePath}Projects/ProjectFour.html">Apex Predators</a>
            <a href="${basePath}About.html">About</a>
            <a href="${basePath}index.html#contact">Contact</a>
          </nav>
        </div>
      `;
      document.body.prepend(sidebar);
    }

    const normalizePage = (rawPath) => {
      const clean = (rawPath || '')
        .split('#')[0]
        .split('?')[0]
        .replace(/\/+$/, '')
        .split('/')
        .pop()
        .toLowerCase()
        .replace(/\.html$/, '');
      return clean === '' || clean === 'index' ? 'index' : clean;
    };

    const currentPage = normalizePage(window.location.pathname);
    const currentHash = (window.location.hash || '').toLowerCase();

    const descLink = document.querySelector('.sidebar-description-link');
    if (descLink) {
      descLink.classList.toggle('is-active', currentPage === 'about');
    }

    const navAnchors = Array.from(document.querySelectorAll('.nav-links a'));
    navAnchors.forEach((a) => {
      a.classList.remove('is-active');
      a.style.color = '';
      a.style.fontWeight = '';
    });

    let matchedAnchor = null;

    if (currentPage === 'index' && currentHash) {
      matchedAnchor = navAnchors.find((a) => {
        const href = (a.getAttribute('href') || '').toLowerCase();
        return href.endsWith(currentHash);
      });
    }

    if (!matchedAnchor) {
      matchedAnchor =
        navAnchors.find((a) => {
          const href = a.getAttribute('href') || '';
          const linkPage = normalizePage(href);
          const hasHash = href.includes('#');
          return linkPage === currentPage && !hasHash;
        }) ||
        navAnchors.find((a) => normalizePage(a.getAttribute('href') || '') === currentPage);
    }

    if (matchedAnchor) {
      matchedAnchor.classList.add('is-active');
      matchedAnchor.style.color = '#ffffff';
      matchedAnchor.style.fontWeight = '600';
    }

    document.querySelectorAll('footer, .sidebar-footer, #shared-footer').forEach((el) => el.remove());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectSidebar);
  } else {
    injectSidebar();
  }
})();
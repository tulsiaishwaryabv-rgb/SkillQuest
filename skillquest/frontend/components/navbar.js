export function renderNavbar(activeRoute = 'home') {
  const mount = document.getElementById('navbar');
  if (!mount) return;

  const isHome = activeRoute === 'home';
  const isGames = activeRoute === 'games';
  const gamesHref = isHome ? '#featured-games' : '/pages/games.html';

  mount.innerHTML = `
    <header class="sq-header" id="top">
      <div class="sq-container sq-header__inner">
        <a class="sq-logo" href="/index.html" aria-label="SkillQuest Home">
          <span class="sq-logo__mark" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <defs>
                <linearGradient id="sqLogoGrad" x1="2" y1="2" x2="26" y2="26" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#8b5cf6" />
                  <stop offset="55%" stop-color="#3b82f6" />
                  <stop offset="100%" stop-color="#06b6d4" />
                </linearGradient>
              </defs>
              <rect x="2" y="2" width="24" height="24" rx="7" fill="url(#sqLogoGrad)" fill-opacity="0.16" stroke="url(#sqLogoGrad)" stroke-width="1.75" />
              <path d="M10.5 9.5L18.5 14L10.5 18.5V9.5Z" fill="url(#sqLogoGrad)" />
              <circle cx="19.5" cy="8.5" r="2" fill="#06b6d4" />
            </svg>
          </span>
          <span class="sq-logo__text">Skill<span class="sq-logo__accent">Quest</span></span>
        </a>

        <button
          class="sq-nav-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded="false"
          aria-controls="sqNavMenu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav class="sq-nav" id="sqNavMenu" aria-label="Primary Navigation">
          <a class="sq-nav__link ${isHome ? 'is-active' : ''}" href="/index.html">Home</a>
          <a class="sq-nav__link ${isGames ? 'is-active' : ''}" href="${gamesHref}">Games</a>
          <a class="sq-nav__link" href="/index.html#categories">Categories</a>
          <a class="sq-nav__link" href="/index.html#how-it-works">How It Works</a>
          <a class="sq-btn sq-btn--sm sq-btn--primary" href="/index.html#daily-challenge">Play Daily</a>
        </nav>
      </div>
    </header>
  `;

  const toggleBtn = mount.querySelector('.sq-nav-toggle');
  const navMenu = mount.querySelector('.sq-nav');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-expanded', String(!expanded));
      toggleBtn.classList.toggle('is-open', !expanded);
      navMenu.classList.toggle('is-open', !expanded);
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.classList.remove('is-open');
        navMenu.classList.remove('is-open');
      });
    });
  }
}
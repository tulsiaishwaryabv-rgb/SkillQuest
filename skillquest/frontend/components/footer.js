export function renderFooter() {
  const mount = document.getElementById('footer');
  if (!mount) return;

  const year = new Date().getFullYear();

  mount.innerHTML = `
    <footer class="sq-footer">
      <div class="sq-container sq-footer__top">
        <div class="sq-footer__brand">
          <a class="sq-logo" href="/index.html">
            <span class="sq-logo__mark" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
                <defs>
                  <linearGradient id="sqFooterGrad" x1="2" y1="2" x2="26" y2="26" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#8b5cf6" />
                    <stop offset="55%" stop-color="#3b82f6" />
                    <stop offset="100%" stop-color="#06b6d4" />
                  </linearGradient>
                </defs>
                <rect x="2" y="2" width="24" height="24" rx="7" fill="url(#sqFooterGrad)" fill-opacity="0.16" stroke="url(#sqFooterGrad)" stroke-width="1.75" />
                <path d="M10.5 9.5L18.5 14L10.5 18.5V9.5Z" fill="url(#sqFooterGrad)" />
              </svg>
            </span>
            <span class="sq-logo__text">Skill<span class="sq-logo__accent">Quest</span></span>
          </a>
          <p class="sq-footer__tagline">Play. Think. Learn. Grow.</p>
          <p class="sq-footer__desc">
            Interactive educational gaming designed to build technical fluency, logical reasoning,
            programming skills, clear communication, and problem-solving confidence.
          </p>
        </div>

        <div class="sq-footer__cols">
          <div>
            <h4>Platform</h4>
            <ul>
              <li><a href="/index.html#daily-challenge">Daily Challenge</a></li>
              <li><a href="/index.html#featured-games">Featured Games</a></li>
              <li><a href="/index.html#categories">Game Categories</a></li>
              <li><a href="/pages/games.html">All Game Tracks</a></li>
            </ul>
          </div>
          <div>
            <h4>Progression</h4>
            <ul>
              <li><a href="/index.html#streak-xp">Learning Streak</a></li>
              <li><a href="/index.html#streak-xp">XP &amp; Badges</a></li>
              <li><a href="/index.html#how-it-works">How SkillQuest Works</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div class="sq-container sq-footer__bottom">
        <p>&copy; ${year} SkillQuest. All rights reserved.</p>
        <p id="api-status" class="sq-status-pill" aria-live="polite">Checking system status...</p>
      </div>
    </footer>
  `;
}
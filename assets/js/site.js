(() => {
  const root = document.documentElement;
  const langButton = document.getElementById('languageToggle');
  const themeButton = document.getElementById('themeToggle');
  const menuButton = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const year = document.getElementById('year');

  year.textContent = new Date().getFullYear();

  const savedTheme = localStorage.getItem('oaks-theme');
  root.dataset.theme = savedTheme || 'light';

  const savedLanguage = localStorage.getItem('oaks-language');

  const browserPrefersSpanish = (
    navigator.languages?.some((lang) => lang.toLowerCase().startsWith('es')) ||
    navigator.language?.toLowerCase().startsWith('es')
);

let language = savedLanguage || (browserPrefersSpanish ? 'es' : 'en');
    const applyLanguage = () => {
      root.lang = language;
      document.querySelectorAll('[data-en][data-es]').forEach((element) => {
      element.textContent = element.dataset[language];
    });
    langButton.textContent = language === 'en' ? 'ES' : 'EN';
    langButton.setAttribute('aria-label', language === 'en' ? 'Cambiar a español' : 'Switch to English');
  };
  applyLanguage();

  langButton.addEventListener('click', () => {
    language = language === 'en' ? 'es' : 'en';
    localStorage.setItem('oaks-language', language);
    applyLanguage();
  });

  themeButton.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('oaks-theme', root.dataset.theme);
  });

  menuButton.addEventListener('click', () => {
    const open = mobileNav.dataset.open !== 'true';
    mobileNav.dataset.open = String(open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });

  mobileNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    mobileNav.dataset.open = 'false';
    menuButton.setAttribute('aria-expanded', 'false');
  }));

  const automaticRevealTargets = [
    '.section-kicker',
    '.section-heading',
    '.section-intro',
    '.focus-list',
    '.details-grid',
    '.practice-highlights',
    '.hero-card'
  ].join(', ');

  document.querySelectorAll(automaticRevealTargets).forEach((element) => {
    if (!element.hasAttribute('data-reveal')) {
      element.setAttribute('data-reveal', '');
    }
  });

  const revealElements = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .14, rootMargin: '0px 0px -6% 0px' });

    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add('is-visible'));
  }
})();

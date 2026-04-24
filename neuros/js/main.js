// ===== THEME =====
function initTheme() {
  const saved = localStorage.getItem('neuros-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);
}
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('neuros-theme', next);
  updateThemeIcon(next);
}
function updateThemeIcon(theme) {
  const btn = document.getElementById('themeBtn');
  if (!btn) return;
  btn.innerHTML = theme === 'dark'
    ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
    : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
}

// ===== NAVBAR SCROLL =====
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

// ===== HAMBURGER =====
function initHamburger() {
  const btn = document.getElementById('hamburgerBtn');
  const links = document.querySelector('.nav-links');
  if (!btn || !links) return;
  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    links.classList.toggle('mobile-open');
  });
}

// ===== LANGUAGE =====
function initLanguage() {
  document.querySelectorAll('.lang-option').forEach(opt => {
    opt.addEventListener('click', () => {
      setLanguage(opt.dataset.lang);
      // Close dropdown
      document.querySelector('.lang-dropdown')?.classList.remove('open');
    });
  });
  const langBtn = document.querySelector('.lang-btn');
  const langDd = document.querySelector('.lang-dropdown');
  if (langBtn && langDd) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      langDd.classList.toggle('open');
    });
    document.addEventListener('click', () => langDd.classList.remove('open'));
  }
}

// ===== FAQ ACCORDION =====
function initFaq() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const isOpen = btn.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-question').forEach(b => {
        b.classList.remove('open');
        b.nextElementSibling?.classList.remove('open');
      });
      // Open clicked if it was closed
      if (!isOpen) {
        btn.classList.add('open');
        btn.nextElementSibling?.classList.add('open');
      }
    });
  });
  // Open first by default
  const first = document.querySelector('.faq-question');
  if (first) {
    first.classList.add('open');
    first.nextElementSibling?.classList.add('open');
  }
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.delay || 0;
        setTimeout(() => {
          el.classList.add('visible');
        }, delay);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));
}

// ===== TESTIMONIALS DRAG SCROLL =====
function initTestimonialsScroll() {
  const track = document.querySelector('.testimonials-track');
  if (!track) return;
  let isDown = false, startX, scrollLeft;
  track.addEventListener('mousedown', e => {
    isDown = true;
    track.style.cursor = 'grabbing';
    startX = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
  });
  track.addEventListener('mouseleave', () => { isDown = false; track.style.cursor = 'grab'; });
  track.addEventListener('mouseup', () => { isDown = false; track.style.cursor = 'grab'; });
  track.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.5;
    track.scrollLeft = scrollLeft - walk;
  });
  track.style.cursor = 'grab';
}

// ===== FORECAST CHART ANIMATION =====
function initForecastChart() {
  const svg = document.getElementById('forecastSvg');
  if (!svg) return;
  const paths = svg.querySelectorAll('path.anim-line');
  paths.forEach(p => {
    const len = p.getTotalLength?.() || 800;
    p.style.strokeDasharray = len;
    p.style.strokeDashoffset = len;
    p.style.transition = 'stroke-dashoffset 2s cubic-bezier(0.4,0,0.2,1)';
  });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        paths.forEach(p => { p.style.strokeDashoffset = 0; });
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });
  observer.observe(svg);
}

// ===== STAGGER REVEAL FOR CARDS =====
function initCardStagger() {
  const groups = document.querySelectorAll('.features-cards, .apps-grid');
  groups.forEach(group => {
    const cards = group.querySelectorAll('.feature-card, .app-card');
    cards.forEach((card, i) => {
      card.classList.add('reveal');
      card.dataset.delay = i * 80;
    });
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initHamburger();
  initLanguage();
  initFaq();
  initCardStagger();
  initScrollReveal();
  initTestimonialsScroll();
  initForecastChart();
  setLanguage('uz');
});

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => links.classList.toggle('show'));
}

// Set active link based on current path
const path = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === path) a.classList.add('active');
});

// Login demo
const loginForm = document.getElementById('login-form');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const pwd = document.getElementById('password').value.trim();
    const alertBox = document.getElementById('login-alert');
    if (!email || !pwd) {
      alertBox.textContent = 'Please enter both email and password.';
      alertBox.style.display = 'block';
      return;
    }
    alertBox.textContent = 'This is a front-end only demo. Hook this form to your backend to enable real login.';
    alertBox.style.display = 'block';
  });
}


// =====================
// Theme (dark / light)
// =====================
(function(){
  const root = document.documentElement;
  const btn = document.querySelector('.theme-toggle');
  const key = 'theme';
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  const setIcon = () => {
    if (!btn) return;
    const mode = root.dataset.theme || 'dark';
    btn.querySelector('.icon').textContent = mode === 'dark' ? '☀️' : '🌙';
    btn.setAttribute('aria-label', `Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`);
    btn.setAttribute('title', `Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`);
  };

  const apply = (mode) => { root.dataset.theme = mode; localStorage.setItem(key, mode); setIcon(); };

  // initial
  const saved = localStorage.getItem(key);
  const initial = saved || (prefersDark.matches ? 'dark' : 'light');
  apply(initial);
  prefersDark.addEventListener('change', e => { if (!saved) apply(e.matches ? 'dark' : 'light'); });

  if (btn) btn.addEventListener('click', () => {
    const mode = (root.dataset.theme === 'dark') ? 'light' : 'dark';
    apply(mode);
  });
})();

// =====================
// Reveal on scroll
// =====================
(function(){
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || items.length === 0) {
    items.forEach(el => el.classList.add('in'));
    return;
  }
  const obs = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -10% 0px' });
  items.forEach((el, i) => {
    el.style.transitionDelay = (Math.min(i, 6) * 60) + 'ms';
    obs.observe(el);
  });
})();

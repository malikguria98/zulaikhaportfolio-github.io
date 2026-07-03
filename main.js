/**
 * MAIN JAVASCRIPT — Zulaikha Zahoor Portfolio
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initTheme();
  initNavbar();
  initMobileMenu();
  initTypewriter();
  initScrollProgress();
  initCounters();
  initSkillBars();
  initFAQ();
  initPortfolioFilter();
  initBackToTop();
  initRevealOnScroll();
  initParticles();
  initContactForm();
  initNewsletter();
});

function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  document.body.style.overflow = 'hidden';
  const hide = () => setTimeout(() => {
    preloader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 400);
  if (document.readyState === 'complete') hide();
  else window.addEventListener('load', hide);
}

function initTheme() {
  const btn = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');
  const saved = localStorage.getItem('theme') || 'light';
  applyTheme(saved);
  btn && btn.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') || 'light';
    const next = cur === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
  });
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    if (icon) icon.className = t === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
}

function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
    document.querySelectorAll('section[id]').forEach(s => {
      const top = s.offsetTop - 100;
      document.querySelectorAll('.nav-link[href="#' + s.id + '"]').forEach(l =>
        l.classList.toggle('active', window.scrollY >= top && window.scrollY < top + s.offsetHeight)
      );
    });
  }, { passive: true });
}

function initMobileMenu() {
  const h = document.getElementById('hamburger');
  const m = document.getElementById('mobile-nav');
  if (!h || !m) return;
  h.addEventListener('click', () => {
    const open = m.classList.toggle('open');
    h.classList.toggle('open', open);
    h.setAttribute('aria-expanded', String(open));
  });
  m.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => {
    m.classList.remove('open'); h.classList.remove('open');
  }));
  document.addEventListener('click', e => {
    if (!h.contains(e.target) && !m.contains(e.target)) { m.classList.remove('open'); h.classList.remove('open'); }
  });
}

function initTypewriter() {
  const el = document.getElementById('typewriter-text');
  if (!el) return;
  const words = ['Digital Marketing Specialist','Frontend Website Developer','Shopify Store Designer','Brand Growth Expert'];
  let wi = 0, ci = 0, del = false;
  function type() {
    const word = words[wi];
    el.textContent = del ? word.slice(0, --ci) : word.slice(0, ++ci);
    let delay = del ? 50 : 90;
    if (!del && ci === word.length) { delay = 2000; del = true; }
    else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; delay = 400; }
    setTimeout(type, delay);
  }
  setTimeout(type, 1000);
}

function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (total > 0 ? window.scrollY / total : 0) + ')';
  }, { passive: true });
}

function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const start = performance.now();
      function update(now) {
        const p = Math.min((now - start) / 2000, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const cur = eased * target;
        el.textContent = (target % 1 !== 0 ? cur.toFixed(1) : Math.floor(cur)) + suffix;
        if (p < 1) requestAnimationFrame(update);
        else el.textContent = (target % 1 !== 0 ? target.toFixed(1) : target) + suffix;
      }
      requestAnimationFrame(update);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}

function initSkillBars() {
  const bars = document.querySelectorAll('.skill-fill[data-width]');
  if (!bars.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.style.width = e.target.dataset.width + '%';
      obs.unobserve(e.target);
    });
  }, { threshold: 0.3 });
  bars.forEach(b => obs.observe(b));
}

function initFAQ() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach(i => { i.classList.remove('open'); i.querySelector('.faq-question') && i.querySelector('.faq-question').setAttribute('aria-expanded','false'); });
      if (!isOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded','true'); }
    });
  });
}

function initPortfolioFilter() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.portfolio-card');
  btns.forEach(btn => btn.addEventListener('click', () => {
    btns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    cards.forEach(c => {
      c.style.display = (f === 'all' || c.dataset.category === f) ? '' : 'none';
    });
  }));
}

function initBackToTop() {
  const fab = document.getElementById('fab-top');
  if (!fab) return;
  window.addEventListener('scroll', () => fab.classList.toggle('visible', window.scrollY > 400), { passive: true });
  fab.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initRevealOnScroll() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => obs.observe(el));
}

function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = window.innerWidth < 768 ? 12 : 25;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 3 + 1;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = (Math.random() * 100) + '%';
    p.style.animationDuration = (Math.random() * 15 + 10) + 's';
    p.style.animationDelay = (Math.random() * -15) + 's';
    p.style.opacity = (Math.random() * 0.4 + 0.1);
    container.appendChild(p);
  }
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    const orig = btn.innerHTML;
    btn.innerHTML = '<span class="spinner"></span> Sending...';
    btn.disabled = true;
    setTimeout(function() {
      const success = document.getElementById('form-success');
      if (success) { form.style.display = 'none'; success.style.display = 'block'; }
      else { btn.innerHTML = '<i class="fa-solid fa-check"></i> Sent!'; setTimeout(function() { btn.innerHTML = orig; btn.disabled = false; form.reset(); }, 3000); }
    }, 1500);
  });
}

function initNewsletter() {
  const form = document.getElementById('newsletter-form');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = form.querySelector('button');
    btn.innerHTML = '<span class="spinner"></span>';
    btn.disabled = true;
    setTimeout(function() {
      btn.innerHTML = '<i class="fa-solid fa-check"></i> Subscribed!';
      form.querySelector('input').value = '';
      setTimeout(function() { btn.innerHTML = 'Subscribe'; btn.disabled = false; }, 4000);
    }, 1200);
  });
}

document.querySelectorAll('a[href^="#"]').forEach(function(a) {
  a.addEventListener('click', function(e) {
    var href = a.getAttribute('href');
    if (href === '#') return;
    var target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// basic interactions: theme toggle, reveal on scroll, skill bars, smooth nav highlight, contact form
document.addEventListener('DOMContentLoaded', () => {
  // --- YEAR ---
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // --- THEME TOGGLE ---
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') {
    root.setAttribute('data-theme', 'dark');
    toggle.textContent = '☀️';
  }
  toggle.addEventListener('click', () => {
    if (root.getAttribute('data-theme') === 'dark') {
      root.removeAttribute('data-theme');
      toggle.textContent = '🌙';
      localStorage.setItem('theme', 'light');
    } else {
      root.setAttribute('data-theme', 'dark');
      toggle.textContent = '☀️';
      localStorage.setItem('theme', 'dark');
    }
  });

  // --- REVEAL ANIMATION + SKILL BARS ---
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // animate skill bars
        const bars = entry.target.querySelectorAll && entry.target.querySelectorAll('.bar');
        bars && bars.forEach(b => {
          const pct = b.getAttribute('data-percent') || '0';
          const inner = b.querySelector('i');
          setTimeout(() => inner.style.width = pct + '%', 120);
        });
      }
    });
  }, { threshold: 0.16 });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  document.querySelectorAll('.project-card').forEach(el => io.observe(el));

  // --- NAVIGATION ACTIVE LINK ON SCROLL ---
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href')));
  window.addEventListener('scroll', () => {
    const middle = window.scrollY + window.innerHeight / 2;
    sections.forEach((s, i) => {
      if (!s) return;
      const top = s.offsetTop;
      const bottom = top + s.offsetHeight;
      if (middle >= top && middle < bottom) {
        navLinks.forEach(x => x.classList.remove('active'));
        navLinks[i].classList.add('active');
      }
    });
  });

  // --- SMOOTH SCROLL FOR LINKS ---
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- CONTACT FORM (FORMSPREE INTEGRATION) ---
  const form = document.getElementById('contactForm');
  if (form) {
    const msgBox = document.createElement('div');
    msgBox.id = 'formMessage';
    msgBox.style.marginTop = '1rem';
    msgBox.style.fontWeight = '600';
    msgBox.style.textAlign = 'center';
    form.parentNode.insertBefore(msgBox, form.nextSibling);

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      msgBox.textContent = '⏳ Sending...';
      msgBox.style.color = '#888';

      const data = new FormData(form);
      const response = await fetch(form.action, {
        method: form.method,
        body: data,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        msgBox.textContent = '✅ Message sent successfully!';
        msgBox.style.color = 'green';
        form.reset();
      } else {
        msgBox.textContent = '❌ Something went wrong. Please try again later.';
        msgBox.style.color = 'red';
      }
    });
  }

});

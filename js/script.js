// ============================================================
// GHH — Great Hackathon Horizons
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  initStarfield();
  initNavTabs();
  initMobileNav();
  initFaq();
  initCountdown();
  initContactForm();
});

/* ---------------- Twinkling Starfield ---------------- */

function initStarfield() {
  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');
  let width, height, stars;
  const STAR_COUNT_DENSITY = 1000; // px^2 per star

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.floor((width * height) / STAR_COUNT_DENSITY);
    stars = Array.from({ length: count }, createStar);
  }

  function createStar() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.3 + 0.3,
      baseAlpha: Math.random() * 0.6 + 0.3,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      phase: Math.random() * Math.PI * 2,
      hue: Math.random() > 0.85 ? 'gold' : 'white',
      driftX: (Math.random() - 0.5) * 0.02,
      driftY: (Math.random() - 0.5) * 0.02
    };
  }

  let frame = 0;

  function draw() {
    frame++;
    ctx.clearRect(0, 0, width, height);

    for (const star of stars) {
      const twinkle = Math.sin(frame * star.twinkleSpeed + star.phase) * 0.5 + 0.5;
      const alpha = star.baseAlpha * (0.4 + 0.6 * twinkle);

      star.x += star.driftX;
      star.y += star.driftY;
      if (star.x < 0) star.x = width;
      if (star.x > width) star.x = 0;
      if (star.y < 0) star.y = height;
      if (star.y > height) star.y = 0;

      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = star.hue === 'gold'
        ? `rgba(216, 180, 106, ${alpha})`
        : `rgba(230, 232, 245, ${alpha})`;
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  draw();
}

/* ---------------- Nav Tabs (scroll-spy + smooth scroll) ---------------- */

function initNavTabs() {
  const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
  const sections = tabButtons
    .map((btn) => document.getElementById(btn.dataset.target))
    .filter(Boolean);

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      document.getElementById('tabs').classList.remove('open');
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          tabButtons.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.target === id);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------------- Mobile Nav Toggle ---------------- */

function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const tabs = document.getElementById('tabs');
  if (!toggle || !tabs) return;

  toggle.addEventListener('click', () => {
    tabs.classList.toggle('open');
  });
}

/* ---------------- FAQ Accordion ---------------- */

function initFaq() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      items.forEach((i) => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}

/* ---------------- Countdown to next launch ---------------- */

function initCountdown() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-mins');
  const secsEl = document.getElementById('cd-secs');
  if (!daysEl) return;

  // Target: next upcoming Friday 17:00, ~60 days out from first load if none set.
  const target = new Date();
  target.setDate(target.getDate() + 60);
  target.setHours(17, 0, 0, 0);

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function tick() {
    const now = new Date();
    let diff = Math.max(0, target - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff -= days * (1000 * 60 * 60 * 24);
    const hours = Math.floor(diff / (1000 * 60 * 60));
    diff -= hours * (1000 * 60 * 60);
    const mins = Math.floor(diff / (1000 * 60));
    diff -= mins * (1000 * 60);
    const secs = Math.floor(diff / 1000);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minsEl.textContent = pad(mins);
    secsEl.textContent = pad(secs);
  }

  tick();
  setInterval(tick, 1000);
}

/* ---------------- Contact Form (no backend — local ack only) ---------------- */

function initContactForm() {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent = 'Message received. We will respond shortly.';
    form.reset();
  });
}

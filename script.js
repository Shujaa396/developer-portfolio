/* =====================================================
   SYED SHUJAA HUSSAIN — Portfolio v2 JavaScript
   ===================================================== */

/* ── AOS INIT ── */
AOS.init({ duration: 700, once: true, offset: 60, easing: 'ease-out-cubic' });

/* ── LOADER ── */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('gone'), 1600);
});

/* ── CUSTOM CURSOR ── */
const dot  = document.getElementById('cur-dot');
const ring = document.getElementById('cur-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

function animCursor() {
  dot.style.left  = mx + 'px'; dot.style.top  = my + 'px';
  rx += (mx - rx) * 0.14; ry += (my - ry) * 0.14;
  ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();

document.querySelectorAll('a,button,input,textarea,.proj-card,.cert-card,.stat-box').forEach(el => {
  el.addEventListener('mouseenter', () => { dot.style.transform='translate(-50%,-50%) scale(2.5)'; ring.style.transform='translate(-50%,-50%) scale(1.5)'; });
  el.addEventListener('mouseleave', () => { dot.style.transform='translate(-50%,-50%) scale(1)'; ring.style.transform='translate(-50%,-50%) scale(1)'; });
});

/* ── NAVBAR ── */
const header = document.getElementById('header');
const navLinks = document.querySelectorAll('.nav-menu a');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  header.classList.toggle('solid', window.scrollY > 30);
  let cur = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 110) cur = s.id; });
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
});

/* ── HAMBURGER ── */
const burger  = document.getElementById('burger');
const navMenu = document.getElementById('navMenu');
burger.addEventListener('click', () => { burger.classList.toggle('x'); navMenu.classList.toggle('open'); });
navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { burger.classList.remove('x'); navMenu.classList.remove('open'); }));

/* ── HERO PARTICLE CANVAS ── */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], mouse = { x: -999, y: -999 };
  const COUNT = 90;
  const COLORS = ['rgba(255,107,53,', 'rgba(255,179,71,', 'rgba(255,79,109,'];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  canvas.addEventListener('mousemove', e => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  });

  class Particle {
    constructor() { this.reset(true); }
    reset(init) {
      this.x     = Math.random() * W;
      this.y     = init ? Math.random() * H : H + 10;
      this.vx    = (Math.random() - 0.5) * 0.4;
      this.vy    = -(Math.random() * 0.6 + 0.2);
      this.r     = Math.random() * 1.8 + 0.5;
      this.alpha = Math.random() * 0.6 + 0.2;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      const dx = this.x - mouse.x, dy = this.y - mouse.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 100) { this.x += (dx / dist) * 1.5; this.y += (dy / dist) * 1.5; }
      if (this.y < -10) this.reset(false);
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color + this.alpha + ')';
      ctx.fill();
    }
  }

  for (let i = 0; i < COUNT; i++) particles.push(new Particle());

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx*dx + dy*dy);
        if (d < 110) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(255,107,53,${0.08 * (1 - d/110)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ── TYPING ANIMATION ── */
(function initTyping() {
  const el = document.getElementById('typed-text');
  if (!el) return;
  const words = ['Python Developer', 'Backend Developer', 'Full Stack Developer', 'API Developer'];
  let wIndex = 0, cIndex = 0, deleting = false;

  function type() {
    const word = words[wIndex];
    if (!deleting) {
      el.textContent = word.slice(0, ++cIndex);
      if (cIndex === word.length) { deleting = true; return setTimeout(type, 1600); }
    } else {
      el.textContent = word.slice(0, --cIndex);
      if (cIndex === 0) { deleting = false; wIndex = (wIndex + 1) % words.length; }
    }
    setTimeout(type, deleting ? 60 : 100);
  }
  type();
})();

/* ── COUNTER ANIMATION ── */
const countEls = document.querySelectorAll('.count');
const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, n = +el.dataset.n;
    let v = 0; const step = n / 55;
    const t = setInterval(() => {
      v = Math.min(v + step, n);
      el.textContent = Math.floor(v) + '+';
      if (v >= n) clearInterval(t);
    }, 22);
    countObs.unobserve(el);
  });
}, { threshold: 0.6 });
countEls.forEach(el => countObs.observe(el));

/* ── SKILL BARS ── */
const barObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.querySelectorAll('.sbar-fill').forEach(b => b.style.width = b.dataset.w + '%');
    barObs.unobserve(e.target);
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skill-col').forEach(el => barObs.observe(el));

/* ── 3D TILT on project cards ── */
document.querySelectorAll('.proj-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - 0.5;
    const y = (e.clientY - r.top)  / r.height - 0.5;
    card.style.transform = `perspective(700px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-7px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

/* ── CONTACT FORM ── */
document.getElementById('cForm').addEventListener('submit', e => {
  e.preventDefault();
  const st = document.getElementById('fstatus');
  const btn = e.target.querySelector('button');
  btn.disabled = true;
  btn.innerHTML = 'Sending… <i class="fa-solid fa-spinner fa-spin"></i>';
  setTimeout(() => {
    st.textContent = '✅ Sent! I\'ll reply within 24 hours.';
    btn.disabled = false;
    btn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
    e.target.reset();
    setTimeout(() => st.textContent = '', 5000);
  }, 1400);
});

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

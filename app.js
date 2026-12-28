// ---------- year ----------
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- nav scrolled state ----------
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------- mobile menu ----------
const burger = document.getElementById('nav-burger');
const navLinks = document.getElementById('nav-links');
burger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  burger.setAttribute('aria-expanded', open ? 'true' : 'false');
});
navLinks.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    navLinks.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
});

// ---------- scroll reveal ----------
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// ---------- FAQ accordion ----------
document.querySelectorAll('.faq-q').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const open = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
});

// ---------- card spotlight follows cursor ----------
document.querySelectorAll('.card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
});

// ---------- terminal typing effect ----------
const termBody = document.getElementById('term-body');
const termScript = [
  { type: 'cmd', text: 'ensure monscript' },
  { type: 'out', text: 'es_extended ......... loaded', cls: 't-key' },
  { type: 'out', text: 'ox_inventory ........ loaded', cls: 't-key' },
  { type: 'out', text: 'monscript ........... started', cls: 't-ok' },
  { type: 'cmd', text: 'cypherdecrypter --audit monscript' },
  { type: 'out', text: 'nui + lua audites — 0 faille', cls: 't-ok' },
  { type: 'cmd', text: 'npx wrangler deploy' },
  { type: 'out', text: 'deployed -> cypherdev-site.workers.dev', cls: 't-ok' },
];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function writeTermLine(line) {
  const div = document.createElement('div');
  if (line.type === 'cmd') {
    div.innerHTML = '<span class="t-ok">$</span> ';
    const span = document.createElement('span');
    span.className = 't-cmd';
    span.textContent = line.text;
    div.appendChild(span);
  } else {
    const span = document.createElement('span');
    span.className = line.cls || '';
    span.textContent = line.text;
    div.appendChild(span);
  }
  termBody.appendChild(div);
  return div;
}

if (prefersReducedMotion) {
  termScript.forEach(writeTermLine);
} else {
  const cursor = document.createElement('span');
  cursor.className = 'term-cursor';
  let lineIdx = 0;
  let charIdx = 0;
  let currentSpan = null;

  function step() {
    if (lineIdx >= termScript.length) {
      if (cursor.parentNode) cursor.parentNode.appendChild(cursor);
      return;
    }
    const line = termScript[lineIdx];
    if (!currentSpan) {
      const div = document.createElement('div');
      if (line.type === 'cmd') {
        div.innerHTML = '<span class="t-ok">$</span> ';
        currentSpan = document.createElement('span');
        currentSpan.className = 't-cmd';
      } else {
        currentSpan = document.createElement('span');
        currentSpan.className = line.cls || '';
      }
      div.appendChild(currentSpan);
      div.appendChild(cursor);
      termBody.appendChild(div);
    }
    if (charIdx < line.text.length) {
      currentSpan.textContent += line.text[charIdx++];
      setTimeout(step, line.type === 'cmd' ? 55 : 14);
    } else {
      lineIdx++;
      charIdx = 0;
      currentSpan = null;
      setTimeout(step, line.type === 'cmd' ? 420 : 240);
    }
  }

  const termObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      termObserver.disconnect();
      step();
    }
  }, { threshold: 0.3 });
  termObserver.observe(termBody);
}

// ---------- animated canvas background ----------
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let w, h, particles, gridCache;
const mouse = { x: -9999, y: -9999 };
const ACCENT = '74, 222, 128';
const LINK_DIST = 130;

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
  const off = document.createElement('canvas');
  off.width = w; off.height = h;
  const c = off.getContext('2d');
  const size = 56;
  c.strokeStyle = 'rgba(255,255,255,0.025)';
  c.lineWidth = 1;
  c.beginPath();
  for (let x = 0; x <= w; x += size) { c.moveTo(x, 0); c.lineTo(x, h); }
  for (let y = 0; y <= h; y += size) { c.moveTo(0, y); c.lineTo(w, y); }
  c.stroke();
  gridCache = off;
}
resize();
window.addEventListener('resize', resize);
window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

const COUNT = Math.min(45, Math.floor(window.innerWidth / 32));
particles = Array.from({ length: COUNT }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  vx: (Math.random() - 0.5) * 0.25,
  vy: (Math.random() - 0.5) * 0.25,
  r: Math.random() * 1.4 + 0.4,
}));

let running = false;
function frame() {
  if (!running) return;
  ctx.clearRect(0, 0, w, h);
  if (gridCache) ctx.drawImage(gridCache, 0, 0);

  for (const p of particles) {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > w) p.vx *= -1;
    if (p.y < 0 || p.y > h) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${ACCENT}, 0.3)`;
    ctx.fill();
  }

  if (mouse.x > -999) {
    const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 220);
    g.addColorStop(0, 'rgba(74, 222, 128, 0.05)');
    g.addColorStop(1, 'rgba(74, 222, 128, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(mouse.x - 220, mouse.y - 220, 440, 440);
  }

  requestAnimationFrame(frame);
}

if (!prefersReducedMotion) {
  running = true;
  frame();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { running = false; }
    else if (!running) { running = true; frame(); }
  });
} else if (gridCache) {
  ctx.drawImage(gridCache, 0, 0);
}

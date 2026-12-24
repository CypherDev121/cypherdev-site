// ---------- year ----------
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- nav scrolled state ----------
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------- copy connect command ----------
const copyBtn = document.getElementById('btn-copy');
copyBtn.addEventListener('click', () => {
  const cmd = document.getElementById('connect-cmd').textContent;
  navigator.clipboard.writeText(cmd).then(() => {
    copyBtn.classList.add('copied');
    copyBtn.querySelector('span').textContent = 'Copié';
    setTimeout(() => {
      copyBtn.classList.remove('copied');
      copyBtn.querySelector('span').textContent = 'Copier';
    }, 2000);
  });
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

// ---------- animated counters ----------
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    countObserver.unobserve(el);
    const target = parseInt(el.dataset.count, 10);
    const duration = 1400;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-value').forEach((el) => countObserver.observe(el));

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
  { type: 'cmd', text: 'connect play.cypherdev.com' },
  { type: 'out', text: 'Résolution du serveur... ok', cls: 't-key' },
  { type: 'out', text: 'Chargement des ressources [ESX/OX]... ok', cls: 't-key' },
  { type: 'out', text: 'Bienvenue sur CypherDev.', cls: 't-ok' },
  { type: 'cmd', text: 'status' },
  { type: 'out', text: 'serveur: en ligne — rp sérieux', cls: 't-ok' },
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
let w, h, particles;
const mouse = { x: -9999, y: -9999 };

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);
window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

const COUNT = Math.min(70, Math.floor(window.innerWidth / 22));
particles = Array.from({ length: COUNT }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  vx: (Math.random() - 0.5) * 0.25,
  vy: (Math.random() - 0.5) * 0.25,
  r: Math.random() * 1.4 + 0.4,
}));

const LINK_DIST = 130;
const ACCENT = '74, 222, 128';

function drawGrid() {
  const size = 56;
  ctx.strokeStyle = 'rgba(255,255,255,0.025)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x <= w; x += size) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
  for (let y = 0; y <= h; y += size) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
  ctx.stroke();
}

function frame() {
  ctx.clearRect(0, 0, w, h);
  drawGrid();

  for (const p of particles) {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > w) p.vx *= -1;
    if (p.y < 0 || p.y > h) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${ACCENT}, 0.5)`;
    ctx.fill();
  }

  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i], b = particles[j];
      const dx = a.x - b.x, dy = a.y - b.y;
      const d = Math.hypot(dx, dy);
      if (d < LINK_DIST) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(${ACCENT}, ${(1 - d / LINK_DIST) * 0.14})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    const p = particles[i];
    const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
    if (dm < 180) {
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(mouse.x, mouse.y);
      ctx.strokeStyle = `rgba(${ACCENT}, ${(1 - dm / 180) * 0.22})`;
      ctx.stroke();
    }
  }

  requestAnimationFrame(frame);
}

if (!prefersReducedMotion) {
  frame();
} else {
  drawGrid();
}

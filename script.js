const DEFAULT_TITLE = "Kameel's portfolio";
const DEFAULT_SUB = 'Hover a key to see where it goes';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const extIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';

const projects = [
  {
    title: 'Stacko Threads',
    kind: 'E-commerce',
    year: '2026',
    url: 'https://stackothreads.com',
    image: 'stackothreads.com_%20(2).png',
    desc: 'Streetwear storefront with a product catalogue grid, size guides and checkout.',
    tags: ['HTML', 'JavaScript', 'CSS']
  },
  {
    title: 'Generis Villas',
    kind: 'Property site',
    year: '2026',
    url: 'https://generisvillas.com',
    image: 'generisvillas.com_.png',
    desc: 'Villa rental showcase with photo galleries, room amenities and a booking enquiry flow.',
    tags: ['JavaScript', 'HTML', 'CSS', 'Responsive']
  }
];

const sections = {
  work: {
    eyebrow: 'Work',
    title: 'Client sites',
    body: () => `
      <div class="projects">
        ${projects.map(p => `
          <article class="project">
            <a class="project-shot" href="${p.url}" target="_blank" rel="noopener noreferrer" aria-label="Open ${p.title}">
              <img src="${p.image}" alt="Home page of ${p.title}" loading="lazy" decoding="async" />
            </a>
            <div class="project-body">
              <h3>${p.title}</h3>
              <a class="project-link" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.url.replace('https://', '')} ${extIcon}</a>
              <div class="meta">${p.kind} · ${p.year}</div>
              <p>${p.desc}</p>
              <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
            </div>
          </article>
        `).join('')}
      </div>`
  },
  about: {
    eyebrow: 'About',
    title: "Hi, I'm Kameel",
    body: () => `
      <div class="d-body">
        <p>I'm a software developer and Computer Science student at the University of Kent. I like problem solving, clean architecture and building web applications that hold up in real use.</p>
        <p>I work on web technologies, API integrations and developer tools, and I enjoy turning a loose spec into software that is quick and easy to maintain.</p>
      </div>
      <div class="d-sub">Core stack</div>
      <div class="tags">
        <span class="tag">React and Next.js</span><span class="tag">TypeScript and Node</span>
        <span class="tag">PostgreSQL and Redis</span><span class="tag">Docker and AWS</span>
      </div>`
  },
  education: {
    eyebrow: 'Education and experience',
    title: 'Timeline',
    body: () => `
      <ol class="timeline">
        <li>
          <div class="when">2026</div>
          <div>
            <h4>Developer, Stacko Threads</h4>
            <div class="kind">Client site · <a class="project-link" href="https://stackothreads.com" target="_blank" rel="noopener noreferrer">stackothreads.com ${extIcon}</a></div>
            <p>Built the Stacko Threads streetwear storefront, with a product catalogue grid, size guides and checkout.</p>
          </div>
        </li>
        <li>
          <div class="when">2025 – present</div>
          <div>
            <h4>Full-stack developer, Generis Villas</h4>
            <div class="kind">Full-time</div>
            <p>Building and maintaining the Generis Villas website.</p>
          </div>
        </li>
        <li>
          <div class="when">2024 – present</div>
          <div>
            <h4>BSc Computer Science, University of Kent</h4>
            <div class="kind">Degree</div>
            <p>Coursework in data structures and algorithms, object-oriented design, operating systems and databases.</p>
          </div>
        </li>
      </ol>`
  },
  services: {
    eyebrow: 'Services',
    title: 'What I can build for you',
    body: () => `
      <div class="d-body"><p>Full-stack development with an eye on speed and code that stays easy to change.</p></div>
      <div class="svc">
        <div><h3>Frontend</h3><p>React, Next.js, TypeScript and Tailwind CSS, built to WCAG accessibility guidelines.</p></div>
        <div><h3>Backend APIs</h3><p>Node.js, Express and Python, with REST or GraphQL and JWT or OAuth2 auth.</p></div>
        <div><h3>Databases and caching</h3><p>PostgreSQL, MongoDB, Redis and Prisma, with query tuning.</p></div>
        <div><h3>Cloud and DevOps</h3><p>Docker, AWS (S3, EC2, Lambda), GitHub Actions and Vercel.</p></div>
      </div>`
  }
};

// ---------- Terminal ----------
const titleEl = document.getElementById('terminal-title');
const subEl = document.getElementById('terminal-sub');
const statusEl = document.getElementById('terminal-status');
let typingTimer = null;

function typeScreen(title, sub) {
  clearInterval(typingTimer);
  subEl.textContent = sub;
  if (reduceMotion.matches) { titleEl.textContent = title; statusEl.textContent = 'ready'; return; }
  statusEl.textContent = 'typing';
  titleEl.textContent = '';
  let i = 0;
  typingTimer = setInterval(() => {
    titleEl.textContent += title.charAt(i++);
    if (i >= title.length) { clearInterval(typingTimer); statusEl.textContent = 'ready'; }
  }, 45);
}
const resetScreen = () => { if (!currentSection) typeScreen(DEFAULT_TITLE, DEFAULT_SUB); };

// ---------- Dialog ----------
const backdrop = document.getElementById('backdrop');
const dialog = document.getElementById('dialog');
const dialogBody = document.getElementById('dialog-body');
let currentSection = null;
let lastFocus = null;

function openSection(name) {
  if (name === 'contact') { goToContact(); return; }
  const s = sections[name];
  if (!s) return;
  if (!currentSection) lastFocus = document.activeElement;
  currentSection = name;
  dialogBody.innerHTML = `
    <div class="d-head">
      <div class="eyebrow">${s.eyebrow}</div>
      <h2 id="dialog-title">${s.title}</h2>
    </div>${s.body()}`;
  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  dialog.scrollTop = 0;
  typeScreen(`open ${name}`, 'Press Esc to close');
  setTimeout(() => document.getElementById('dialog-close').focus(), 50);
}

function closeSection() {
  if (!currentSection) return;
  backdrop.classList.remove('open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  currentSection = null;
  resetScreen();
  if (lastFocus) lastFocus.focus();
}

function goToContact() {
  closeSection();
  document.getElementById('contact').scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  typeScreen('contact', 'kameel.tech@gmail.com');
}

document.getElementById('dialog-close').addEventListener('click', closeSection);
backdrop.addEventListener('click', e => { if (e.target === backdrop) closeSection(); });
document.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openSection(b.dataset.open)));

// Keep focus inside the dialog
dialog.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  const f = dialog.querySelectorAll('a[href], button:not([disabled])');
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

// ---------- Mobile menu ----------
const menu = document.getElementById('mobile-menu');
const menuBtn = document.getElementById('menu-btn');
const scrim = document.getElementById('menu-scrim');
function setMenu(open) {
  menu.classList.toggle('open', open);
  scrim.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
scrim.addEventListener('click', () => setMenu(false));
menu.querySelectorAll('button, a').forEach(el => el.addEventListener('click', () => setMenu(false)));
document.querySelector('.header-actions .btn-primary').addEventListener('click', () => setMenu(false));
matchMedia('(min-width: 641px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

// ---------- Keycaps ----------
const keys = document.querySelectorAll('.key');
function press(cap) {
  cap.classList.add('is-pressed');
  setTimeout(() => cap.classList.remove('is-pressed'), 120);
  openSection(cap.dataset.target);
}
keys.forEach(cap => {
  const show = () => { if (!currentSection) typeScreen(cap.dataset.title, cap.dataset.sub); };
  cap.addEventListener('mouseenter', show);
  cap.addEventListener('focus', show);
  cap.addEventListener('mouseleave', resetScreen);
  cap.addEventListener('blur', resetScreen);
  cap.addEventListener('click', () => press(cap));
});

// Keyboard shortcuts: the letters on the caps
const keyMap = {};
keys.forEach(cap => { if (cap.dataset.key && !keyMap[cap.dataset.key]) keyMap[cap.dataset.key] = cap; });
window.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (menu.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
    else closeSection();
    return;
  }
  if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
  const t = e.target;
  if (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
  const k = e.key.toLowerCase();
  if (k === 'enter' && (t.tagName === 'BUTTON' || t.tagName === 'A')) return;
  const cap = keyMap[k];
  if (cap) { e.preventDefault(); press(cap); }
});

// ---------- Email ----------
const toast = document.getElementById('toast');
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(showToast.t);
  showToast.t = setTimeout(() => toast.classList.remove('show'), 2400);
}
document.getElementById('copy-email').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText('kameel.tech@gmail.com'); showToast('Email copied'); }
  catch { showToast('Copy failed, select the address instead'); }
});

// ---------- Boot screen ----------
// Progress follows real events: page parsed, fonts ready, assets loaded.
function boot(onDone) {
  const root = document.documentElement;
  if (!root.classList.contains('booting')) { onDone(); return; }

  const el = document.getElementById('boot');
  const log = document.getElementById('boot-log');
  const bar = document.getElementById('boot-bar');
  const pct = document.getElementById('boot-pct');
  const start = performance.now();
  const MIN = 2200, MAX = 4500, HOLD = 450;
  let shown = 0, closing = false, timedOut = false;

  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  const assets = new Promise(r => document.readyState === 'complete' ? r() : window.addEventListener('load', r, { once: true }));

  // Each line appears when the bar reaches `from`, and the bar can't pass `upTo` until its work is done
  const stages = [
    { text: 'loading page',   from: 0,  upTo: 30,  work: Promise.resolve() },
    { text: 'loading fonts',  from: 24, upTo: 60,  work: fontsReady },
    { text: 'loading images', from: 52, upTo: 92,  work: assets },
    { text: 'console ready',  from: 92, upTo: 100, work: Promise.resolve() }
  ];
  stages.forEach(s => s.work.then(() => { s.ready = true; }));
  setTimeout(() => { timedOut = true; }, MAX); // never hold the page hostage

  // Ease the visible number forward, never faster than MIN allows
  (function tick() {
    let goal = 100;
    for (const s of stages) {
      if (shown >= s.from && !s.li) {
        s.li = document.createElement('li');
        s.li.textContent = s.text;
        log.appendChild(s.li);
      }
      if (s.li && !s.ok && (s.ready || timedOut) && shown >= s.upTo - 6) { s.ok = true; s.li.classList.add('ok'); }
      if (!s.ready && !timedOut) { goal = Math.min(goal, s.upTo - 4); break; }
    }
    const cap = Math.min(100, (performance.now() - start) / MIN * 100);
    goal = Math.min(goal, cap);
    shown += (goal - shown) * 0.08;
    if (goal - shown < 0.3) shown = goal;
    pct.textContent = Math.round(shown) + '%';
    bar.style.transform = `scaleX(${shown / 100})`;
    if (shown >= 100 && stages[3].ok) { close(); return; }
    requestAnimationFrame(tick);
  })();

  function close() {
    if (closing) return;
    closing = true;
    setTimeout(() => {
      el.classList.add('done');
      try { sessionStorage.setItem('booted', '1'); } catch (e) {}
      setTimeout(() => { root.classList.remove('booting'); onDone(); }, 300);
    }, HOLD);
  }
}

boot(() => typeScreen(DEFAULT_TITLE, DEFAULT_SUB));
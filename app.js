/* ------------------------------------------------------------------
   Content. Edit this object to update the site.
------------------------------------------------------------------ */

const cv = {
  name: "Mishari Mohammed AlMishari Alhussain",
  nameLines: ["Mishari Mohammed", "AlMishari Alhussain"],
  location: "Riyadh, Saudi Arabia",
  timeZone: "Asia/Riyadh",
  primaryEmail: "malhussa@usc.edu",
  linkedin: "",
  pdf: "assets/resume.pdf",
  kicker: ["Riyadh", "Los Angeles"],
  lede:
    "I work on applied machine learning, optimization and algorithms. In January 2027 I start a B.S. in Computer Science at USC Viterbi. Right now I run the Saudi Olympiad in Informatics, which I founded in 2024.",
  facts: [
    ["Based in", "Riyadh, Saudi Arabia"],
    ["Next", "USC Viterbi, B.S. Computer Science, Jan 2027"],
    ["Works in", "Python, C++, Lean 4"]
  ],
  results: [
    {
      figure: "30",
      unit: "of 260,000",
      title: "ATHKA, National Olympiad for Programming and AI (SDAIA)",
      detail: "Saudi Arabia's national olympiad for programming and AI.",
      scale: { total: 260000, top: 30 }
    },
    {
      figure: "10",
      unit: "top 10 nationally, AI",
      title: "Mawhiba National Olympiad Training (IOAI)",
      detail: "Country-level placement in Saudi Arabia's artificial intelligence olympiad training track."
    },
    {
      figure: "16",
      unit: "top 16 nationally, informatics",
      title: "Mawhiba National Olympiad Training (IOI)",
      detail: "Country-level placement in Saudi Arabia's informatics olympiad training track."
    },
    {
      figure: "1st",
      unit: "among Gulf teams, honorable mention overall",
      title: "Arab Collegiate Programming Contest (ACPC), Teens Division",
      detail: "One ACPC Teens result: honorable mention overall, and the top placement among Gulf teams in that contest."
    },
    {
      figure: "KSA",
      unit: "national team member",
      title: "International Informatics Olympiad in Teams (IIOT)",
      detail: "Represented Saudi Arabia at the international team informatics olympiad."
    }
  ],
  experience: [
    {
      when: "2024 – now",
      organization: "Saudi Olympiad in Informatics (SOI)",
      role: "Founder & Director",
      meta: "Riyadh · National competitive programming olympiad",
      bullets: [
        "Founded Saudi Arabia's national informatics olympiad and scaled it to hundreds of participants in partnership with Tuwaiq Academy.",
        "Direct a twelve-person team across problem design and national selection rounds."
      ]
    },
    {
      when: "2023 – 2025",
      organization: "Mawhiba National Olympiad Training (IOI / IOAI)",
      role: "National Trainee & Competitor",
      meta: "Riyadh · Competitive AI and algorithms",
      bullets: [
        "Top 10 nationally on the IOAI artificial intelligence track; trained and fine-tuned machine learning models on real NLP and computer vision datasets.",
        "Top 16 nationally on the IOI informatics track; competed at the Asia-Pacific Informatics Olympiad (APIO)."
      ]
    },
    {
      when: "2025",
      organization: "Innovation Valley",
      role: "Cybersecurity Intern",
      meta: "Riyadh · Healthcare network security",
      bullets: ["Configured network systems and firewalls for hospital infrastructure."]
    }
  ],
  projects: [
    {
      when: "Search",
      name: "Chess Engine",
      summary: "Built a chess engine rated ~1300 Elo using minimax search with a handcrafted evaluation function.",
      demo: "minimax",
      url: ""
    },
    {
      when: "Extended Essay, 2026",
      name: "XOR Linked List Graph Traversal",
      summary: "Benchmarked XOR linked-list traversal against adjacency-list depth-first search and measured a 5–14x speedup.",
      demo: "xor",
      url: ""
    }
  ],
  education: [
    {
      when: "From Jan 2027",
      school: "University of Southern California, Viterbi School of Engineering",
      detail: "B.S. Computer Science · Los Angeles, CA"
    },
    {
      when: "2026",
      school: "King Faisal School",
      detail: "IB Diploma. HL Computer Science, Mathematics, Physics · Riyadh"
    }
  ],
  skills: [
    { label: "Languages", items: ["Python", "C++"] },
    {
      label: "ML / data",
      items: [
        "PyTorch",
        "scikit-learn",
        "pandas",
        "NumPy",
        "Matplotlib",
        "neural networks from scratch in NumPy",
        "gradient boosting",
        "feature engineering"
      ]
    },
    { label: "Algorithms", items: ["data structures", "dynamic programming", "graph algorithms", "combinatorial optimization"] },
    { label: "Formal methods", items: ["Lean 4", "Z3/SMT"] },
    { label: "Tools", items: ["Git", "LaTeX", "Fusion 360"] }
  ]
};

/* ------------------------------------------------------------------
   Helpers
------------------------------------------------------------------ */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function cssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function hexToRgb(hex) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function seeded(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function button({ href, label, solid = false, icon = "", download = false }) {
  if (!href) return "";
  const external = !href.startsWith("mailto:") && !download;
  const attrs = download ? "download" : external ? 'target="_blank" rel="noreferrer"' : "";
  return `<a class="btn${solid ? " solid" : ""}" href="${href}" ${attrs}>${label}${icon ? ` <span class="ico" aria-hidden="true">${icon}</span>` : ""}</a>`;
}

let toastTimer;
function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-on"), 1800);
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(cv.primaryEmail);
    toast(`Copied ${cv.primaryEmail}`);
  } catch {
    window.location.href = `mailto:${cv.primaryEmail}`;
  }
}

/* ------------------------------------------------------------------
   Rendering
------------------------------------------------------------------ */

function renderHero() {
  document.title = cv.name;
  $("#hero-kicker").innerHTML = `${cv.kicker[0]}<span class="arrow" aria-hidden="true">→</span><span class="sr-only"> to </span>${cv.kicker[1]}`;
  $("#hero-title").innerHTML = `${cv.nameLines[0]} <em>${cv.nameLines[1]}</em>`;
  $("#hero-lede").textContent = cv.lede;
  $("#hero-facts").innerHTML = cv.facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");
  $("#hero-actions").innerHTML = [
    `<button class="btn solid" type="button" data-copy-email>${cv.primaryEmail} <span class="ico" aria-hidden="true">⧉</span></button>`,
    button({ href: cv.pdf, label: "CV as PDF", icon: "↗" }),
    button({ href: cv.linkedin, label: "LinkedIn", icon: "↗" })
  ].join("");
}

function renderResults() {
  $("#results-list").innerHTML = cv.results
    .map(
      (r, i) => `
      <li class="result reveal">
        <div class="result-head">
          <span class="result-fig">${r.figure}</span>
          <span class="result-unit">${r.unit}</span>
        </div>
        <div>
          <h3>${r.title}</h3>
          <p>${r.detail}</p>
          ${
            r.scale
              ? `<button class="text-btn" type="button" aria-expanded="false" aria-controls="scale-${i}" data-scale="${i}">See ${r.scale.top} of ${r.scale.total.toLocaleString("en-US")} to scale</button>
                 <figure class="scale" id="scale-${i}" hidden>
                   <canvas width="520" height="500" aria-label="A field of ${r.scale.total.toLocaleString("en-US")} pixels with ${r.scale.top} circled"></canvas>
                   <figcaption>Each pixel is one contestant, ${r.scale.total.toLocaleString("en-US")} in all. The circled ones are the top ${r.scale.top}.</figcaption>
                 </figure>`
              : ""
          }
        </div>
      </li>`
    )
    .join("");
}

function renderExperience() {
  $("#experience-list").innerHTML = cv.experience
    .map(
      (x) => `
      <article class="row reveal">
        <div class="row-when">${x.when}</div>
        <div>
          <h3>${x.organization}<span class="role">${x.role}</span></h3>
          <p class="meta">${x.meta}</p>
          <ul>${x.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
        </div>
      </article>`
    )
    .join("");
}

function renderProjects() {
  $("#projects-list").innerHTML = cv.projects
    .map(
      (p, i) => `
      <article class="row reveal">
        <div class="row-when">${p.when}</div>
        <div>
          <h3>${p.name}</h3>
          <p>${p.summary}</p>
          ${p.url ? `<p><a href="${p.url}" target="_blank" rel="noreferrer">View project ↗</a></p>` : ""}
          ${
            p.demo
              ? `<button class="text-btn" type="button" aria-expanded="false" aria-controls="demo-${i}" data-demo="${p.demo}">${
                  p.demo === "xor" ? "Step through an XOR list" : "Watch alpha-beta search a game tree"
                }</button>
                 <div class="demo" id="demo-${i}" data-demo-panel="${p.demo}" hidden></div>`
              : ""
          }
        </div>
      </article>`
    )
    .join("");
}

function renderEducation() {
  $("#education-list").innerHTML = cv.education
    .map(
      (e) => `
      <article class="row reveal">
        <div class="row-when">${e.when}</div>
        <div>
          <h3>${e.school}</h3>
          <p class="meta">${e.detail}</p>
        </div>
      </article>`
    )
    .join("");
}

function renderSkills() {
  $("#skills-list").innerHTML = cv.skills.map((g) => `<dt>${g.label}</dt><dd>${g.items.join(", ")}</dd>`).join("");
}

function renderContact() {
  const link = $("#contact-email");
  link.href = `mailto:${cv.primaryEmail}`;
  link.textContent = cv.primaryEmail;
  $("#contact-actions").innerHTML = [
    `<button class="btn solid" type="button" data-copy-email>Copy address <span class="ico" aria-hidden="true">⧉</span></button>`,
    button({ href: cv.pdf, label: "Open PDF", icon: "↗" }),
    button({ href: cv.pdf, label: "Download PDF", icon: "↓", download: true }),
    button({ href: cv.linkedin, label: "LinkedIn", icon: "↗" })
  ].join("");
  $("#foot-name").textContent = `${cv.name} · ${cv.location}`;
}

/* ------------------------------------------------------------------
   Page behaviour: theme, clock, progress, scroll spy, reveal, keys
------------------------------------------------------------------ */

const themeListeners = [];

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {}
  $('meta[name="theme-color"]').setAttribute("content", cssVar("--paper"));
  $("#theme-toggle").setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  themeListeners.forEach((fn) => fn());
}

function toggleTheme() {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
}

function initClock() {
  const el = $("#clock");
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: cv.timeZone, hour: "2-digit", minute: "2-digit" });
  const tick = () => {
    const time = fmt.format(new Date());
    el.innerHTML = `Riyadh <b>${time}</b>`;
    $("#sheet-clock").textContent = `${time} in Riyadh`;
  };
  tick();
  setInterval(tick, 20000);
}

function initScroll() {
  const bar = $("#progress");
  const links = $$(".nav a");
  const sections = links.map((a) => $(a.getAttribute("href")));
  let ticking = false;

  function update() {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;

    const line = window.innerHeight * 0.35;
    let active = -1;
    sections.forEach((s, i) => {
      if (s.getBoundingClientRect().top <= line) active = i;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = sections.length - 1;
    links.forEach((a, i) => a.classList.toggle("is-active", i === active));
    $$("#sheet-links a").forEach((a, i) => a.classList.toggle("is-active", i === active));
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", update);
  update();
}

function initReveal() {
  const items = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px" }
  );
  items.forEach((el) => io.observe(el));
}

function initKeys(neural) {
  const dialog = $("#keys");
  const order = ["#top", "#results", "#experience", "#projects", "#education", "#skills", "#contact"].map((s) => $(s));

  function jump(dir) {
    const y = window.scrollY + 100;
    let current = 0;
    order.forEach((sec, i) => {
      if (sec.offsetTop <= y) current = i;
    });
    const intoSection = y - order[current].offsetTop > 60;
    const next = dir > 0 ? current + 1 : intoSection ? current : current - 1;
    order[Math.max(0, Math.min(order.length - 1, next))].scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  }

  $("#keys-open").addEventListener("click", () => dialog.showModal());

  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest("input, textarea, select, [contenteditable]")) return;
    if (dialog.open && e.key !== "?") return;
    switch (e.key) {
      case "j":
        jump(1);
        break;
      case "k":
        jump(-1);
        break;
      case "t":
        toggleTheme();
        break;
      case "e":
        copyEmail();
        break;
      case "g":
        neural.reset();
        break;
      case "?":
        dialog.open ? dialog.close() : dialog.showModal();
        break;
      default:
        return;
    }
    e.preventDefault();
  });
}

function initMenu() {
  const btn = $("#menu-btn");
  const sheet = $("#sheet");
  const root = document.documentElement;
  const email = $("#sheet-email");
  email.href = `mailto:${cv.primaryEmail}`;
  email.textContent = cv.primaryEmail;
  $("#sheet-links").innerHTML = $$(".nav a")
    .map((a) => `<li><a href="${a.getAttribute("href")}">${a.textContent}</a></li>`)
    .join("");

  function set(open) {
    root.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) sheet.removeAttribute("inert");
    else sheet.setAttribute("inert", "");
  }

  btn.addEventListener("click", () => set(!root.classList.contains("menu-open")));
  sheet.addEventListener("click", (e) => {
    if (e.target.closest("a")) set(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && root.classList.contains("menu-open")) {
      set(false);
      btn.focus();
    }
  });
  window.matchMedia("(min-width: 721px)").addEventListener?.("change", (e) => {
    if (e.matches) set(false);
  });
}

/* ------------------------------------------------------------------
   Hero: a small neural network that trains live in the browser.
   Plain JS: forward pass, backprop, Adam. No libraries.
------------------------------------------------------------------ */

function createNet(sizes, rand) {
  const L = sizes.length - 1;
  const net = { sizes, L, W: [], B: [], mW: [], vW: [], mB: [], vB: [], gW: [], gB: [], t: 0 };
  for (let l = 0; l < L; l++) {
    const nIn = sizes[l];
    const nOut = sizes[l + 1];
    const limit = Math.sqrt(6 / (nIn + nOut));
    net.W[l] = Float32Array.from({ length: nIn * nOut }, () => (rand() * 2 - 1) * limit);
    net.B[l] = new Float32Array(nOut);
    for (const k of ["mW", "vW", "gW"]) net[k][l] = new Float32Array(nIn * nOut);
    for (const k of ["mB", "vB", "gB"]) net[k][l] = new Float32Array(nOut);
  }
  net.acts = sizes.map((n) => new Float32Array(n));
  net.deltas = sizes.map((n) => new Float32Array(n));
  return net;
}

// Fills net.acts and returns the output probability.
function forward(net, x, y) {
  const { W, B, L, sizes, acts } = net;
  // Inputs live in [-1, 1]; scaling them up starts the tanh units in
  // their curved range, which makes the spiral learnable every time.
  acts[0][0] = x * 3;
  acts[0][1] = y * 3;
  for (let l = 0; l < L; l++) {
    const nIn = sizes[l];
    const nOut = sizes[l + 1];
    const a = acts[l];
    const out = acts[l + 1];
    const w = W[l];
    for (let o = 0; o < nOut; o++) {
      let z = B[l][o];
      const row = o * nIn;
      for (let i = 0; i < nIn; i++) z += w[row + i] * a[i];
      out[o] = l < L - 1 ? Math.tanh(z) : 1 / (1 + Math.exp(-z));
    }
  }
  return acts[L][0];
}

// One full-batch step of binary cross-entropy + Adam.
function trainStep(net, points, lr) {
  const { W, B, L, sizes, acts, deltas, gW, gB } = net;
  for (let l = 0; l < L; l++) {
    gW[l].fill(0);
    gB[l].fill(0);
  }
  let loss = 0;
  let correct = 0;
  for (const pt of points) {
    const p = Math.min(1 - 1e-7, Math.max(1e-7, forward(net, pt.x, pt.y)));
    loss -= pt.c ? Math.log(p) : Math.log(1 - p);
    if ((p > 0.5) === (pt.c === 1)) correct++;
    deltas[L][0] = p - pt.c;
    for (let l = L - 1; l >= 0; l--) {
      const nIn = sizes[l];
      const nOut = sizes[l + 1];
      const a = acts[l];
      const d = deltas[l + 1];
      const w = W[l];
      const g = gW[l];
      for (let o = 0; o < nOut; o++) {
        gB[l][o] += d[o];
        const row = o * nIn;
        for (let i = 0; i < nIn; i++) g[row + i] += d[o] * a[i];
      }
      if (l > 0) {
        const prev = deltas[l];
        for (let i = 0; i < nIn; i++) {
          let s = 0;
          for (let o = 0; o < nOut; o++) s += w[o * nIn + i] * d[o];
          prev[i] = s * (1 - a[i] * a[i]);
        }
      }
    }
  }
  const n = points.length;
  net.t++;
  const b1 = 0.9;
  const b2 = 0.999;
  const c1 = 1 - Math.pow(b1, net.t);
  const c2 = 1 - Math.pow(b2, net.t);
  const adam = (param, grad, m, v, decay) => {
    for (let k = 0; k < param.length; k++) {
      const g = grad[k] / n + decay * param[k];
      m[k] = b1 * m[k] + (1 - b1) * g;
      v[k] = b2 * v[k] + (1 - b2) * g * g;
      param[k] -= (lr * (m[k] / c1)) / (Math.sqrt(v[k] / c2) + 1e-8);
    }
  };
  for (let l = 0; l < L; l++) {
    adam(W[l], gW[l], net.mW[l], net.vW[l], 1e-4);
    adam(B[l], gB[l], net.mB[l], net.vB[l], 0);
  }
  return { loss: loss / n, acc: correct / n };
}

function makeDataset(kind, rand) {
  const pts = [];
  const noise = () => (rand() - 0.5) * 0.12;
  if (kind === "xor") {
    for (let i = 0; i < 120; i++) {
      const x = (rand() * 2 - 1) * 0.9;
      const y = (rand() * 2 - 1) * 0.9;
      if (Math.abs(x) < 0.08 || Math.abs(y) < 0.08) continue;
      pts.push({ x, y, c: x * y > 0 ? 1 : 0 });
    }
  } else if (kind === "circle") {
    for (let i = 0; i < 140; i++) {
      const inside = i % 2 === 0;
      const r = inside ? rand() * 0.38 : 0.6 + rand() * 0.3;
      const t = rand() * Math.PI * 2;
      pts.push({ x: r * Math.cos(t) + noise() * 0.5, y: r * Math.sin(t) + noise() * 0.5, c: inside ? 1 : 0 });
    }
  } else if (kind === "spiral") {
    for (let c = 0; c < 2; c++) {
      for (let i = 0; i < 70; i++) {
        const t = i / 70;
        const r = 0.12 + 0.78 * t;
        const a = t * Math.PI * 3 + c * Math.PI;
        pts.push({ x: r * Math.cos(a) + noise() * 0.4, y: r * Math.sin(a) + noise() * 0.4, c });
      }
    }
  }
  return pts;
}

function initNet() {
  const field = $("#nn-field");
  const netCanvas = $("#nn-net");
  const lossCanvas = $("#nn-loss");
  const fctx = field.getContext("2d");
  const nctx = netCanvas.getContext("2d");
  const lctx = lossCanvas.getContext("2d");
  const statsEl = $("#nn-stats");
  const liveEl = $("#nn-live");
  const pauseBtn = $("#nn-pause");
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  if (coarse) {
    $("#nn-hint").innerHTML =
      "A 2&nbsp;→&nbsp;16&nbsp;→&nbsp;16&nbsp;→&nbsp;1 network, backprop and all, written from scratch for this page and training on your phone. Tap to drop points and it re-learns.";
  }

  const SIZES = [2, 16, 16, 1];
  const GRID = 48;
  const rand = seeded(2027);
  let net = createNet(SIZES, rand);
  let dataset = "xor";
  let points = makeDataset(dataset, rand);
  let addClass = 1;
  let paused = false;
  let visible = false;
  let epoch = 0;
  let stats = { loss: NaN, acc: 0 };
  let lossHistory = [];
  let probe = { x: 0.3, y: -0.2 };
  let hovering = false;
  let painting = null;
  let colors = {};
  let rafId = 0;
  let t0 = performance.now();

  const off = document.createElement("canvas");
  off.width = off.height = GRID;
  const octx = off.getContext("2d");
  const img = octx.createImageData(GRID, GRID);
  const probs = new Float32Array((GRID + 1) * (GRID + 1));

  function readColors() {
    colors = {
      ink: cssVar("--ink"),
      ink2: cssVar("--ink-2"),
      muted: cssVar("--muted"),
      rule: cssVar("--rule"),
      paper: cssVar("--paper"),
      paper2: cssVar("--paper-2"),
      accent: cssVar("--accent"),
      rgb: {
        paper2: hexToRgb(cssVar("--paper-2")),
        ink: hexToRgb(cssVar("--ink")),
        accent: hexToRgb(cssVar("--accent"))
      },
      mono: cssVar("--mono")
    };
  }

  function sizeCanvas(c, ratio) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = c.getBoundingClientRect().width;
    const h = w * ratio;
    c.style.height = `${h}px`;
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
    c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w, h };
  }

  let F = { w: 0, h: 0 };
  let N = { w: 0, h: 0 };
  function resize() {
    F = sizeCanvas(field, 1);
    N = sizeCanvas(netCanvas, 0.34);
    render();
  }

  // ---- drawing --------------------------------------------------------

  const toPx = (v, size) => ((v + 1) / 2) * size;
  const fromPx = (p, size) => (p / size) * 2 - 1;

  function drawField() {
    const { paper2, ink, accent } = colors.rgb;
    const g1 = GRID + 1;
    for (let j = 0; j <= GRID; j++) {
      for (let i = 0; i <= GRID; i++) {
        probs[j * g1 + i] = forward(net, (i / GRID) * 2 - 1, (j / GRID) * 2 - 1);
      }
    }
    for (let j = 0; j < GRID; j++) {
      for (let i = 0; i < GRID; i++) {
        const p = (probs[j * g1 + i] + probs[j * g1 + i + 1] + probs[(j + 1) * g1 + i] + probs[(j + 1) * g1 + i + 1]) / 4;
        const target = p > 0.5 ? accent : ink;
        const k = p > 0.5 ? (p - 0.5) * 2 * 0.3 : (0.5 - p) * 2 * 0.2;
        const o = (j * GRID + i) * 4;
        img.data[o] = paper2[0] + (target[0] - paper2[0]) * k;
        img.data[o + 1] = paper2[1] + (target[1] - paper2[1]) * k;
        img.data[o + 2] = paper2[2] + (target[2] - paper2[2]) * k;
        img.data[o + 3] = 255;
      }
    }
    octx.putImageData(img, 0, 0);
    fctx.imageSmoothingEnabled = true;
    fctx.drawImage(off, 0, 0, F.w, F.h);

    // decision boundary at p = 0.5, marching squares
    const cell = F.w / GRID;
    const lerp = (a, b) => (0.5 - a) / (b - a);
    fctx.beginPath();
    for (let j = 0; j < GRID; j++) {
      for (let i = 0; i < GRID; i++) {
        const a = probs[j * g1 + i];
        const b = probs[j * g1 + i + 1];
        const c = probs[(j + 1) * g1 + i + 1];
        const d = probs[(j + 1) * g1 + i];
        const cross = [];
        if ((a > 0.5) !== (b > 0.5)) cross.push([i + lerp(a, b), j]);
        if ((b > 0.5) !== (c > 0.5)) cross.push([i + 1, j + lerp(b, c)]);
        if ((c > 0.5) !== (d > 0.5)) cross.push([i + 1 - lerp(c, d), j + 1]);
        if ((d > 0.5) !== (a > 0.5)) cross.push([i, j + 1 - lerp(d, a)]);
        for (let k = 0; k + 1 < cross.length; k += 2) {
          fctx.moveTo(cross[k][0] * cell, cross[k][1] * cell);
          fctx.lineTo(cross[k + 1][0] * cell, cross[k + 1][1] * cell);
        }
      }
    }
    fctx.strokeStyle = colors.ink;
    fctx.lineWidth = 1.5;
    fctx.lineJoin = "round";
    fctx.stroke();
  }

  function drawPoints() {
    for (const pt of points) {
      const x = toPx(pt.x, F.w);
      const y = toPx(pt.y, F.h);
      const p = forward(net, pt.x, pt.y);
      const wrong = (p > 0.5) !== (pt.c === 1);
      fctx.beginPath();
      fctx.arc(x, y, 4, 0, Math.PI * 2);
      fctx.fillStyle = pt.c ? colors.accent : colors.ink;
      fctx.fill();
      fctx.lineWidth = 1.2;
      fctx.strokeStyle = colors.paper;
      fctx.stroke();
      if (wrong) {
        fctx.beginPath();
        fctx.arc(x, y, 8, 0, Math.PI * 2);
        fctx.strokeStyle = pt.c ? colors.accent : colors.ink;
        fctx.lineWidth = 1;
        fctx.stroke();
      }
    }
  }

  function drawProbe(p) {
    const x = toPx(probe.x, F.w);
    const y = toPx(probe.y, F.h);
    fctx.strokeStyle = colors.ink;
    fctx.lineWidth = 1;
    fctx.beginPath();
    fctx.moveTo(x - 12, y);
    fctx.lineTo(x - 4, y);
    fctx.moveTo(x + 4, y);
    fctx.lineTo(x + 12, y);
    fctx.moveTo(x, y - 12);
    fctx.lineTo(x, y - 4);
    fctx.moveTo(x, y + 4);
    fctx.lineTo(x, y + 12);
    fctx.stroke();
    const label = `p=${p.toFixed(2)}`;
    fctx.font = `11px ${colors.mono}`;
    const tw = fctx.measureText(label).width;
    const lx = Math.min(x + 14, F.w - tw - 8);
    const ly = Math.max(y - 14, 14);
    fctx.fillStyle = colors.paper;
    fctx.fillRect(lx - 4, ly - 9, tw + 8, 16);
    fctx.fillStyle = p > 0.5 ? colors.accent : colors.ink;
    fctx.fillText(label, lx, ly + 3);
  }

  function drawNet(time) {
    nctx.clearRect(0, 0, N.w, N.h);
    // activations at the probe point
    forward(net, probe.x, probe.y);
    const { sizes, W, acts, L } = net;
    const padX = 26;
    const padY = 12;
    const colX = (l) => padX + (l * (N.w - padX * 2 - 34)) / L;
    const nodeY = (l, i) => {
      const n = sizes[l];
      if (n === 1) return N.h / 2;
      const span = Math.min(N.h - padY * 2, (n - 1) * 14);
      return N.h / 2 - span / 2 + (i * span) / (n - 1);
    };

    const flow = reduceMotion ? 0 : -(time * 0.02) % 16;
    nctx.setLineDash([3, 5]);
    nctx.lineDashOffset = flow;
    for (let l = 0; l < L; l++) {
      const nIn = sizes[l];
      const nOut = sizes[l + 1];
      const x1 = colX(l);
      const x2 = colX(l + 1);
      for (let o = 0; o < nOut; o++) {
        for (let i = 0; i < nIn; i++) {
          const w = W[l][o * nIn + i];
          const signal = Math.abs(w * acts[l][i]);
          nctx.globalAlpha = Math.min(0.95, 0.06 + signal * 0.55);
          nctx.strokeStyle = w > 0 ? colors.accent : colors.ink2;
          nctx.lineWidth = Math.min(2.4, 0.4 + Math.abs(w) * 0.5);
          nctx.beginPath();
          nctx.moveTo(x1, nodeY(l, i));
          nctx.lineTo(x2, nodeY(l + 1, o));
          nctx.stroke();
        }
      }
    }
    nctx.setLineDash([]);
    nctx.globalAlpha = 1;

    const { ink, accent, paper2 } = colors.rgb;
    for (let l = 0; l <= L; l++) {
      for (let i = 0; i < sizes[l]; i++) {
        let a = acts[l][i];
        if (l === 0) a /= 3;
        if (l === L) a = (a - 0.5) * 2;
        const target = a > 0 ? accent : ink;
        const k = Math.min(1, Math.abs(a));
        const rgb = paper2.map((c, n) => Math.round(c + (target[n] - c) * k));
        const r = l === 0 || l === L ? 5.5 : 3.6;
        nctx.beginPath();
        nctx.arc(colX(l), nodeY(l, i), r, 0, Math.PI * 2);
        nctx.fillStyle = `rgb(${rgb.join(",")})`;
        nctx.fill();
        nctx.lineWidth = 1;
        nctx.strokeStyle = colors.muted;
        nctx.stroke();
      }
    }
    nctx.font = `10px ${colors.mono}`;
    nctx.fillStyle = colors.muted;
    nctx.textBaseline = "middle";
    nctx.fillText("x", 8, nodeY(0, 0));
    nctx.fillText("y", 8, nodeY(0, 1));
    nctx.fillStyle = colors.ink;
    nctx.fillText(acts[L][0].toFixed(2), colX(L) + 10, nodeY(L, 0));
  }

  function drawLoss() {
    const w = lossCanvas.width;
    const h = lossCanvas.height;
    lctx.clearRect(0, 0, w, h);
    if (lossHistory.length < 2) return;
    const max = Math.max(...lossHistory, 0.05);
    lctx.beginPath();
    lossHistory.forEach((v, i) => {
      const x = (i / (lossHistory.length - 1)) * (w - 2) + 1;
      const y = h - 2 - (v / max) * (h - 4);
      i ? lctx.lineTo(x, y) : lctx.moveTo(x, y);
    });
    lctx.strokeStyle = colors.accent;
    lctx.lineWidth = 1.5;
    lctx.stroke();
  }

  function render(time = performance.now()) {
    if (!F.w) return;
    fctx.clearRect(0, 0, F.w, F.h);
    drawField();
    drawPoints();
    const p = forward(net, probe.x, probe.y);
    drawProbe(p);
    drawNet(time);
    drawLoss();
    statsEl.textContent = points.length
      ? `epoch ${epoch.toLocaleString("en-US")} · loss ${stats.loss.toFixed(3)} · ${Math.round(stats.acc * 100)}%`
      : "no points yet: click to add some";
  }

  // ---- loop -----------------------------------------------------------

  function setLive() {
    const state = paused ? "paused" : !points.length ? "waiting" : stats.acc === 1 && stats.loss < 0.05 ? "learned" : "training";
    liveEl.dataset.state = state;
    $("span", liveEl).textContent = state;
  }

  let last = 0;
  function frame(time) {
    rafId = 0;
    if (!visible || document.hidden) return;
    if (!paused && points.length) {
      // One step per frame keeps the learning slow enough to watch.
      stats = trainStep(net, points, dataset === "spiral" ? 0.006 : 0.003);
      epoch++;
      if (time - last > 120) {
        last = time;
        lossHistory.push(stats.loss);
        if (lossHistory.length > 90) lossHistory.shift();
      }
    }
    if (!hovering && !reduceMotion) {
      const t = (time - t0) / 1000;
      probe = { x: 0.62 * Math.sin(t * 0.37), y: 0.55 * Math.sin(t * 0.53 + 1) };
    }
    render(time);
    setLive();
    rafId = requestAnimationFrame(frame);
  }

  function wake() {
    if (!rafId && visible && !document.hidden) rafId = requestAnimationFrame(frame);
  }

  function resetWeights() {
    net = createNet(SIZES, seeded(Math.floor(Math.random() * 1e9)));
    epoch = 0;
    stats = { loss: NaN, acc: 0 };
    lossHistory = [];
    render();
    wake();
  }

  function setDataset(kind) {
    dataset = kind;
    points = makeDataset(kind, seeded(Math.floor(Math.random() * 1e9)));
    $$("[data-set]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.set === kind)));
    resetWeights();
  }

  // ---- input ----------------------------------------------------------

  function localPoint(e) {
    const r = field.getBoundingClientRect();
    return { x: fromPx(e.clientX - r.left, r.width), y: fromPx(e.clientY - r.top, r.height) };
  }

  function addPoint(pos, c) {
    if (Math.abs(pos.x) > 1 || Math.abs(pos.y) > 1) return;
    points.push({ x: pos.x, y: pos.y, c });
    if (points.length > 400) points.shift();
    render();
    wake();
  }

  field.addEventListener("pointerdown", (e) => {
    if (e.button === 2) return;
    const c = e.shiftKey ? 1 - addClass : addClass;
    const pos = localPoint(e);
    addPoint(pos, c);
    if (e.pointerType === "mouse") painting = { c, last: pos };
  });
  field.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    addPoint(localPoint(e), 1 - addClass);
  });
  field.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const pos = localPoint(e);
    hovering = true;
    probe = pos;
    if (painting && Math.hypot(pos.x - painting.last.x, pos.y - painting.last.y) > 0.07) {
      addPoint(pos, painting.c);
      painting.last = pos;
    }
    if (paused || !visible) render();
  });
  const stopPaint = () => (painting = null);
  field.addEventListener("pointerup", stopPaint);
  field.addEventListener("pointerleave", () => {
    stopPaint();
    hovering = false;
  });

  $$("[data-set]").forEach((b) => b.addEventListener("click", () => setDataset(b.dataset.set)));
  $$("[data-cls]").forEach((b) =>
    b.addEventListener("click", () => {
      addClass = Number(b.dataset.cls);
      $$("[data-cls]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    })
  );
  $("#nn-reset").addEventListener("click", resetWeights);
  pauseBtn.addEventListener("click", () => {
    paused = !paused;
    pauseBtn.textContent = paused ? "Resume" : "Pause";
    setLive();
    wake();
  });

  // ---- lifecycle ------------------------------------------------------

  readColors();
  themeListeners.push(() => {
    readColors();
    render();
  });
  new ResizeObserver(resize).observe($(".nn-stage"));
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    wake();
  }).observe(field);
  document.addEventListener("visibilitychange", wake);
  resize();
  setLive();

  return { reset: resetWeights };
}

/* ------------------------------------------------------------------
   "To scale" pixel field for the 30 of 260,000 result
------------------------------------------------------------------ */

function drawScale(canvas, { total, top }) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = Math.ceil(total / w);
  canvas.height = h;
  const img = ctx.createImageData(w, h);
  const paper = hexToRgb(cssVar("--paper"));
  const ink = hexToRgb(cssVar("--ink"));
  const accent = hexToRgb(cssVar("--accent"));
  const rand = seeded(260000);

  for (let p = 0; p < w * h; p++) {
    const o = p * 4;
    if (p >= total) {
      img.data.set([...paper, 255], o);
      continue;
    }
    const t = 0.1 + rand() * 0.16;
    img.data[o] = paper[0] + (ink[0] - paper[0]) * t;
    img.data[o + 1] = paper[1] + (ink[1] - paper[1]) * t;
    img.data[o + 2] = paper[2] + (ink[2] - paper[2]) * t;
    img.data[o + 3] = 255;
  }

  const picks = new Set();
  while (picks.size < top) picks.add(Math.floor(rand() * total));
  picks.forEach((p) => img.data.set([...accent, 255], p * 4));
  ctx.putImageData(img, 0, 0);

  ctx.strokeStyle = `rgb(${accent.join(",")})`;
  ctx.lineWidth = 1.5;
  picks.forEach((p) => {
    ctx.beginPath();
    ctx.arc((p % w) + 0.5, Math.floor(p / w) + 0.5, 6, 0, Math.PI * 2);
    ctx.stroke();
  });
}

function initScale() {
  $$("[data-scale]").forEach((btn) => {
    const item = cv.results[Number(btn.dataset.scale)];
    const fig = $(`#${btn.getAttribute("aria-controls")}`);
    const canvas = $("canvas", fig);
    const label = btn.textContent;
    btn.addEventListener("click", () => {
      const open = fig.hidden;
      fig.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "Hide" : label;
      if (open) drawScale(canvas, item.scale);
    });
    themeListeners.push(() => {
      if (!fig.hidden) drawScale(canvas, item.scale);
    });
  });
}

/* ------------------------------------------------------------------
   Demo: traversing an XOR linked list
------------------------------------------------------------------ */

function xorDemo(panel) {
  const list = [
    { name: "A", addr: 0x1c },
    { name: "B", addr: 0x3a },
    { name: "C", addr: 0x57 },
    { name: "D", addr: 0x6e },
    { name: "E", addr: 0x85 }
  ];
  list.forEach((n, i) => {
    n.link = (list[i - 1]?.addr ?? 0) ^ (list[i + 1]?.addr ?? 0);
  });
  const byAddr = new Map(list.map((n) => [n.addr, n]));
  const hex = (v) => `0x${v.toString(16).padStart(2, "0")}`;
  const bin = (v) => v.toString(2).padStart(8, "0").replace(/(\d{4})/, "$1 ");
  const nameOf = (a) => (a === 0 ? "null" : byAddr.get(a).name);

  let prev, cur, seen, log, fromTail;

  function reset(tail = false) {
    fromTail = tail;
    prev = 0;
    cur = tail ? list[list.length - 1].addr : list[0].addr;
    seen = new Set();
    log = `Each node stores one field: link = prev ⊕ next.\nStart at ${tail ? "the tail" : "the head"} (${nameOf(cur)}) with prev = null. Press Step.`;
    render();
  }

  function step() {
    if (cur === 0) {
      reset(fromTail);
      return;
    }
    const node = byAddr.get(cur);
    const next = prev ^ node.link;
    seen.add(cur);
    log =
      `at ${node.name}: next = prev ⊕ link\n\n` +
      `  ${bin(prev)}   prev  ${hex(prev)} (${nameOf(prev)})\n` +
      `⊕ ${bin(node.link)}   link  ${hex(node.link)}\n` +
      `= ${bin(next)}   next  ${hex(next)} (${nameOf(next)})` +
      (next === 0 ? `\n\nnext is null, so that's the end of the list.` : "");
    prev = cur;
    cur = next;
    render();
  }

  function render() {
    panel.innerHTML = `
      <p class="demo-title">One pointer field, both directions</p>
      <p class="demo-note">An XOR list keeps <code>prev ^ next</code> in each node instead of two pointers. If you know where you came from, XOR gives you where to go. The same nodes work forwards and backwards.</p>
      <div class="xor-list">
        ${list
          .map(
            (n) => `<div class="xor-node${n.addr === cur ? " is-cur" : ""}${n.addr === prev ? " is-prev" : ""}${
              seen.has(n.addr) && n.addr !== prev ? " is-done" : ""
            }">
              <b>${n.name}</b><span>@${hex(n.addr)}</span><em class="lk">link</em> ${hex(n.link)}
            </div>`
          )
          .join("")}
      </div>
      <pre class="demo-log" aria-live="polite">${log}</pre>
      <div class="demo-bar">
        <button class="btn solid" type="button" data-act="step">${cur === 0 ? "Start over" : "Step"}</button>
        <button class="btn" type="button" data-act="flip">Start from ${fromTail ? "head" : "tail"}</button>
        <span class="demo-stat">prev ${hex(prev)} · cur ${hex(cur)}</span>
      </div>`;
  }

  panel.addEventListener("click", (e) => {
    const act = e.target.closest("[data-act]")?.dataset.act;
    if (act === "step") step();
    if (act === "flip") reset(!fromTail);
  });

  reset(false);
}

/* ------------------------------------------------------------------
   Demo: minimax with alpha-beta pruning on a small tree
------------------------------------------------------------------ */

function minimaxDemo(panel) {
  let leaves = [3, 12, 8, 2, 4, 6, 14, 5, 2];
  let pruning = true;
  let steps = [];
  let k = 0;
  let timer = null;

  const layout = {
    r: { x: 230, y: 30 },
    a: { x: 80, y: 110 },
    b: { x: 230, y: 110 },
    c: { x: 380, y: 110 }
  };
  ["a", "b", "c"].forEach((m, mi) => {
    [0, 1, 2].forEach((j) => {
      layout[`${m}${j}`] = { x: 80 + mi * 150 + (j - 1) * 44, y: 190 };
    });
  });
  const kids = { r: ["a", "b", "c"], a: ["a0", "a1", "a2"], b: ["b0", "b1", "b2"], c: ["c0", "c1", "c2"] };
  const leafValue = (id) => leaves[(id.charCodeAt(0) - 97) * 3 + Number(id[1])];
  const fmt = (v) => (v === Infinity ? "+∞" : v === -Infinity ? "−∞" : String(v));
  const subtree = (id) => [id, ...(kids[id] || []).flatMap(subtree)];

  function trace() {
    const out = [];
    function search(id, isMax, alpha, beta) {
      if (!kids[id]) {
        const v = leafValue(id);
        out.push({ type: "leaf", id, v, msg: `Evaluate a leaf: ${v}.` });
        return v;
      }
      out.push({
        type: "enter",
        id,
        msg: `${isMax ? "MAX" : "MIN"} node ${id === "r" ? "(root)" : id}: window α = ${fmt(alpha)}, β = ${fmt(beta)}.`
      });
      let best = isMax ? -Infinity : Infinity;
      const children = kids[id];
      for (let i = 0; i < children.length; i++) {
        const v = search(children[i], !isMax, alpha, beta);
        best = isMax ? Math.max(best, v) : Math.min(best, v);
        if (isMax) alpha = Math.max(alpha, best);
        else beta = Math.min(beta, best);
        const last = i === children.length - 1;
        out.push({
          type: "value",
          id,
          v: best,
          final: last,
          msg: `${isMax ? "MAX" : "MIN"} ${id === "r" ? "root" : id} ${last ? "=" : isMax ? "≥" : "≤"} ${best}.`
        });
        if (pruning && alpha >= beta && !last) {
          const cut = children.slice(i + 1);
          out.push({
            type: "prune",
            id,
            v: best,
            ids: cut.flatMap(subtree),
            edges: cut,
            msg: isMax
              ? `MAX already has ${best}, and MIN above won't allow more than ${fmt(beta)}. Skip the other ${cut.length}.`
              : `MIN can hold this to ${best} or less, but MAX already has ${fmt(alpha)} elsewhere. Skip the other ${cut.length}.`
          });
          break;
        }
      }
      return best;
    }
    const v = search("r", true, -Infinity, Infinity);
    const count = out.filter((s) => s.type === "leaf").length;
    out.push({ type: "done", v, msg: `Best move is worth ${v}. Looked at ${count} of ${leaves.length} leaves.` });
    return out;
  }

  function state() {
    const s = { values: {}, final: new Set(), pruned: new Set(), cutEdges: new Set(), cur: null, leavesSeen: 0, msg: "" };
    steps.slice(0, k).forEach((st) => {
      s.cur = st.id ?? null;
      s.msg = st.msg;
      if (st.type === "leaf") {
        s.values[st.id] = st.v;
        s.final.add(st.id);
        s.leavesSeen++;
      }
      if (st.type === "value") {
        s.values[st.id] = st.v;
        if (st.final) s.final.add(st.id);
      }
      if (st.type === "prune") {
        s.final.add(st.id);
        st.ids.forEach((id) => s.pruned.add(id));
        st.edges.forEach((id) => s.cutEdges.add(id));
      }
      if (st.type === "done") s.cur = null;
    });
    return s;
  }

  function shape(id, p) {
    if (!kids[id]) return `<rect x="${p.x - 13}" y="${p.y - 11}" width="26" height="22" rx="2"/>`;
    const isMax = id === "r";
    const s = 17;
    return isMax
      ? `<path d="M${p.x} ${p.y - s} L${p.x + s} ${p.y + s * 0.8} L${p.x - s} ${p.y + s * 0.8}Z"/>`
      : `<path d="M${p.x} ${p.y + s} L${p.x + s} ${p.y - s * 0.8} L${p.x - s} ${p.y - s * 0.8}Z"/>`;
  }

  function svg(s) {
    const edgeEls = Object.entries(kids)
      .flatMap(([p, cs]) =>
        cs.map((c) => {
          const a = layout[p];
          const b = layout[c];
          const pr = s.pruned.has(c);
          let cut = "";
          if (s.cutEdges.has(c)) {
            const mx = (a.x + b.x) / 2;
            const my = (a.y + b.y) / 2;
            cut = `<line class="cut" x1="${mx - 7}" y1="${my - 5}" x2="${mx + 7}" y2="${my + 5}"/>`;
          }
          return `<line class="edge${pr ? " is-pruned" : ""}" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>${cut}`;
        })
      )
      .join("");
    const nodeEls = Object.keys(layout)
      .map((id) => {
        const p = layout[id];
        const isLeaf = !kids[id];
        const v = isLeaf ? leafValue(id) : s.values[id];
        const cls = ["node"];
        if (s.pruned.has(id)) cls.push("is-pruned");
        if (s.cur === id) cls.push("is-cur");
        else if (s.final.has(id)) cls.push("is-done");
        const ty = id === "r" ? p.y + 4 : !isLeaf ? p.y - 4 : p.y;
        const label = v === undefined ? "" : isLeaf ? v : fmt(v);
        return `<g class="${cls.join(" ")}">${shape(id, p)}<text x="${p.x}" y="${ty}">${label}</text></g>`;
      })
      .join("");
    return `<svg class="ab-svg" viewBox="0 0 460 210" role="img" aria-label="Game tree with a MAX root, three MIN children and nine leaves">
      <text class="tag" x="8" y="30" style="text-anchor:start">MAX</text>
      <text class="tag" x="8" y="110" style="text-anchor:start">MIN</text>
      ${edgeEls}${nodeEls}</svg>`;
  }

  function stop() {
    clearInterval(timer);
    timer = null;
  }

  function render() {
    const s = state();
    const done = k >= steps.length;
    panel.innerHTML = `
      <p class="demo-title">Minimax, with and without alpha-beta</p>
      <p class="demo-note">This is the search idea behind the engine on a two-ply toy tree, not the engine itself. MAX moves first and MIN answers. With pruning on, branches that can't change the result are skipped.</p>
      ${svg(s)}
      <pre class="demo-log" aria-live="polite">${k === 0 ? "Press Step or Play." : s.msg}</pre>
      <div class="demo-bar">
        <button class="btn solid" type="button" data-act="play">${timer ? "Pause" : done ? "Replay" : "Play"}</button>
        <button class="btn" type="button" data-act="step" ${done ? "disabled" : ""}>Step</button>
        <button class="btn" type="button" data-act="prune" aria-pressed="${pruning}">Pruning: ${pruning ? "on" : "off"}</button>
        <button class="btn" type="button" data-act="shuffle">New leaves</button>
        <span class="demo-stat">leaves ${s.leavesSeen}/${leaves.length}</span>
      </div>`;
  }

  function restart() {
    stop();
    steps = trace();
    k = 0;
    render();
  }

  panel.addEventListener("click", (e) => {
    const act = e.target.closest("[data-act]")?.dataset.act;
    if (!act) return;
    if (act === "step") {
      stop();
      k = Math.min(steps.length, k + 1);
    }
    if (act === "play") {
      if (timer) stop();
      else {
        if (k >= steps.length) k = 0;
        timer = setInterval(() => {
          k++;
          if (k >= steps.length) stop();
          render();
        }, reduceMotion ? 300 : 650);
      }
    }
    if (act === "prune") {
      pruning = !pruning;
      restart();
      return;
    }
    if (act === "shuffle") {
      leaves = leaves.map(() => 1 + Math.floor(Math.random() * 15));
      restart();
      return;
    }
    render();
  });

  restart();
}

function initDemos() {
  const builders = { xor: xorDemo, minimax: minimaxDemo };
  $$("[data-demo]").forEach((btn) => {
    const panel = $(`#${btn.getAttribute("aria-controls")}`);
    const label = btn.textContent;
    let built = false;
    btn.addEventListener("click", () => {
      const open = panel.hidden;
      if (open && !built) {
        builders[btn.dataset.demo](panel);
        built = true;
      }
      panel.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "Close demo" : label;
    });
  });
}

/* ------------------------------------------------------------------
   Go
------------------------------------------------------------------ */

renderHero();
renderResults();
renderExperience();
renderProjects();
renderEducation();
renderSkills();
renderContact();

document.addEventListener("click", (e) => {
  if (e.target.closest("[data-copy-email]")) copyEmail();
});
$("#theme-toggle").addEventListener("click", toggleTheme);

// Each feature starts on its own, so one that fails on an older
// browser can't stop the rest of the page from working.
function safely(fn, ...args) {
  try {
    return fn(...args);
  } catch (err) {
    console.error(err);
    return null;
  }
}

safely(initMenu);
safely(initClock);
safely(initScroll);
safely(initReveal);
safely(initScale);
safely(initDemos);
const neural = safely(initNet) || { reset() {} };
safely(initKeys, neural);
safely(setTheme, document.documentElement.dataset.theme);

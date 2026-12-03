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
    "I work on applied machine learning, optimization and algorithms. In January 2027 I start a B.S. in Computer Science at USC Viterbi. Right now I run the Saudi Olympiad in Informatics, which I founded in 2024, and I'm building a blended wing-body drone.",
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
    },
    {
      when: "Ongoing",
      name: "Autonomous Blended Wing-Body UAV",
      summary: "Solo design. Designing and assembling a blended wing-body airframe with a full parametric Fusion 360 model and an onboard perception stack.",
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

function initKeys(graph) {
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
        graph.runRandom();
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
   Hero graph: click a node to run BFS or DFS from it
------------------------------------------------------------------ */

function initGraph() {
  const canvas = $("#graph");
  const ctx = canvas.getContext("2d");
  const countEl = $("#graph-count");
  if (window.matchMedia("(pointer: coarse)").matches) {
    $("#graph-hint").textContent = "Tap any node to search from it.";
  }
  const modeButtons = $$(".seg button");

  let rng = seeded(7);
  let W = 0;
  let H = 0;
  let nodes = [];
  let edges = [];
  let adj = [];
  let mode = "bfs";
  let run = null;
  let hover = -1;
  let drag = null;
  let colors = {};
  let rafId = 0;

  function readColors() {
    colors = {
      ink: cssVar("--ink"),
      ink2: cssVar("--ink-2"),
      muted: cssVar("--muted"),
      rule: cssVar("--rule"),
      paper: cssVar("--paper"),
      accent: cssVar("--accent")
    };
  }

  function build() {
    const cols = 5;
    const rows = 5;
    nodes = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (rng() < 0.12) continue;
        nodes.push({
          x: 0.08 + (0.84 * (c + 0.5 + (rng() - 0.5) * 0.75)) / cols,
          y: 0.08 + (0.84 * (r + 0.5 + (rng() - 0.5) * 0.75)) / rows
        });
      }
    }
    const n = nodes.length;
    const key = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);
    const set = new Set();
    const d2 = (a, b) => (nodes[a].x - nodes[b].x) ** 2 + (nodes[a].y - nodes[b].y) ** 2;

    for (let i = 0; i < n; i++) {
      const near = [...Array(n).keys()].filter((j) => j !== i).sort((a, b) => d2(i, a) - d2(i, b));
      const k = rng() < 0.5 ? 2 : 3;
      near.slice(0, k).forEach((j) => set.add(key(i, j)));
    }

    // join components so every node is reachable
    const parent = [...Array(n).keys()];
    const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
    set.forEach((e) => {
      const [a, b] = e.split("-").map(Number);
      parent[find(a)] = find(b);
    });
    for (;;) {
      let best = null;
      for (let a = 0; a < n; a++)
        for (let b = a + 1; b < n; b++)
          if (find(a) !== find(b) && (!best || d2(a, b) < best.d)) best = { a, b, d: d2(a, b) };
      if (!best) break;
      set.add(key(best.a, best.b));
      parent[find(best.a)] = find(best.b);
    }

    edges = [...set].map((e) => e.split("-").map(Number));
    adj = nodes.map(() => []);
    edges.forEach(([a, b]) => {
      adj[a].push(b);
      adj[b].push(a);
    });
    run = null;
    updateCount();
  }

  function neighboursInOrder(v) {
    // sweep neighbours by angle so the search spreads in a readable way
    return [...adj[v]].sort(
      (a, b) =>
        Math.atan2(nodes[a].y - nodes[v].y, nodes[a].x - nodes[v].x) -
        Math.atan2(nodes[b].y - nodes[v].y, nodes[b].x - nodes[v].x)
    );
  }

  function trace(start) {
    const frames = [];
    const seen = new Set([start]);
    if (mode === "bfs") {
      const queue = [[start, -1]];
      while (queue.length) {
        const [v, p] = queue.shift();
        neighboursInOrder(v).forEach((w) => {
          if (!seen.has(w)) {
            seen.add(w);
            queue.push([w, v]);
          }
        });
        frames.push({ v, p, frontier: queue.map((q) => q[0]) });
      }
    } else {
      const visited = new Set();
      const stack = [[start, -1]];
      while (stack.length) {
        const [v, p] = stack.pop();
        if (visited.has(v)) continue;
        visited.add(v);
        neighboursInOrder(v)
          .reverse()
          .forEach((w) => {
            if (!visited.has(w)) stack.push([w, v]);
          });
        frames.push({ v, p, frontier: [...new Set(stack.map((s) => s[0]).filter((w) => !visited.has(w)))] });
      }
    }
    return frames;
  }

  function start(v) {
    run = { frames: trace(v), shown: 0, last: 0, start: v };
    if (reduceMotion) run.shown = run.frames.length;
    loop();
  }

  function runRandom() {
    start(Math.floor(Math.random() * nodes.length));
  }

  function updateCount() {
    const shown = run ? run.shown : 0;
    countEl.textContent = `${mode.toUpperCase()} · visited ${String(shown).padStart(2, "0")}/${nodes.length}`;
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = rect.width;
    H = rect.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function draw() {
    if (!W) return;
    ctx.clearRect(0, 0, W, H);
    const px = (i) => nodes[i].x * W;
    const py = (i) => nodes[i].y * H;

    const visitedOrder = new Map();
    const tree = [];
    let frontier = [];
    let current = -1;
    if (run) {
      run.frames.slice(0, run.shown).forEach((f, i) => {
        visitedOrder.set(f.v, i + 1);
        if (f.p >= 0) tree.push([f.p, f.v]);
      });
      const lastFrame = run.frames[run.shown - 1];
      if (lastFrame) {
        frontier = run.shown < run.frames.length ? lastFrame.frontier : [];
        current = run.shown < run.frames.length ? lastFrame.v : -1;
      }
    }

    ctx.lineCap = "round";
    ctx.strokeStyle = colors.rule;
    ctx.lineWidth = 1;
    ctx.beginPath();
    edges.forEach(([a, b]) => {
      ctx.moveTo(px(a), py(a));
      ctx.lineTo(px(b), py(b));
    });
    ctx.stroke();

    if (hover >= 0) {
      ctx.strokeStyle = colors.muted;
      ctx.beginPath();
      adj[hover].forEach((b) => {
        ctx.moveTo(px(hover), py(hover));
        ctx.lineTo(px(b), py(b));
      });
      ctx.stroke();
    }

    ctx.strokeStyle = colors.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    tree.forEach(([a, b]) => {
      ctx.moveTo(px(a), py(a));
      ctx.lineTo(px(b), py(b));
    });
    ctx.stroke();

    frontier.forEach((v) => {
      ctx.beginPath();
      ctx.arc(px(v), py(v), 9, 0, Math.PI * 2);
      ctx.setLineDash([2, 3]);
      ctx.strokeStyle = colors.accent;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.setLineDash([]);
    });

    ctx.font = `10px ${cssVar("--mono")}`;
    ctx.textBaseline = "middle";
    nodes.forEach((_, i) => {
      const x = px(i);
      const y = py(i);
      const order = visitedOrder.get(i);
      const r = i === current ? 6.5 : i === hover ? 6 : 4.5;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      if (i === current) {
        ctx.fillStyle = colors.accent;
        ctx.fill();
      } else if (order) {
        ctx.fillStyle = colors.ink;
        ctx.fill();
      } else {
        ctx.fillStyle = colors.paper;
        ctx.fill();
        ctx.strokeStyle = i === hover ? colors.ink : colors.ink2;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
      if (order) {
        ctx.fillStyle = i === run.start ? colors.accent : colors.muted;
        ctx.fillText(String(order), x + 9, y - 8);
      }
    });
  }

  function loop() {
    cancelAnimationFrame(rafId);
    const step = (t) => {
      if (run && run.shown < run.frames.length && t - run.last > 170) {
        run.shown++;
        run.last = t;
        updateCount();
      }
      draw();
      if (run && run.shown < run.frames.length) rafId = requestAnimationFrame(step);
      else updateCount();
    };
    rafId = requestAnimationFrame(step);
  }

  function nodeAt(e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    let best = -1;
    let bestD = (e.pointerType === "touch" ? 22 : 14) ** 2;
    nodes.forEach((n, i) => {
      const d = (n.x * W - x) ** 2 + (n.y * H - y) ** 2;
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    return { i: best, x, y };
  }

  canvas.addEventListener("pointerdown", (e) => {
    const hit = nodeAt(e);
    if (hit.i < 0) return;
    drag = { i: hit.i, x0: hit.x, y0: hit.y, moved: false, id: e.pointerId };
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (drag) {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (!drag.moved && Math.hypot(x - drag.x0, y - drag.y0) > 4) {
        drag.moved = true;
        canvas.classList.add("is-dragging");
      }
      if (drag.moved) {
        nodes[drag.i].x = Math.min(0.97, Math.max(0.03, x / W));
        nodes[drag.i].y = Math.min(0.97, Math.max(0.03, y / H));
        draw();
      }
      return;
    }
    const hit = nodeAt(e);
    if (hit.i !== hover) {
      hover = hit.i;
      canvas.classList.toggle("is-over", hover >= 0);
      draw();
    }
  });

  canvas.addEventListener("pointerup", () => {
    if (drag && !drag.moved) start(drag.i);
    drag = null;
    canvas.classList.remove("is-dragging");
  });

  canvas.addEventListener("pointercancel", () => {
    drag = null;
    canvas.classList.remove("is-dragging");
  });

  canvas.addEventListener("pointerleave", () => {
    if (!drag && hover !== -1) {
      hover = -1;
      canvas.classList.remove("is-over");
      draw();
    }
  });

  modeButtons.forEach((b) =>
    b.addEventListener("click", () => {
      mode = b.dataset.mode;
      modeButtons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      start(run ? run.start : 0);
    })
  );

  $("#graph-run").addEventListener("click", () => start(run ? run.start : 0));
  $("#graph-new").addEventListener("click", () => {
    rng = seeded(Math.floor(Math.random() * 1e9));
    build();
    runRandom();
  });

  readColors();
  build();
  themeListeners.push(() => {
    readColors();
    draw();
  });
  new ResizeObserver(resize).observe(canvas);

  // Start one search on its own the first time the graph is on screen,
  // so it's obvious that it does something.
  const io = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      io.disconnect();
      const cx = nodes.reduce((best, n, i) => {
        const d = (n.x - 0.5) ** 2 + (n.y - 0.5) ** 2;
        return d < best.d ? { i, d } : best;
      }, { i: 0, d: Infinity }).i;
      setTimeout(() => start(cx), reduceMotion ? 0 : 700);
    }
  });
  io.observe(canvas);

  return { runRandom };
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
const graph = safely(initGraph) || { runRandom() {} };
safely(initKeys, graph);
safely(setTheme, document.documentElement.dataset.theme);

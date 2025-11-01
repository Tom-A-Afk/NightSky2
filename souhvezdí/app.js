// app.js — module
// Data & README: CONSTELLATIONS array contains objects with normalized coordinates (0..1)
// Each object: { id, name, description, stars: [{x,y,size,magnitude?}], connections: [[i,j],...], color }
// Use addConstellation(obj) to add one programmatically. Save this file as app.js and include via <script type="module" src="app.js"></script>

const CONSTELLATIONS = [
  {
    id: "orion",
    name: "Orion",
    description:
      "A prominent winter constellation representing a hunter. Visible by its three-star belt.",
    color: "rgba(120,170,255,0.95)",
    stars: [
      { x: 0.45, y: 0.35, size: 3 },
      { x: 0.48, y: 0.42, size: 4 },
      { x: 0.42, y: 0.42, size: 2 },
      { x: 0.5, y: 0.3, size: 3 },
      { x: 0.55, y: 0.4, size: 2 },
    ],
    connections: [
      [0, 1],
      [1, 2],
      [0, 3],
      [1, 4],
    ],
  },
  {
    id: "ursa_major",
    name: "Ursa Major",
    description: "The Great Bear — contains the Big Dipper.",
    color: "rgba(200,200,150,0.95)",
    stars: [
      { x: 0.12, y: 0.18, size: 3 },
      { x: 0.16, y: 0.22, size: 3 },
      { x: 0.2, y: 0.2, size: 2 },
      { x: 0.24, y: 0.26, size: 3 },
      { x: 0.28, y: 0.18, size: 2 },
      { x: 0.32, y: 0.22, size: 3 },
    ],
    connections: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
    ],
  },
  {
    id: "cassiopeia",
    name: "Cassiopeia",
    description: "W-shaped queen constellation visible in northern skies.",
    color: "rgba(220,160,255,0.95)",
    stars: [
      { x: 0.72, y: 0.12, size: 2 },
      { x: 0.76, y: 0.16, size: 3 },
      { x: 0.8, y: 0.12, size: 2 },
      { x: 0.84, y: 0.18, size: 3 },
      { x: 0.88, y: 0.14, size: 2 },
    ],
    connections: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  {
    id: "lyra",
    name: "Lyra",
    description:
      "Small constellation containing Vega, one of the brightest stars.",
    color: "rgba(180,240,200,0.95)",
    stars: [
      { x: 0.68, y: 0.44, size: 2 },
      { x: 0.7, y: 0.48, size: 3 },
      { x: 0.72, y: 0.44, size: 2 },
    ],
    connections: [
      [0, 1],
      [1, 2],
    ],
  },
  {
    id: "cygnus",
    name: "Cygnus",
    description: "The Swan — a cross-shaped summer constellation.",
    color: "rgba(255,200,200,0.95)",
    stars: [
      { x: 0.55, y: 0.55, size: 3 },
      { x: 0.6, y: 0.6, size: 2 },
      { x: 0.5, y: 0.6, size: 2 },
      { x: 0.58, y: 0.5, size: 3 },
    ],
    connections: [
      [0, 1],
      [0, 2],
      [0, 3],
    ],
  },
  {
    id: "scorpius",
    name: "Scorpius",
    description:
      "A long, curving scorpion-shaped constellation prominent in summer.",
    color: "rgba(255,170,120,0.95)",
    stars: [
      { x: 0.4, y: 0.75, size: 2 },
      { x: 0.44, y: 0.72, size: 3 },
      { x: 0.48, y: 0.74, size: 2 },
      { x: 0.52, y: 0.78, size: 3 },
      { x: 0.56, y: 0.76, size: 2 },
    ],
    connections: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  {
    id: "taurus",
    name: "Taurus",
    description:
      "The Bull — contains the bright star Aldebaran and the Pleiades nearby.",
    color: "rgba(200,180,255,0.95)",
    stars: [
      { x: 0.3, y: 0.38, size: 2 },
      { x: 0.34, y: 0.34, size: 3 },
      { x: 0.36, y: 0.4, size: 2 },
    ],
    connections: [
      [0, 1],
      [1, 2],
    ],
  },
  {
    id: "gemini",
    name: "Gemini",
    description: "The twins Castor and Pollux mark this pair of bright stars.",
    color: "rgba(180,220,255,0.95)",
    stars: [
      { x: 0.62, y: 0.28, size: 3 },
      { x: 0.66, y: 0.3, size: 3 },
      { x: 0.64, y: 0.34, size: 2 },
    ],
    connections: [
      [0, 1],
      [1, 2],
    ],
  },
  {
    id: "leo",
    name: "Leo",
    description:
      "The Lion — a spring constellation shaped like a crouching lion.",
    color: "rgba(255,220,180,0.95)",
    stars: [
      { x: 0.18, y: 0.6, size: 2 },
      { x: 0.22, y: 0.56, size: 3 },
      { x: 0.26, y: 0.62, size: 2 },
      { x: 0.3, y: 0.58, size: 2 },
    ],
    connections: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
  },
  {
    id: "andromeda",
    name: "Andromeda",
    description:
      "A large northern constellation which contains the Andromeda Galaxy (M31) nearby.",
    color: "rgba(200,220,200,0.95)",
    stars: [
      { x: 0.86, y: 0.44, size: 2 },
      { x: 0.88, y: 0.48, size: 2 },
      { x: 0.9, y: 0.42, size: 2 },
      { x: 0.92, y: 0.46, size: 2 },
    ],
    connections: [
      [0, 1],
      [1, 2],
      [1, 3],
    ],
  },
];

// Rest of app.js: DOM references, rendering, interaction, hit-testing, modal — same structure as single-file version but modularized into functions

const canvas = document.getElementById("sky");
const ctx = canvas.getContext("2d");
const thumbCanvas = document.getElementById("thumb");
const thumbCtx = thumbCanvas.getContext("2d");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalMeta = document.getElementById("modalMeta");
const closeBtn = document.getElementById("closeBtn");
const searchInput = document.getElementById("search");
const toggleLabels = document.getElementById("toggleLabels");
const countBadge = document.getElementById("count");
const constControls = document.getElementById("constControls");
const fallback = document.getElementById("fallback");
const fallbackList = document.getElementById("fallbackList");

let DPR = Math.max(1, window.devicePixelRatio || 1);
let width = 0,
  height = 0;
let mouse = { x: -1, y: -1, down: false };
let hovered = null;
let focusedId = null;
let visibleList = [...CONSTELLATIONS];
let offscreen = null,
  offCtx = null;
let needsRedrawOffscreen = true;

function init() {
  window.addEventListener("resize", resize);
  resize();
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointerleave", () => {
    mouse.x = -1;
    mouse.y = -1;
    hovered = null;
  });
  searchInput.addEventListener("input", onSearch);
  toggleLabels.addEventListener("change", () => render());
  closeBtn.addEventListener("click", closeModal);
  document.addEventListener("keydown", onKeyDown);
  buildConstControls();
  if (!ctx) showFallback();
  requestAnimationFrame(loop);
}

function resize() {
  DPR = Math.max(1, window.devicePixelRatio || 1);
  width = innerWidth;
  height = innerHeight;
  canvas.style.width = width + "px";
  canvas.style.height = height + "px";
  canvas.width = Math.floor(width * DPR);
  canvas.height = Math.floor(height * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  offscreen = document.createElement("canvas");
  offscreen.width = canvas.width;
  offscreen.height = canvas.height;
  offCtx = offscreen.getContext("2d");
  offCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
  needsRedrawOffscreen = true;
}

function loop(t) {
  render(t);
  requestAnimationFrame(loop);
}

function render(t) {
  if (needsRedrawOffscreen) drawStatic(offCtx);
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(offscreen, 0, 0);
  if (hovered) drawHighlight(ctx, hovered);
  if (toggleLabels.checked) drawLabels(ctx);
  drawTwinkle(ctx, t);
}

function drawStatic(c) {
  const bg = c.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, "rgba(0,0,0,1)");
  bg.addColorStop(1, "rgba(3,6,12,1)");
  c.fillStyle = bg;
  c.fillRect(0, 0, width, height);
  drawBackgroundStars(c);
  visibleList = CONSTELLATIONS.filter(matchSearch);
  countBadge.textContent = visibleList.length + " visible";
  visibleList.forEach((con) => drawConstellation(c, con));
  needsRedrawOffscreen = false;
}

function drawBackgroundStars(c) {
  let seed = 42;
  function rnd() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  }
  for (let i = 0; i < 250; i++) {
    const x = rnd() * width,
      y = rnd() * height,
      r = rnd() * 1.6 + 0.4;
    c.beginPath();
    c.fillStyle = "rgba(255,255,255," + (0.02 + rnd() * 0.12) + ")";
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }
}

function drawConstellation(c, con) {
  c.save();
  c.lineCap = "round";
  c.lineJoin = "round";
  const color = con.color || "rgba(200,220,255,0.9)";
  c.strokeStyle = color;
  c.globalCompositeOperation = "lighter";
  c.lineWidth = 1.2;
  c.beginPath();
  con.connections.forEach((pair) => {
    const [i, j] = pair;
    const a = con.stars[i],
      b = con.stars[j];
    c.moveTo(a.x * width, a.y * height);
    const mx = ((a.x + b.x) / 2) * width,
      my = ((a.y + b.y) / 2) * height;
    c.quadraticCurveTo(mx * 0.98, my * 0.98, b.x * width, b.y * height);
  });
  c.stroke();
  c.globalCompositeOperation = "source-over";
  con.stars.forEach((s) => {
    drawStar(c, s.x * width, s.y * height, s.size, color);
  });
  c.restore();
}

function drawStar(c, x, y, size, color) {
  const glow = Math.min(14, 6 + size * 2);
  c.beginPath();
  c.fillStyle = "rgba(255,255,255,0.97)";
  c.arc(x, y, size, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.fillStyle = color.replace(/[^,]+\)$/, "0.07)");
  c.arc(x, y, glow, 0, Math.PI * 2);
  c.fill();
}

function drawHighlight(c, id) {
  const con = CONSTELLATIONS.find((x) => x.id === id);
  if (!con) return;
  c.save();
  c.lineWidth = 2.6;
  c.shadowBlur = 18;
  c.shadowColor = con.color || "rgba(180,220,255,0.9)";
  c.strokeStyle = con.color;
  c.beginPath();
  con.connections.forEach((pair) => {
    const a = con.stars[pair[0]],
      b = con.stars[pair[1]];
    c.moveTo(a.x * width, a.y * height);
    c.lineTo(b.x * width, b.y * height);
  });
  c.stroke();
  con.stars.forEach((s) => {
    drawStar(c, s.x * width, s.y * height, s.size + 1.2, con.color);
  });
  c.restore();
}

function drawLabels(c) {
  ctx.save();
  ctx.font = "13px system-ui, sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.textAlign = "center";
  visibleList.forEach((con) => {
    const cx =
      (con.stars.reduce((a, s) => a + s.x, 0) / con.stars.length) * width;
    const cy =
      (con.stars.reduce((a, s) => a + s.y, 0) / con.stars.length) * height - 12;
    c.fillText(con.name, cx, cy);
  });
  ctx.restore();
}

function drawTwinkle(c, t) {
  const now = (t || 0) / 1000;
  for (let i = 0; i < 6; i++) {
    const sx =
      (((i * 47 * 13 + (Math.floor(now * 10) % 100)) / 100) * width) % width;
    const sy =
      (((i * 73 * 7 + (Math.floor(now * 7) % 100)) / 100) * height) % height;
    const a = 0.04 + 0.04 * Math.sin(now * 1.2 + i);
    c.beginPath();
    c.fillStyle = "rgba(255,255,255," + a + ")";
    c.arc(
      sx,
      sy,
      Math.max(0.6, Math.abs(Math.sin(now + i)) * 1.6),
      0,
      Math.PI * 2
    );
    c.fill();
  }
}

function onPointerMove(e) {
  const r = canvas.getBoundingClientRect();
  mouse.x = e.clientX - r.left;
  mouse.y = e.clientY - r.top;
  const hit = hitTest(mouse.x, mouse.y);
  if (hit) hovered = hit;
  else hovered = null;
}
function onPointerDown(e) {
  mouse.down = true;
}
function onPointerUp(e) {
  mouse.down = false;
  if (hovered) {
    openModal(hovered);
  }
}

function hitTest(px, py) {
  for (let con of visibleList) {
    for (let s of con.stars) {
      const sx = s.x * width,
        sy = s.y * height,
        r = Math.max(10, s.size * 6);
      if (dist(px, py, sx, sy) <= r) return con.id;
    }
    for (let pair of con.connections) {
      const a = con.stars[pair[0]],
        b = con.stars[pair[1]];
      if (
        pointToSegDist(
          px,
          py,
          a.x * width,
          a.y * height,
          b.x * width,
          b.y * height
        ) <= 8
      )
        return con.id;
    }
  }
  return null;
}
function dist(x1, y1, x2, y2) {
  return Math.hypot(x1 - x2, y1 - y2);
}
function pointToSegDist(px, py, x1, y1, x2, y2) {
  const A = px - x1,
    B = py - y1,
    C = x2 - x1,
    D = y2 - y1,
    dot = A * C + B * D,
    len_sq = C * C + D * D;
  let param = len_sq !== 0 ? dot / len_sq : -1;
  let xx, yy;
  if (param < 0) {
    xx = x1;
    yy = y1;
  } else if (param > 1) {
    xx = x2;
    yy = y2;
  } else {
    xx = x1 + param * C;
    yy = y1 + param * D;
  }
  return dist(px, py, xx, yy);
}

function openModal(id) {
  const con = CONSTELLATIONS.find((x) => x.id === id);
  if (!con) return;
  modalTitle.textContent = con.name;
  modalDesc.textContent = con.description;
  modalMeta.textContent = con.stars.length + " main stars shown";
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  renderThumbnail(con);
  closeBtn.focus();
}
function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}
function renderThumbnail(con) {
  thumbCtx.clearRect(0, 0, thumbCanvas.width, thumbCanvas.height);
  const w = thumbCanvas.width,
    h = thumbCanvas.height;
  thumbCtx.fillStyle = "rgba(0,0,0,0)";
  thumbCtx.fillRect(0, 0, w, h);
  thumbCtx.save();
  thumbCtx.lineWidth = 2;
  thumbCtx.strokeStyle = con.color || "#fff";
  thumbCtx.beginPath();
  con.connections.forEach((pair) => {
    const a = con.stars[pair[0]],
      b = con.stars[pair[1]];
    thumbCtx.moveTo(a.x * w, a.y * h);
    thumbCtx.lineTo(b.x * w, b.y * h);
  });
  thumbCtx.stroke();
  thumbCtx.restore();
  con.stars.forEach((s) => {
    thumbCtx.beginPath();
    thumbCtx.fillStyle = "#fff";
    thumbCtx.arc(s.x * w, s.y * h, Math.max(2, s.size * 1.6), 0, Math.PI * 2);
    thumbCtx.fill();
  });
}

function buildConstControls() {
  constControls.innerHTML = "";
  fallbackList.innerHTML = "";
  CONSTELLATIONS.forEach((con) => {
    const btn = document.createElement("button");
    btn.className = "const-link";
    btn.textContent = con.name;
    btn.setAttribute("data-id", con.id);
    btn.tabIndex = 0;
    btn.addEventListener("click", () => {
      openModal(con.id);
    });
    btn.addEventListener("focus", () => {
      focusedId = con.id;
      hovered = con.id;
    });
    btn.addEventListener("blur", () => {
      focusedId = null;
      hovered = null;
    });
    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(con.id);
      }
    });
    constControls.appendChild(btn);
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.href = "#";
    link.textContent = con.name;
    link.addEventListener("click", (ev) => {
      ev.preventDefault();
      openModal(con.id);
    });
    li.appendChild(link);
    fallbackList.appendChild(li);
  });
}
function onKeyDown(e) {
  if (e.key === "Escape") {
    closeModal();
  }
}
function matchSearch(con) {
  const q = (searchInput.value || "").trim().toLowerCase();
  if (!q) return true;
  return con.name.toLowerCase().includes(q);
}
function onSearch() {
  needsRedrawOffscreen = true;
  render();
}
function showFallback() {
  document.getElementById("app").style.display = "none";
  fallback.style.display = "block";
}

function addConstellation(obj) {
  if (
    !obj ||
    !obj.id ||
    !obj.name ||
    !Array.isArray(obj.stars) ||
    !Array.isArray(obj.connections)
  )
    throw new Error("Invalid constellation object");
  CONSTELLATIONS.push(obj);
  needsRedrawOffscreen = true;
  buildConstControls();
  render();
}

window.addConstellation = addConstellation;

init();

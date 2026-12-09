// 4 Game 2D Berbeda — Informatika Kelas 8 Bab 8 (HTML5 Canvas)
// Game A: Sosmed Sorter 2D (Switch Rel 3 Gerbang)
// Game B: Penembak Hoaks 2D (Cyber Shooter)
// Game C: Labirin Pelindung Empati 2D (Top-Down Maze Rescue)
// Game ALL: Warga Digital Runner 2D (Side-Scrolling Platformer)

const GAME2D = {
  mode: "A", // 'A' | 'B' | 'C' | 'ALL'
  running: false,
  paused: false,
  rafId: null,
  lastTime: 0,
  score: 0,
  highScores: { A: 0, B: 0, C: 0, ALL: 0 },
  lives: 3,
  shakeTimer: 0,
  keys: { left: false, right: false, up: false, down: false, action: false },
  particles: [],
  floatingTexts: [],
  stars: [],

  // State khusus Game A (Sorter Switch)
  sorter: { lane: 1, spawnTimer: 0, cards: [] }, // lane: 0=Kiri, 1=Tengah, 2=Kanan

  // State khusus Game B (Shooter)
  shooter: { x: 380, y: 386, w: 64, h: 32, speed: 390, shootCd: 0, spawnTimer: 0, shield: 0, combo: 0, level: 1, bullets: [], items: [] },

  // State khusus Game C (Maze)
  maze: {
    cols: 15, rows: 9, tile: 46, offX: 35, offY: 13,
    grid: [],
    player: { c: 1, r: 1, moveCd: 0 },
    bullies: [],
    pickups: [],
    freezeTimer: 0,
    level: 1
  },

  // State khusus Game ALL (Runner)
  runner: {
    x: 110, y: 330, vy: 0, w: 38, h: 44, groundY: 365, jumpsLeft: 2,
    speed: 270, spawnTimer: 0, shield: 0, obstacles: [], coins: [], buildings: []
  }
};

const GAME2D_META = {
  A: {
    title: "Game 1 (Bagian A): Sortir Media Sosial",
    short: "Sortir A",
    badgeDesc: "Mekanik: Pengarah Rel 3 Gerbang",
    desc: "Arahkan kartu ke 3 gerbang: [1] Tulisan/Forum, [2] Foto/Video, atau [3] Filter Bahaya.",
    controls: [
      "Keyboard: 1 / 2 / 3 atau Panah ◀️ / ⬆️ / ▶️ untuk memilih gerbang.",
      "HP / Sentuh: Ketuk langsung gerbang di kanvas atau tombol di bawah."
    ],
    legend: [
      { cls: "info-row", title: "1️⃣ Kiri: Tulisan & Diskusi", text: "WordPress, Blogger, Stack Overflow, X, Wikipedia" },
      { cls: "safe-row", title: "2️⃣ Tengah: Foto & Video", text: "YouTube, TikTok, Pinterest, Instagram" },
      { cls: "danger-row", title: "3️⃣ Kanan: Filter Bahaya", text: "Adiksi, Spam Phishing, Bocor Alamat" }
    ]
  },
  B: {
    title: "Game 2 (Bagian B): Cek Fakta Shooter",
    short: "Shooter B",
    badgeDesc: "Mekanik: 2D Shooter",
    desc: "Tembak HOAKS, CLICKBAIT, dan FOTO PALSU; tangkap CEK SUMBER, RECHECK, dan AKAL SEHAT.",
    controls: [
      "Keyboard: Panah ◀️/▶️ atau A/D untuk gerak, Spasi untuk menembak.",
      "HP / Sentuh: Geser di kanvas atau pakai tombol di bawah."
    ],
    legend: [
      { cls: "danger-row", title: "🚨 HOAKS / 🎭 CLICKBAIT / 🖼️ FOTO PALSU", text: "Tembak sebelum menyentuhmu atau lolos!" },
      { cls: "safe-row", title: "🌐 CEK SUMBER / 📰 RECHECK", text: "Tangkap untuk bonus poin." },
      { cls: "info-row", title: "🧠 AKAL SEHAT", text: "Tangkap untuk memulihkan +1 Nyawa." }
    ]
  },
  C: {
    title: "Game 3 (Bagian C): Labirin Anti-Bullying",
    short: "Labirin C",
    badgeDesc: "Mekanik: Top-Down Maze",
    desc: "Kumpulkan 📸 Bukti & 💚 Empati di labirin, hindari bot perundung, dan ambil 🔐 Mode Privat.",
    controls: [
      "Keyboard: Panah ⬆️⬇️◀️▶️ atau WASD untuk berjalan.",
      "HP / Sentuh: Pakai tombol arah di bawah kanvas."
    ],
    legend: [
      { cls: "safe-row", title: "📸 Bukti & 💚 Empati", text: "Kumpulkan semua untuk lanjut level!" },
      { cls: "info-row", title: "🔐 Mode Privat", text: "Membekukan bot selama 6 detik (+40 poin saat disentuh)." },
      { cls: "danger-row", title: "😈 Bot Flaming / Harassment / Doxing", text: "Hindari saat mereka aktif berpatroli." }
    ]
  },
  ALL: {
    title: "Game 4 (Gabungan): Digital Runner",
    short: "Runner 2D",
    badgeDesc: "Mekanik: Side-Scrolling Runner",
    desc: "Lompati rintangan siber (Double Jump) dan ambil ✅ Fakta, 💚 Empati, serta 🔐 2FA di udara.",
    controls: [
      "Keyboard: Spasi / Panah ⬆️ / W untuk Lompat (tekan 2x = Double Jump).",
      "HP / Sentuh: Ketuk kanvas atau tekan tombol LOMPAT."
    ],
    legend: [
      { cls: "danger-row", title: "🚨 Hoaks / 😈 Bully / 🪝 Phishing", text: "Lompati rintangan ini!" },
      { cls: "safe-row", title: "✅ Fakta & 💚 Empati", text: "Raih untuk bonus poin & pulihkan nyawa." },
      { cls: "info-row", title: "🔐 Perisai 2FA", text: "Kebal menabrak rintangan selama 5 detik." }
    ]
  }
};

const SORTER_CARDS = [
  { label: "WordPress", bin: 0, icon: "✍️", tip: "Blog termasuk platform tulisan!" },
  { label: "Stack Overflow", bin: 0, icon: "💬", tip: "Forum diskusi tanya-jawab kode!" },
  { label: "Wikipedia", bin: 0, icon: "📚", tip: "Wiki kolaborasi artikel tertulis!" },
  { label: "X (Microblog)", bin: 0, icon: "🐦", tip: "Microblogging pesan singkat!" },
  { label: "YouTube", bin: 1, icon: "▶️", tip: "Video sharing & tutorial!" },
  { label: "TikTok", bin: 1, icon: "🎬", tip: "Video pendek vertikal!" },
  { label: "Pinterest", bin: 1, icon: "📌", tip: "Photo sharing & papan inspirasi!" },
  { label: "Instagram", bin: 1, icon: "📷", tip: "Berbagi foto & video kreatif!" },
  { label: "Adiksi Jam 2 Pagi", bin: 2, icon: "😵", tip: "Dampak negatif kecanduan gawai!" },
  { label: "Spam Link Palsu", bin: 2, icon: "🪝", tip: "Ancaman phishing harus difilter!" },
  { label: "Bocor Alamat Rumah", bin: 2, icon: "🔓", tip: "Bahaya kebocoran privasi!" },
  { label: "Komentar Kasar", bin: 2, icon: "🤬", tip: "Ujaran negatif masuk filter!" }
];

const SHOOTER_ITEMS = [
  { kind: "threat", id: "hoax", label: "HOAKS", icon: "🚨", color: "#ef4444", bg: "#7f1d1d", points: 20, speed: 118, w: 80, h: 34, tip: "[B.1] Berita bohong berhasil ditahan!" },
  { kind: "threat", id: "clickbait", label: "CLICKBAIT", icon: "🎭", color: "#f59e0b", bg: "#78350f", points: 25, speed: 132, w: 96, h: 34, zigzag: true, tip: "[B.1] Judul provokatif clickbait ditangkal!" },
  { kind: "threat", id: "fakeimg", label: "FOTO PALSU", icon: "🖼️", color: "#a855f7", bg: "#4c1d95", points: 30, speed: 142, w: 102, h: 34, tip: "[B.4] Foto rekayasa terdeteksi!" },
  { kind: "good", id: "source", label: "CEK SUMBER", icon: "🌐", color: "#10b981", bg: "#064e3b", points: 15, speed: 110, w: 100, h: 34, tip: "[B.2] Sumber resmi (.go.id) terverifikasi!" },
  { kind: "good", id: "recheck", label: "RECHECK", icon: "📰", color: "#3b82f6", bg: "#1e3a8a", points: 20, speed: 115, w: 86, h: 34, tip: "[B.3] Check & Recheck berhasil!" },
  { kind: "good", id: "logic", label: "AKAL SEHAT", icon: "🧠", color: "#22c55e", bg: "#14532d", points: 20, speed: 120, w: 98, h: 34, tip: "[B.5] Akal sehat aktif! +1 Nyawa." }
];

const BASE_MAZE_MAP = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,0,0,0,1,0,0,0,0,0,1,0,0,0,1],
  [1,0,1,0,1,0,1,1,1,0,1,0,1,0,1],
  [1,0,1,0,0,0,0,0,1,0,0,0,1,0,1],
  [1,0,1,1,1,0,1,0,1,0,1,1,1,0,1],
  [1,0,0,0,0,0,1,0,0,0,0,0,0,0,1],
  [1,0,1,1,0,1,1,0,1,1,0,1,1,0,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

function initGame2D() {
  const canvas = document.getElementById("game2dCanvas");
  if (!canvas) return;

  try {
    const savedHi = localStorage.getItem("awd_4games_hi");
    if (savedHi) GAME2D.highScores = { ...GAME2D.highScores, ...JSON.parse(savedHi) };
  } catch (e) {}

  GAME2D.stars = Array.from({ length: 42 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 0.6,
    s: Math.random() * 28 + 14
  }));

  window.addEventListener("keydown", e => {
    const panel = document.getElementById("tab-game2d");
    if (!panel || !panel.classList.contains("active")) return;
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " ", "Spacebar"].includes(e.key) && GAME2D.running) {
      e.preventDefault();
    }

    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
      GAME2D.keys.left = true;
      if (GAME2D.mode === "A" && GAME2D.running && !GAME2D.paused) setSorterLane(0);
    }
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
      GAME2D.keys.right = true;
      if (GAME2D.mode === "A" && GAME2D.running && !GAME2D.paused) setSorterLane(2);
    }
    if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
      GAME2D.keys.up = true;
      if (GAME2D.mode === "A" && GAME2D.running && !GAME2D.paused) setSorterLane(1);
      if (GAME2D.mode === "ALL" && GAME2D.running && !GAME2D.paused) jumpRunner();
    }
    if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") GAME2D.keys.down = true;
    if (e.key === "1" && GAME2D.mode === "A") setSorterLane(0);
    if (e.key === "2" && GAME2D.mode === "A") setSorterLane(1);
    if (e.key === "3" && GAME2D.mode === "A") setSorterLane(2);

    if (e.key === " " || e.key === "Spacebar") {
      GAME2D.keys.action = true;
      if (GAME2D.mode === "B") shootShooter();
      if (GAME2D.mode === "ALL" && GAME2D.running && !GAME2D.paused) jumpRunner();
    }
  });

  window.addEventListener("keyup", e => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") GAME2D.keys.left = false;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") GAME2D.keys.right = false;
    if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") GAME2D.keys.up = false;
    if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") GAME2D.keys.down = false;
    if (e.key === " " || e.key === "Spacebar") GAME2D.keys.action = false;
  });

  const handleCanvasPointer = clientX => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const cx = (clientX - rect.left) * scaleX;
    if (GAME2D.mode === "A") {
      const lane = cx < canvas.width / 3 ? 0 : cx < (canvas.width * 2) / 3 ? 1 : 2;
      setSorterLane(lane);
    } else if (GAME2D.mode === "B" && GAME2D.running && !GAME2D.paused) {
      GAME2D.shooter.x = Math.max(36, Math.min(canvas.width - 36, cx));
    }
  };

  canvas.addEventListener("mousemove", e => {
    if (e.buttons === 1 && GAME2D.mode === "B") handleCanvasPointer(e.clientX);
  });
  canvas.addEventListener("touchmove", e => {
    if (e.touches[0] && GAME2D.mode === "B") {
      e.preventDefault();
      handleCanvasPointer(e.touches[0].clientX);
    }
  }, { passive: false });
  canvas.addEventListener("click", e => {
    if (!GAME2D.running || GAME2D.paused) return;
    if (GAME2D.mode === "A") handleCanvasPointer(e.clientX);
    else if (GAME2D.mode === "B") shootShooter();
    else if (GAME2D.mode === "ALL") jumpRunner();
  });

  selectGame2DMode("A");
}

function selectGame2DMode(mode) {
  if (GAME2D.running) {
    GAME2D.running = false;
    if (GAME2D.rafId) cancelAnimationFrame(GAME2D.rafId);
  }
  GAME2D.mode = GAME2D_META[mode] ? mode : "A";
  document.querySelectorAll("#gameModeBar .mode-chip").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mode === GAME2D.mode);
  });
  GAME2D.score = 0;
  GAME2D.lives = 3;
  renderGame2DUI();
  updateGame2DHUD();
  drawGame2DIdle();
}

function renderGame2DUI() {
  const meta = GAME2D_META[GAME2D.mode];
  document.getElementById("g2dModeLabel").textContent = meta.short;
  document.getElementById("g2dGuideTitle").textContent = `🕹️ ${meta.title}`;
  document.getElementById("g2dGuideDesc").textContent = `${meta.badgeDesc} — ${meta.desc}`;

  document.getElementById("g2dLegendList").innerHTML = meta.legend.map(l => `
    <div class="legend-row ${l.cls}">
      <span>${l.title}</span>
      <small>${l.text}</small>
    </div>
  `).join("");

  document.getElementById("g2dControlsList").innerHTML = meta.controls.map(c => `<li>${c}</li>`).join("");

  const tc = document.getElementById("game2dTouchControls");
  if (GAME2D.mode === "A") {
    tc.className = "touch-controls";
    tc.innerHTML = `
      <button class="btn btn-outline" onclick="setSorterLane(0)">1️⃣ Gerbang Tulisan</button>
      <button class="btn btn-success" onclick="setSorterLane(1)">2️⃣ Gerbang Foto/Video</button>
      <button class="btn btn-danger" onclick="setSorterLane(2)">3️⃣ Filter Bahaya</button>
    `;
  } else if (GAME2D.mode === "B") {
    tc.className = "touch-controls";
    tc.innerHTML = `
      <button class="btn btn-outline" onmousedown="setGame2DKey('left',true)" onmouseup="setGame2DKey('left',false)" onmouseleave="setGame2DKey('left',false)" ontouchstart="event.preventDefault();setGame2DKey('left',true)" ontouchend="setGame2DKey('left',false)">◀️ Kiri</button>
      <button class="btn btn-primary" onclick="shootShooter()">🔫 TEMBAK (Spasi)</button>
      <button class="btn btn-outline" onmousedown="setGame2DKey('right',true)" onmouseup="setGame2DKey('right',false)" onmouseleave="setGame2DKey('right',false)" ontouchstart="event.preventDefault();setGame2DKey('right',true)" ontouchend="setGame2DKey('right',false)">Kanan ▶️</button>
    `;
  } else if (GAME2D.mode === "C") {
    tc.className = "touch-controls maze-dpad";
    tc.innerHTML = `
      <button class="btn btn-outline" onclick="stepMaze(0, -1)">⬆️ Atas</button>
      <button class="btn btn-outline" onclick="stepMaze(-1, 0)">◀️ Kiri</button>
      <button class="btn btn-outline" onclick="stepMaze(0, 1)">⬇️ Bawah</button>
      <button class="btn btn-outline" onclick="stepMaze(1, 0)">Kanan ▶️</button>
    `;
  } else {
    tc.className = "touch-controls runner-pad";
    tc.innerHTML = `
      <button class="btn btn-primary full-width" style="grid-column:1/-1" onclick="jumpRunner()">🦘 LOMPAT / DOUBLE JUMP (Spasi / Klik)</button>
    `;
  }
}

function startGame2D() {
  const canvas = document.getElementById("game2dCanvas");
  if (!canvas) return;
  if (GAME2D.rafId) cancelAnimationFrame(GAME2D.rafId);

  GAME2D.running = true;
  GAME2D.paused = false;
  GAME2D.score = 0;
  GAME2D.lives = 3;
  GAME2D.shakeTimer = 0;
  GAME2D.particles = [];
  GAME2D.floatingTexts = [];

  if (GAME2D.mode === "A") resetSorter();
  else if (GAME2D.mode === "B") resetShooter(canvas);
  else if (GAME2D.mode === "C") resetMaze(1);
  else resetRunner(canvas);

  document.getElementById("game2dPauseBtn").textContent = "⏸️ Jeda";
  document.getElementById("game2dLog").textContent = `${GAME2D_META[GAME2D.mode].title} dimulai! Raih skor ≥ 150 untuk Lencana Juara 2D.`;
  updateGame2DHUD();
  if (typeof playTone === "function") playTone("click");

  GAME2D.lastTime = performance.now();
  GAME2D.rafId = requestAnimationFrame(loopGame2D);
}

function togglePauseGame2D() {
  if (!GAME2D.running) return;
  GAME2D.paused = !GAME2D.paused;
  document.getElementById("game2dPauseBtn").textContent = GAME2D.paused ? "▶️ Lanjut" : "⏸️ Jeda";
  if (!GAME2D.paused) {
    GAME2D.lastTime = performance.now();
    GAME2D.rafId = requestAnimationFrame(loopGame2D);
  } else {
    drawGame2DFrame();
  }
}

function setGame2DKey(key, val) {
  GAME2D.keys[key] = val;
}

function loopGame2D(now) {
  if (!GAME2D.running) return;
  const dt = Math.min(0.05, (now - GAME2D.lastTime) / 1000);
  GAME2D.lastTime = now;

  if (!GAME2D.paused) {
    if (GAME2D.shakeTimer > 0) GAME2D.shakeTimer -= dt;
    if (GAME2D.mode === "A") updateSorter(dt);
    else if (GAME2D.mode === "B") updateShooter(dt);
    else if (GAME2D.mode === "C") updateMaze(dt);
    else updateRunner(dt);
    updateCommonEffects(dt);
  }

  drawGame2DFrame();

  if (GAME2D.running && !GAME2D.paused) {
    GAME2D.rafId = requestAnimationFrame(loopGame2D);
  }
}

function spawnParticles(x, y, color, count = 12) {
  for (let i = 0; i < count; i++) {
    const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const sp = 50 + Math.random() * 140;
    GAME2D.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.45 + Math.random() * 0.25, maxLife: 0.7, color, r: 2.5 + Math.random() * 2.5 });
  }
}

function addFloatingText(x, y, text, color) {
  GAME2D.floatingTexts.push({ x, y, text, color, life: 0.9 });
}

function updateCommonEffects(dt) {
  for (let i = GAME2D.particles.length - 1; i >= 0; i--) {
    const pt = GAME2D.particles[i];
    pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.life -= dt;
    if (pt.life <= 0) GAME2D.particles.splice(i, 1);
  }
  for (let i = GAME2D.floatingTexts.length - 1; i >= 0; i--) {
    const ft = GAME2D.floatingTexts[i];
    ft.y -= 38 * dt; ft.life -= dt;
    if (ft.life <= 0) GAME2D.floatingTexts.splice(i, 1);
  }
}

/* ==================== GAME 1 (A): SOSMED SORTER 2D ==================== */
function resetSorter() {
  GAME2D.sorter = { lane: 1, spawnTimer: 0.4, cards: [] };
}

function setSorterLane(lane) {
  GAME2D.sorter.lane = lane;
  if (typeof playTone === "function") playTone("click");
}

function updateSorter(dt) {
  const s = GAME2D.sorter;
  s.spawnTimer -= dt;
  if (s.spawnTimer <= 0) {
    const tpl = SORTER_CARDS[Math.floor(Math.random() * SORTER_CARDS.length)];
    s.cards.push({ ...tpl, x: 380, y: 20, switched: false, targetX: 380, speed: 120 + Math.min(130, GAME2D.score * 0.4) });
    s.spawnTimer = Math.max(1.05, 2.0 - GAME2D.score * 0.0025);
  }

  const gateX = [145, 380, 615];
  for (let i = s.cards.length - 1; i >= 0; i--) {
    const c = s.cards[i];
    c.y += c.speed * dt;

    if (!c.switched && c.y >= 225) {
      c.switched = true;
      c.chosenLane = s.lane;
      c.targetX = gateX[s.lane];
    }
    if (c.switched) {
      c.x += (c.targetX - c.x) * Math.min(1, dt * 10);
    }

    if (c.y >= 360) {
      if (c.chosenLane === c.bin) {
        GAME2D.score += 20;
        playTone("success");
        spawnParticles(c.x, 365, "#34d399", 12);
        addFloatingText(c.x, 345, "+20 TEPAT!", "#34d399");
        document.getElementById("game2dLog").textContent = `✓ ${c.label}: ${c.tip}`;
      } else {
        GAME2D.lives--;
        GAME2D.shakeTimer = 0.22;
        playTone("error");
        spawnParticles(c.x, 365, "#f87171", 12);
        addFloatingText(c.x, 345, "SALAH GERBANG!", "#f87171");
        document.getElementById("game2dLog").textContent = `✕ ${c.label} seharusnya masuk gerbang ${c.bin + 1}! (${c.tip})`;
      }
      s.cards.splice(i, 1);
      checkGame2DBadge();
      updateGame2DHUD();
      if (GAME2D.lives <= 0) { endGame2D(); return; }
    }
  }
}

function drawSorter(ctx, canvas) {
  const s = GAME2D.sorter;
  const gateX = [145, 380, 615];
  const labels = ["1️⃣ TULISAN / FORUM", "2️⃣ FOTO / VIDEO", "3️⃣ FILTER BAHAYA"];
  const colors = ["#3b82f6", "#10b981", "#ef4444"];

  // Rel jalur dari atas ke persimpangan lalu ke 3 gerbang
  ctx.lineWidth = 10;
  ctx.strokeStyle = "#1e293b";
  ctx.beginPath(); ctx.moveTo(380, 0); ctx.lineTo(380, 230); ctx.stroke();

  gateX.forEach((gx, idx) => {
    ctx.strokeStyle = s.lane === idx ? colors[idx] : "#1e293b";
    ctx.lineWidth = s.lane === idx ? 12 : 8;
    ctx.beginPath(); ctx.moveTo(380, 230); ctx.lineTo(gx, 365); ctx.stroke();

    // Kotak Gerbang bawah
    ctx.fillStyle = s.lane === idx ? colors[idx] : "#1e293b";
    ctx.strokeStyle = colors[idx];
    ctx.lineWidth = 3;
    ctx.fillRect(gx - 95, 365, 190, 56);
    ctx.strokeRect(gx - 95, 365, 190, 56);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(labels[idx], gx, 398);
  });

  // Hub persimpangan
  ctx.fillStyle = colors[s.lane];
  ctx.beginPath(); ctx.arc(380, 230, 16, 0, Math.PI * 2); ctx.fill();

  // Kartu meluncur
  s.cards.forEach(c => {
    ctx.fillStyle = "#0f172a";
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2.5;
    ctx.fillRect(c.x - 82, c.y - 18, 164, 36);
    ctx.strokeRect(c.x - 82, c.y - 18, 164, 36);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${c.icon} ${c.label}`, c.x, c.y + 5);
  });
}

/* ==================== GAME 2 (B): PENEMBAK HOAKS 2D ==================== */
function resetShooter(canvas) {
  GAME2D.shooter = { x: canvas.width / 2, y: 386, w: 64, h: 32, speed: 390, shootCd: 0, spawnTimer: 0.4, shield: 0, combo: 0, level: 1, bullets: [], items: [] };
}

function shootShooter() {
  const sh = GAME2D.shooter;
  if (!GAME2D.running || GAME2D.paused || sh.shootCd > 0) return;
  sh.bullets.push({ x: sh.x, y: sh.y - 18, vy: -520, r: 5 });
  sh.shootCd = 0.2;
  if (typeof playTone === "function") playTone("click");
}

function updateShooter(dt) {
  const canvas = document.getElementById("game2dCanvas");
  const sh = GAME2D.shooter;

  let dir = 0;
  if (GAME2D.keys.left) dir -= 1;
  if (GAME2D.keys.right) dir += 1;
  sh.x += dir * sh.speed * dt;
  sh.x = Math.max(sh.w / 2 + 8, Math.min(canvas.width - sh.w / 2 - 8, sh.x));

  if (sh.shootCd > 0) sh.shootCd -= dt;
  if (GAME2D.keys.action) shootShooter();
  if (sh.shield > 0) sh.shield -= dt;
  sh.level = 1 + Math.floor(GAME2D.score / 120);

  sh.spawnTimer -= dt;
  if (sh.spawnTimer <= 0) {
    const threats = SHOOTER_ITEMS.filter(t => t.kind === "threat");
    const goods = SHOOTER_ITEMS.filter(t => t.kind === "good");
    const pool = Math.random() < 0.62 ? threats : goods;
    const tpl = pool[Math.floor(Math.random() * pool.length)];
    const margin = tpl.w / 2 + 12;
    const x = margin + Math.random() * (canvas.width - margin * 2);
    sh.items.push({ ...tpl, x, y: -26, baseX: x, phase: Math.random() * 6, vy: tpl.speed * (1 + (sh.level - 1) * 0.15) });
    sh.spawnTimer = Math.max(0.55, 1.3 - (sh.level - 1) * 0.12);
  }

  for (let i = sh.bullets.length - 1; i >= 0; i--) {
    sh.bullets[i].y += sh.bullets[i].vy * dt;
    if (sh.bullets[i].y < -15) sh.bullets.splice(i, 1);
  }

  for (let i = sh.items.length - 1; i >= 0; i--) {
    const it = sh.items[i];
    it.y += it.vy * dt;
    if (it.zigzag) {
      it.phase += dt * 4;
      it.x = Math.max(it.w / 2 + 8, Math.min(canvas.width - it.w / 2 - 8, it.baseX + Math.sin(it.phase) * 48));
    }

    let hit = false;
    for (let j = sh.bullets.length - 1; j >= 0; j--) {
      const b = sh.bullets[j];
      if (Math.abs(b.x - it.x) < it.w / 2 + b.r && Math.abs(b.y - it.y) < it.h / 2 + b.r) {
        sh.bullets.splice(j, 1); hit = true; break;
      }
    }

    if (hit) {
      if (it.kind === "threat") {
        sh.combo++;
        const pts = it.points + Math.min(20, sh.combo * 2);
        GAME2D.score += pts;
        playTone("success");
        spawnParticles(it.x, it.y, it.color, 14);
        addFloatingText(it.x, it.y, `+${pts}`, "#34d399");
        document.getElementById("game2dLog").textContent = it.tip;
      } else {
        sh.combo = 0;
        GAME2D.score = Math.max(0, GAME2D.score - 10);
        playTone("error");
        addFloatingText(it.x, it.y, "-10 (Tangkap item baik!)", "#f87171");
      }
      sh.items.splice(i, 1);
      checkGame2DBadge();
      updateGame2DHUD();
      continue;
    }

    if (Math.abs(it.x - sh.x) < (it.w + sh.w) / 2 - 6 && Math.abs(it.y - sh.y) < (it.h + sh.h) / 2) {
      if (it.kind === "good") {
        GAME2D.score += it.points;
        if (it.id === "logic" && GAME2D.lives < 3) GAME2D.lives++;
        playTone("success");
        spawnParticles(it.x, it.y, it.color, 12);
        addFloatingText(it.x, it.y - 12, `+${it.points} ${it.label}!`, "#4ade80");
        document.getElementById("game2dLog").textContent = it.tip;
      } else {
        GAME2D.lives--;
        sh.combo = 0;
        GAME2D.shakeTimer = 0.25;
        playTone("error");
        spawnParticles(sh.x, sh.y, "#ef4444", 16);
        addFloatingText(sh.x, sh.y - 20, "KENA HOAKS!", "#f87171");
      }
      sh.items.splice(i, 1);
      checkGame2DBadge();
      updateGame2DHUD();
      if (GAME2D.lives <= 0) { endGame2D(); return; }
      continue;
    }

    if (it.y > canvas.height + 24) {
      if (it.kind === "threat") {
        GAME2D.lives--;
        GAME2D.shakeTimer = 0.2;
        playTone("error");
        addFloatingText(it.x, canvas.height - 25, `${it.label} LOLOS!`, "#f87171");
        updateGame2DHUD();
        if (GAME2D.lives <= 0) { endGame2D(); return; }
      }
      sh.items.splice(i, 1);
    }
  }
}

function drawShooter(ctx) {
  const sh = GAME2D.shooter;
  sh.bullets.forEach(b => {
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(b.x - 3, b.y - 10, 6, 18);
  });
  sh.items.forEach(it => {
    ctx.fillStyle = it.bg;
    ctx.strokeStyle = it.color;
    ctx.lineWidth = 2.5;
    ctx.fillRect(it.x - it.w / 2, it.y - it.h / 2, it.w, it.h);
    ctx.strokeRect(it.x - it.w / 2, it.y - it.h / 2, it.w, it.h);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 12px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${it.icon} ${it.label}`, it.x, it.y + 4);
  });

  ctx.fillStyle = "#2563eb";
  ctx.beginPath();
  ctx.moveTo(sh.x, sh.y - 20);
  ctx.lineTo(sh.x + sh.w / 2, sh.y + 14);
  ctx.lineTo(sh.x - sh.w / 2, sh.y + 14);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#93c5fd";
  ctx.beginPath(); ctx.arc(sh.x, sh.y + 2, 8, 0, Math.PI * 2); ctx.fill();
}

/* ==================== GAME 3 (C): LABIRIN PELINDUNG EMPATI 2D ==================== */
function resetMaze(level) {
  const m = GAME2D.maze;
  m.level = level;
  m.grid = BASE_MAZE_MAP.map(row => [...row]);
  m.player = { c: 1, r: 1, moveCd: 0 };
  m.freezeTimer = 0;

  m.pickups = [
    { c: 5, r: 1, type: "evidence", icon: "📸", pts: 20 },
    { c: 13, r: 1, type: "empathy", icon: "💚", pts: 20 },
    { c: 7, r: 5, type: "evidence", icon: "📸", pts: 20 },
    { c: 1, r: 7, type: "privacy", icon: "🔐", pts: 15 },
    { c: 13, r: 7, type: "empathy", icon: "💚", pts: 20 },
    { c: 9, r: 3, type: "evidence", icon: "📸", pts: 20 },
    { c: 3, r: 5, type: "privacy", icon: "🔐", pts: 15 }
  ];

  m.bullies = [
    { c: 13, r: 5, dir: [-1, 0], icon: "😈", name: "Harassment", cd: 0 },
    { c: 7, r: 7, dir: [1, 0], icon: "🔥", name: "Flaming", cd: 0 },
    { c: 9, r: 1, dir: [0, 1], icon: "🪪", name: "Doxing", cd: 0 }
  ];
}

function stepMaze(dc, dr) {
  if (!GAME2D.running || GAME2D.paused || GAME2D.mode !== "C") return;
  const m = GAME2D.maze;
  const nc = m.player.c + dc;
  const nr = m.player.r + dr;
  if (m.grid[nr] && m.grid[nr][nc] === 0) {
    m.player.c = nc;
    m.player.r = nr;
    if (typeof playTone === "function") playTone("click");
    checkMazeCollisions();
  }
}

function updateMaze(dt) {
  const m = GAME2D.maze;
  if (m.freezeTimer > 0) m.freezeTimer -= dt;

  m.player.moveCd -= dt;
  if (m.player.moveCd <= 0) {
    let dc = 0, dr = 0;
    if (GAME2D.keys.left) dc = -1;
    else if (GAME2D.keys.right) dc = 1;
    else if (GAME2D.keys.up) dr = -1;
    else if (GAME2D.keys.down) dr = 1;
    if (dc !== 0 || dr !== 0) {
      stepMaze(dc, dr);
      m.player.moveCd = 0.14;
    }
  }

  // Patrol bot cyberbullying
  const patrolDelay = Math.max(0.24, 0.42 - (m.level - 1) * 0.04);
  m.bullies.forEach(b => {
    if (m.freezeTimer > 0) return;
    b.cd -= dt;
    if (b.cd <= 0) {
      b.cd = patrolDelay;
      let nc = b.c + b.dir[0];
      let nr = b.r + b.dir[1];
      if (!m.grid[nr] || m.grid[nr][nc] === 1 || Math.random() < 0.18) {
        const dirs = [[1,0],[-1,0],[0,1],[0,-1]].filter(([dx,dy]) => m.grid[b.r+dy] && m.grid[b.r+dy][b.c+dx] === 0);
        if (dirs.length) b.dir = dirs[Math.floor(Math.random() * dirs.length)];
        nc = b.c + b.dir[0]; nr = b.r + b.dir[1];
      }
      if (m.grid[nr] && m.grid[nr][nc] === 0) { b.c = nc; b.r = nr; }
    }
  });

  checkMazeCollisions();
}

function checkMazeCollisions() {
  const m = GAME2D.maze;
  const px = m.offX + m.player.c * m.tile + m.tile / 2;
  const py = m.offY + m.player.r * m.tile + m.tile / 2;

  for (let i = m.pickups.length - 1; i >= 0; i--) {
    const pk = m.pickups[i];
    if (pk.c === m.player.c && pk.r === m.player.r) {
      GAME2D.score += pk.pts;
      if (pk.type === "privacy") {
        m.freezeTimer = 6;
        document.getElementById("game2dLog").textContent = "🔐 Mode Privat aktif 6 detik! Bot perundung membeku — sentuh untuk menonaktifkan (+40)!";
      } else {
        document.getElementById("game2dLog").textContent = pk.type === "evidence" ? "📸 Bukti screenshot diamankan (+20)!" : "💚 Dukungan empati terkumpul (+20)!";
      }
      playTone("success");
      spawnParticles(px, py, "#34d399", 10);
      addFloatingText(px, py - 10, `+${pk.pts}`, "#4ade80");
      m.pickups.splice(i, 1);
      checkGame2DBadge();
      updateGame2DHUD();

      if (m.pickups.length === 0) {
        GAME2D.score += 50;
        addFloatingText(380, 200, "LEVEL SELESAI! +50", "#60a5fa");
        resetMaze(m.level + 1);
      }
    }
  }

  for (let i = m.bullies.length - 1; i >= 0; i--) {
    const b = m.bullies[i];
    if (b.c === m.player.c && b.r === m.player.r) {
      if (m.freezeTimer > 0) {
        GAME2D.score += 40;
        playTone("success");
        spawnParticles(px, py, "#60a5fa", 14);
        addFloatingText(px, py - 12, "DIBLOKIR +40!", "#60a5fa");
        document.getElementById("game2dLog").textContent = `🛡️ Akun ${b.name} berhasil diblokir & dilaporkan!`;
        m.bullies.splice(i, 1);
        checkGame2DBadge();
        updateGame2DHUD();
      } else {
        GAME2D.lives--;
        GAME2D.shakeTimer = 0.25;
        playTone("error");
        spawnParticles(px, py, "#ef4444", 14);
        addFloatingText(px, py - 12, `KENA ${b.name}!`, "#f87171");
        m.player.c = 1; m.player.r = 1;
        updateGame2DHUD();
        if (GAME2D.lives <= 0) { endGame2D(); return; }
      }
    }
  }
}

function drawMaze(ctx) {
  const m = GAME2D.maze;
  for (let r = 0; r < m.rows; r++) {
    for (let c = 0; c < m.cols; c++) {
      const x = m.offX + c * m.tile;
      const y = m.offY + r * m.tile;
      if (m.grid[r][c] === 1) {
        ctx.fillStyle = "#1e3a8a";
        ctx.fillRect(x + 2, y + 2, m.tile - 4, m.tile - 4);
        ctx.strokeStyle = "#3b82f6";
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 2, y + 2, m.tile - 4, m.tile - 4);
      } else {
        ctx.fillStyle = "rgba(15, 23, 42, 0.65)";
        ctx.fillRect(x, y, m.tile, m.tile);
      }
    }
  }

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "22px sans-serif";
  m.pickups.forEach(pk => {
    ctx.fillText(pk.icon, m.offX + pk.c * m.tile + m.tile / 2, m.offY + pk.r * m.tile + m.tile / 2);
  });

  m.bullies.forEach(b => {
    const bx = m.offX + b.c * m.tile + m.tile / 2;
    const by = m.offY + b.r * m.tile + m.tile / 2;
    if (m.freezeTimer > 0) {
      ctx.fillStyle = "rgba(56, 189, 248, 0.35)";
      ctx.beginPath(); ctx.arc(bx, by, 18, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillText(m.freezeTimer > 0 ? "🧊" : b.icon, bx, by);
  });

  const px = m.offX + m.player.c * m.tile + m.tile / 2;
  const py = m.offY + m.player.r * m.tile + m.tile / 2;
  ctx.fillStyle = "#10b981";
  ctx.beginPath(); ctx.arc(px, py, 17, 0, Math.PI * 2); ctx.fill();
  ctx.fillText("🛡️", px, py + 1);
}

/* ==================== GAME 4 (ALL): WARGA DIGITAL RUNNER 2D ==================== */
function resetRunner(canvas) {
  GAME2D.runner = {
    x: 110, y: 365, vy: 0, w: 38, h: 44, groundY: 365, jumpsLeft: 2,
    speed: 280, spawnTimer: 0.6, shield: 0, obstacles: [], coins: [],
    buildings: Array.from({ length: 12 }, (_, i) => ({ x: i * 75, h: 60 + (i % 4) * 32 }))
  };
}

function jumpRunner() {
  if (!GAME2D.running || GAME2D.paused || GAME2D.mode !== "ALL") return;
  const rn = GAME2D.runner;
  if (rn.jumpsLeft > 0) {
    rn.vy = rn.jumpsLeft === 2 ? -540 : -470;
    rn.jumpsLeft--;
    spawnParticles(rn.x, rn.y, "#38bdf8", 7);
    if (typeof playTone === "function") playTone("click");
  }
}

function updateRunner(dt) {
  const canvas = document.getElementById("game2dCanvas");
  const rn = GAME2D.runner;
  rn.speed = 280 + Math.min(220, GAME2D.score * 0.45);
  if (rn.shield > 0) rn.shield -= dt;

  // Gravitasi
  rn.vy += 1450 * dt;
  rn.y += rn.vy * dt;
  if (rn.y >= rn.groundY) {
    rn.y = rn.groundY;
    rn.vy = 0;
    rn.jumpsLeft = 2;
  }

  // Paralaks gedung kota
  rn.buildings.forEach(b => {
    b.x -= rn.speed * 0.3 * dt;
    if (b.x < -75) b.x += rn.buildings.length * 75;
  });

  // Spawn rintangan & koin
  rn.spawnTimer -= dt;
  if (rn.spawnTimer <= 0) {
    const obsPool = [
      { label: "HOAKS", icon: "🚨", color: "#ef4444", y: rn.groundY, w: 58, h: 44 },
      { label: "BULLY", icon: "😈", color: "#a855f7", y: rn.groundY, w: 58, h: 44 },
      { label: "PHISHING", icon: "🪝", color: "#f59e0b", y: rn.groundY - 58, w: 66, h: 40 }
    ];
    const ob = obsPool[Math.floor(Math.random() * obsPool.length)];
    rn.obstacles.push({ ...ob, x: canvas.width + 40 });

    if (Math.random() < 0.78) {
      const coinPool = [
        { id: "fact", label: "FAKTA", icon: "✅", pts: 15, color: "#10b981" },
        { id: "empathy", label: "EMPATI", icon: "💚", pts: 20, color: "#22c55e" },
        { id: "shield", label: "2FA", icon: "🔐", pts: 25, color: "#3b82f6" }
      ];
      const cn = coinPool[Math.floor(Math.random() * coinPool.length)];
      rn.coins.push({ ...cn, x: canvas.width + 130, y: rn.groundY - 95 - Math.random() * 55, r: 18 });
    }
    rn.spawnTimer = Math.max(0.85, 1.55 - GAME2D.score * 0.0015);
  }

  // Update rintangan
  for (let i = rn.obstacles.length - 1; i >= 0; i--) {
    const ob = rn.obstacles[i];
    ob.x -= rn.speed * dt;
    if (Math.abs(ob.x - rn.x) < (ob.w + rn.w) / 2 - 8 && Math.abs((ob.y - ob.h / 2) - (rn.y - rn.h / 2)) < (ob.h + rn.h) / 2 - 6) {
      if (rn.shield > 0) {
        GAME2D.score += 15;
        playTone("success");
        spawnParticles(ob.x, ob.y - 20, "#60a5fa", 12);
        addFloatingText(ob.x, ob.y - 45, "TERTANGKIS 2FA!", "#60a5fa");
      } else {
        GAME2D.lives--;
        GAME2D.shakeTimer = 0.25;
        playTone("error");
        spawnParticles(rn.x, rn.y - 20, "#ef4444", 14);
        addFloatingText(rn.x, rn.y - 50, `KENA ${ob.label}!`, "#f87171");
        document.getElementById("game2dLog").textContent = `Awas ${ob.label}! Gunakan Double Jump (tekan Spasi 2x) untuk melewatinya.`;
      }
      rn.obstacles.splice(i, 1);
      updateGame2DHUD();
      if (GAME2D.lives <= 0) { endGame2D(); return; }
      continue;
    }
    if (ob.x < -70) {
      GAME2D.score += 10;
      rn.obstacles.splice(i, 1);
      checkGame2DBadge();
      updateGame2DHUD();
    }
  }

  // Update koin
  for (let i = rn.coins.length - 1; i >= 0; i--) {
    const cn = rn.coins[i];
    cn.x -= rn.speed * dt;
    if (Math.hypot(cn.x - rn.x, cn.y - (rn.y - rn.h / 2)) < cn.r + 22) {
      GAME2D.score += cn.pts;
      if (cn.id === "shield") rn.shield = 5;
      if (cn.id === "empathy" && GAME2D.lives < 3) GAME2D.lives++;
      playTone("success");
      spawnParticles(cn.x, cn.y, cn.color, 10);
      addFloatingText(cn.x, cn.y - 12, `+${cn.pts} ${cn.label}!`, "#4ade80");
      document.getElementById("game2dLog").textContent = cn.id === "shield" ? "🔐 Perisai 2FA aktif 5 detik!" : `✨ ${cn.label} diraih (+${cn.pts})!`;
      rn.coins.splice(i, 1);
      checkGame2DBadge();
      updateGame2DHUD();
      continue;
    }
    if (cn.x < -40) rn.coins.splice(i, 1);
  }
}

function drawRunner(ctx, canvas) {
  const rn = GAME2D.runner;
  // Siluet kota
  ctx.fillStyle = "rgba(30, 58, 138, 0.35)";
  rn.buildings.forEach(b => ctx.fillRect(b.x, rn.groundY - b.h, 58, b.h));

  // Lantai jalan siber
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(0, rn.groundY, canvas.width, canvas.height - rn.groundY);
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, rn.groundY); ctx.lineTo(canvas.width, rn.groundY); ctx.stroke();

  // Rintangan
  ctx.textAlign = "center";
  rn.obstacles.forEach(ob => {
    ctx.fillStyle = "#450a0a";
    ctx.strokeStyle = ob.color;
    ctx.lineWidth = 2.5;
    ctx.fillRect(ob.x - ob.w / 2, ob.y - ob.h, ob.w, ob.h);
    ctx.strokeRect(ob.x - ob.w / 2, ob.y - ob.h, ob.w, ob.h);
    ctx.fillStyle = "#fff";
    ctx.font = "bold 11px sans-serif";
    ctx.fillText(ob.icon, ob.x, ob.y - ob.h + 18);
    ctx.fillText(ob.label, ob.x, ob.y - 7);
  });

  // Koin di udara
  rn.coins.forEach(cn => {
    ctx.fillStyle = "#064e3b";
    ctx.strokeStyle = cn.color;
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cn.x, cn.y, cn.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.font = "16px sans-serif";
    ctx.fillText(cn.icon, cn.x, cn.y + 5);
  });

  // Karakter Runner
  if (rn.shield > 0) {
    ctx.strokeStyle = "#60a5fa";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(rn.x, rn.y - rn.h / 2, 32, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = "#2563eb";
  ctx.fillRect(rn.x - rn.w / 2, rn.y - rn.h, rn.w, rn.h);
  ctx.font = "22px sans-serif";
  ctx.fillText("🤖", rn.x, rn.y - 14);
}

/* ==================== RENDERING UTAMA & HUD ==================== */
function drawGame2DIdle() {
  const canvas = document.getElementById("game2dCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const meta = GAME2D_META[GAME2D.mode];

  ctx.fillStyle = "#0b132b";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#60a5fa";
  ctx.textAlign = "center";
  ctx.font = "bold 24px sans-serif";
  ctx.fillText(meta.title.toUpperCase(), canvas.width / 2, 155);

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "15px sans-serif";
  ctx.fillText(meta.badgeDesc, canvas.width / 2, 195);

  ctx.fillStyle = "#34d399";
  ctx.font = "bold 16px sans-serif";
  ctx.fillText("Klik tombol '▶️ Mulai Game' di kanan atas untuk bermain!", canvas.width / 2, 260);
}

function drawGame2DFrame() {
  const canvas = document.getElementById("game2dCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  ctx.save();
  if (GAME2D.shakeTimer > 0) ctx.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);

  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, "#090f24");
  grad.addColorStop(1, "#132042");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (GAME2D.mode === "A") drawSorter(ctx, canvas);
  else if (GAME2D.mode === "B") drawShooter(ctx);
  else if (GAME2D.mode === "C") drawMaze(ctx);
  else drawRunner(ctx, canvas);

  GAME2D.particles.forEach(pt => {
    ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
    ctx.fillStyle = pt.color;
    ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2); ctx.fill();
  });
  ctx.globalAlpha = 1;

  GAME2D.floatingTexts.forEach(ft => {
    ctx.globalAlpha = Math.min(1, ft.life);
    ctx.fillStyle = ft.color;
    ctx.font = "bold 14px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(ft.text, ft.x, ft.y);
  });
  ctx.globalAlpha = 1;

  if (GAME2D.paused) {
    ctx.fillStyle = "rgba(9, 15, 36, 0.7)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 30px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("⏸️ GAME DIJEDA", canvas.width / 2, canvas.height / 2);
  }
  ctx.restore();
}

function updateGame2DHUD() {
  const m = GAME2D.mode;
  if (GAME2D.score > (GAME2D.highScores[m] || 0)) {
    GAME2D.highScores[m] = GAME2D.score;
    try { localStorage.setItem("awd_4games_hi", JSON.stringify(GAME2D.highScores)); } catch (e) {}
    if (typeof syncStudentToAdminRoster === "function") syncStudentToAdminRoster();
  }
  document.getElementById("g2dScore").textContent = GAME2D.score;
  document.getElementById("g2dBest").textContent = GAME2D.highScores[m] || 0;
  document.getElementById("g2dLives").textContent = "❤️".repeat(Math.max(0, GAME2D.lives)) || "💔";
}

function checkGame2DBadge() {
  if (GAME2D.score >= 150 && typeof unlockBadge === "function") {
    unlockBadge("cyberguard");
  }
}

function endGame2D() {
  GAME2D.running = false;
  if (GAME2D.rafId) cancelAnimationFrame(GAME2D.rafId);
  if (typeof syncStudentToAdminRoster === "function") syncStudentToAdminRoster();

  const canvas = document.getElementById("game2dCanvas");
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "rgba(9, 15, 36, 0.84)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#f87171";
  ctx.textAlign = "center";
  ctx.font = "bold 34px sans-serif";
  ctx.fillText("GAME OVER", canvas.width / 2, 160);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 22px sans-serif";
  ctx.fillText(`Skor Akhir: ${GAME2D.score}  •  Rekor: ${GAME2D.highScores[GAME2D.mode]}`, canvas.width / 2, 210);

  ctx.fillStyle = "#34d399";
  ctx.font = "16px sans-serif";
  ctx.fillText(
    GAME2D.score >= 150
      ? "🏅 Lencana Game 2D sudah terbuka!"
      : "Capai skor 150 untuk membuka lencana Game 2D.",
    canvas.width / 2,
    255
  );
}

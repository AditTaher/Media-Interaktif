// Logika Utama: Media Belajar Informatika VIII Bab 8 (Terkelompok A, B, C + Identitas Siswa + Admin)

const STORAGE_KEY = "awd_bab8_state_v3";
const ADMIN_ROSTER_KEY = "awd_admin_roster_v1";
const ADMIN_CONFIG_KEY = "awd_admin_config_v1";

let state = {
  student: { name: "", absen: "", kelas: "" },
  xp: 0,
  avatar: "🤖",
  badges: [],
  sound: true,
  dark: false,
  classifiedIds: [],
  solvedHoaxIds: [],
  viralTested: false,
  storyEndedGood: false,
  matchedTypes: [],
  footprintSecured: {},
  swipeDone: false,
  orderDone: false,
  quizScores: { A: null, B: null, C: null, ALL: null }
};

let adminConfig = {
  pin: "11223344",
  serverUrl: "",
  announcement: "",
  locks: { sosmed: false, hoax: false, bullying: false, game2d: false, quiz: false }
};

const AVATARS = ["🤖", "🦊", "🦉", "🧑‍🚀", "🐱"];

// Audio Synthesizer (Web Audio API — 100% offline)
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function playTone(type = "click") {
  if (!state.sound || !AudioCtx) return;
  try {
    if (!audioCtx) audioCtx = new AudioCtx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const now = audioCtx.currentTime;
    if (type === "success") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.14);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now); osc.stop(now + 0.25);
    } else if (type === "error") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.16);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now); osc.stop(now + 0.2);
    } else if (type === "badge") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, now);
      osc.frequency.setValueAtTime(783.99, now + 0.1);
      osc.frequency.setValueAtTime(1046.5, now + 0.2);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.start(now); osc.stop(now + 0.45);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(420, now);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.start(now); osc.stop(now + 0.06);
    }
  } catch (e) {}
}

function triggerAnim(el, cls, ms = 380) {
  if (!el) return;
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
  setTimeout(() => el.classList.remove(cls), ms);
}

function launchConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext("2d");
  const colors = ["#0d9488", "#f97316", "#0284c7", "#16a34a", "#f59e0b"];
  const pieces = Array.from({ length: 60 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 100,
    vx: (Math.random() - 0.5) * 240,
    vy: 180 + Math.random() * 230,
    size: 6 + Math.random() * 6,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 9,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    pieces.forEach(p => {
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 230 * dt; p.rot += p.vrot * dt;
      if (p.y < canvas.height + 20) alive = true;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.color; ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    });
    if (alive) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(frame);
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      state = {
        ...state,
        ...parsed,
        student: { ...state.student, ...(parsed.student || {}) },
        quizScores: { ...state.quizScores, ...(parsed.quizScores || {}) }
      };
    }
    const adm = localStorage.getItem(ADMIN_CONFIG_KEY);
    if (adm) {
      const parsedAdm = JSON.parse(adm);
      adminConfig = {
        ...adminConfig,
        ...parsedAdm,
        locks: { ...adminConfig.locks, ...(parsedAdm.locks || {}) }
      };
      if (adminConfig.pin === "1234") {
        adminConfig.pin = "11223344";
        localStorage.setItem(ADMIN_CONFIG_KEY, JSON.stringify(adminConfig));
      }
    }
    const urlParamServer = new URLSearchParams(window.location.search).get("server");
    if (urlParamServer && /^https?:\/\//i.test(urlParamServer)) {
      adminConfig.serverUrl = urlParamServer.trim();
      localStorage.setItem(ADMIN_CONFIG_KEY, JSON.stringify(adminConfig));
    } else if (!adminConfig.serverUrl && typeof SERVER_CONFIG !== "undefined" && SERVER_CONFIG.defaultServerUrl) {
      adminConfig.serverUrl = SERVER_CONFIG.defaultServerUrl.trim();
    }
  } catch (e) {}
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
  syncStudentToAdminRoster();
}

function showToast(msg) {
  const wrap = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function addXP(amount, reason) {
  state.xp += amount;
  saveState();
  updateHUD();
  triggerAnim(document.getElementById("xpText"), "pulse", 420);
  if (reason) showToast(`+${amount} XP — ${reason}`);
}

function unlockBadge(badgeId) {
  if (state.badges.includes(badgeId)) return;
  const badge = APP_DATA.badges.find(b => b.id === badgeId);
  if (!badge) return;
  state.badges.push(badgeId);
  state.xp += badge.xp;
  saveState();
  playTone("badge");
  launchConfetti();
  showToast(`🏅 Lencana Terbuka: ${badge.name} (+${badge.xp} XP)`);
  updateHUD();
}

function getLevelInfo(xp) {
  if (xp >= 800) return "Lv. 5 • Tuntas Bab 8";
  if (xp >= 550) return "Lv. 4 • Mahir";
  if (xp >= 350) return "Lv. 3 • Kritis";
  if (xp >= 150) return "Lv. 2 • Terampil";
  return "Lv. 1 • Dasar";
}

/* ==================== GERBANG IDENTITAS SISWA ==================== */
function openEntryGate(canDismiss = false) {
  const modal = document.getElementById("entryGateModal");
  document.getElementById("gateName").value = state.student.name || "";
  document.getElementById("gateAbsen").value = state.student.absen || "";
  document.getElementById("gateClass").value = state.student.kelas || "";
  modal.dataset.canDismiss = canDismiss ? "1" : "0";
  modal.hidden = false;
}

function submitStudentEntry(e) {
  e.preventDefault();
  const name = document.getElementById("gateName").value.trim();
  const absen = document.getElementById("gateAbsen").value.trim();
  const kelas = document.getElementById("gateClass").value.trim().toUpperCase();
  if (!name || !absen || !kelas) return;

  state.student = { name, absen, kelas };
  saveState();
  document.getElementById("entryGateModal").hidden = true;
  syncStudentIdentityUI();
  playTone("success");
  showToast(`Selamat belajar, ${name} (${kelas})!`);
}

function syncStudentIdentityUI() {
  const { name, absen, kelas } = state.student;
  const hasId = Boolean(name);

  document.getElementById("sidebarStudentName").textContent = hasId ? name : "Belum Login";
  document.getElementById("sidebarStudentMeta").textContent = hasId ? `Absen ${absen} • ${kelas}` : "Isi Nama • Absen • Kelas";
  document.getElementById("mobileStudentTitle").textContent = hasId ? `${name} (${kelas})` : "Informatika VIII • Bab 8";
  document.getElementById("heroGreeting").textContent = hasId
    ? `Halo ${name} (Absen ${absen}, ${kelas})! Pelajari 3 topik inti, mainkan 4 Game 2D, dan kerjakan kuis.`
    : "Pelajari 3 topik inti, mainkan 4 Game 2D, dan kerjakan kuis per bagian.";
  document.getElementById("heroStudentLabel").textContent = hasId ? `${name} • ${kelas}` : "Progres Belajar";
  document.getElementById("homeIdentitySummary").textContent = hasId
    ? `Login sebagai: ${name} | Absen: ${absen} | Kelas: ${kelas}`
    : "Silakan lengkapi Nama, Absen, dan Kelas.";

  const certName = document.getElementById("studentName");
  const certAbsen = document.getElementById("studentAbsen");
  const certClass = document.getElementById("studentClass");
  if (certName && hasId) certName.value = name;
  if (certAbsen && hasId) certAbsen.value = absen;
  if (certClass && hasId) certClass.value = kelas;
}

/* ==================== AVATAR & HUD ==================== */
function initAvatarPicker() {
  const wrap = document.getElementById("avatarPicker");
  if (!wrap) return;
  wrap.innerHTML = AVATARS.map(av =>
    `<button class="avatar-btn ${state.avatar === av ? "active" : ""}" onclick="selectAvatar('${av}')" title="Pilih Avatar">${av}</button>`
  ).join("");
  syncAvatarUI();
}

function selectAvatar(av) {
  playTone("click");
  state.avatar = av;
  saveState();
  initAvatarPicker();
  triggerAnim(document.getElementById("activeAvatarIcon"), "anim-pop");
  triggerAnim(document.getElementById("heroAvatarCore"), "anim-pop");
}

function syncAvatarUI() {
  const sideAv = document.getElementById("activeAvatarIcon");
  const heroAv = document.getElementById("heroAvatarCore");
  if (sideAv) sideAv.textContent = state.avatar;
  if (heroAv) heroAv.textContent = state.avatar;
}

function updateHUD() {
  document.getElementById("xpText").textContent = `${state.xp} XP`;
  document.getElementById("mobileXp").textContent = `${state.xp} XP`;
  document.getElementById("levelBadge").textContent = getLevelInfo(state.xp);

  const totalBadges = APP_DATA.badges.length;
  const count = state.badges.length;
  const pct = Math.round((count / totalBadges) * 100);
  document.getElementById("overallProgressBar").style.width = `${pct}%`;
  document.getElementById("badgeCountText").textContent = `${count}/${totalBadges} Lencana`;
  document.getElementById("heroSafetyStat").textContent = `${pct}% Selesai`;

  APP_DATA.badges.forEach(b => {
    const chk = document.getElementById(`check-${b.id}`);
    if (chk) chk.textContent = state.badges.includes(b.id) ? "✓" : "";
  });

  applyAdminLocksAndNotice();
  renderMissionGrid();
  renderQuizScoreStrip();
}

/* ==================== NAVIGASI & MOBILE DRAWER ==================== */
function closeSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarBackdrop").classList.remove("open");
}

function switchTab(tabId) {
  if (adminConfig.locks && adminConfig.locks[tabId]) {
    playTone("error");
    showToast("🔒 Modul ini sedang dikunci oleh Guru / Admin.");
    return;
  }
  playTone("click");
  if (tabId !== "game2d" && typeof GAME2D !== "undefined" && GAME2D.running && !GAME2D.paused) {
    togglePauseGame2D();
  }
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
  document.querySelectorAll(".mobile-bottom-nav button").forEach(b => b.classList.remove("active"));

  const targetPanel = document.getElementById(`tab-${tabId}`);
  const targetNav = document.querySelector(`.nav-item[data-tab="${tabId}"]`);
  const targetBot = document.querySelector(`.mobile-bottom-nav button[data-btab="${tabId}"]`);
  if (targetPanel) targetPanel.classList.add("active");
  if (targetNav) targetNav.classList.add("active");
  if (targetBot) targetBot.classList.add("active");

  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openGameMode(mode) {
  if (adminConfig.locks && adminConfig.locks.game2d) {
    showToast("🔒 Game 2D sedang dikunci oleh Guru / Admin.");
    return;
  }
  switchTab("game2d");
  selectGame2DMode(mode);
}

function openQuizMode(mode) {
  if (adminConfig.locks && adminConfig.locks.quiz) {
    showToast("🔒 Kuis sedang dikunci oleh Guru / Admin.");
    return;
  }
  switchTab("quiz");
  selectQuizMode(mode);
}

function renderMissionGrid() {
  const grid = document.getElementById("missionGrid");
  grid.innerHTML = APP_DATA.classificationOverview.map(p => {
    const doneCount = p.badgeIds.filter(id => state.badges.includes(id)).length;
    const allDone = doneCount === p.badgeIds.length;
    const locked = adminConfig.locks && adminConfig.locks[p.tab];
    return `
      <div class="pillar-card" data-pillar="${p.code}">
        <div>
          <div class="mission-top">
            <span class="mission-icon">${p.icon}</span>
            <span class="mission-badge ${allDone ? "done" : ""}">${locked ? "🔒 Terkunci" : `${doneCount}/${p.badgeIds.length} Lencana`}</span>
          </div>
          <h3>${p.title}</h3>
          <ul>${p.subtopics.map(st => `<li>${st}</li>`).join("")}</ul>
        </div>
        <div class="quick-actions">
          <button class="btn btn-primary btn-sm" onclick="switchTab('${p.tab}')">📖 Materi</button>
          <button class="btn btn-outline btn-sm" onclick="openGameMode('${p.code}')">🎮 Game</button>
          <button class="btn btn-outline btn-sm" onclick="openQuizMode('${p.code}')">📝 Kuis</button>
        </div>
      </div>
    `;
  }).join("");
}

function openBadgesModal() {
  const grid = document.getElementById("badgesModalGrid");
  grid.innerHTML = APP_DATA.badges.map(b => {
    const unlocked = state.badges.includes(b.id);
    return `
      <div class="badge-tile ${unlocked ? "unlocked" : ""}">
        <div class="badge-tile-icon">${b.icon}</div>
        <h4>${b.name}</h4>
        <p class="muted">${b.desc}</p>
        <small><strong>${unlocked ? "TERBUKA" : `+${b.xp} XP`}</strong></small>
      </div>
    `;
  }).join("");
  document.getElementById("badgesModal").hidden = false;
}

function closeBadgesModal() {
  document.getElementById("badgesModal").hidden = true;
}

/* ==================== BAGIAN A: MEDIA SOSIAL + VARIASI BARU ==================== */
let selectedPlatformId = null;
let selectedAlgoIds = [];

function initTimeline() {
  const dotsWrap = document.getElementById("timelineDots");
  const range = document.getElementById("timelineRange");
  dotsWrap.innerHTML = APP_DATA.timeline.map((t, idx) =>
    `<button class="timeline-dot-btn ${idx === 0 ? "active" : ""}" onclick="setTimeline(${idx})">${t.year}</button>`
  ).join("");
  range.addEventListener("input", e => setTimeline(Number(e.target.value)));
  setTimeline(0);
}

function setTimeline(idx) {
  const item = APP_DATA.timeline[idx];
  document.getElementById("timelineRange").value = idx;
  document.querySelectorAll(".timeline-dot-btn").forEach((b, i) => b.classList.toggle("active", i === idx));
  document.getElementById("timelineDisplay").innerHTML = `
    <span class="pill-tag">${item.year} • ${item.feature}</span>
    <h4>${item.title}</h4>
    <p>${item.desc}</p>
    <small class="muted"><strong>Contoh:</strong> ${item.example}</small>
  `;
}

function initClassifier() { renderClassifier(); }

function renderClassifier() {
  const pool = document.getElementById("platformPool");
  const bins = document.getElementById("categoryBins");
  const remaining = APP_DATA.socialPlatforms.filter(p => !state.classifiedIds.includes(p.id));
  document.getElementById("classifyScoreLabel").textContent = `${state.classifiedIds.length} / ${APP_DATA.socialPlatforms.length}`;

  if (remaining.length === 0) {
    pool.innerHTML = `<div class="feedback-banner success">🎉 Semua 8 platform berhasil diklasifikasikan!</div>`;
  } else {
    pool.innerHTML = remaining.map(p => `
      <div class="platform-chip ${selectedPlatformId === p.id ? "selected" : ""}"
           draggable="true"
           ondragstart="onDragPlatform(event, '${p.id}')"
           onclick="selectPlatform('${p.id}')">
        <strong>${p.name}</strong>
        <small>${p.hint}</small>
      </div>
    `).join("");
  }

  bins.innerHTML = APP_DATA.socialCategories.map(cat => {
    const matched = APP_DATA.socialPlatforms.filter(p => p.category === cat.id && state.classifiedIds.includes(p.id));
    return `
      <div class="category-bin"
           ondragover="event.preventDefault(); this.classList.add('drag-over')"
           ondragleave="this.classList.remove('drag-over')"
           ondrop="this.classList.remove('drag-over'); onDropCategory(event, '${cat.id}')"
           onclick="assignPlatformToCategory('${cat.id}')">
        <h4>${cat.name}</h4>
        <p>${cat.desc}</p>
        <div class="bin-items">
          ${matched.map(m => `<span class="bin-tag">✓ ${m.name}</span>`).join("")}
        </div>
      </div>
    `;
  }).join("");
}

function selectPlatform(id) {
  playTone("click");
  selectedPlatformId = selectedPlatformId === id ? null : id;
  renderClassifier();
}

function onDragPlatform(e, id) {
  selectedPlatformId = id;
  e.dataTransfer.setData("text/plain", id);
}

function onDropCategory(e, catId) {
  e.preventDefault();
  const id = e.dataTransfer.getData("text/plain") || selectedPlatformId;
  if (id) { selectedPlatformId = id; assignPlatformToCategory(catId); }
}

function assignPlatformToCategory(catId) {
  if (!selectedPlatformId) return;
  const plat = APP_DATA.socialPlatforms.find(p => p.id === selectedPlatformId);
  const fb = document.getElementById("classifyFeedback");
  fb.hidden = false;

  if (plat.category === catId) {
    playTone("success");
    state.classifiedIds.push(plat.id);
    selectedPlatformId = null;
    saveState();
    fb.className = "feedback-banner success";
    fb.textContent = `Tepat! ${plat.name} (${plat.hint}).`;
    triggerAnim(fb, "anim-pop");
    addXP(15);
    if (state.classifiedIds.length === APP_DATA.socialPlatforms.length) unlockBadge("explorer");
  } else {
    playTone("error");
    fb.className = "feedback-banner danger";
    fb.textContent = `Belum pas! Petunjuk ${plat.name}: "${plat.hint}".`;
    triggerAnim(fb, "anim-shake");
  }
  renderClassifier();
}

function initAlgoSim() {
  renderAlgoChoices();
}

function renderAlgoChoices() {
  const wrap = document.getElementById("algoChoices");
  wrap.innerHTML = APP_DATA.algoInterests.map(it => {
    const active = selectedAlgoIds.includes(it.id);
    return `<button class="algo-choice-btn ${active ? "active" : ""}" onclick="toggleAlgoInterest('${it.id}')">${active ? "✓ " : ""}${it.label}</button>`;
  }).join("");
}

function toggleAlgoInterest(id) {
  playTone("click");
  if (selectedAlgoIds.includes(id)) {
    selectedAlgoIds = selectedAlgoIds.filter(x => x !== id);
  } else {
    if (selectedAlgoIds.length >= 2) selectedAlgoIds.shift();
    selectedAlgoIds.push(id);
  }
  renderAlgoChoices();

  const box = document.getElementById("algoFeedBox");
  if (selectedAlgoIds.length === 0) {
    box.innerHTML = `<p class="muted">Klik minimal 1–2 minat di samping untuk melihat isi berandamu!</p>`;
    return;
  }
  const chosen = APP_DATA.algoInterests.filter(a => selectedAlgoIds.includes(a.id));
  const items = chosen.flatMap(c => c.feed);
  box.innerHTML = `
    <strong>📱 Simulasi Berandamu Saat Ini:</strong>
    ${items.map(f => `
      <div class="algo-feed-item ${f.good ? "" : "bad"}">
        <span>${f.title}</span>
        <span class="mission-badge ${f.good ? "done" : ""}">${f.tag}</span>
      </div>
    `).join("")}
    <small class="muted">${chosen.map(c => c.note).join(" ")}</small>
  `;
}

function initImpactSim() {
  const btns = document.getElementById("impactButtons");
  btns.innerHTML = APP_DATA.impactScenarios.map((s, idx) =>
    `<button class="impact-btn ${idx === 0 ? "active" : ""}" onclick="selectImpact(${idx})">${s.title}</button>`
  ).join("");
  selectImpact(0);
}

function selectImpact(idx) {
  playTone("click");
  const sc = APP_DATA.impactScenarios[idx];
  document.querySelectorAll(".impact-btn").forEach((b, i) => b.classList.toggle("active", i === idx));
  document.getElementById("impactMeterBox").innerHTML = `
    <h4>${sc.title}</h4>
    <p class="muted">${sc.desc}</p>
    <div class="meter-row">
      <div class="meter-row-head"><span>Dampak Positif</span><span>${sc.pos}%</span></div>
      <div class="progress-track"><div class="progress-fill bg-green" style="width:${sc.pos}%"></div></div>
    </div>
    <div class="meter-row">
      <div class="meter-row-head"><span>Risiko Negatif</span><span>${sc.neg}%</span></div>
      <div class="progress-track"><div class="progress-fill bg-red" style="width:${sc.neg}%"></div></div>
    </div>
    <small class="muted"><strong>${sc.footprint}:</strong> ${sc.note}</small>
  `;
}

function updateScreenTime() {
  const sleep = Number(document.getElementById("stSleep").value);
  const study = Number(document.getElementById("stStudy").value);
  const sosmed = Number(document.getElementById("stSosmed").value);
  const life = Number(document.getElementById("stLife").value);

  document.getElementById("stSleepVal").textContent = sleep;
  document.getElementById("stStudyVal").textContent = study;
  document.getElementById("stSosmedVal").textContent = sosmed;
  document.getElementById("stLifeVal").textContent = life;

  const total = sleep + study + sosmed + life;
  document.getElementById("screenTimeTotal").textContent = `Total: ${total} / 24 jam`;

  const res = document.getElementById("screenTimeResult");
  if (total > 24) {
    res.className = "feedback-banner danger";
    res.textContent = `⚠️ Total ${total} jam melebihi 24 jam! Kurangi salah satu kegiatan.`;
  } else if (sosmed >= 5 || sleep < 7) {
    res.className = "feedback-banner danger";
    res.textContent = `⚠️ Waspada! Medsos ${sosmed} jam/hari atau tidur ${sleep} jam berisiko mengganggu belajar & kesehatan.`;
  } else {
    res.className = "feedback-banner success";
    res.textContent = `✅ Seimbang! Tidur cukup (${sleep} jam), belajar terjaga, dan penggunaan medsos terkontrol (${sosmed} jam).`;
  }
}

/* ==================== BAGIAN B: MENGKAJI KRITIS INFORMASI ==================== */
let currentCaseIdx = 0;
let usedClues = new Set();

function initCriticalSteps() {
  const pills = document.getElementById("criticalStepsPills");
  pills.innerHTML = APP_DATA.criticalSteps.map((st, idx) =>
    `<button class="step-pill-btn ${idx === 0 ? "active" : ""}" onclick="selectCriticalStep(${idx})">${st.num}. ${st.title}</button>`
  ).join("");
  selectCriticalStep(0);
}

function selectCriticalStep(idx) {
  playTone("click");
  const st = APP_DATA.criticalSteps[idx];
  document.querySelectorAll(".step-pill-btn").forEach((b, i) => b.classList.toggle("active", i === idx));
  document.getElementById("criticalStepDisplay").innerHTML = `
    <span class="pill-tag">${st.num} • ${st.page}</span>
    <h4>${st.title}</h4>
    <p>${st.summary}</p>
    <small class="muted"><strong>Contoh:</strong> ${st.example}</small>
  `;
}

function initHoaxLab() {
  renderHoaxTabs();
  loadHoaxCase(0);
  document.querySelectorAll(".tool-btn").forEach(btn => {
    btn.addEventListener("click", () => inspectClue(btn.dataset.clue, btn));
  });
}

function renderHoaxTabs() {
  const tabs = document.getElementById("hoaxCaseTabs");
  tabs.innerHTML = APP_DATA.hoaxCases.map((c, idx) => {
    const solved = state.solvedHoaxIds.includes(c.id);
    return `<button class="case-tab ${idx === currentCaseIdx ? "active" : ""} ${solved ? "solved" : ""}" onclick="loadHoaxCase(${idx})">Kasus ${idx + 1} ${solved ? "✓" : ""}</button>`;
  }).join("");
}

function loadHoaxCase(idx) {
  currentCaseIdx = idx;
  usedClues = new Set();
  const c = APP_DATA.hoaxCases[idx];
  renderHoaxTabs();

  document.getElementById("mockupUrl").textContent = c.sourceUrl;
  document.getElementById("mockupSource").textContent = c.sourceName;
  document.getElementById("mockupDate").textContent = c.date;
  document.getElementById("mockupTitle").textContent = c.title;
  document.getElementById("mockupImageCaption").textContent = c.imageCaption;
  document.getElementById("mockupBody").textContent = c.body;

  document.querySelectorAll(".tool-btn").forEach(b => b.classList.remove("used"));
  document.getElementById("clueLog").innerHTML = `<div class="clue-empty">Belum ada alat digunakan.</div>`;
  document.getElementById("hoaxFeedback").hidden = true;
}

function inspectClue(clueKey, btnEl) {
  playTone("click");
  const c = APP_DATA.hoaxCases[currentCaseIdx];
  const log = document.getElementById("clueLog");
  if (usedClues.size === 0) log.innerHTML = "";
  if (usedClues.has(clueKey)) return;
  usedClues.add(clueKey);
  btnEl.classList.add("used");

  if (clueKey === "image") triggerAnim(document.getElementById("mockupImageBox"), "scanning", 2000);

  const labels = {
    emotion: "1️⃣ Pemikiran Kritis (B.1)",
    source: "2️⃣ Periksa Sumber (B.2)",
    image: "4️⃣ Cek Gambar (B.4)",
    crosscheck: "3️⃣5️⃣ Recheck & Logika"
  };

  const item = document.createElement("div");
  item.className = "clue-item";
  item.innerHTML = `<strong>${labels[clueKey]}:</strong> ${c.clues[clueKey]}`;
  log.appendChild(item);
}

function submitHoaxVerdict(choice) {
  const c = APP_DATA.hoaxCases[currentCaseIdx];
  const fb = document.getElementById("hoaxFeedback");
  fb.hidden = false;

  if (usedClues.size < 2) {
    playTone("error");
    fb.className = "feedback-banner danger";
    fb.textContent = "Pakai minimal 2 alat cek fakta terlebih dahulu!";
    triggerAnim(fb, "anim-shake");
    return;
  }

  if (choice === c.verdict) {
    playTone("success");
    fb.className = "feedback-banner success";
    fb.textContent = `✅ Tepat (${c.verdict})! ${c.explanation}`;
    triggerAnim(fb, "anim-pop");
    if (!state.solvedHoaxIds.includes(c.id)) {
      state.solvedHoaxIds.push(c.id);
      saveState();
      addXP(25, `Kasus ${currentCaseIdx + 1} selesai`);
      renderHoaxTabs();
      if (state.solvedHoaxIds.length === APP_DATA.hoaxCases.length) unlockBadge("detective");
    }
  } else {
    playTone("error");
    fb.className = "feedback-banner danger";
    fb.textContent = "❌ Kurang tepat. Periksa kembali hasil log di atas.";
    triggerAnim(fb, "anim-shake");
  }
}

/* ==================== SIMULATOR RANTAI VIRAL (BAGIAN B) ==================== */
let viralNodes = [];
let viralEdges = [];
let viralAnimTimer = null;

function initViralSim() {
  buildViralNetwork();
  drawViralNetwork();
}

function buildViralNetwork() {
  viralNodes = [];
  viralEdges = [];
  const cx = 300, cy = 200;
  viralNodes.push({ id: 0, x: cx, y: cy, state: "neutral", label: "Kamu" });

  const r1 = 85;
  for (let i = 0; i < 4; i++) {
    const angle = (Math.PI * 2 * i) / 4 - Math.PI / 4;
    const n1 = { id: i + 1, x: cx + Math.cos(angle) * r1, y: cy + Math.sin(angle) * r1, state: "neutral", label: `Grup ${i + 1}` };
    viralNodes.push(n1);
    viralEdges.push([0, n1.id]);

    const r2 = 165;
    for (let j = 0; j < 4; j++) {
      const subAngle = angle + (j - 1.5) * 0.34;
      const id2 = 5 + i * 4 + j;
      const n2 = { id: id2, x: cx + Math.cos(subAngle) * r2, y: cy + Math.sin(subAngle) * r2, state: "neutral" };
      viralNodes.push(n2);
      viralEdges.push([n1.id, id2]);
    }
  }
}

function drawViralNetwork() {
  const canvas = document.getElementById("viralCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  viralEdges.forEach(([a, b]) => {
    const na = viralNodes[a], nb = viralNodes[b];
    ctx.beginPath(); ctx.moveTo(na.x, na.y); ctx.lineTo(nb.x, nb.y); ctx.lineWidth = 2;
    ctx.strokeStyle = nb.state === "hoax" ? "#e11d48" : nb.state === "safe" ? "#16a34a" : "#cbd5e1";
    ctx.stroke();
  });

  viralNodes.forEach(n => {
    ctx.beginPath(); ctx.arc(n.x, n.y, n.id === 0 ? 18 : n.id <= 4 ? 13 : 9, 0, Math.PI * 2);
    ctx.fillStyle = n.state === "hoax" ? "#e11d48" : n.state === "safe" ? "#16a34a" : "#94a3b8";
    ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#ffffff"; ctx.stroke();

    if (n.label) {
      ctx.fillStyle = state.dark ? "#eef6f8" : "#162433";
      ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(n.label, n.x, n.y - 20);
    }
  });
}

function resetViralSim() {
  if (viralAnimTimer) clearTimeout(viralAnimTimer);
  buildViralNetwork();
  drawViralNetwork();
  document.getElementById("viralInfected").textContent = "0";
  document.getElementById("viralProtected").textContent = "0";
  document.getElementById("viralFeedback").hidden = true;
}

function runViralSim(mode) {
  resetViralSim();
  const fb = document.getElementById("viralFeedback");
  fb.hidden = false;

  if (mode === "verify") {
    playTone("success");
    viralNodes[0].state = "safe";
    drawViralNetwork();
    setTimeout(() => {
      for (let i = 1; i <= 4; i++) viralNodes[i].state = "safe";
      drawViralNetwork();
      document.getElementById("viralInfected").textContent = "0";
      document.getElementById("viralProtected").textContent = "20+";
    }, 350);
    fb.className = "feedback-banner success";
    fb.textContent = "🛑 Rantai hoaks berhenti di kamu karena memeriksa sumber lebih dulu!";
    if (!state.viralTested) { state.viralTested = true; saveState(); unlockBadge("stopper"); }
  } else {
    playTone("error");
    const targetCount = mode === "forward" ? 21 : 13;
    viralNodes[0].state = "hoax";
    drawViralNetwork();
    let step = 1;
    function spreadNext() {
      if (step < targetCount) {
        viralNodes[step].state = "hoax"; step++; drawViralNetwork();
        document.getElementById("viralInfected").textContent = String(step * 4);
        viralAnimTimer = setTimeout(spreadNext, 90);
      }
    }
    spreadNext();
    fb.className = "feedback-banner danger";
    fb.textContent = mode === "forward"
      ? "🚨 1 kali forward tanpa cek langsung menyebar ke puluhan orang."
      : "⚠️ Menulis 'belum tahu benar/nggak' tetap menyebarkan hoaks!";
  }
}

/* ==================== BAGIAN C: CYBERBULLYING + VARIASI BARU ==================== */
let selectedSnippetIdx = null;
let jvbIdx = 0;
let reframeIdx = 0;

function initBullyingStudio() {
  renderStoryNode(APP_DATA.branchingStory.start);
  renderMatchGame();
  initCyberbullyingQA();
  renderJokeVsBully();
  renderReframeCase();
}

function initCyberbullyingQA() {
  const wrap = document.getElementById("cyberbullyingQA");
  wrap.innerHTML = APP_DATA.cyberbullyingQA.map((item, idx) => `
    <div class="qa-item">
      <button class="qa-question" onclick="toggleQA(${idx})">
        <span>${item.question} <small class="muted">(${item.page})</small></span>
        <span id="qa-arrow-${idx}">${idx === 0 ? "▲" : "▼"}</span>
      </button>
      <div class="qa-answer" id="qa-ans-${idx}" ${idx === 0 ? "" : "hidden"}>${item.answer}</div>
    </div>
  `).join("");
}

function toggleQA(idx) {
  playTone("click");
  const ans = document.getElementById(`qa-ans-${idx}`);
  const arr = document.getElementById(`qa-arrow-${idx}`);
  ans.hidden = !ans.hidden;
  arr.textContent = ans.hidden ? "▼" : "▲";
}

function renderJokeVsBully() {
  const cases = APP_DATA.jokeVsBullyCases;
  const current = cases[jvbIdx % cases.length];
  document.getElementById("jvbProg").textContent = `${(jvbIdx % cases.length) + 1} / ${cases.length}`;
  document.getElementById("jvbChatBox").textContent = current.chat;
  document.getElementById("jvbFeedback").hidden = true;
}

function answerJokeVsBully(guessBully) {
  const cases = APP_DATA.jokeVsBullyCases;
  const current = cases[jvbIdx % cases.length];
  const fb = document.getElementById("jvbFeedback");
  fb.hidden = false;

  if (guessBully === current.isBully) {
    playTone("success");
    fb.className = "feedback-banner success";
    fb.textContent = `✅ Tepat! ${current.reason}`;
    triggerAnim(fb, "anim-pop");
    addXP(10);
  } else {
    playTone("error");
    fb.className = "feedback-banner danger";
    fb.textContent = `❌ Kurang pas. ${current.reason}`;
    triggerAnim(fb, "anim-shake");
  }
  jvbIdx = (jvbIdx + 1) % cases.length;
  setTimeout(() => {
    document.getElementById("jvbProg").textContent = `${jvbIdx + 1} / ${cases.length}`;
    document.getElementById("jvbChatBox").textContent = cases[jvbIdx].chat;
  }, 1500);
}

function renderReframeCase() {
  const item = APP_DATA.reframeCases[reframeIdx % APP_DATA.reframeCases.length];
  document.getElementById("reframeToxicBox").innerHTML = `<strong>Komentar Kasar:</strong><p>${item.toxic}</p>`;
  document.getElementById("reframeOptions").innerHTML = item.options.map((opt, idx) =>
    `<button class="choice-btn" onclick="pickReframeOption(${idx})">💬 ${opt.text}</button>`
  ).join("");
  document.getElementById("reframeFeedback").hidden = true;
}

function pickReframeOption(idx) {
  const item = APP_DATA.reframeCases[reframeIdx % APP_DATA.reframeCases.length];
  const opt = item.options[idx];
  const fb = document.getElementById("reframeFeedback");
  fb.hidden = false;
  if (opt.good) {
    playTone("success");
    fb.className = "feedback-banner success";
    fb.textContent = `✅ ${opt.feedback}`;
    triggerAnim(fb, "anim-pop");
    addXP(10);
  } else {
    playTone("error");
    fb.className = "feedback-banner danger";
    fb.textContent = `❌ ${opt.feedback}`;
    triggerAnim(fb, "anim-shake");
  }
}

function nextReframeCase() {
  playTone("click");
  reframeIdx = (reframeIdx + 1) % APP_DATA.reframeCases.length;
  renderReframeCase();
}

function resetStory() {
  playTone("click");
  renderStoryNode(APP_DATA.branchingStory.start);
}

function renderStoryNode(nodeId) {
  const node = APP_DATA.branchingStory.nodes[nodeId];
  document.getElementById("storyAvatar").textContent = node.avatar;
  document.getElementById("storySpeaker").textContent = node.speaker;
  document.getElementById("storySituation").textContent = node.situation;
  document.getElementById("mentalVal").textContent = `${node.mentalScore}%`;
  document.getElementById("mentalBar").style.width = `${node.mentalScore}%`;
  document.getElementById("escalationVal").textContent = `${node.escalationScore}%`;
  document.getElementById("escalationBar").style.width = `${node.escalationScore}%`;

  const choicesEl = document.getElementById("storyChoices");
  if (node.isEnd) {
    const isWin = nodeId === "node_win";
    choicesEl.innerHTML = `
      <div class="feedback-banner ${isWin ? "success" : "danger"}">${node.outcome}</div>
      <button class="btn btn-outline btn-sm" onclick="resetStory()">🔄 Coba Pilihan Lain</button>
    `;
    if (isWin) { playTone("success"); state.storyEndedGood = true; saveState(); checkBullyingBadge(); }
    else playTone("error");
  } else {
    choicesEl.innerHTML = node.choices.map(c =>
      `<button class="choice-btn" onclick="chooseStory('${c.next}')">👉 ${c.text}</button>`
    ).join("");
  }
}

function chooseStory(nextId) { playTone("click"); renderStoryNode(nextId); }

function renderMatchGame() {
  const snipEl = document.getElementById("matchSnippets");
  const typeEl = document.getElementById("matchTypes");
  document.getElementById("matchScoreLabel").textContent = `${state.matchedTypes.length} / 6`;

  snipEl.innerHTML = APP_DATA.cyberbullyingMatchItems.map((item, idx) => {
    const isMatched = state.matchedTypes.includes(item.type);
    return `<div class="snippet-card ${selectedSnippetIdx === idx ? "selected" : ""} ${isMatched ? "matched" : ""}" onclick="selectSnippet(${idx}, ${isMatched})">${isMatched ? "✓ " : ""}${item.snippet}</div>`;
  }).join("");

  typeEl.innerHTML = APP_DATA.cyberbullyingTypes.map(t => `
    <button class="type-btn" onclick="matchWithType('${t.id}')">
      <strong>${t.name}</strong>
      <small>${t.desc}</small>
    </button>
  `).join("");
}

function selectSnippet(idx, isMatched) {
  if (isMatched) return;
  playTone("click");
  selectedSnippetIdx = idx;
  renderMatchGame();
}

function matchWithType(typeId) {
  if (selectedSnippetIdx === null) return;
  const item = APP_DATA.cyberbullyingMatchItems[selectedSnippetIdx];
  const fb = document.getElementById("matchFeedback");
  fb.hidden = false;

  if (item.type === typeId) {
    playTone("success");
    if (!state.matchedTypes.includes(typeId)) { state.matchedTypes.push(typeId); saveState(); addXP(15); }
    selectedSnippetIdx = null;
    fb.className = "feedback-banner success";
    fb.textContent = "Benar! Bentuk perlakuan sesuai.";
    triggerAnim(fb, "anim-pop");
    checkBullyingBadge();
  } else {
    playTone("error");
    fb.className = "feedback-banner danger";
    fb.textContent = "Belum sesuai. Cek kembali definisinya.";
    triggerAnim(fb, "anim-shake");
  }
  renderMatchGame();
}

function checkBullyingBadge() {
  if (state.storyEndedGood && state.matchedTypes.length >= 6) unlockBadge("ally");
}

/* ==================== C.2e AUDIT INFO PRIBADI ==================== */
function initFootprintLab() { renderFootprintLab(); }

function renderFootprintLab() {
  const list = document.getElementById("footprintList");
  let score = 100;

  list.innerHTML = APP_DATA.footprintItems.map(item => {
    const isSecured = item.isPositive ? true : !!state.footprintSecured[item.id];
    if (!isSecured) score -= item.riskScore;
    return `
      <div class="fp-item ${isSecured ? "secured" : ""}">
        <div>
          <strong>${item.title}</strong>
          <p class="muted" style="margin:0.15rem 0">${item.detail}</p>
          <small style="color:${isSecured ? "var(--success)" : "var(--danger)"};font-weight:700">
            ${isSecured ? `✓ ${item.safeAction}` : `⚠️ Risiko: ${item.riskType}`}
          </small>
        </div>
        ${item.isPositive ? `<span class="mission-badge done">Aman</span>` : `
          <button class="fp-toggle ${isSecured ? "private" : "public"}" onclick="toggleFootprint('${item.id}')">
            ${isSecured ? "🔒 Aman" : "🌐 Publik"}
          </button>
        `}
      </div>
    `;
  }).join("");

  document.getElementById("privacyScore").textContent = `${score}%`;
  document.getElementById("privacyStatus").textContent =
    score >= 85 ? "Profil Aman!" : score >= 50 ? "Perlu Perbaikan" : "Rentan!";
}

function toggleFootprint(id) {
  playTone("click");
  state.footprintSecured[id] = !state.footprintSecured[id];
  saveState();
  renderFootprintLab();
}

function runPrivacyScan() {
  let score = 100;
  const risks = [];
  APP_DATA.footprintItems.forEach(item => {
    if (!item.isPositive && !state.footprintSecured[item.id]) {
      score -= item.riskScore;
      risks.push(`<li><strong>${item.title}:</strong> ${item.dangerText}</li>`);
    }
  });

  const rep = document.getElementById("scannerReport");
  if (risks.length === 0) {
    playTone("success");
    rep.innerHTML = `<div class="feedback-banner success" style="margin-top:0">🎉 Skor ${score}%! Data pribadi terlindungi.</div>`;
    unlockBadge("guardian");
  } else {
    playTone("error");
    rep.innerHTML = `<p><strong>⚠️ Temuan (Skor ${score}%):</strong></p><ul style="padding-left:1.1rem;margin:0.4rem 0">${risks.join("")}</ul>`;
    if (score >= 85) unlockBadge("guardian");
  }
}

/* ==================== C.2c & REFLEKS ==================== */
let swipeIdx = 0;
let swipeScore = 0;
let swipeStreak = 0;
let orderItems = [];

function initArcade() { renderSwipeCard(); initOrderGame(); }

function renderSwipeCard() {
  const stage = document.getElementById("swipeStage");
  const controls = document.getElementById("swipeControls");
  const prog = document.getElementById("swipeProgress");
  document.getElementById("swipeScore").textContent = swipeScore;
  document.getElementById("swipeStreak").textContent = `${swipeStreak}🔥`;

  if (swipeIdx >= APP_DATA.swipeCards.length) {
    prog.textContent = "Selesai";
    stage.innerHTML = `<div>🏆 Selesai!<br/><small>Skor: ${swipeScore}</small></div>`;
    controls.innerHTML = `<button class="btn btn-primary full-width" style="grid-column:1/-1" onclick="restartSwipe()">🔄 Main Lagi</button>`;
    state.swipeDone = true; saveState(); checkArcadeBadge();
    return;
  }

  prog.textContent = `${swipeIdx + 1} / ${APP_DATA.swipeCards.length}`;
  stage.textContent = APP_DATA.swipeCards[swipeIdx].text;
  controls.innerHTML = `
    <button class="btn btn-danger" onclick="answerSwipe(false)">⬅️ Bahaya</button>
    <button class="btn btn-success" onclick="answerSwipe(true)">Aman ➡️</button>
  `;
}

function answerSwipe(choiceSafe) {
  const card = APP_DATA.swipeCards[swipeIdx];
  const fb = document.getElementById("swipeFeedback");
  fb.hidden = false;

  if (choiceSafe === card.safe) {
    playTone("success"); swipeStreak++; swipeScore += 10 + swipeStreak * 2;
    fb.className = "feedback-banner success"; fb.textContent = `Tepat! ${card.reason}`;
    triggerAnim(fb, "anim-pop");
  } else {
    playTone("error"); swipeStreak = 0;
    fb.className = "feedback-banner danger"; fb.textContent = `Kurang tepat! ${card.reason}`;
    triggerAnim(fb, "anim-shake");
  }
  triggerAnim(document.getElementById("swipeStage"), choiceSafe ? "tilt-right" : "tilt-left", 220);
  swipeIdx++;
  setTimeout(() => renderSwipeCard(), 160);
}

function restartSwipe() {
  swipeIdx = 0; swipeScore = 0; swipeStreak = 0;
  document.getElementById("swipeFeedback").hidden = true;
  renderSwipeCard();
}

function initOrderGame() {
  orderItems = [...APP_DATA.orderStepsCorrect].sort(() => Math.random() - 0.5);
  if (orderItems.every((it, i) => it.id === APP_DATA.orderStepsCorrect[i].id)) orderItems.reverse();
  document.getElementById("orderFeedback").hidden = true;
  renderOrderList();
}

function renderOrderList() {
  document.getElementById("orderList").innerHTML = orderItems.map((item, idx) => `
    <div class="order-item">
      <div class="order-num">${idx + 1}</div>
      <div class="order-text">${item.text}</div>
      <div class="order-arrows">
        <button class="arrow-btn" onclick="moveOrder(${idx}, -1)" ${idx === 0 ? "disabled" : ""} aria-label="Naik">⬆️</button>
        <button class="arrow-btn" onclick="moveOrder(${idx}, 1)" ${idx === orderItems.length - 1 ? "disabled" : ""} aria-label="Turun">⬇️</button>
      </div>
    </div>
  `).join("");
}

function moveOrder(idx, dir) {
  playTone("click");
  const target = idx + dir;
  if (target < 0 || target >= orderItems.length) return;
  [orderItems[idx], orderItems[target]] = [orderItems[target], orderItems[idx]];
  renderOrderList();
}

function checkOrderGame() {
  const correct = orderItems.every((it, i) => it.id === APP_DATA.orderStepsCorrect[i].id);
  const fb = document.getElementById("orderFeedback");
  fb.hidden = false;

  if (correct) {
    playTone("success");
    fb.className = "feedback-banner success";
    fb.textContent = "✅ Urutan tepat: Tenang → Screenshot → Blokir/Report → Lapor Guru/Orang Tua.";
    state.orderDone = true; saveState(); checkArcadeBadge();
  } else {
    playTone("error");
    fb.className = "feedback-banner danger";
    fb.textContent = "❌ Urutan belum sesuai. Jangan balas dulu & amankan bukti sebelum terhapus.";
  }
}

function checkArcadeBadge() {
  if (state.swipeDone && state.orderDone) unlockBadge("champion");
}

/* ==================== KUIS TERKLASIFIKASI & SERTIFIKAT ==================== */
let activeQuizMode = "A";
let activeQuestions = [];
let qIndex = 0;
let qCorrectCount = 0;
let qAnswered = false;

function selectQuizMode(mode) {
  activeQuizMode = ["A", "B", "C", "ALL"].includes(mode) ? mode : "A";
  document.querySelectorAll("#quizModeBar .mode-chip").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.qmode === activeQuizMode);
  });
  initQuiz();
}

function initQuiz() {
  activeQuestions = activeQuizMode === "ALL"
    ? [...APP_DATA.quizzesByCategory.A, ...APP_DATA.quizzesByCategory.B, ...APP_DATA.quizzesByCategory.C]
    : [...APP_DATA.quizzesByCategory[activeQuizMode]];
  qIndex = 0; qCorrectCount = 0; qAnswered = false;
  renderQuizScoreStrip();
  renderQuizQuestion();
}

function renderQuizScoreStrip() {
  const strip = document.getElementById("quizScoreStrip");
  if (!strip) return;
  const labels = [
    { key: "A", title: "Kuis A" },
    { key: "B", title: "Kuis B" },
    { key: "C", title: "Kuis C" },
    { key: "ALL", title: "Evaluasi Akhir" }
  ];
  strip.innerHTML = labels.map(l => {
    const val = state.quizScores[l.key];
    return `
      <div class="qscore-box">
        <span>${l.title}</span>
        <strong style="color:${val !== null && val >= 70 ? "var(--success)" : "var(--primary)"}">${val !== null ? `${val}/100` : "-"}</strong>
      </div>
    `;
  }).join("");
}

function renderQuizQuestion() {
  const container = document.getElementById("quizContainer");
  const modeTitle = {
    A: "Kuis A: Media Sosial",
    B: "Kuis B: Kaji Kritis",
    C: "Kuis C: Cyberbullying",
    ALL: "Evaluasi Akhir Bab 8"
  }[activeQuizMode];

  if (qIndex >= activeQuestions.length) {
    const finalScore = Math.round((qCorrectCount / activeQuestions.length) * 100);
    state.quizScores[activeQuizMode] = finalScore;
    saveState();
    renderQuizScoreStrip();

    const passed = finalScore >= 70;
    if (passed && activeQuizMode === "ALL") unlockBadge("graduate");
    else if (passed) { launchConfetti(); addXP(40, `Lulus ${modeTitle}`); }

    container.innerHTML = `
      <h3>📊 Hasil ${modeTitle}</h3>
      <div class="safety-gauge">
        <div class="gauge-number">${finalScore} / 100</div>
        <div class="gauge-label">${passed ? "🎉 LULUS!" : "Coba Lagi untuk Skor ≥ 70"}</div>
      </div>
      <p class="muted">Benar ${qCorrectCount} dari ${activeQuestions.length} soal.</p>
      <div class="quick-actions">
        <button class="btn btn-primary" onclick="initQuiz()">🔄 Ulangi</button>
        ${activeQuizMode !== "ALL" ? `<button class="btn btn-success" onclick="selectQuizMode('ALL')">📝 Evaluasi Akhir</button>` : ""}
      </div>
    `;
    return;
  }

  const q = activeQuestions[qIndex];
  container.innerHTML = `
    <div class="card-head">
      <h3>📝 ${modeTitle} (${qIndex + 1}/${activeQuestions.length})</h3>
      <span class="hint">Benar: ${qCorrectCount}</span>
    </div>
    <p style="font-weight:700;font-size:1rem;margin-bottom:0.9rem">${q.q}</p>
    <div id="quizOptions">
      ${q.options.map((opt, idx) => `<button class="quiz-opt" onclick="selectQuizOption(${idx}, this)">${String.fromCharCode(65 + idx)}. ${opt}</button>`).join("")}
    </div>
    <div class="feedback-banner" id="quizFeedback" hidden></div>
    <button class="btn btn-primary" id="quizNextBtn" hidden onclick="nextQuizQuestion()">Lanjut ➡️</button>
  `;
}

function selectQuizOption(idx, btn) {
  if (qAnswered) return;
  qAnswered = true;
  const q = activeQuestions[qIndex];
  const allBtns = document.querySelectorAll(".quiz-opt");
  allBtns.forEach(b => b.disabled = true);

  const fb = document.getElementById("quizFeedback");
  fb.hidden = false;
  if (idx === q.answer) {
    playTone("success"); qCorrectCount++; btn.classList.add("correct");
    triggerAnim(btn, "anim-pop");
    fb.className = "feedback-banner success"; fb.textContent = `✅ Benar! ${q.explain}`;
  } else {
    playTone("error"); btn.classList.add("wrong");
    triggerAnim(btn, "anim-shake");
    allBtns[q.answer].classList.add("correct");
    fb.className = "feedback-banner danger"; fb.textContent = `❌ Kurang tepat. ${q.explain}`;
  }
  document.getElementById("quizNextBtn").hidden = false;
}

function nextQuizQuestion() {
  playTone("click"); qIndex++; qAnswered = false; renderQuizQuestion();
}

function generateCertificate() {
  const name = document.getElementById("studentName").value.trim() || state.student.name || "Siswa SMP";
  const absen = document.getElementById("studentAbsen").value.trim() || state.student.absen || "-";
  const cls = document.getElementById("studentClass").value.trim() || state.student.kelas || "Kelas VIII";
  const wrap = document.getElementById("certPreviewWrap");
  wrap.hidden = false;

  const canvas = document.getElementById("certCanvas");
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 900, 600);
  grad.addColorStop(0, "#f0fdfa");
  grad.addColorStop(1, "#fff7ed");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 900, 600);

  ctx.strokeStyle = "#0d9488";
  ctx.lineWidth = 14;
  ctx.strokeRect(24, 24, 852, 552);

  ctx.strokeStyle = "#f97316";
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, 816, 516);

  ctx.fillStyle = "#0f766e";
  ctx.textAlign = "center";
  ctx.font = "bold 19px sans-serif";
  ctx.fillText("INFORMATIKA KELAS VIII • BAB 8 DAMPAK SOSIAL INFORMATIKA", 450, 95);

  ctx.fillStyle = "#162433";
  ctx.font = "bold 40px Georgia, serif";
  ctx.fillText("SERTIFIKAT HASIL BELAJAR", 450, 150);

  ctx.fillStyle = "#4b5563";
  ctx.font = "18px sans-serif";
  ctx.fillText("Diberikan kepada:", 450, 200);

  ctx.fillStyle = "#0d9488";
  ctx.font = "bold 36px Georgia, serif";
  ctx.fillText(`${state.avatar} ${name}`, 450, 255);

  ctx.fillStyle = "#334155";
  ctx.font = "bold 19px sans-serif";
  ctx.fillText(`No. Absen: ${absen}   •   Kelas: ${cls}`, 450, 292);

  ctx.fillStyle = "#334155";
  ctx.font = "17px sans-serif";
  ctx.fillText("Telah mempelajari materi Bab 8: A. Media Sosial, B. Kaji Kritis Informasi, C. Cyberbullying", 450, 344);

  const fmt = k => state.quizScores[k] !== null ? `${state.quizScores[k]}` : "-";
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(90, 385, 720, 100);
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 2;
  ctx.strokeRect(90, 385, 720, 100);

  ctx.fillStyle = "#162433";
  ctx.font = "bold 16px sans-serif";
  ctx.fillText(`Total XP: ${state.xp} XP   •   Lencana: ${state.badges.length}/${APP_DATA.badges.length}`, 450, 420);
  ctx.fillStyle = "#0284c7";
  ctx.fillText(`Kuis A: ${fmt("A")}   |   Kuis B: ${fmt("B")}   |   Kuis C: ${fmt("C")}   |   Evaluasi Akhir: ${fmt("ALL")}`, 450, 458);

  const today = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  ctx.fillStyle = "#64748b";
  ctx.font = "15px sans-serif";
  ctx.fillText(`Diterbitkan pada ${today}`, 450, 538);

  playTone("badge");
}

function downloadCertificate() {
  const canvas = document.getElementById("certCanvas");
  const link = document.createElement("a");
  link.download = `Sertifikat-${state.student.name || "Siswa"}-Bab8.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

/* ==================== SISTEM ADMIN / GURU ==================== */
function getRoster() {
  try {
    return JSON.parse(localStorage.getItem(ADMIN_ROSTER_KEY) || "[]");
  } catch (e) { return []; }
}

function saveRoster(list) {
  try {
    localStorage.setItem(ADMIN_ROSTER_KEY, JSON.stringify(list));
  } catch (e) {}
}

let serverSyncTimer = null;

function getServerUrl() {
  return (adminConfig.serverUrl || (typeof SERVER_CONFIG !== "undefined" ? SERVER_CONFIG.defaultServerUrl : "") || "").trim();
}

function updateSyncPill(mode, text) {
  const pill = document.getElementById("syncStatusPill");
  if (!pill) return;
  pill.className = `sync-pill ${mode === "synced" ? "synced" : ""}`;
  pill.textContent = text;
}

async function postToServer(payload) {
  const url = getServerUrl();
  if (!url) return null;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  });
  return res.json();
}

function scheduleServerPush(entry) {
  const url = getServerUrl();
  if (!url) {
    updateSyncPill("local", "💾 Lokal");
    return;
  }
  updateSyncPill("pending", "⏳ Mengirim...");
  if (serverSyncTimer) clearTimeout(serverSyncTimer);
  serverSyncTimer = setTimeout(async () => {
    try {
      const data = await postToServer({ action: "upsert", student: entry });
      if (data && data.ok) updateSyncPill("synced", "☁️ Tersinkron");
      else updateSyncPill("local", "⚠️ Gagal Kirim");
    } catch (e) {
      updateSyncPill("local", "⚠️ Offline");
    }
  }, 1100);
}

async function fetchRosterFromServer(showNotice = false) {
  const url = getServerUrl();
  if (!url) {
    if (showNotice) showToast("Isi URL Server Pusat terlebih dahulu.");
    return;
  }
  try {
    const sep = url.includes("?") ? "&" : "?";
    const res = await fetch(`${url}${sep}action=list&t=${Date.now()}`);
    const data = await res.json();
    if (data && data.ok && Array.isArray(data.roster)) {
      saveRoster(data.roster);
      renderAdminPanel();
      updateSyncPill("synced", "☁️ Tersinkron");
      if (showNotice) showToast(`Berhasil menarik ${data.roster.length} data siswa dari server.`);
    }
  } catch (e) {
    if (showNotice) showToast("Gagal mengambil data dari server. Cek URL Web App.");
  }
}

async function fetchServerConfig(silent = true) {
  const url = getServerUrl();
  if (!url) return;
  try {
    const sep = url.includes("?") ? "&" : "?";
    const res = await fetch(`${url}${sep}action=getConfig&t=${Date.now()}`);
    const data = await res.json();
    if (data && data.ok && data.config) {
      adminConfig.announcement = data.config.announcement || "";
      adminConfig.locks = { ...adminConfig.locks, ...(data.config.locks || {}) };
      localStorage.setItem(ADMIN_CONFIG_KEY, JSON.stringify(adminConfig));
      applyAdminLocksAndNotice();
      renderMissionGrid();

      // Jika siswa sedang membuka tab yang baru dikunci oleh guru, arahkan ke Beranda
      const activePanel = document.querySelector(".tab-panel.active");
      if (activePanel) {
        const curTab = activePanel.id.replace("tab-", "");
        if (curTab !== "admin" && adminConfig.locks[curTab]) {
          switchTab("home");
          showToast("🔒 Modul ini baru saja dikunci oleh Guru.");
        }
      }
      if (!silent) showToast("Pengaturan guru tersinkron dari server.");
    }
  } catch (e) {}
}

async function saveConfigToServer() {
  const url = getServerUrl();
  if (!url) return;
  try {
    await postToServer({
      action: "saveConfig",
      config: { announcement: adminConfig.announcement, locks: adminConfig.locks }
    });
  } catch (e) {}
}

async function saveAndTestServerUrl() {
  const input = document.getElementById("adminServerUrl").value.trim();
  const statusEl = document.getElementById("adminServerStatus");
  adminConfig.serverUrl = input;
  localStorage.setItem(ADMIN_CONFIG_KEY, JSON.stringify(adminConfig));

  if (!input) {
    statusEl.textContent = "Mode Lokal";
    statusEl.className = "mission-badge";
    updateSyncPill("local", "💾 Lokal");
    showToast("URL Server dikosongkan (mode lokal).");
    return;
  }

  statusEl.textContent = "Menguji...";
  try {
    const sep = input.includes("?") ? "&" : "?";
    const res = await fetch(`${input}${sep}action=ping&t=${Date.now()}`);
    const data = await res.json();
    if (data && data.ok) {
      statusEl.textContent = "✓ Terhubung";
      statusEl.className = "mission-badge done";
      updateSyncPill("synced", "☁️ Tersinkron");
      playTone("success");
      showToast("Koneksi ke Server Pusat berhasil!");
      await saveConfigToServer();
      await fetchRosterFromServer(false);
    } else {
      throw new Error("Respon tidak valid");
    }
  } catch (e) {
    statusEl.textContent = "✗ Gagal Terhubung";
    statusEl.className = "mission-badge";
    playTone("error");
    showToast("Gagal terhubung. Pastikan Deploy Web App aksesnya 'Anyone' / 'Siapa saja'.");
  }
}

function copyStudentInviteLink() {
  const url = getServerUrl();
  if (!url) {
    showToast("Simpan & tes URL Server terlebih dahulu.");
    return;
  }
  const base = `${window.location.origin}${window.location.pathname}`;
  const full = `${base}?server=${encodeURIComponent(url)}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(full).then(() => showToast("Link kelas untuk siswa berhasil disalin!"));
  } else {
    prompt("Salin link kelas ini untuk dibagikan ke siswa:", full);
  }
}

function syncStudentToAdminRoster() {
  if (!state.student || !state.student.name) return;
  const roster = getRoster();
  const key = `${state.student.kelas}__${state.student.absen}__${state.student.name.toLowerCase()}`;
  const gameHi = typeof GAME2D !== "undefined"
    ? Math.max(GAME2D.highScores.A || 0, GAME2D.highScores.B || 0, GAME2D.highScores.C || 0, GAME2D.highScores.ALL || 0)
    : 0;

  const entry = {
    key,
    absen: state.student.absen,
    name: state.student.name,
    kelas: state.student.kelas,
    scoreA: state.quizScores.A,
    scoreB: state.quizScores.B,
    scoreC: state.quizScores.C,
    scoreAll: state.quizScores.ALL,
    gameBest: gameHi,
    xp: state.xp,
    badges: state.badges.length,
    updatedAt: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
  };

  const idx = roster.findIndex(r => r.key === key);
  if (idx >= 0) roster[idx] = entry;
  else roster.push(entry);
  saveRoster(roster);
  scheduleServerPush(entry);
}

function openAdminAccess() {
  closeSidebar();
  document.getElementById("adminPinError").hidden = true;
  document.getElementById("adminPinInput").value = "";
  document.getElementById("adminPinModal").hidden = false;
}

function openAdminFromGate() {
  openAdminAccess();
}

function closeAdminPinModal() {
  document.getElementById("adminPinModal").hidden = true;
}

function verifyAdminPin(e) {
  e.preventDefault();
  const val = document.getElementById("adminPinInput").value;
  if (val === adminConfig.pin) {
    document.getElementById("adminPinModal").hidden = true;
    document.getElementById("entryGateModal").hidden = true;
    switchTab("admin");
    renderAdminPanel();
    fetchRosterFromServer(false);
    playTone("success");
  } else {
    playTone("error");
    document.getElementById("adminPinError").hidden = false;
  }
}

function renderAdminPanel() {
  const roster = getRoster();
  const avgAll = roster.filter(r => r.scoreAll !== null);
  const avgVal = avgAll.length ? Math.round(avgAll.reduce((a, b) => a + b.scoreAll, 0) / avgAll.length) : 0;
  const passedCount = avgAll.filter(r => r.scoreAll >= 70).length;
  const avgXP = roster.length ? Math.round(roster.reduce((a, b) => a + (b.xp || 0), 0) / roster.length) : 0;

  document.getElementById("adminStatsGrid").innerHTML = `
    <div class="stat-mini"><span class="stat-num">${roster.length}</span><span class="stat-lbl">Siswa Terdata</span></div>
    <div class="stat-mini"><span class="stat-num">${avgVal}</span><span class="stat-lbl">Rata-Rata Akhir</span></div>
    <div class="stat-mini"><span class="stat-num">${passedCount}</span><span class="stat-lbl">Lulus (≥ 70)</span></div>
    <div class="stat-mini"><span class="stat-num">${avgXP}</span><span class="stat-lbl">Rata-Rata XP</span></div>
  `;

  const classes = [...new Set(roster.map(r => r.kelas).filter(Boolean))].sort();
  const sel = document.getElementById("adminClassFilter");
  const curVal = sel.value;
  sel.innerHTML = `<option value="">Semua Kelas</option>` + classes.map(c => `<option value="${c}">${c}</option>`).join("");
  sel.value = curVal;

  renderAdminTable();

  const modList = [
    { key: "sosmed", label: "Bagian A: Media Sosial" },
    { key: "hoax", label: "Bagian B: Kaji Kritis" },
    { key: "bullying", label: "Bagian C: Cyberbullying" },
    { key: "game2d", label: "4 Game 2D" },
    { key: "quiz", label: "Kuis & Sertifikat" }
  ];
  document.getElementById("adminModuleToggles").innerHTML = modList.map(m => {
    const locked = !!(adminConfig.locks && adminConfig.locks[m.key]);
    return `
      <div class="toggle-row">
        <span>${m.label}</span>
        <button class="btn btn-sm ${locked ? "btn-danger" : "btn-success"}" onclick="toggleModuleLock('${m.key}')">
          ${locked ? "🔒 Terkunci" : "🔓 Terbuka"}
        </button>
      </div>
    `;
  }).join("");

  document.getElementById("adminAnnouncementInput").value = adminConfig.announcement || "";
  const srvInput = document.getElementById("adminServerUrl");
  const srvStatus = document.getElementById("adminServerStatus");
  if (srvInput) srvInput.value = getServerUrl();
  if (srvStatus) {
    srvStatus.textContent = getServerUrl() ? "✓ URL Terpasang" : "Belum Terhubung";
    srvStatus.className = getServerUrl() ? "mission-badge done" : "mission-badge";
  }
}

function renderAdminTable() {
  const roster = getRoster();
  const q = (document.getElementById("adminSearch").value || "").toLowerCase();
  const cls = document.getElementById("adminClassFilter").value;

  const filtered = roster.filter(r => {
    const matchQ = !q || r.name.toLowerCase().includes(q) || String(r.absen).includes(q);
    const matchC = !cls || r.kelas === cls;
    return matchQ && matchC;
  });

  const body = document.getElementById("adminTableBody");
  if (filtered.length === 0) {
    body.innerHTML = `<tr><td colspan="10" style="text-align:center;color:var(--muted)">Belum ada data siswa yang sesuai.</td></tr>`;
    return;
  }

  const fmt = v => (v !== null && v !== undefined) ? v : "-";
  body.innerHTML = filtered.map(r => `
    <tr>
      <td>${r.absen}</td>
      <td><strong>${r.name}</strong></td>
      <td>${r.kelas}</td>
      <td>${fmt(r.scoreA)}</td>
      <td>${fmt(r.scoreB)}</td>
      <td>${fmt(r.scoreC)}</td>
      <td><strong>${fmt(r.scoreAll)}</strong></td>
      <td>${r.gameBest || 0}</td>
      <td>${r.xp || 0}</td>
      <td><button class="btn btn-danger-outline btn-sm" onclick="deleteRosterRow('${r.key}')">Hapus</button></td>
    </tr>
  `).join("");
}

async function deleteRosterRow(key) {
  const roster = getRoster().filter(r => r.key !== key);
  saveRoster(roster);
  renderAdminPanel();
  if (getServerUrl()) {
    try { await postToServer({ action: "delete", key }); } catch (e) {}
  }
  showToast("Data siswa dihapus dari rekap.");
}

async function clearAdminRoster() {
  if (confirm("Hapus seluruh rekap data siswa?")) {
    localStorage.removeItem(ADMIN_ROSTER_KEY);
    renderAdminPanel();
    if (getServerUrl()) {
      try { await postToServer({ action: "clear" }); } catch (e) {}
    }
    showToast("Semua rekap siswa telah dihapus.");
  }
}

function toggleModuleLock(key) {
  adminConfig.locks[key] = !adminConfig.locks[key];
  localStorage.setItem(ADMIN_CONFIG_KEY, JSON.stringify(adminConfig));
  applyAdminLocksAndNotice();
  renderAdminPanel();
  saveConfigToServer();
  playTone("click");
}

function saveAdminSettings() {
  adminConfig.announcement = document.getElementById("adminAnnouncementInput").value.trim();
  localStorage.setItem(ADMIN_CONFIG_KEY, JSON.stringify(adminConfig));
  applyAdminLocksAndNotice();
  saveConfigToServer();
  playTone("success");
  showToast("Pengumuman guru disimpan & disinkronkan.");
}

function changeAdminPin() {
  const np = document.getElementById("adminNewPin").value.trim();
  if (np.length < 4) {
    showToast("PIN minimal 4 karakter.");
    return;
  }
  adminConfig.pin = np;
  localStorage.setItem(ADMIN_CONFIG_KEY, JSON.stringify(adminConfig));
  document.getElementById("adminNewPin").value = "";
  playTone("success");
  showToast("PIN Admin berhasil diperbarui.");
}

function applyAdminLocksAndNotice() {
  ["sosmed", "hoax", "bullying", "game2d", "quiz"].forEach(k => {
    const navEl = document.getElementById(`nav-${k}`);
    if (navEl) navEl.classList.toggle("locked", !!(adminConfig.locks && adminConfig.locks[k]));
  });

  const box = document.getElementById("teacherNoticeBox");
  if (box) {
    if (adminConfig.announcement) {
      box.hidden = false;
      box.textContent = `📢 Pesan Guru: ${adminConfig.announcement}`;
    } else {
      box.hidden = true;
    }
  }
}

function exportAdminCSV() {
  const roster = getRoster();
  if (roster.length === 0) {
    showToast("Belum ada data siswa untuk diekspor.");
    return;
  }
  const headers = ["Absen", "Nama", "Kelas", "Kuis_A", "Kuis_B", "Kuis_C", "Evaluasi_Akhir", "Game_2D_Best", "XP", "Lencana", "Update"];
  const rows = roster.map(r => [
    r.absen, `"${r.name}"`, `"${r.kelas}"`,
    r.scoreA ?? "", r.scoreB ?? "", r.scoreC ?? "", r.scoreAll ?? "",
    r.gameBest ?? 0, r.xp ?? 0, r.badges ?? 0, r.updatedAt ?? ""
  ].join(","));
  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "Rekap-Nilai-Informatika-Bab8.csv";
  link.click();
}

/* ==================== BOOTSTRAP ==================== */
document.addEventListener("DOMContentLoaded", () => {
  loadState();

  if (state.dark) document.body.classList.add("dark");
  document.getElementById("themeIcon").textContent = state.dark ? "☀️" : "🌙";
  document.getElementById("themeLabel").textContent = state.dark ? "Terang" : "Gelap";
  document.getElementById("soundIcon").textContent = state.sound ? "🔊" : "🔇";
  document.getElementById("soundLabel").textContent = state.sound ? "Suara" : "Mati";

  document.querySelectorAll(".nav-item[data-tab]").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
    document.getElementById("sidebarBackdrop").classList.toggle("open");
  });

  document.getElementById("soundToggle").addEventListener("click", () => {
    state.sound = !state.sound; saveState();
    document.getElementById("soundIcon").textContent = state.sound ? "🔊" : "🔇";
    document.getElementById("soundLabel").textContent = state.sound ? "Suara" : "Mati";
    if (state.sound) playTone("click");
  });

  document.getElementById("themeToggle").addEventListener("click", () => {
    state.dark = !state.dark;
    document.body.classList.toggle("dark", state.dark);
    saveState();
    document.getElementById("themeIcon").textContent = state.dark ? "☀️" : "🌙";
    document.getElementById("themeLabel").textContent = state.dark ? "Terang" : "Gelap";
    drawViralNetwork();
  });

  document.getElementById("resetProgressBtn").addEventListener("click", () => {
    if (confirm("Reset progres XP, lencana, dan skor kuis milikmu?")) {
      localStorage.removeItem(STORAGE_KEY);
      location.reload();
    }
  });

  initAvatarPicker();
  initTimeline();
  initClassifier();
  initAlgoSim();
  initImpactSim();
  updateScreenTime();
  initCriticalSteps();
  initHoaxLab();
  initViralSim();
  initBullyingStudio();
  initFootprintLab();
  initArcade();
  initGame2D();
  selectQuizMode("A");
  syncStudentIdentityUI();
  updateHUD();
  updateSyncPill(getServerUrl() ? "synced" : "local", getServerUrl() ? "☁️ Tersambung" : "💾 Lokal");

  if (getServerUrl()) {
    fetchServerConfig(true);
    setInterval(() => {
      if (document.visibilityState === "visible") fetchServerConfig(true);
    }, 15000);
  }

  if (!state.student || !state.student.name) {
    openEntryGate(false);
  }
});

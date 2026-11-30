// =========================
// CONFIG
// =========================

const config = {
  name: "snow",
  handle: "snows.rest",
  role: "casual person on the internet",

  avatar: "cat.png",

  songs: [
    {
      title: "this one is for u <3",
      artist: "KETENSHI",
      src: "this one is for u.mp3",
      art: "this one is for u.jpg"
    },
    {
      title: "cry",
      artist: "cigarettes after sex",
      src: "cry.mp3",
      art: "cry.jpg"
    },
    {
      title: "deer in headlights",
      artist: "i wanna be a jack-o-lantern",
      src: "deer in headlights.mp3",
      art: "deer in headlights.jpg"
    },
    {
      title: "girl im around u",
      artist: "overtonight",
      src: "girl im around u.mp3",
      art: "girl im around u.jpg"
    },
    {
      title: "shotgun",
      artist: "overtonight",
      src: "shotgun..mp3",
      art: "shotgun..jpeg"
    },
    {
      title: "its like im not even here",
      artist: "mthu",
      src: "its like im not even here.mp3",
      art: "mthu.png"
    }
  ],

  bio: [
    "hiya, im snow ",
    "i lowkenuinely like gaming, piano, keyboards and sleeping ",
    "straight"
  ],

  projects: [
    {
      name: "snows.rest",
      description: "this website.",
      url: "https://snows.rest",
      tags: ["html", "css", "javaScript"]
    }
  ],

  socials: [
    {
      label: "Discord",
      handle: "@sleepysnow.mp3",
      url: "https://discord.com/users/1453556642296627355"
    },
    {
      label: "GitHub",
      handle: "@snowy-xyz",
      url: "https://github.com/snowy-xyz"
    }
  ]
};

const prefersReducedMotion =
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// small helper: escape text before putting it in innerHTML
function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// =========================
// SNOW + STARS BACKGROUND
// =========================

function initStars() {

  const canvas = document.getElementById("stars");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  let mouseX = 0;
  let mouseY = 0;
  let parallaxX = 0;
  let parallaxY = 0;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener("resize", resize);

  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  const flakes = [];
  const COUNT = prefersReducedMotion ? 50 : 130;

  for (let i = 0; i < COUNT; i++) {
    flakes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.8 + 0.4,
      speed: Math.random() * 0.35 + 0.1,
      sway: Math.random() * 0.6 + 0.2,
      phase: Math.random() * Math.PI * 2,
      twinkle: Math.random() * 0.02 + 0.008
    });
  }

  const shooters = [];
  let nextShooter = 240 + Math.random() * 400;

  function spawnShooter() {
    const fromLeft = Math.random() < 0.5;
    shooters.push({
      x: fromLeft ? Math.random() * canvas.width * 0.5 : canvas.width * (0.5 + Math.random() * 0.5),
      y: Math.random() * canvas.height * 0.35,
      vx: (fromLeft ? 1 : -1) * (6 + Math.random() * 3),
      vy: 2.5 + Math.random() * 2,
      life: 1
    });
  }

  function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    parallaxX += (mouseX - parallaxX) * 0.04;
    parallaxY += (mouseY - parallaxY) * 0.04;

    for (const f of flakes) {

      f.phase += f.twinkle;
      f.y += f.speed;

      const drift = Math.sin(f.phase * 2) * f.sway;

      if (f.y > canvas.height + 5) {
        f.y = -5;
        f.x = Math.random() * canvas.width;
      }

      const px = f.x + drift - parallaxX * f.radius * 8;
      const py = f.y - parallaxY * f.radius * 5;

      const alpha = 0.35 + (Math.sin(f.phase * 3) + 1) * 0.3;

      ctx.beginPath();
      ctx.fillStyle = `rgba(235, 242, 255, ${alpha})`;
      ctx.shadowColor = "rgba(200, 220, 255, 0.8)";
      ctx.shadowBlur = f.radius * 3;
      ctx.arc(px, py, f.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.shadowBlur = 0;

    if (!prefersReducedMotion) {
      nextShooter--;
      if (nextShooter <= 0) {
        spawnShooter();
        nextShooter = 400 + Math.random() * 700;
      }

      for (let i = shooters.length - 1; i >= 0; i--) {
        const s = shooters[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.012;

        if (s.life <= 0) {
          shooters.splice(i, 1);
          continue;
        }

        const tailX = s.x - s.vx * 9;
        const tailY = s.y - s.vy * 9;
        const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${s.life})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }
    }

    requestAnimationFrame(animate);

  }

  animate();

}

// =========================
// CURSOR GLOW + TRAIL
// =========================

function initCursorFx() {

  const dot = document.getElementById("cursor");
  if (!dot) return;
  if (window.matchMedia("(pointer: coarse)").matches) return;

  let lastTrail = 0;

  document.addEventListener("mousemove", (e) => {

    dot.style.opacity = "1";
    dot.style.transform =
      `translate(${e.clientX - 5}px, ${e.clientY - 5}px)`;

    if (prefersReducedMotion) return;

    const now = performance.now();
    if (now - lastTrail < 45) return;
    lastTrail = now;

    const t = document.createElement("div");
    t.className = "trail";
    t.style.left = e.clientX + "px";
    t.style.top = e.clientY + "px";
    document.body.appendChild(t);

    setTimeout(() => t.remove(), 700);

  });

  document.addEventListener("mouseleave", () => {
    dot.style.opacity = "0";
  });

}

// =========================
// ALBUM-ART THEMING
// =========================

const DEFAULT_ACCENT = [169, 199, 255];

function setAccent(rgb) {
  document.documentElement.style.setProperty(
    "--accent-rgb",
    rgb.join(", ")
  );
}

function accentFromImage(img) {

  try {

    const size = 24;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;

    const cx = c.getContext("2d", { willReadFrequently: true });
    cx.drawImage(img, 0, 0, size, size);

    const data = cx.getImageData(0, 0, size, size).data;

    let r = 0, g = 0, b = 0, total = 0;

    for (let i = 0; i < data.length; i += 4) {

      const pr = data[i], pg = data[i + 1], pb = data[i + 2];
      const max = Math.max(pr, pg, pb);
      const min = Math.min(pr, pg, pb);
      const sat = max === 0 ? 0 : (max - min) / max;

      if (max < 40 || min > 225) continue;

      const w = 0.2 + sat * 2;
      r += pr * w;
      g += pg * w;
      b += pb * w;
      total += w;

    }

    if (!total) return DEFAULT_ACCENT;

    r /= total;
    g /= total;
    b /= total;

    const peak = Math.max(r, g, b);
    const boost = peak < 170 ? 170 / peak : 1;

    return [
      Math.min(255, Math.round(r * boost)),
      Math.min(255, Math.round(g * boost)),
      Math.min(255, Math.round(b * boost))
    ];

  } catch (err) {
    // canvas is "tainted" when opened from file:// — fine once hosted
    return DEFAULT_ACCENT;
  }

}

function applySongTheme(song) {

  const bg = document.getElementById("bgArt");

  if (bg && song.art) {
    bg.style.backgroundImage = `url("${song.art}")`;
  }

  if (!song.art) {
    setAccent(DEFAULT_ACCENT);
    return;
  }

  const img = new Image();
  img.onload = () => setAccent(accentFromImage(img));
  img.onerror = () => setAccent(DEFAULT_ACCENT);
  img.src = song.art;

}

// =========================
// LOADING + INTRO
// =========================

function initLoading() {

  const loading = document.getElementById("loading");
  const header = document.getElementById("loadingHeader");
  const list = document.getElementById("loadingList");
  const intro = document.getElementById("intro");

  if (!loading || !header || !list || !intro) return;

  const lines = [
    "loading background",
    "loading music",
    "getting discord",
    "loading page",
    "loading images",
    "almost done"
  ];

  let index = 0;

  function nextLine() {

    if (index >= lines.length) {

      header.textContent = "finished!";

      setTimeout(() => {
        loading.classList.add("out");

        setTimeout(() => {
          loading.style.display = "none";
          intro.style.display = "flex";
        }, 500);

      }, 800);

      return;
    }

    const line = lines[index];

    header.textContent = line + "...";

    const item = document.createElement("div");
    item.textContent = "> " + line + "...";
    list.appendChild(item);

    setTimeout(() => {

      item.textContent = "> " + line + "... done";

      index++;

      nextLine();

    }, 350);

  }

  nextLine();

}

function initIntro() {

  const intro = document.getElementById("intro");
  const app = document.getElementById("app");
  const music = document.getElementById("bgMusic");
  const input = document.getElementById("cmdInput");

  if (!intro || !app) return;

  intro.addEventListener("click", () => {

    intro.classList.add("out");

    app.classList.add("visible");

    if (music) {
      music.volume = 0.4;
      music.play().catch(() => {});
    }

    // greet the visitor by running "home"
    terminal.run("home");

    // don't pop the on-screen keyboard open on phones
    if (input && !window.matchMedia("(pointer: coarse)").matches) {
      input.focus();
    }

  });

}

// =========================
// LANYARD (Discord status)
// Sends the heartbeat Lanyard needs and reconnects if dropped.
// =========================

let latestDiscordData = null;
const DISCORD_ID = "1453556642296627355";

function loadLanyard() {

  const ws = new WebSocket("wss://api.lanyard.rest/socket");
  let heartbeat = null;

  ws.onmessage = (event) => {

    const packet = JSON.parse(event.data);

    if (packet.op === 1) {

      const interval = (packet.d && packet.d.heartbeat_interval) || 30000;

      heartbeat = setInterval(() => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ op: 3 }));
        }
      }, interval);

      ws.send(JSON.stringify({
        op: 2,
        d: { subscribe_to_id: DISCORD_ID }
      }));

      return;
    }

    if (packet.op === 0) {
      latestDiscordData = packet.d;
      updateStatus(packet.d);
    }

  };

  ws.onerror = (e) => console.error("Lanyard error:", e);

  ws.onclose = () => {
    clearInterval(heartbeat);
    setTimeout(loadLanyard, 5000);
  };

}

// Updates every status line currently in the terminal
// (so an old "home" output stays live too).
function updateStatus(data) {

  const pretty = {
    online: "online",
    idle: "idle",
    dnd: "do not disturb",
    offline: "offline"
  };

  document.querySelectorAll(".discord-dot").forEach(dot => {
    dot.className = "dot discord-dot " + data.discord_status;
  });

  document.querySelectorAll(".discord-status").forEach(el => {
    el.textContent = pretty[data.discord_status] || data.discord_status;
  });

  const activities = data.activities || [];
  const activity = activities.find(a => a.type === 0);

  let text = "";

  if (activity) {
    text = `playing ${activity.name}`;
  } else if (data.listening_to_spotify && data.spotify) {
    text = `listening to ${data.spotify.song} — ${data.spotify.artist}`;
  }

  document.querySelectorAll(".discord-activity").forEach(el => {
    el.textContent = text;
  });

}

// =========================
// MUSIC PLAYER (no visible UI — the terminal controls it)
// =========================

let player = null;

function formatTime(seconds) {

  if (isNaN(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);

  const secondsLeft = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");

  return `${minutes}:${secondsLeft}`;

}

function initMusicPlayer() {

  const music = document.getElementById("bgMusic");
  const nowPlaying = document.getElementById("nowPlaying");

  if (!music) return;

  const songs = config.songs || [];
  let songIndex = 0;

  music.volume = 0.4;
  music.loop = false;

  function safePlay() {
    const p = music.play();
    if (p && p.catch) p.catch(() => {});
  }

  // title-bar readout:  ♪ cry ████░░░░░░ 1:12
  function updateNowPlaying() {

    if (!nowPlaying || !songs.length) return;

    const song = songs[songIndex];
    const pct = music.duration ? music.currentTime / music.duration : 0;
    const filled = Math.max(0, Math.min(10, Math.round(pct * 10)));
    const bar = "█".repeat(filled) + "░".repeat(10 - filled);
    const icon = music.paused ? "⏸" : "♪";

    nowPlaying.textContent =
      `${icon} ${song.title} ${bar} ${formatTime(music.currentTime)}`;

  }

  function loadSong(index, autoplay) {

    if (!songs.length) return;

    songIndex = (index + songs.length) % songs.length;

    const song = songs[songIndex];

    music.src = song.src;
    applySongTheme(song);
    updateNowPlaying();

    if (autoplay) safePlay();

  }

  music.addEventListener("ended", () => loadSong(songIndex + 1, true));
  music.addEventListener("play", updateNowPlaying);
  music.addEventListener("pause", updateNowPlaying);
  music.addEventListener("loadedmetadata", updateNowPlaying);
  music.addEventListener("timeupdate", updateNowPlaying);

  // click the title-bar readout to play / pause
  if (nowPlaying) {
    nowPlaying.addEventListener("click", () => {
      if (music.paused) safePlay(); else music.pause();
    });
  }

  player = {
    songs: songs,
    get index() { return songIndex; },
    get playing() { return !music.paused; },
    get volume() { return Math.round(music.volume * 100); },
    playIndex(i) { loadSong(i, true); },
    resume() { safePlay(); },
    pause() { music.pause(); },
    next() { loadSong(songIndex + 1, true); },
    prev() { loadSong(songIndex - 1, true); },
    setVolume(v) { music.volume = Math.max(0, Math.min(100, v)) / 100; }
  };

  loadSong(0, false);

}

// =========================
// WINDOW CONTROLS + SHUTDOWN / BSOD
// =========================

const winUI = (function () {

  const app = document.getElementById("app");
  const minBtn = document.getElementById("btnMin");
  const maxBtn = document.getElementById("btnMax");
  const closeBtn = document.getElementById("btnClose");
  const minBar = document.getElementById("minimizeBar");

  const shutdownEl = document.getElementById("shutdown");
  const shutdownText = document.getElementById("shutdownText");
  const shutdownHint = document.getElementById("shutdownHint");

  const bsodEl = document.getElementById("bsod");
  const bsodProgress = document.getElementById("bsodProgress");
  const bsodHint = document.getElementById("bsodHint");

  let busy = false;
  let reloadTimer = null;
  let progressTimer = null;

  function pauseAudio() {
    const music = document.getElementById("bgMusic");
    if (music && !music.paused) music.pause();
  }

  function minimize() {
    if (!app) return;
    app.classList.add("minimized");
    if (minBar) minBar.hidden = false;
  }

  function restore() {
    if (!app) return;
    app.classList.remove("minimized");
    if (minBar) minBar.hidden = true;
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) {
      if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
    } else {
      const el = document.documentElement;
      if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
    }
  }

  function reloadSoon(ms) {
    clearTimeout(reloadTimer);
    reloadTimer = setTimeout(() => location.reload(), ms);
  }

  function shutdown() {
    if (busy) return;
    busy = true;

    pauseAudio();

    if (shutdownEl) shutdownEl.classList.add("open");
    if (shutdownText) shutdownText.textContent = "Shutting down...";
    if (shutdownHint) shutdownHint.classList.remove("show");

    setTimeout(() => {
      if (!shutdownEl || !shutdownEl.classList.contains("open")) return;
      if (shutdownText) shutdownText.textContent = "It's now safe to turn off your computer.";
      if (shutdownHint) shutdownHint.classList.add("show");
    }, 2600);
  }

  function bsod() {
    if (busy) return;
    busy = true;

    pauseAudio();

    if (bsodEl) bsodEl.classList.add("open");
    if (bsodHint) bsodHint.textContent = "\u00a0";

    let pct = 0;
    clearInterval(progressTimer);

    progressTimer = setInterval(() => {
      pct = Math.min(100, pct + Math.ceil(Math.random() * 9));

      if (bsodProgress) bsodProgress.textContent = pct + "% complete";

      if (pct >= 100) {
        clearInterval(progressTimer);
        if (bsodHint) bsodHint.textContent = "click anywhere to restart";
      }
    }, 220);

    reloadSoon(10000);
  }

  if (minBtn) minBtn.addEventListener("click", minimize);
  if (maxBtn) maxBtn.addEventListener("click", toggleFullscreen);
  if (closeBtn) closeBtn.addEventListener("click", shutdown);
  if (minBar) minBar.addEventListener("click", restore);

  if (shutdownEl) {
    shutdownEl.addEventListener("click", () => {
      clearTimeout(reloadTimer);
      location.reload();
    });
  }

  if (bsodEl) {
    bsodEl.addEventListener("click", () => {
      clearTimeout(reloadTimer);
      clearInterval(progressTimer);
      location.reload();
    });
  }

  document.addEventListener("fullscreenchange", () => {
    if (!maxBtn) return;
    const on = !!document.fullscreenElement;
    maxBtn.title = on ? "restore window" : "fullscreen";
    maxBtn.setAttribute("aria-label", on ? "restore window" : "toggle fullscreen");
  });

  return { minimize, restore, toggleFullscreen, shutdown, bsod };

})();

// =========================
// START MENU
// =========================

function initStartMenu() {

  const btn = document.getElementById("startBtn");
  const menu = document.getElementById("startMenu");
  if (!btn || !menu) return;

  function focusInput() {
    const input = document.getElementById("cmdInput");
    if (input && !window.matchMedia("(pointer: coarse)").matches) {
      input.focus();
    }
  }

  function open() {
    menu.classList.add("open");
    btn.setAttribute("aria-expanded", "true");
  }

  function close() {
    menu.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  }

  function toggle() {
    if (menu.classList.contains("open")) close();
    else open();
  }

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggle();
  });

  menu.addEventListener("click", (e) => {

    const action = e.target.closest("[data-action]");

    if (action) {
      const name = action.dataset.action;
      if (name === "fullscreen") winUI.toggleFullscreen();
      if (name === "shutdown") winUI.shutdown();
      close();
      return;
    }

    const cmd = e.target.closest("[data-cmd]");

    if (cmd) {
      terminal.run(cmd.dataset.cmd);
      close();
      focusInput();
    }

  });

  document.addEventListener("click", (e) => {
    if (!menu.classList.contains("open")) return;
    if (e.target.closest("#startMenu, #startBtn")) return;
    close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
    if (e.key === "Meta" || e.key === "OS") {
      e.preventDefault();
      toggle();
    }
  });

}

// =========================
// TERMINAL
// =========================

const terminal = (function () {

  const output = document.getElementById("output");
  const input = document.getElementById("cmdInput");
  const promptEl = document.getElementById("prompt");
  const box = document.getElementById("terminal");

  const BASE = "C:\\Users\\snow";

  const FS = {
    home: { path: BASE },
    projects: { path: BASE + "\\projects" },
    music: { path: BASE + "\\music" }
  };

  let cwd = "home";
  let history = [];
  let historyPos = 0;

  const COMMANDS = [
    "help", "home", "about", "projects", "socials", "music",
    "dir", "cd", "type", "play", "pause", "next", "prev",
    "volume", "cls", "clear", "bsod", "ls"
  ];

  const SECTIONS = ["home", "about", "projects", "socials", "music"];

  function promptHTML(p) {

    const suffix = p.indexOf(BASE) === 0 ? p.slice(BASE.length) : p;

    return `<span class="p-user">${esc(BASE)}</span><span class="p-path">${esc(suffix)}</span><span class="p-caret">&gt;</span> `;
  }

  function setPrompt() {
    if (promptEl) promptEl.innerHTML = promptHTML(FS[cwd].path);
  }

  function scrollDown() {
    output.scrollTop = output.scrollHeight;
  }

  // print a list of HTML lines, each fading in a touch after the last
  function print(lines) {

    lines.forEach((html, i) => {

      const div = document.createElement("div");
      div.className = "line";
      div.innerHTML = html === "" ? "&nbsp;" : html;

      if (!prefersReducedMotion) {
        div.style.animationDelay = (i * 35) + "ms";
      }

      output.appendChild(div);

    });

    scrollDown();

  }

  // ---------- virtual filesystem ----------

  function dirFiles(key) {

    if (key === "music") {
      return (config.songs || []).map((s, i) => ({
        type: "file",
        name: String(s.src).split(/[\\/]/).pop(),
        size: 2100000 + i * 187000
      }));
    }

    if (key === "projects") {
      return config.projects.map((p, i) => ({
        type: "file",
        name: p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".url",
        size: 1024 + i * 64
      }));
    }

    return [
      { type: "dir", name: "music" },
      { type: "dir", name: "projects" },
      { type: "file", name: "about.txt", size: 1204 },
      { type: "file", name: "help.txt", size: 862 },
      { type: "file", name: "socials.lnk", size: 312 },
      { type: "file", name: "cat.png", size: 48213 }
    ];
  }

  function stamp() {

    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");

    let h = d.getHours();
    const ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;

    return `${pad(d.getMonth() + 1)}/${pad(d.getDate())}/${d.getFullYear()}  ${pad(h)}:${pad(d.getMinutes())} ${ap}`;
  }

  function doDir() {

    const files = dirFiles(cwd);
    const dirs = files.filter(f => f.type === "dir");
    const plain = files.filter(f => f.type === "file");
    const bytes = plain.reduce((sum, f) => sum + f.size, 0);
    const t = stamp();

    print([
      `<span class="muted"> Volume in drive C has no label.</span>`,
      `<span class="muted"> Volume Serial Number is 5N0W-1CE0</span>`,
      "",
      `<span class="muted"> Directory of ${esc(FS[cwd].path)}</span>`,
      "",
      `${t}    &lt;DIR&gt;          <span class="accent">.</span>`,
      `${t}    &lt;DIR&gt;          <span class="accent">..</span>`,
      ...dirs.map(d => `${t}    &lt;DIR&gt;          <span class="accent">${esc(d.name)}</span>`),
      ...plain.map(f => `${t}    <span class="muted">${String(f.size.toLocaleString("en-US")).padStart(14, " ")}</span> ${esc(f.name)}`),
      "",
      `${String(plain.length).padStart(14, " ")} File(s) <span class="muted">${String(bytes.toLocaleString("en-US")).padStart(14, " ")} bytes</span>`,
      `${String(dirs.length + 2).padStart(14, " ")} Dir(s)  <span class="muted">${"42,467,328".padStart(14, " ")} bytes free</span>`
    ]);

  }

  function doCd(arg) {

    const raw = (arg || "").trim().toLowerCase();

    if (!raw || raw === "~" || raw === "\\" || raw === "/" || raw === "..") {
      cwd = "home";
      return;
    }

    if (raw === "music" || raw === "projects") {
      cwd = raw;
      return;
    }

    if (raw === "about.txt" || raw === "help.txt" || raw === "socials.lnk" || raw === "cat.png") {
      print([`<span class="err">The directory name is invalid.</span>`]);
      return;
    }

    print([`<span class="err">The system cannot find the path specified.</span>`]);
  }

  function doType(arg) {

    const name = (arg || "").toLowerCase();

    if (!name) {
      print([`<span class="err">The syntax of the command is incorrect.</span>`]);
      return;
    }

    const file = dirFiles(cwd).find(f => f.type === "file" && f.name.toLowerCase() === name);

    if (!file) {
      print([`<span class="err">The system cannot find the file specified.</span>`]);
      return;
    }

    if (name === "about.txt") { doAbout(); return; }
    if (name === "help.txt") { doHelp(); return; }
    if (name === "socials.lnk") { doSocials(); return; }

    if (name === "cat.png") {
      print([`<span class="muted">binary file — meow.</span>`]);
      return;
    }

    if (/\.mp3$/i.test(name)) {
      print([`<span class="muted">can't open ${esc(file.name)} from here — use</span> <span class="accent">play &lt;n&gt;</span>`]);
      return;
    }

    print([`<span class="muted">cannot open ${esc(file.name)} from the terminal</span>`]);
  }

  // ---------- section outputs ----------

  function doHome() {

    cwd = "home";

    print([
      `<div class="home-head">
         <img class="avatar" src="${esc(config.avatar)}" alt="">
         <div>
           <span class="big">${esc(config.name)}</span>
           <span class="muted">${esc(config.handle)} · ${esc(config.role)}</span>
         </div>
       </div>`,
      `<span class="dot discord-dot offline"></

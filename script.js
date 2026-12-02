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
      title: "Need 2",
      artist: "Pinegrove",
      src: "Pinegrove Need 2 official lyric video.m4a",
      art: "need2.jpg"
    },
    {
      title: "strangers",
      artist: "i wanna be a jack-o-lantern",
      src: "strangers i wanna be a jack o lantern remix.mp4",
      art: "strangers.png"
    },
    {
      title: "hold me in your arms",
      artist: "Blood Nose",
      src: "Blood Nose hold me in your arms.mp4",
      art: "holdmeinyourarms.jpg"
    },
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
      handle: "@v98x",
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
// SONG THEME
// =========================

function applySongTheme(song) {

  const bg = document.getElementById("bgArt");

  if (bg) {
    bg.style.backgroundImage = song.art ? `url("${song.art}")` : "";
  }

}

// =========================
// LOADING + INTRO
// =========================

function fmtBytes(bytes) {

  if (bytes == null || isNaN(bytes)) return "-";
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";

  return (bytes / 1048576).toFixed(2) + " MB";

}

// real size + real duration for one file
async function probeAsset(asset) {

  const abs = new URL(asset.url, location.href).href;
  const entry = performance.getEntriesByName(abs, "resource").pop();

  // already fetched by the browser — use its real numbers
  if (entry && entry.decodedBodySize) {

    const status = entry.responseStatus || 200;

    return {
      ok: status < 400,
      status,
      ms: Math.max(1, Math.round(entry.responseEnd - entry.startTime)),
      size: entry.decodedBodySize
    };

  }

  const t0 = performance.now();

  try {

    // media: just ask how big it is, don't download it
    if (asset.kind === "media") {

      const res = await fetch(asset.url, { method: "HEAD", cache: "no-store" });

      return {
        ok: res.ok,
        status: res.status,
        ms: Math.round(performance.now() - t0),
        size: Number(res.headers.get("content-length")) || 0
      };

    }

    const res = await fetch(asset.url, { cache: "force-cache" });
    const blob = await res.blob();

    return {
      ok: res.ok,
      status: res.status,
      ms: Math.max(1, Math.round(performance.now() - t0)),
      size: blob.size
    };

  } catch (err) {

    return { ok: false, status: 0, ms: Math.round(performance.now() - t0), size: 0 };

  }

}

async function initLoading() {

  const loading = document.getElementById("loading");
  const list = document.getElementById("loadingList");
  const status = document.getElementById("loadingStatus");
  const intro = document.getElementById("intro");

  if (!loading || !list || !status || !intro) return;

  const startedAt = performance.now();

  const assets = [];
  const seen = new Set();

  function add(label, url, kind) {

    if (!url || seen.has(url)) return;

    seen.add(url);
    assets.push({ label, url, kind });

  }

  add("style.css", "style.css", "css");
  add("script.js", "script.js", "js");
  add("oneko.js", "oneko.js", "js");
  add(config.avatar, config.avatar, "img");

  (config.songs || []).forEach(song => add(song.art, song.art, "img"));

  const firstSong = (config.songs || [])[0];
  if (firstSong) add(firstSong.src, firstSong.src, "media");

  const rows = assets.map(asset => {

    const row = document.createElement("div");

    row.className = "load-row";
    row.innerHTML =
      '<span class="lr-time">...</span>' +
      '<span class="lr-name"></span>' +
      '<span class="lr-size"></span>' +
      '<span class="lr-ok"></span>';

    row.querySelector(".lr-name").textContent = asset.label;
    list.appendChild(row);

    return row;

  });

  let okCount = 0;
  let skipped = 0;
  let totalBytes = 0;

  await Promise.all(assets.map(async (asset, i) => {

    const result = await probeAsset(asset);
    const row = rows[i];

    row.classList.add(result.ok ? "ok" : "miss");

    row.querySelector(".lr-time").textContent = result.ms + " ms";
    row.querySelector(".lr-size").textContent = result.ok ? fmtBytes(result.size) : "-";
    row.querySelector(".lr-ok").textContent = result.ok ? "ok" : (result.status || "err");

    if (result.ok) {
      okCount++;
      totalBytes += result.size;
    } else {
      skipped++;
    }

    status.textContent =
      `[ ${okCount}/${assets.length} ] ${asset.label}` + (result.ok ? "" : "  (skipped)");

  }));

  const elapsed = Math.round(performance.now() - startedAt);

  status.textContent =
    `${okCount} file${okCount === 1 ? "" : "s"} loaded · ${fmtBytes(totalBytes)} · ${elapsed} ms` +
    (skipped ? ` · ${skipped} skipped` : "");

  // keep it on screen long enough to read
  const wait = Math.max(0, 650 - (performance.now() - startedAt));
  if (wait) await new Promise(resolve => setTimeout(resolve, wait));

  loading.classList.add("out");

  setTimeout(() => {
    loading.style.display = "none";
    intro.style.display = "flex";
  }, 500);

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

    playCrtOn();
    wallpaper.start();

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

// CRT power-on: black screen → bright line → full white → reveal
function playCrtOn() {

  const el = document.getElementById("crtOn");
  if (!el || prefersReducedMotion) return;

  el.classList.add("play");

  el.addEventListener("animationend", function done() {
    el.classList.remove("play");
    el.style.display = "none";
  }, { once: true });

}

// =========================
// MUSIC-REACTIVE WALLPAPER
// feeds --beat (0..1) to the CSS from the actual song
// =========================

const wallpaper = (function () {

  const root = document.documentElement;

  let ctx = null;
  let analyser = null;
  let bins = null;
  let beat = 0;
  let started = false;
  let raf = null;

  function start() {

    if (started) return;
    started = true;

    if (prefersReducedMotion) return;

    const music = document.getElementById("bgMusic");
    const AC = window.AudioContext || window.webkitAudioContext;

    if (!music || !AC) return;

    try {

      ctx = new AC();

      // routing the element through the graph keeps it audible
      const source = ctx.createMediaElementSource(music);

      analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.78;

      bins = new Uint8Array(analyser.frequencyBinCount);

      source.connect(analyser);
      analyser.connect(ctx.destination);

    } catch (err) {
      ctx = null;
      analyser = null;
      return;
    }

    if (ctx.state === "suspended") ctx.resume().catch(() => {});

    raf = requestAnimationFrame(tick);

  }

  function tick() {

    if (!analyser) return;

    analyser.getByteFrequencyData(bins);

    // average the low end — that's the part you feel
    const n = Math.min(12, bins.length);
    let sum = 0;
    for (let i = 1; i < n; i++) sum += bins[i];

    const raw = sum / (n - 1) / 255;
    const target = Math.min(1, Math.pow(raw, 1.35) * 1.2);

    // jump up fast, fall down slow
    beat += (target - beat) * (target > beat ? 0.5 : 0.1);

    root.style.setProperty("--beat", beat.toFixed(3));

    raf = requestAnimationFrame(tick);

  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    beat = 0;
    root.style.setProperty("--beat", "0");
  }

  return { start, stop };

})();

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
// GUESTBOOK
// =========================

const GUESTBOOK_CONFIG = {
  url: "https://vvaapeynczaiewfyfrpi.supabase.co",
  key: "sb_publishable_ICarm1HmJ_v0z2glIbtvOw_fB9jtdcA",
  table: "guestbook"
};

const guestbook = (function () {

  const cfg = GUESTBOOK_CONFIG;

  let panel = null;
  let listEl = null;
  let form = null;
  let nameEl = null;
  let msgEl = null;
  let trapEl = null;
  let statusEl = null;
  let sendEl = null;
  let busy = false;
  let loaded = false;

  function api(path, options) {

    options = options || {};

    return fetch(cfg.url + "/rest/v1/" + path, {
      method: options.method || "GET",
      headers: Object.assign(
        {
          apikey: cfg.key,
          "Content-Type": "application/json"
        },
        options.headers || {}
      ),
      body: options.body
    });

  }

  function fmtDate(iso) {

    const d = new Date(iso);

    if (isNaN(d.getTime())) return "";

    const p = n => String(n).padStart(2, "0");

    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;

  }

  function entryEl(row) {

    const wrap = document.createElement("div");
    wrap.className = "gb-entry";

    const meta = document.createElement("div");
    meta.className = "gb-meta";

    const name = document.createElement("span");
    name.className = "gb-name";
    name.textContent = row.name;

    const date = document.createElement("span");
    date.className = "gb-date";
    date.textContent = fmtDate(row.created_at);

    const text = document.createElement("div");
    text.className = "gb-text";
    text.textContent = row.message;

    meta.appendChild(name);
    meta.appendChild(date);
    wrap.appendChild(meta);
    wrap.appendChild(text);

    return wrap;

  }

  function render(rows) {

    listEl.textContent = "";

    if (!rows.length) {
      const empty = document.createElement("div");
      empty.className = "gb-empty";
      empty.textContent = "no messages yet — be the first";
      listEl.appendChild(empty);
      return;
    }

    rows.forEach(row => listEl.appendChild(entryEl(row)));

  }

  async function load() {

    listEl.textContent = "";

    const waiting = document.createElement("div");
    waiting.className = "gb-empty";
    waiting.textContent = "loading...";
    listEl.appendChild(waiting);

    try {

      const res = await api(
        `${cfg.table}?select=name,message,created_at&approved=eq.true&order=created_at.desc&limit=100`
      );

      if (!res.ok) throw new Error("http " + res.status);

      render(await res.json());
      loaded = true;

    } catch (err) {

      listEl.textContent = "";

      const failed = document.createElement("div");
      failed.className = "gb-empty";
      failed.textContent = "couldn't load messages right now";
      listEl.appendChild(failed);

    }

  }

  async function submit(e) {

    e.preventDefault();

    if (busy) return;

    const name = nameEl.value.trim();
    const message = msgEl.value.trim();

    // honeypot: real people never see this field
    if (trapEl && trapEl.value) return;

    if (!name || !message) {
      statusEl.textContent = "name and message, please";
      return;
    }

    busy = true;
    sendEl.disabled = true;
    statusEl.textContent = "sending...";

    try {

      const res = await api(cfg.table, {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ name, message, approved: false })
      });

      if (!res.ok) throw new Error("http " + res.status);

      form.reset();
      statusEl.textContent = "sent — it shows up once i approve it";

    } catch (err) {

      statusEl.textContent = "couldn't send — try again in a bit";

    } finally {

      busy = false;
      sendEl.disabled = false;

    }

  }

  function open(focusForm) {

    if (!panel) return;

    panel.classList.add("open");

    if (!loaded) load();

    statusEl.textContent = "messages appear after approval";

    if (focusForm && nameEl) {
      setTimeout(() => nameEl.focus(), 60);
    }

  }

  function close() {

    if (!panel) return;

    panel.classList.remove("open");

    const input = document.getElementById("cmdInput");

    if (input && !window.matchMedia("(pointer: coarse)").matches) {
      input.focus();
    }

  }

  function init() {

    panel = document.getElementById("guestbook");
    listEl = document.getElementById("gbList");
    form = document.getElementById("gbForm");
    nameEl = document.getElementById("gbName");
    msgEl = document.getElementById("gbMsg");
    trapEl = document.getElementById("gbTrap");
    statusEl = document.getElementById("gbStatus");
    sendEl = document.getElementById("gbSend");

    if (!panel || !listEl || !form || !nameEl || !msgEl || !statusEl) return;

    form.addEventListener("submit", submit);

    const closeBtn = document.getElementById("gbClose");
    if (closeBtn) closeBtn.addEventListener("click", close);

    panel.addEventListener("click", e => {
      if (e.target === panel) close();
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && panel.classList.contains("open")) close();
    });

  }

  return { init, open, close };

})();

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
// BLOCK CURSOR
// a real blinking terminal caret that follows the text
// =========================

function initCaretBlock() {

  const input = document.getElementById("cmdInput");
  const block = document.getElementById("caretBlock");
  if (!input || !block) return;

  // phones/tablets keep the normal caret
  if (window.matchMedia("(pointer: coarse)").matches) return;

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  let typeTimer = null;

  function measure(text) {
    const cs = getComputedStyle(input);
    ctx.font = cs.font || `${cs.fontSize} ${cs.fontFamily}`;
    return ctx.measureText(text).width;
  }

  function place() {

    block.classList.toggle("on", document.activeElement === input);

    const pos = input.selectionStart == null
      ? input.value.length
      : input.selectionStart;

    const cs = getComputedStyle(input);
    const pad = parseFloat(cs.paddingLeft) || 0;

    const x = pad + measure(input.value.slice(0, pos)) - input.scrollLeft;

    block.style.left = x + "px";
    block.style.width = Math.max(4, Math.round(measure("M"))) + "px";

  }

  function show() {
    block.classList.add("on");
    place();
  }

  function hide() {
    block.classList.remove("on");
  }

  function typing() {

    block.classList.add("typing");
    place();

    clearTimeout(typeTimer);
    typeTimer = setTimeout(() => {
      block.classList.remove("typing");
    }, 450);

  }

  input.addEventListener("focus", show);
  input.addEventListener("blur", hide);
  input.addEventListener("click", place);
  input.addEventListener("input", typing);
  input.addEventListener("keydown", typing);
  input.addEventListener("keyup", place);
  input.addEventListener("scroll", place);

  document.addEventListener("selectionchange", () => {
    if (document.activeElement === input) place();
  });

  window.addEventListener("resize", () => {
    if (document.activeElement === input) place();
  });

  document.body.classList.add("block-caret");

  if (document.activeElement === input) show();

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
    "guestbook", "guest", "sign",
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

    if (/\.(mp3|m4a|mp4|wav|ogg)$/i.test(name)) {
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
      `<span class="dot discord-dot offline"></span><span class="discord-status">offline</span> <span class="muted discord-activity"></span>`,
      "",
      `<span class="muted">type</span> <span class="accent">help</span> <span class="muted">to see everything you can do · windows key opens start</span>`
    ]);

    if (latestDiscordData) updateStatus(latestDiscordData);

  }

  function doAbout() {

    cwd = "home";

    print([
      `<span class="heading"># about</span>`,
      ...config.bio.map(line => `<span class="muted">&gt;</span> ${esc(line.trim())}`)
    ]);

  }

  function doProjects() {

    cwd = "projects";

    const lines = [`<span class="heading"># projects</span>`];

    config.projects.forEach((p, i) => {

      lines.push(
        `<span class="muted">[${i + 1}]</span> <a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.name)}</a> <span class="muted">— ${esc(p.description)}</span>`
      );

      lines.push(
        `    <span class="muted">${p.tags.map(esc).join("  ")}</span>`
      );

    });

    print(lines);

  }

  function doSocials() {

    cwd = "home";

    const width = Math.max(...config.socials.map(s => s.label.length)) + 2;

    print([
      `<span class="heading"># socials</span>`,
      ...config.socials.map(s =>
        `${esc(s.label.padEnd(width))}<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.handle)}</a>`
      )
    ]);

  }

  function doMusic() {

    cwd = "music";

    if (!player) {
      print([`<span class="err">player not ready yet</span>`]);
      return;
    }

    const current = player.songs[player.index];

    const lines = [`<span class="heading"># music</span>`];

    if (current.art) {
      lines.push(`<img class="music-art-line" src="${esc(current.art)}" alt="">`);
    }

    player.songs.forEach((s, i) => {

      const here = i === player.index;
      const marker = here ? (player.playing ? "▶" : "⏸") : " ";
      const artist = s.artist ? ` <span class="muted">— ${esc(s.artist)}</span>` : "";
      const text = `${marker} ${String(i + 1).padStart(2, " ")}. ${esc(s.title)}${artist}`;

      lines.push(here ? `<span class="now-row">${text}</span>` : text);

    });

    lines.push("");
    lines.push(
      `<span class="muted">play [n] · pause · next · prev · volume &lt;0-100&gt; · dir shows the files   (volume: ${player.volume})</span>`
    );

    print(lines);

  }

  function doHelp() {

    cwd = "home";

    const rows = [
      ["home", "who i am"],
      ["about", "a bit about me"],
      ["projects", "things i've made"],
      ["socials", "where to find me"],
      ["music", "playlist + player"],
      ["guestbook", "read + sign the guestbook"],
      ["sign", "jump straight to the message box"],
      ["dir", "list files here (ls works too)"],
      ["cd <folder>", "music / projects / .."],
      ["type <file>", "open about.txt, help.txt, socials.lnk"],
      ["play [n]", "play / resume (or song number n)"],
      ["pause", "pause the music"],
      ["next / prev", "skip songs"],
      ["volume <0-100>", "set the volume"],
      ["cls", "clear the screen"],
      ["bsod", "do not run this"]
    ];

    print([
      `<span class="heading"># commands</span>`,
      ...rows.map(([cmd, desc]) =>
        `<span class="accent">${esc(cmd.padEnd(18))}</span><span class="muted">${esc(desc)}</span>`
      ),
      "",
      `<span class="muted">tip: windows key opens start · tab autocompletes · ↑ ↓ brings back old commands</span>`
    ]);

  }

  // ---------- music commands ----------

  function musicNow(prefix) {
    const s = player.songs[player.index];
    const artist = s.artist ? ` <span class="muted">— ${esc(s.artist)}</span>` : "";
    return `<span class="now-row">${prefix} ${esc(s.title)}</span>${artist}`;
  }

  function needPlayer() {
    if (player) return true;
    print([`<span class="err">player not ready yet</span>`]);
    return false;
  }

  function doPlay(arg) {

    if (!needPlayer()) return;

    if (arg) {

      const n = parseInt(arg, 10);

      if (isNaN(n) || n < 1 || n > player.songs.length) {
        print([`<span class="err">no song ${esc(arg)}</span> <span class="muted">— pick 1-${player.songs.length}, or type music</span>`]);
        return;
      }

      player.playIndex(n - 1);

    } else {
      player.resume();
    }

    print([musicNow("▶ now playing:")]);

  }

  function doPause() {
    if (!needPlayer()) return;
    player.pause();
    print([`<span class="muted">⏸ paused</span>`]);
  }

  function doSkip(dir) {
    if (!needPlayer()) return;
    if (dir > 0) player.next(); else player.prev();
    print([musicNow("▶ now playing:")]);
  }

  function doVolume(arg) {

    if (!needPlayer()) return;

    if (arg === undefined || arg === "") {
      print([`<span class="muted">volume is ${player.volume}</span>`]);
      return;
    }

    const v = parseInt(arg, 10);

    if (isNaN(v) || v < 0 || v > 100) {
      print([`<span class="err">volume must be 0-100</span>`]);
      return;
    }

    player.setVolume(v);
    print([`<span class="muted">volume set to ${v}</span>`]);

  }

  // ---------- running a command ----------

  function echo(raw) {
    const div = document.createElement("div");
    div.className = "line";
    div.innerHTML = promptHTML(FS[cwd].path) + esc(raw);
    output.appendChild(div);
  }

  function run(raw) {

    const text = raw.trim();

    echo(text);

    if (!text) {
      setPrompt();
      scrollDown();
      return;
    }

    // keep history (skip consecutive duplicates)
    if (history[history.length - 1] !== text) history.push(text);
    historyPos = history.length;

    const parts = text.toLowerCase().split(/\s+/);
    const cmd = parts[0];
    const arg = parts[1];

    switch (cmd) {

      case "home":     doHome(); break;
      case "about":    doAbout(); break;
      case "projects": doProjects(); break;
      case "socials":  doSocials(); break;
      case "music":    doMusic(); break;
      case "guestbook":
      case "guest":    guestbook.open(); break;
      case "sign":     guestbook.open(true); break;
      case "help":     doHelp(); break;

      case "dir":
      case "ls":       doDir(); break;
      case "cd":       doCd(arg); break;
      case "type":     doType(arg); break;

      case "play":     doPlay(arg); break;
      case "pause":    doPause(); break;
      case "next":     doSkip(1); break;
      case "prev":
      case "back":     doSkip(-1); break;
      case "volume":
      case "vol":      doVolume(arg); break;

      case "cls":
      case "clear":
        output.innerHTML = "";
        break;

      case "bsod":
        winUI.bsod();
        break;

      default:
        print([
          `<span class="err">'${esc(parts[0])}' is not recognized as an internal or external command.</span> <span class="muted">— type</span> <span class="accent">help</span>`
        ]);

    }

    setPrompt();
    scrollDown();

  }

  // ---------- tab completion ----------

  function autocomplete() {

    const value = input.value.toLowerCase();
    if (!value || value.includes(" ")) return;

    const matches = COMMANDS.filter(c => c.startsWith(value));

    if (matches.length === 1) {
      input.value = matches[0] + " ";
    } else if (matches.length > 1) {

      // fill in the longest shared start, and list the options
      let common = matches[0];
      for (const m of matches) {
        while (!m.startsWith(common)) common = common.slice(0, -1);
      }
      input.value = common;

      echo(input.value);
      print([matches.map(m => `<span class="accent">${m}</span>`).join("   ")]);

    }

  }

  // ---------- events ----------

  input.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {
      const value = input.value;
      input.value = "";
      run(value);
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyPos > 0) {
        historyPos--;
        input.value = history[historyPos];
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyPos < history.length - 1) {
        historyPos++;
        input.value = history[historyPos];
      } else {
        historyPos = history.length;
        input.value = "";
      }
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      autocomplete();
      return;
    }

    // ctrl+l clears, like a real terminal
    if (e.key.toLowerCase() === "l" && e.ctrlKey) {
      e.preventDefault();
      output.innerHTML = "";
    }

  });

  // clicking anywhere in the window focuses the input
  // (unless you're selecting text or clicking a link)
  box.addEventListener("click", (e) => {

    if (e.target.closest("a, button")) return;
    if (window.getSelection().toString()) return;

    input.focus();

  });

  // quick-tap command buttons
  document.querySelectorAll(".chip").forEach(chip => {

    chip.addEventListener("click", () => {

      run(chip.dataset.cmd);

      if (!window.matchMedia("(pointer: coarse)").matches) {
        input.focus();
      }

    });

  });

  setPrompt();

  return { run: run };

})();

// =========================
// START EVERYTHING
// =========================

window.addEventListener("load", () => {
  initStars();
  initCursorFx();
  initLoading();
  initIntro();
  initMusicPlayer();
  initStartMenu();
  guestbook.init();
  initCaretBlock();
  loadLanyard();
  if (typeof initOnekoCat === "function") initOnekoCat();
});

// typing/untyping tab title
const fullTitle = "snows.rest";

let length = 1;
let direction = 1;

setInterval(() => {
  document.title = fullTitle.slice(0, length);

  length += direction;

  if (length > fullTitle.length) {
    length = fullTitle.length - 1;
    direction = -1;
  } else if (length < 1) {
    length = 2;
    direction = 1;
  }

}, 120);


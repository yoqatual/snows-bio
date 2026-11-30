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
// TERMINAL
// =========================

const terminal = (function () {

  const output = document.getElementById("output");
  const input = document.getElementById("cmdInput");
  const promptEl = document.getElementById("prompt");
  const box = document.getElementById("terminal");

  let path = "~";
  let history = [];
  let historyPos = 0;
  let lineCount = 0;

  const COMMANDS = [
    "help", "home", "about", "projects", "socials", "music",
    "play", "pause", "next", "prev", "volume", "ls", "cd", "clear"
  ];

  const SECTIONS = ["home", "about", "projects", "socials", "music"];

  function promptHTML(p) {
    return `<span class="p-user">snow@snows.rest</span>:<span class="p-path">${esc(p)}</span>$ `;
  }

  function setPrompt() {
    if (promptEl) promptEl.innerHTML = promptHTML(path);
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
      lineCount++;

    });

    scrollDown();

  }

  // ---------- section outputs ----------

  function doHome() {

    path = "~";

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
      `<span class="muted">type</span> <span class="accent">help</span> <span class="muted">to see everything you can do</span>`
    ]);

    if (latestDiscordData) updateStatus(latestDiscordData);

  }

  function doAbout() {

    path = "~/about";

    print([
      `<span class="heading"># about</span>`,
      ...config.bio.map(line => `<span class="muted">&gt;</span> ${esc(line.trim())}`)
    ]);

  }

  function doProjects() {

    path = "~/projects";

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

    path = "~/socials";

    const width = Math.max(...config.socials.map(s => s.label.length)) + 2;

    print([
      `<span class="heading"># socials</span>`,
      ...config.socials.map(s =>
        `${esc(s.label.padEnd(width))}<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.handle)}</a>`
      )
    ]);

  }

  function doMusic() {

    path = "~/music";

    if (!player) {
      print([`<span class="err">player not ready yet</span>`]);
      return;
    }

    const current = player.songs[player.index];

    const lines = [
      `<span class="heading"># music</span>`,
      `<img class="music-art-line" src="${esc(current.art)}" alt="">`
    ];

    player.songs.forEach((s, i) => {

      const here = i === player.index;
      const marker = here ? (player.playing ? "▶" : "⏸") : " ";
      const text = `${marker} ${String(i + 1).padStart(2, " ")}. ${esc(s.title)} <span class="muted">— ${esc(s.artist)}</span>`;

      lines.push(here ? `<span class="now-row">${text}</span>` : text);

    });

    lines.push("");
    lines.push(
      `<span class="muted">play [n] · pause · next · prev · volume &lt;0-100&gt;   (volume: ${player.volume})</span>`
    );

    print(lines);

  }

  function doHelp() {

    const rows = [
      ["home", "who i am"],
      ["about", "a bit about me"],
      ["projects", "things i've made"],
      ["socials", "where to find me"],
      ["music", "playlist + player"],
      ["play [n]", "play / resume (or song number n)"],
      ["pause", "pause the music"],
      ["next / prev", "skip songs"],
      ["volume <0-100>", "set the volume"],
      ["ls / cd <name>", "list / jump to a section"],
      ["clear", "clear the screen"]
    ];

    print([
      `<span class="heading"># commands</span>`,
      ...rows.map(([cmd, desc]) =>
        `<span class="accent">${esc(cmd.padEnd(16))}</span><span class="muted">${esc(desc)}</span>`
      ),
      "",
      `<span class="muted">tip: tab autocompletes, ↑ ↓ brings back old commands</span>`
    ]);

  }

  // ---------- music commands ----------

  function musicNow(prefix) {
    const s = player.songs[player.index];
    return `<span class="now-row">${prefix} ${esc(s.title)}</span> <span class="muted">— ${esc(s.artist)}</span>`;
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
    div.innerHTML = promptHTML(path) + esc(raw);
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
    let cmd = parts[0];
    let arg = parts[1];

    // "cd about", "cd ..", "cd ~"
    if (cmd === "cd") {
      if (!arg || arg === ".." || arg === "~" || arg === "/") {
        cmd = "home";
      } else {
        cmd = arg.replace(/^~?\//, "");
      }
    }

    switch (cmd) {

      case "home":     doHome(); break;
      case "about":    doAbout(); break;
      case "projects": doProjects(); break;
      case "socials":  doSocials(); break;
      case "music":    doMusic(); break;
      case "help":     doHelp(); break;

      case "play":     doPlay(arg); break;
      case "pause":    doPause(); break;
      case "next":     doSkip(1); break;
      case "prev":
      case "back":     doSkip(-1); break;
      case "volume":
      case "vol":      doVolume(arg); break;

      case "ls":
        print([SECTIONS.map(s => `<span class="accent">${s}</span>`).join("   ")]);
        break;

      case "clear":
      case "cls":
        output.innerHTML = "";
        break;

      default:
        print([
          `<span class="err">command not found:</span> ${esc(parts[0])} <span class="muted">— type</span> <span class="accent">help</span>`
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
  if (typeof initCity === "function") initCity();
  initLoading();
  initIntro();
  initMusicPlayer();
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

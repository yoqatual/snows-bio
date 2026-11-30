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

// =========================
// SNOW + STARS BACKGROUND
// falling snowflakes that twinkle, a little mouse parallax,
// and an occasional shooting star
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

  // mouse position as -1..1 from the centre of the screen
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
      sway: Math.random() * 0.6 + 0.2,   // how far it drifts sideways
      phase: Math.random() * Math.PI * 2, // twinkle + sway offset
      twinkle: Math.random() * 0.02 + 0.008
    });
  }

  const shooters = [];
  let nextShooter = 240 + Math.random() * 400; // frames until the next one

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

    // ease the parallax toward the mouse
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

      // bigger flakes are "closer", so they shift more with the mouse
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

    // shooting stars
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

    // throttle trail dots so we don't spam the DOM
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
// Re-tints the whole page to match the current song
// =========================

const DEFAULT_ACCENT = [169, 199, 255]; // icy blue

function setAccent(rgb) {
  document.documentElement.style.setProperty(
    "--accent-rgb",
    rgb.join(", ")
  );
}

// Average the album art's colours, favouring saturated pixels,
// then brighten so it always reads well on a dark page.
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

      // ignore near-black / near-white pixels, weight colourful ones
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

    // lift brightness so the accent is never too dark
    const peak = Math.max(r, g, b);
    const boost = peak < 170 ? 170 / peak : 1;

    return [
      Math.min(255, Math.round(r * boost)),
      Math.min(255, Math.round(g * boost)),
      Math.min(255, Math.round(b * boost))
    ];

  } catch (err) {
    // canvas is "tainted" if the page is opened from file:// —
    // works fine once it's hosted (Vercel etc.)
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
// INTRO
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

  if (!intro || !app) return;

  intro.addEventListener("click", () => {

    intro.classList.add("out");

    app.classList.add("visible");

    if (music) {

      music.volume = 0.4;

      music.play().catch(() => {});

    }

  });

}

// =========================
// NAVIGATION
// =========================

function initNavigation() {

  const tabs = document.querySelectorAll(".nav-tab");
  const content = document.getElementById("content");

  if (!content) return;

  function setActive(tab) {

    content.classList.add("fade");

    setTimeout(() => {

      content.innerHTML = renderTab(tab);

      content.classList.remove("fade");

      // Restore Discord status when returning to Home
      if (tab === "home" && latestDiscordData) {
        updateStatus(latestDiscordData);
      }

    }, 200);

  }

  tabs.forEach(button => {

    button.addEventListener("click", () => {

      tabs.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      setActive(button.dataset.tab);

    });

  });

  setActive("home");

}


// =========================
// PAGE RENDERING
// =========================

function renderTab(tab) {

  if (tab === "home") {

    return `
      <div class="items">

        <div class="item item-bare">

          <div class="item-avatar-wrap">

            <img
              class="item-avatar"
              src="${config.avatar}"
              alt="Avatar"
            >

            <span class="status-dot offline"></span>

          </div>

          <div>

            <div class="item-name">
              ${config.name}
            </div>

            <div class="item-handle">
              ${config.handle}
            </div>

            <div
              id="statusText"
              class="item-sub"
            >
              offline
            </div>

            <div
              id="activityText"
              class="item-sub"
            >
            </div>

          </div>

        </div>

      </div>
    `;

  }

  if (tab === "about") {

    return `
      <div class="about-text">
        ${config.bio
          .map(text => `<p>${text}</p>`)
          .join("")}
      </div>
    `;

  }

  if (tab === "projects") {

    return `
      <div class="projects-list">

      ${config.projects.map(project => `

        <a
          class="project-item"
          href="${project.url}"
          target="_blank"
          rel="noopener noreferrer"
        >

          <div class="project-name">
            ${project.name}
          </div>

          <div class="project-desc">
            ${project.description}
          </div>

          <div class="project-tags">

            ${project.tags
              .map(tag =>
                `<span class="tag">${tag}</span>`
              )
              .join("")}

          </div>

        </a>

      `).join("")}

      </div>
    `;

  }

  if (tab === "socials") {

    return `
      <div class="socials-list">

      ${config.socials.map(social => `

        <a
          class="socials-link"
          href="${social.url}"
          target="_blank"
          rel="noopener noreferrer"
        >

          <span>${social.label}</span>

          <span>${social.handle}</span>

        </a>

      `).join("")}

      </div>
    `;

  }

  return "";

}

// =========================
// LANYARD (Discord Status)
// Fixed: Lanyard sends a "hello" (op 1) with a heartbeat interval.
// You have to send a heartbeat (op 3) at that interval or the
// connection is dropped. Also reconnects automatically if it closes.
// =========================
let latestDiscordData = null;
const DISCORD_ID = "1453556642296627355";

function loadLanyard() {

  const ws = new WebSocket("wss://api.lanyard.rest/socket");
  let heartbeat = null;

  ws.onmessage = (event) => {

    const packet = JSON.parse(event.data);

    // op 1 = hello: start heartbeating, then subscribe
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

    // op 0 = event (INIT_STATE / PRESENCE_UPDATE)
    if (packet.op === 0) {
      latestDiscordData = packet.d;
      updateStatus(packet.d);
    }

  };

  ws.onerror = (e) => console.error("Lanyard error:", e);

  ws.onclose = () => {
    clearInterval(heartbeat);
    // try again in 5 seconds
    setTimeout(loadLanyard, 5000);
  };

}

function updateStatus(data) {

  const dot = document.querySelector(".status-dot");
  const statusText = document.getElementById("statusText");
  const activityText = document.getElementById("activityText");

  if (dot) {
    dot.className = "status-dot " + data.discord_status;
  }

  const pretty = {
    online: "online",
    idle: "idle",
    dnd: "do not disturb",
    offline: "offline"
  };

  if (statusText) {
    statusText.textContent =
      pretty[data.discord_status] || data.discord_status;
  }

  const activities = data.activities || [];
  const activity = activities.find(a => a.type === 0);

  if (activityText) {
    if (activity) {
      activityText.textContent = `🎮 ${activity.name}`;
    } else if (data.listening_to_spotify && data.spotify) {
      activityText.textContent =
        `🎵 ${data.spotify.song} — ${data.spotify.artist}`;
    } else {
      activityText.textContent = "";
    }
  }

}

// =========================
// MUSIC PLAYER
// =========================
function initMusicPlayer() {

  const music = document.getElementById("bgMusic");
  const play = document.getElementById("playPause");
  const prev = document.getElementById("prevBtn");
  const next = document.getElementById("nextBtn");
  const progress = document.getElementById("progress");
  const volume = document.getElementById("volume");
  const currentTime = document.getElementById("currentTime");
  const duration = document.getElementById("duration");
  const songTitle = document.getElementById("songTitle");
  const art = document.querySelector(".music-art");
  const vinyl = document.getElementById("vinyl");

  if (
    !music ||
    !play ||
    !prev ||
    !next ||
    !progress ||
    !volume
  ) return;

  const songs = config.songs || [];
  let songIndex = 0;

  // Default volume
  music.volume = 0.4;
  volume.value = 40;

  // play() returns a promise that can reject if the browser blocks it
  function safePlay() {
    const p = music.play();
    if (p && p.catch) p.catch(() => {});
  }

  function loadSong(index, autoplay) {

    if (!songs.length) return;

    // wrap around in both directions
    songIndex = (index + songs.length) % songs.length;

    const song = songs[songIndex];

    music.src = song.src;

    if (songTitle) {
      songTitle.textContent = `${song.title} — ${song.artist}`;
    }

    if (art && song.art) {
      art.src = song.art;
    }

    applySongTheme(song);

    progress.value = 0;
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";

    if (autoplay) {
      safePlay();
    }

  }

  // Song does not loop — when it finishes, move on to the next one
  music.loop = false;

  music.addEventListener("ended", () => {
    loadSong(songIndex + 1, true);
  });

  // Keep the icon AND the spinning record in sync with the audio
  music.addEventListener("play", () => {
    play.textContent = "⏸";
    if (vinyl) vinyl.classList.add("playing");
  });

  music.addEventListener("pause", () => {
    play.textContent = "▶";
    if (vinyl) vinyl.classList.remove("playing");
  });

  // Play / Pause
  play.onclick = () => {
    if (music.paused) {
      safePlay();
    } else {
      music.pause();
    }
  };

  // Back: restart the song if we're past 3s, otherwise previous song
  prev.onclick = () => {
    const wasPlaying = !music.paused;

    if (music.currentTime > 3) {
      music.currentTime = 0;
      if (wasPlaying) safePlay();
    } else {
      loadSong(songIndex - 1, wasPlaying);
    }
  };

  // Next song
  next.onclick = () => {
    const wasPlaying = !music.paused;
    loadSong(songIndex + 1, wasPlaying);
  };

  function setDuration() {
    if (!isNaN(music.duration)) {
      duration.textContent = formatTime(music.duration);
    }
  }

  music.addEventListener("loadedmetadata", setDuration);

  // Update timer + slider
  music.ontimeupdate = () => {

    currentTime.textContent = formatTime(music.currentTime);

    if (music.duration) {
      progress.value = (music.currentTime / music.duration) * 100;
    }

  };

  // Seek
  progress.oninput = () => {

    if (music.duration) {
      music.currentTime = (progress.value / 100) * music.duration;
    }

  };

  // Volume
  volume.oninput = () => {

    music.volume = volume.value / 100;

  };

  // Load the first song (no autoplay — the intro click starts it)
  loadSong(0, false);

}

function formatTime(seconds) {

  if (isNaN(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);

  const secondsLeft = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");

  return `${minutes}:${secondsLeft}`;

}

// =========================
// START EVERYTHING
// =========================

window.addEventListener("load", () => {
  initStars();
  initCursorFx();
  if (typeof initCity === "function") initCity();
  initLoading();
  initIntro();
  initNavigation();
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

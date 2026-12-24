(() => {
  "use strict";

  /* =========================================================================
     1. Procedural Twinkling Starfield
     ========================================================================= */
  function initStarfield() {
    const container = document.getElementById("starfield");
    if (!container) return;
    const count = Math.min(130, Math.max(65, Math.floor((window.innerWidth * window.innerHeight) / 11000)));
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.className = "star";
      const size = (1 + Math.random() * 2.4).toFixed(1);
      s.style.width = `${size}px`;
      s.style.height = `${size}px`;
      s.style.left = `${(Math.random() * 100).toFixed(2)}%`;
      s.style.top = `${(Math.random() * 68).toFixed(2)}%`;
      s.style.setProperty("--twinkle-dur", `${(1.8 + Math.random() * 3.8).toFixed(2)}s`);
      s.style.setProperty("--twinkle-delay", `${(-Math.random() * 4).toFixed(2)}s`);
      if (Math.random() > 0.8) {
        s.style.boxShadow = "0 0 9px 2px rgba(180, 225, 255, 0.9)";
      }
      frag.appendChild(s);
    }
    container.appendChild(frag);
  }

  /* =========================================================================
     2. Automatic 1-Second Color-Cycling Engine
        Cycles smoothly every 1000ms through:
        Emerald green, Christmas red, Golden yellow, Icy blue,
        Turquoise, Violet, and Magenta.
        Santa (.wallpaper) is completely isolated and never touched.
     ========================================================================= */
  const PALETTES = [
    // 0: Icy Blue (initial hero palette echoing reference image)
    {
      "--sky-top": "#02091e",
      "--sky-mid": "#0c2258",
      "--sky-horizon": "#1f356f",
      "--ambient-a": "#1de9ff",
      "--ambient-b": "#b55cff",
      "--ambient-c": "#ffd24d",
      "--snow-tint": "#84b4ff",
      "--txt-top-a": "#ebffff",
      "--txt-top-b": "#2de8ff",
      "--txt-top-c": "#7e8bff",
      "--txt-top-d": "#ff4fd8",
      "--txt-mid-a": "#fff6c2",
      "--txt-mid-b": "#ffbb33",
      "--txt-bot-a": "#ffe97a",
      "--txt-bot-b": "#ff8d1a",
      "--txt-bot-c": "#ff2929",
      "--txt-bot-d": "#e83dff",
      "--glow-strong": "rgba(45, 232, 255, 0.78)",
      "--glow-warm": "rgba(255, 198, 66, 0.72)",
      "--glow-accent": "rgba(232, 61, 255, 0.72)",
    },
    // 1: Emerald Green
    {
      "--sky-top": "#011610",
      "--sky-mid": "#063b2b",
      "--sky-horizon": "#105941",
      "--ambient-a": "#24ff9c",
      "--ambient-b": "#12d8ff",
      "--ambient-c": "#ffe054",
      "--snow-tint": "#69e8b8",
      "--txt-top-a": "#e6fff3",
      "--txt-top-b": "#34ffad",
      "--txt-top-c": "#19d4ff",
      "--txt-top-d": "#ffd94a",
      "--txt-mid-a": "#fff9cc",
      "--txt-mid-b": "#ffcf3d",
      "--txt-bot-a": "#b7ff5e",
      "--txt-bot-b": "#1be88e",
      "--txt-bot-c": "#ffd036",
      "--txt-bot-d": "#ff477e",
      "--glow-strong": "rgba(36, 255, 156, 0.78)",
      "--glow-warm": "rgba(255, 224, 84, 0.72)",
      "--glow-accent": "rgba(25, 212, 255, 0.70)",
    },
    // 2: Christmas Red
    {
      "--sky-top": "#1c030a",
      "--sky-mid": "#4a0b1b",
      "--sky-horizon": "#6e172c",
      "--ambient-a": "#ff385c",
      "--ambient-b": "#ff9e2c",
      "--ambient-c": "#ffe270",
      "--snow-tint": "#ff8da8",
      "--txt-top-a": "#fff0f3",
      "--txt-top-b": "#ff5270",
      "--txt-top-c": "#ffb84d",
      "--txt-top-d": "#ffe866",
      "--txt-mid-a": "#fff4cf",
      "--txt-mid-b": "#ff8e30",
      "--txt-bot-a": "#ffef78",
      "--txt-bot-b": "#ff5b1f",
      "--txt-bot-c": "#ff2442",
      "--txt-bot-d": "#ff73e5",
      "--glow-strong": "rgba(255, 56, 92, 0.80)",
      "--glow-warm": "rgba(255, 180, 56, 0.74)",
      "--glow-accent": "rgba(255, 115, 229, 0.70)",
    },
    // 3: Golden Yellow
    {
      "--sky-top": "#171102",
      "--sky-mid": "#3f2c05",
      "--sky-horizon": "#69470b",
      "--ambient-a": "#ffdd3b",
      "--ambient-b": "#ff7e29",
      "--ambient-c": "#38f0ff",
      "--snow-tint": "#ffde7a",
      "--txt-top-a": "#fffde6",
      "--txt-top-b": "#ffdf40",
      "--txt-top-c": "#ff8c2e",
      "--txt-top-d": "#ff427a",
      "--txt-mid-a": "#e6ffff",
      "--txt-mid-b": "#4ae8ff",
      "--txt-bot-a": "#fff582",
      "--txt-bot-b": "#ffa71a",
      "--txt-bot-c": "#ff4433",
      "--txt-bot-d": "#ffcf38",
      "--glow-strong": "rgba(255, 221, 59, 0.80)",
      "--glow-warm": "rgba(255, 136, 36, 0.75)",
      "--glow-accent": "rgba(56, 240, 255, 0.68)",
    },
    // 4: Turquoise
    {
      "--sky-top": "#02181d",
      "--sky-mid": "#063f4c",
      "--sky-horizon": "#0f6370",
      "--ambient-a": "#24fff2",
      "--ambient-b": "#4a8eff",
      "--ambient-c": "#ff62b8",
      "--snow-tint": "#73f5ee",
      "--txt-top-a": "#e6fffe",
      "--txt-top-b": "#2effef",
      "--txt-top-c": "#3eb2ff",
      "--txt-top-d": "#ff5cc8",
      "--txt-mid-a": "#fff7cc",
      "--txt-mid-b": "#ffc84a",
      "--txt-bot-a": "#5efcff",
      "--txt-bot-b": "#20b2ff",
      "--txt-bot-c": "#ff5c93",
      "--txt-bot-d": "#b46eff",
      "--glow-strong": "rgba(36, 255, 242, 0.78)",
      "--glow-warm": "rgba(255, 200, 74, 0.70)",
      "--glow-accent": "rgba(180, 110, 255, 0.72)",
    },
    // 5: Violet
    {
      "--sky-top": "#0e0322",
      "--sky-mid": "#2c0d5e",
      "--sky-horizon": "#4b1c85",
      "--ambient-a": "#b55bff",
      "--ambient-b": "#3de4ff",
      "--ambient-c": "#ff57d2",
      "--snow-tint": "#c59bff",
      "--txt-top-a": "#f5ebff",
      "--txt-top-b": "#b96bff",
      "--txt-top-c": "#4de8ff",
      "--txt-top-d": "#ff4fd0",
      "--txt-mid-a": "#fff5c7",
      "--txt-mid-b": "#ffae3d",
      "--txt-bot-a": "#ffd45c",
      "--txt-bot-b": "#ff5ea8",
      "--txt-bot-c": "#a247ff",
      "--txt-bot-d": "#3de8ff",
      "--glow-strong": "rgba(181, 91, 255, 0.80)",
      "--glow-warm": "rgba(255, 174, 61, 0.72)",
      "--glow-accent": "rgba(61, 232, 255, 0.70)",
    },
    // 6: Magenta
    {
      "--sky-top": "#1f0218",
      "--sky-mid": "#52093f",
      "--sky-horizon": "#7d1761",
      "--ambient-a": "#ff38c7",
      "--ambient-b": "#2ee8ff",
      "--ambient-c": "#ffd24a",
      "--snow-tint": "#ff8fe0",
      "--txt-top-a": "#ffe8f8",
      "--txt-top-b": "#ff4ad2",
      "--txt-top-c": "#ff8a3d",
      "--txt-top-d": "#3ef2ff",
      "--txt-mid-a": "#e6ffff",
      "--txt-mid-b": "#4ae8ff",
      "--txt-bot-a": "#ffe45e",
      "--txt-bot-b": "#ff7326",
      "--txt-bot-c": "#ff299e",
      "--txt-bot-d": "#8e59ff",
      "--glow-strong": "rgba(255, 56, 199, 0.80)",
      "--glow-warm": "rgba(255, 210, 74, 0.72)",
      "--glow-accent": "rgba(46, 232, 255, 0.72)",
    },
  ];

  // Decorative bulb palettes that rotate with each tick
  const BULB_COLORS = [
    ["#2f8cff", "#ffe04d", "#ff3b3b", "#1ef27d", "#ff8b24", "#24ecff", "#e84aff"],
    ["#1ef27d", "#ffe45c", "#1cd8ff", "#ff477e", "#9eff4d", "#ffaa24", "#5effc8"],
    ["#ff2e4c", "#ffd84d", "#ff6b2b", "#ff4fe8", "#ffea80", "#ff3b3b", "#ff9638"],
    ["#ffe247", "#ff8c24", "#36f0ff", "#ff4770", "#fff48a", "#ffae24", "#5affbd"],
    ["#24fff2", "#3daeff", "#ff5ec7", "#ffe45c", "#42ffd9", "#9e7aff", "#2ed4ff"],
    ["#b96bff", "#3de8ff", "#ff4fd0", "#ffcf4a", "#7e6bff", "#ff62b8", "#3dffc8"],
    ["#ff38c7", "#ffe054", "#2ee8ff", "#ff5938", "#e84aff", "#5effc2", "#ff75a8"],
  ];

  function initColorCycler() {
    const root = document.documentElement;
    const bulbs = Array.from(document.querySelectorAll(".c9-bulb"));
    const treeLights = Array.from(document.querySelectorAll(".tree-light"));
    let idx = 0;

    function applyPalette(i) {
      const p = PALETTES[i % PALETTES.length];
      for (const [k, v] of Object.entries(p)) {
        root.style.setProperty(k, v);
      }

      const bSet = BULB_COLORS[i % BULB_COLORS.length];
      bulbs.forEach((b, bi) => {
        const c = bSet[(bi + i) % bSet.length];
        b.style.color = c;
        const core = b.querySelector(".bulb-glass");
        const halo = b.querySelector(".bulb-halo");
        if (core) core.setAttribute("fill", c);
        if (halo) halo.setAttribute("fill", c);
      });

      treeLights.forEach((tl, ti) => {
        const c = bSet[(ti + i) % bSet.length];
        tl.setAttribute("fill", c);
      });
    }

    applyPalette(0);
    setInterval(() => {
      idx = (idx + 1) % PALETTES.length;
      applyPalette(idx);
    }, 1000);
  }

  /* =========================================================================
     3. Constant Heavy 4-Layer Snowfall Canvas (No Toggle Button)
        - Layer 0: Tiny distant snow particles
        - Layer 1: Medium realistic snowflakes (mix of soft orbs & 6-point crystals)
        - Layer 2: Large foreground snowflakes
        - Layer 3: Blurred bokeh snow passing close to camera
        Uses pre-rendered offscreen sprites for crisp, butter-smooth 60fps.
     ========================================================================= */
  function initSnowfall() {
    const canvas = document.getElementById("snowfall");
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // Pre-render soft radial glow flake sprite
    function makeSoftSprite(size, innerAlpha, midStop) {
      const c = document.createElement("canvas");
      c.width = c.height = size;
      const g = c.getContext("2d");
      const r = size / 2;
      const grad = g.createRadialGradient(r, r, 0, r, r, r);
      grad.addColorStop(0, `rgba(255,255,255,${innerAlpha})`);
      grad.addColorStop(midStop, `rgba(232,245,255,${innerAlpha * 0.65})`);
      grad.addColorStop(1, "rgba(210,235,255,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, size, size);
      return c;
    }

    // Pre-render crisp 6-pointed crystalline snowflake sprite
    function makeCrystalSprite(size) {
      const c = document.createElement("canvas");
      c.width = c.height = size;
      const g = c.getContext("2d");
      const r = size / 2;
      g.translate(r, r);
      g.strokeStyle = "rgba(255,255,255,0.95)";
      g.lineCap = "round";
      g.lineWidth = Math.max(1.2, size * 0.05);
      for (let i = 0; i < 6; i++) {
        g.save();
        g.rotate((Math.PI / 3) * i);
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(0, -r * 0.82);
        // Side branches
        g.moveTo(0, -r * 0.44);
        g.lineTo(-r * 0.22, -r * 0.62);
        g.moveTo(0, -r * 0.44);
        g.lineTo(r * 0.22, -r * 0.62);
        g.moveTo(0, -r * 0.66);
        g.lineTo(-r * 0.14, -r * 0.78);
        g.moveTo(0, -r * 0.66);
        g.lineTo(r * 0.14, -r * 0.78);
        g.stroke();
        g.restore();
      }
      g.fillStyle = "#ffffff";
      g.beginPath();
      g.arc(0, 0, r * 0.14, 0, Math.PI * 2);
      g.fill();
      return c;
    }

    const spriteTiny = makeSoftSprite(16, 0.92, 0.45);
    const spriteMed = makeSoftSprite(28, 0.96, 0.42);
    const spriteBokeh = makeSoftSprite(64, 0.62, 0.48);
    const spriteCrystal = makeCrystalSprite(36);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let lastTime = 0;
    let windClock = 0;

    function spawn(layer, randomY) {
      if (layer === 0) {
        // Distant tiny particles
        return {
          layer: 0,
          sprite: spriteTiny,
          x: Math.random() * width,
          y: randomY ? Math.random() * height : -12 - Math.random() * 40,
          size: 3 + Math.random() * 4.5,
          speedY: 28 + Math.random() * 42,
          wind: -14 + Math.random() * 10,
          wobbleAmp: 6 + Math.random() * 12,
          wobbleFreq: 0.5 + Math.random() * 0.9,
          phase: Math.random() * Math.PI * 2,
          opacity: 0.35 + Math.random() * 0.45,
          rot: 0,
          rotSpeed: 0,
        };
      }
      if (layer === 1) {
        // Medium realistic snowflakes (some crystals)
        const isCrystal = Math.random() > 0.62;
        return {
          layer: 1,
          sprite: isCrystal ? spriteCrystal : spriteMed,
          x: Math.random() * width,
          y: randomY ? Math.random() * height : -20 - Math.random() * 60,
          size: isCrystal ? 9 + Math.random() * 9 : 6.5 + Math.random() * 6.5,
          speedY: 58 + Math.random() * 62,
          wind: -26 + Math.random() * 20,
          wobbleAmp: 12 + Math.random() * 22,
          wobbleFreq: 0.7 + Math.random() * 1.1,
          phase: Math.random() * Math.PI * 2,
          opacity: 0.55 + Math.random() * 0.4,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: isCrystal ? (-0.9 + Math.random() * 1.8) : 0,
        };
      }
      if (layer === 2) {
        // Large foreground snowflakes
        const isCrystal = Math.random() > 0.45;
        return {
          layer: 2,
          sprite: isCrystal ? spriteCrystal : spriteMed,
          x: Math.random() * width,
          y: randomY ? Math.random() * height : -32 - Math.random() * 80,
          size: isCrystal ? 14 + Math.random() * 14 : 11 + Math.random() * 10,
          speedY: 105 + Math.random() * 88,
          wind: 24 + Math.random() * 44, // Distinct rightward cross-wind!
          wobbleAmp: 18 + Math.random() * 28,
          wobbleFreq: 0.8 + Math.random() * 1.2,
          phase: Math.random() * Math.PI * 2,
          opacity: 0.72 + Math.random() * 0.28,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: isCrystal ? (-1.2 + Math.random() * 2.4) : 0,
        };
      }
      // Layer 3: Blurred close-to-camera bokeh snow
      return {
        layer: 3,
        sprite: spriteBokeh,
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -60 - Math.random() * 120,
        size: 28 + Math.random() * 42,
        speedY: 155 + Math.random() * 125,
        wind: -58 + Math.random() * 24, // Sweeping foreground drift
        wobbleAmp: 14 + Math.random() * 24,
        wobbleFreq: 0.6 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.18 + Math.random() * 0.34,
        rot: 0,
        rotSpeed: 0,
      };
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const area = width * height;
      const scale = Math.min(1.5, Math.max(0.65, area / (1280 * 720)));
      const counts = [
        Math.floor(420 * scale), // Tiny distant
        Math.floor(260 * scale), // Medium realistic
        Math.floor(110 * scale), // Large foreground
        Math.floor(38 * scale),  // Close blurred bokeh
      ];

      particles = [];
      counts.forEach((n, layer) => {
        for (let i = 0; i < n; i++) {
          particles.push(spawn(layer, true));
        }
      });
    }

    function frame(ts) {
      const dt = lastTime ? Math.min((ts - lastTime) / 1000, 0.045) : 0.016;
      lastTime = ts;
      windClock += dt;
      const gust = Math.sin(windClock * 0.38) * 18 + Math.cos(windClock * 0.17) * 10;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += dt * p.wobbleFreq;
        const layerGust = p.layer === 0 ? gust * 0.25 : p.layer === 1 ? gust * 0.6 : p.layer === 2 ? gust * 1.1 : gust * 1.5;

        p.y += p.speedY * dt;
        p.x += (p.wind + layerGust + Math.sin(p.phase) * p.wobbleAmp) * dt;
        p.rot += p.rotSpeed * dt;

        const pad = p.size + 16;
        if (p.y > height + pad) {
          p.y = -pad * 0.7;
          p.x = Math.random() * width;
        }
        if (p.x < -pad) p.x = width + pad * 0.6;
        if (p.x > width + pad) p.x = -pad * 0.6;

        ctx.globalAlpha = p.opacity;
        if (p.rotSpeed !== 0) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.drawImage(p.sprite, -p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        } else {
          ctx.drawImage(p.sprite, p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
        }
      }

      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    }

    window.addEventListener("resize", resize, { passive: true });
    resize();
    requestAnimationFrame(frame);
  }

  /* =========================================================================
     4. Hidden Autoplay Background Music — Jingle Bells · Violin Instrumental
        Attempts immediate playback on page open with no visible controls.
        If the browser blocks audible autoplay, silently unlocks on the
        visitor's first interaction.
     ========================================================================= */
  function initAudioPlayer() {
    const audio = document.getElementById("bg-music");
    if (!audio) return;

    audio.loop = true;
    audio.muted = false;
    audio.volume = 0.65;

    const unlockEvents = ["pointerdown", "keydown", "touchstart", "click", "scroll", "wheel"];
    let listenersRemoved = false;

    function removeUnlockListeners() {
      if (listenersRemoved) return;
      listenersRemoved = true;
      unlockEvents.forEach((ev) => window.removeEventListener(ev, tryPlay));
    }

    function tryPlay() {
      if (!audio.paused && !audio.ended) {
        removeUnlockListeners();
        return;
      }
      const p = audio.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          removeUnlockListeners();
        }).catch(() => {
          // Silently wait for the next gesture / lifecycle event
        });
      }
    }

    // Attempt immediate autoplay right away
    tryPlay();

    // Retry when media is ready or page becomes active
    audio.addEventListener("canplay", tryPlay, { once: true });
    window.addEventListener("pageshow", tryPlay, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && audio.paused) tryPlay();
    });

    // Silent fallback unlock on first interaction if browser restricts autoplay
    unlockEvents.forEach((ev) => window.addEventListener(ev, tryPlay, { passive: true }));
  }

  /* =========================================================================
     Boot
     ========================================================================= */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initStarfield();
      initColorCycler();
      initSnowfall();
      initAudioPlayer();
    });
  } else {
    initStarfield();
    initColorCycler();
    initSnowfall();
    initAudioPlayer();
  }
})();

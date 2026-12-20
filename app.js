(() => {
  const PROFILES = {
    blue: {
      label: "Cherry MX Blue",
      variations: 5,
      specials: ["space", "enter", "backspace", "tab", "escape", "modifier", "arrow"],
    },
    box_navy: {
      label: "Kailh Box Navy",
      variations: 5,
      specials: ["space", "enter", "backspace"],
    },
    box_jade: {
      label: "Kailh Box Jade",
      variations: 4,
      specials: ["space", "enter", "backspace", "tab", "modifier"],
      releaseVariations: 2,
      releaseSpecials: ["space", "enter", "backspace", "tab", "modifier"],
    },
    buckling_spring: {
      label: "IBM Buckling Spring",
      variations: 5,
      specials: ["space", "enter", "backspace"],
    },
    red: {
      label: "Cherry MX Red",
      variations: 5,
      specials: ["space", "enter", "backspace", "tab", "escape", "modifier", "arrow"],
    },
    brown: {
      label: "Cherry MX Brown",
      variations: 5,
      specials: ["space", "enter", "backspace", "tab", "escape", "modifier", "arrow"],
    },
    thock: {
      label: "Gateron Ink Black",
      variations: 5,
      specials: ["space", "enter", "backspace"],
    },
    thocky: {
      label: "Thocky (Lubed Black)",
      variations: 4,
      specials: ["space", "enter", "backspace", "tab", "modifier"],
      releaseVariations: 2,
      releaseSpecials: ["space", "enter", "backspace", "tab", "modifier"],
    },
    cream: {
      label: "NovelKeys Cream",
      variations: 5,
      specials: ["space", "enter", "backspace"],
    },
    alpaca: {
      label: "Durock Alpaca",
      variations: 5,
      specials: ["space", "enter", "backspace"],
    },
    holy_panda: {
      label: "Drop Holy Panda",
      variations: 5,
      specials: ["space", "enter", "backspace"],
    },
  };

  const KEYBOARD_ROWS = [
    [
      { code: "Escape", label: "esc", w: 1, muted: true, esc: true, cat: "escape" },
      { code: "Digit1", label: "1", w: 1, muted: false, cat: "normal" },
      { code: "Digit2", label: "2", w: 1, muted: false, cat: "normal" },
      { code: "Digit3", label: "3", w: 1, muted: false, cat: "normal" },
      { code: "Digit4", label: "4", w: 1, muted: false, cat: "normal" },
      { code: "Digit5", label: "5", w: 1, muted: false, cat: "normal" },
      { code: "Digit6", label: "6", w: 1, muted: false, cat: "normal" },
      { code: "Digit7", label: "7", w: 1, muted: false, cat: "normal" },
      { code: "Digit8", label: "8", w: 1, muted: false, cat: "normal" },
      { code: "Digit9", label: "9", w: 1, muted: false, cat: "normal" },
      { code: "Digit0", label: "0", w: 1, muted: false, cat: "normal" },
      { code: "Minus", label: "-", w: 1, muted: false, cat: "normal" },
      { code: "Equal", label: "=", w: 1, muted: false, cat: "normal" },
      { code: "Backspace", label: "delete", w: 1.85, muted: true, cat: "backspace" },
    ],
    [
      { code: "Tab", label: "tab", w: 1.45, muted: true, cat: "tab" },
      { code: "KeyQ", label: "q", w: 1, cat: "normal" },
      { code: "KeyW", label: "w", w: 1, cat: "normal" },
      { code: "KeyE", label: "e", w: 1, cat: "normal" },
      { code: "KeyR", label: "r", w: 1, cat: "normal" },
      { code: "KeyT", label: "t", w: 1, cat: "normal" },
      { code: "KeyY", label: "y", w: 1, cat: "normal" },
      { code: "KeyU", label: "u", w: 1, cat: "normal" },
      { code: "KeyI", label: "i", w: 1, cat: "normal" },
      { code: "KeyO", label: "o", w: 1, cat: "normal" },
      { code: "KeyP", label: "p", w: 1, cat: "normal" },
      { code: "BracketLeft", label: "[", w: 1, muted: false, cat: "normal" },
      { code: "BracketRight", label: "]", w: 1, muted: false, cat: "normal" },
      { code: "Backslash", label: "\\", w: 1.4, muted: false, cat: "normal" },
    ],
    [
      { code: "CapsLock", label: "caps", w: 1.75, muted: true, cat: "modifier" },
      { code: "KeyA", label: "a", w: 1, cat: "normal" },
      { code: "KeyS", label: "s", w: 1, cat: "normal" },
      { code: "KeyD", label: "d", w: 1, cat: "normal" },
      { code: "KeyF", label: "f", w: 1, cat: "normal" },
      { code: "KeyG", label: "g", w: 1, cat: "normal" },
      { code: "KeyH", label: "h", w: 1, cat: "normal" },
      { code: "KeyJ", label: "j", w: 1, cat: "normal" },
      { code: "KeyK", label: "k", w: 1, cat: "normal" },
      { code: "KeyL", label: "l", w: 1, cat: "normal" },
      { code: "Semicolon", label: ";", w: 1, muted: false, cat: "normal" },
      { code: "Quote", label: "'", w: 1, muted: false, cat: "normal" },
      { code: "Enter", label: "enter", w: 2.1, muted: true, cat: "enter" },
    ],
    [
      { code: "ShiftLeft", label: "shift", w: 2.25, muted: true, cat: "modifier" },
      { code: "KeyZ", label: "z", w: 1, cat: "normal" },
      { code: "KeyX", label: "x", w: 1, cat: "normal" },
      { code: "KeyC", label: "c", w: 1, cat: "normal" },
      { code: "KeyV", label: "v", w: 1, cat: "normal" },
      { code: "KeyB", label: "b", w: 1, cat: "normal" },
      { code: "KeyN", label: "n", w: 1, cat: "normal" },
      { code: "KeyM", label: "m", w: 1, cat: "normal" },
      { code: "Comma", label: ",", w: 1, muted: false, cat: "normal" },
      { code: "Period", label: ".", w: 1, muted: false, cat: "normal" },
      { code: "Slash", label: "/", w: 1, muted: false, cat: "normal" },
      { code: "ShiftRight", label: "shift", w: 2.6, muted: true, cat: "modifier" },
    ],
    [
      { code: "ControlLeft", label: "ctrl", w: 1.25, muted: true, cat: "modifier" },
      { code: "AltLeft", label: "opt", w: 1.25, muted: true, cat: "modifier" },
      { code: "MetaLeft", label: "cmd", w: 1.4, muted: true, cat: "modifier" },
      { code: "Space", label: "space", w: 6.2, muted: true, space: true, cat: "space" },
      { code: "MetaRight", label: "cmd", w: 1.4, muted: true, cat: "modifier" },
      { code: "AltRight", label: "opt", w: 1.25, muted: true, cat: "modifier" },
      { code: "ControlRight", label: "ctrl", w: 1.25, muted: true, cat: "modifier" },
    ],
  ];

  const CATEGORY_NAMES = {
    normal: "Alphanumeric",
    space: "Spacebar",
    enter: "Enter / Return",
    backspace: "Backspace",
    tab: "Tab",
    escape: "Escape",
    modifier: "Modifier",
    arrow: "Arrow",
  };

  let activeProfile = "blue";
  let soundEnabled = true;
  let releaseEnabled = true;
  let volume = 0.75;
  let keystrokes = 0;
  let roundRobin = 0;
  let releaseRoundRobin = 0;
  let audioCtx = null;
  let gainNode = null;
  const bufferCache = new Map();
  const keyElements = new Map();
  const activePressed = new Set();

  // Theme Mode (Auto / Light / Dark)
  const THEME_STORAGE_KEY = "velokeys.site.theme";
  const themeButtons = document.querySelectorAll(".theme-btn");

  function applyTheme(mode) {
    document.documentElement.setAttribute("data-theme", mode);
    localStorage.setItem(THEME_STORAGE_KEY, mode);
    themeButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.theme === mode);
    });
  }

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.theme));
  });
  applyTheme(localStorage.getItem(THEME_STORAGE_KEY) || "auto");

  // Web Audio API WAV Engine
  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
      gainNode = audioCtx.createGain();
      gainNode.gain.value = volume;
      gainNode.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
  }

  function resolveWavPath(profile, category, phase = "press") {
    const spec = PROFILES[profile];
    if (phase === "release" && spec.releaseVariations) {
      if (category !== "normal" && spec.releaseSpecials && spec.releaseSpecials.includes(category)) {
        return `/sounds/${profile}/${category}_up.wav`;
      }
      releaseRoundRobin = (releaseRoundRobin % spec.releaseVariations) + 1;
      return `/sounds/${profile}/up_${releaseRoundRobin}.wav`;
    }
    if (category !== "normal" && spec.specials.includes(category)) {
      return `/sounds/${profile}/${category}.wav`;
    }
    roundRobin = (roundRobin % spec.variations) + 1;
    return `/sounds/${profile}/key_${roundRobin}.wav`;
  }

  async function loadBuffer(url) {
    if (bufferCache.has(url)) return bufferCache.get(url);
    const promise = fetch(url)
      .then((res) => res.arrayBuffer())
      .then((arr) => audioCtx.decodeAudioData(arr));
    bufferCache.set(url, promise);
    return promise;
  }

  async function playSample(profile, category, phase = "press") {
    if (!soundEnabled) return;
    if (phase === "release" && !releaseEnabled) return;
    ensureAudio();

    const spec = PROFILES[profile];
    const hasNativeRelease = phase === "release" && Boolean(spec.releaseVariations);
    const url = resolveWavPath(profile, category, hasNativeRelease ? "release" : "press");

    try {
      const buffer = await loadBuffer(url);
      const src = audioCtx.createBufferSource();
      src.buffer = buffer;

      if (phase === "release" && !hasNativeRelease) {
        // Synthesize soft, damped spring-return release for packs without explicit release WAVs
        const filter = audioCtx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 1850;
        const env = audioCtx.createGain();
        const now = audioCtx.currentTime;
        env.gain.setValueAtTime(0.001, now);
        env.gain.linearRampToValueAtTime(0.26, now + 0.004);
        env.gain.exponentialRampToValueAtTime(0.001, now + 0.052);
        src.playbackRate.value = 1.12;
        src.connect(filter);
        filter.connect(env);
        env.connect(gainNode);
        src.start(now, 0, 0.055);
      } else {
        src.playbackRate.value = 0.98 + Math.random() * 0.04;
        src.connect(gainNode);
        src.start();
      }
    } catch {
      // Ignore decode interruptions before user gesture completes
    }
  }

  // UI Sync Helpers
  const statusPill = document.getElementById("demo-status-pill");
  const statusLabel = document.getElementById("demo-status-label");
  const masterToggle = document.getElementById("demo-master-toggle");
  const volumeSlider = document.getElementById("volume-slider");
  const volumeReadout = document.getElementById("volume-readout");
  const testerCounter = document.getElementById("tester-counter");
  const cutawayCard = document.getElementById("cutaway-card");
  const cutawayTitle = document.getElementById("cutaway-title");
  const cutawaySub = document.getElementById("cutaway-sub");
  const cutawayLabel = document.getElementById("cutaway-keycap-label");
  const cutawayTravel = document.getElementById("cutaway-travel");

  function setActiveProfile(profile, playPreview = false) {
    if (!PROFILES[profile]) return;
    activeProfile = profile;
    document.querySelectorAll("[data-profile]").forEach((el) => {
      const match = el.dataset.profile === profile;
      if (el.classList.contains("switch-row")) el.classList.toggle("is-selected", match);
      if (el.classList.contains("ledger-row") || el.classList.contains("studio-tab")) {
        el.classList.toggle("is-active", match);
      }
    });
    updateCutaway("K", "normal", false);
    if (playPreview) {
      playSample(profile, "normal");
    }
  }

  function updateCutaway(label, category, isPressed) {
    const cleanLabel = (label || "K").toUpperCase();
    cutawayLabel.textContent = cleanLabel.length > 4 ? cleanLabel.slice(0, 4) : cleanLabel;
    cutawayTitle.textContent = `FIG.1 · INSIDE KEY ${cleanLabel} · ${isPressed ? "ACTUATED" : "IDLE"}`;
    cutawaySub.textContent = `${PROFILES[activeProfile].label} · ${CATEGORY_NAMES[category] || "Alphanumeric"}`;
    cutawayTravel.textContent = isPressed ? "TRAVEL 4.0 mm" : "TRAVEL 0.0 mm";
    cutawayCard.classList.toggle("is-pressed", isPressed);
  }

  masterToggle.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    masterToggle.classList.toggle("is-on", soundEnabled);
    masterToggle.setAttribute("aria-checked", String(soundEnabled));
    statusPill.classList.toggle("is-paused", !soundEnabled);
    statusLabel.textContent = soundEnabled ? "Active" : "Paused";
  });

  volumeSlider.addEventListener("input", (e) => {
    const pct = Number(e.target.value);
    volume = Math.min(Math.max(pct / 100, 0), 1);
    volumeReadout.textContent = `${pct}%`;
    if (gainNode && audioCtx) {
      gainNode.gain.setValueAtTime(volume, audioCtx.currentTime);
    }
  });

  document.querySelectorAll(".switch-row, .studio-tab, .ledger-row").forEach((btn) => {
    btn.addEventListener("click", () => setActiveProfile(btn.dataset.profile, true));
  });

  document.querySelectorAll(".feel-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const feel = btn.dataset.feel;
      document.querySelectorAll(".feel-btn").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      document.querySelectorAll(".ledger-row").forEach((row) => {
        const show = feel === "all" || row.dataset.feel === feel;
        row.classList.toggle("is-hidden", !show);
      });
    });
  });

  document.getElementById("tester-reset-btn").addEventListener("click", () => {
    keystrokes = 0;
    testerCounter.textContent = "0 KEYSTROKES";
  });

  const releaseToggleBtn = document.getElementById("release-toggle-btn");
  if (releaseToggleBtn) {
    releaseToggleBtn.addEventListener("click", () => {
      releaseEnabled = !releaseEnabled;
      releaseToggleBtn.classList.toggle("is-active", releaseEnabled);
      releaseToggleBtn.setAttribute("aria-pressed", String(releaseEnabled));
      releaseToggleBtn.textContent = releaseEnabled ? "Press + Release" : "Press Only";
    });
  }

  // Build 60% Interactive Keyboard inside Matte Unibody Chassis
  const boardEl = document.getElementById("keyboard-board");
  const chassisEl = document.createElement("div");
  chassisEl.className = "kb-chassis";
  chassisEl.setAttribute("data-esc-accent", "blue");
  const codeToSpec = new Map();

  document.querySelectorAll("[data-key-accent]").forEach((dot) => {
    dot.addEventListener("click", () => {
      const accent = dot.dataset.keyAccent || "blue";
      chassisEl.setAttribute("data-esc-accent", accent);
      document.querySelectorAll("[data-key-accent]").forEach((b) => {
        b.classList.toggle("is-active", b === dot);
      });
    });
  });

  KEYBOARD_ROWS.forEach((row) => {
    const rowEl = document.createElement("div");
    rowEl.className = "kb-row";

    row.forEach((spec) => {
      codeToSpec.set(spec.code, spec);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = [
        "keycap",
        spec.muted ? "is-muted" : "",
        spec.esc ? "is-esc" : "",
        spec.space ? "is-space" : "",
      ]
        .filter(Boolean)
        .join(" ");
      btn.style.flex = String(spec.w);
      btn.setAttribute("aria-label", spec.label);

      if (spec.space) {
        const bar = document.createElement("span");
        bar.className = "keycap-space-bar";
        btn.appendChild(bar);
      } else {
        btn.textContent = spec.label;
      }

      const pressDown = (e) => {
        e.preventDefault();
        btn.setPointerCapture?.(e.pointerId);
        if (!activePressed.has(spec.code)) {
          activePressed.add(spec.code);
          btn.classList.add("is-pressed");
          keystrokes += 1;
          testerCounter.textContent = `${keystrokes} KEYSTROKES`;
          updateCutaway(spec.label, spec.cat, true);
          playSample(activeProfile, spec.cat);
        }
      };

      const pressUp = (shouldPlayRelease) => {
        const wasPressed = activePressed.delete(spec.code);
        btn.classList.remove("is-pressed");
        if (wasPressed && shouldPlayRelease) {
          playSample(activeProfile, spec.cat, "release");
        }
        if (activePressed.size === 0) {
          updateCutaway(spec.label, spec.cat, false);
        }
      };

      btn.addEventListener("pointerdown", pressDown);
      btn.addEventListener("pointerup", () => pressUp(true));
      btn.addEventListener("pointercancel", () => pressUp(false));
      keyElements.set(spec.code, btn);
      rowEl.appendChild(btn);
    });

    chassisEl.appendChild(rowEl);
  });

  boardEl.appendChild(chassisEl);

  // Physical Keyboard Support across the page (skipping interactive form controls)
  window.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey) return;
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    const spec = codeToSpec.get(e.code);
    if (!spec) return;
    if (e.code === "Space" || e.code === "Tab") {
      e.preventDefault();
    }
    if (e.repeat) return;

    activePressed.add(spec.code);
    keyElements.get(spec.code)?.classList.add("is-pressed");
    keystrokes += 1;
    testerCounter.textContent = `${keystrokes} KEYSTROKES`;
    updateCutaway(spec.label, spec.cat, true);
    playSample(activeProfile, spec.cat);
  });

  window.addEventListener("keyup", (e) => {
    const spec = codeToSpec.get(e.code);
    if (!spec) return;
    const wasPressed = activePressed.delete(spec.code);
    keyElements.get(spec.code)?.classList.remove("is-pressed");
    if (wasPressed) {
      playSample(activeProfile, spec.cat, "release");
    }
    if (activePressed.size === 0) {
      updateCutaway(spec.label, spec.cat, false);
    }
  });

  window.addEventListener("blur", () => {
    activePressed.clear();
    keyElements.forEach((el) => el.classList.remove("is-pressed"));
  });

  // Changelog & Live Release Feed (/releases.json + GitHub Releases merge)
  const FALLBACK_RELEASES = [
    {
      version: "0.2.3",
      title: "Kailh Box Jade & Smart Press + Release Acoustics",
      date: "2026-12-20",
      summary:
        "Adds the CC0 Kailh Box Jade click-bar switch profile and pairs every keystroke with smart key-up release acoustics across the macOS app and web tester.",
      downloadURL: "/downloads/VeloKeys-0.2.3.dmg",
      releaseURL: "https://github.com/sanskardrolia/Velokey/releases/tag/v0.2.3",
      changes: [
        {
          kind: "added",
          text: "Kailh Box Jade switch profile with dedicated press and release click-bar WAVs (119 total WAVs across 11 profiles)",
        },
        {
          kind: "added",
          text: "Smart press + release sound pairing: plays native key-up WAVs (Box Jade & Thocky) or damped spring-return buffers for all other profiles, with orphan-release protection",
        },
        {
          kind: "added",
          text: "Play Key Release toggle in Settings → Keys, Key Test Studio, and Website Browser Tester",
        },
      ],
    },
    {
      version: "0.2.2",
      title: "Unibody 60% Keyboard & Blue Accent Keycap",
      date: "2026-12-20",
      summary:
        "Introduces the sculpted matte unibody 60% keyboard layout in both the macOS app and browser studio, with a new Cobalt Blue Esc keycap accent and Red/Blue switcher.",
      downloadURL: "https://github.com/sanskardrolia/Velokey/releases/download/v0.2.2/VeloKeys-0.2.2.dmg",
      releaseURL: "https://github.com/sanskardrolia/Velokey/releases/tag/v0.2.2",
      changes: [
        {
          kind: "added",
          text: "Cobalt Blue (#2563EB) keycap accent default with an inline Blue / Red accent switcher in Key Test Studio",
        },
        {
          kind: "improved",
          text: "Matte unibody 60% keyboard chassis with sculpted two-tone keycaps, top-left legends, and minimalist spacebar across macOS and web",
        },
      ],
    },
    {
      version: "0.2.1",
      title: "Thocky Lubed Linear Pack & Menu Bar Polish",
      date: "2026-12-20",
      summary:
        "Adds a new CC0 Thocky switch profile (lubed Gateron Black + Keychron K10 spacebar) and auto-dismisses the menu bar popover when opening app windows.",
      downloadURL: "https://github.com/sanskardrolia/Velokey/releases/download/v0.2.1/VeloKeys-0.2.1.dmg",
      releaseURL: "https://github.com/sanskardrolia/Velokey/releases/tag/v0.2.1",
      changes: [
        {
          kind: "added",
          text: "Thocky (Lubed Black) switch profile with deep Gateron Black keystrokes and Keychron K10 spacebar thud (96 total WAVs across 10 profiles)",
        },
        {
          kind: "added",
          text: "Inline Auto-Update status row and quick Check toggle directly inside the Menu Bar popover",
        },
        {
          kind: "fixed",
          text: "Menu Bar popover now closes cleanly and raises the target window when opening Updates & Changelog, Settings, or Key Test Studio",
        },
      ],
    },
    {
      version: "0.2.0",
      title: "Auto-Update, Changelog & 5 New Switch Packs",
      date: "2026-12-17",
      summary:
        "Adds native auto-update checks with one-click DMG installation, an in-app and web Changelog, and 5 new MIT-licensed clicky and soothing switch packs.",
      downloadURL: "https://github.com/sanskardrolia/Velokey/releases/download/v0.2.0/VeloKeys-0.2.0.dmg",
      releaseURL: "https://github.com/sanskardrolia/Velokey/releases/tag/v0.2.0",
      changes: [
        {
          kind: "added",
          text: "Automatic update checker with background schedule, live download progress, and Install & Relaunch",
        },
        {
          kind: "added",
          text: "In-app Updates & Changelog window and Settings tab with direct Open on Web option",
        },
        {
          kind: "added",
          text: "Website Changelog section and JSON release feed synced with GitHub Releases",
        },
        {
          kind: "added",
          text: "5 new switch packs across Clicky (Kailh Box Navy, IBM Buckling Spring) and Soothing (NovelKeys Cream, Durock Alpaca, Drop Holy Panda)",
        },
        {
          kind: "improved",
          text: "Grouped Clicky and Soothing switch sections in the Menu Bar popover and scrollable Key Test Studio tabs",
        },
      ],
    },
    {
      version: "0.1.0",
      title: "Initial Release",
      date: "2026-12-08",
      summary:
        "Lightweight macOS menu bar keyboard acoustics with 4 switch profiles, full-screen Key Test Studio, and listen-only privacy.",
      downloadURL: "https://github.com/sanskardrolia/Velokey/releases/download/v0.1.0/VeloKeys-0.1.0.dmg",
      releaseURL: "https://github.com/sanskardrolia/Velokey/releases/tag/v0.1.0",
      changes: [
        {
          kind: "added",
          text: "Cherry MX Blue, Cherry MX Red, Cherry MX Brown, and Gateron Ink Black (Thock) switch profiles",
        },
        {
          kind: "added",
          text: "Preloaded 24-voice AVAudioEngine pool with zero-lag 44.1 kHz mono PCM playback",
        },
        {
          kind: "added",
          text: "Listen-only CGEventTap input monitoring with per-key role filters and auto-repeat control",
        },
        {
          kind: "added",
          text: "Full-Screen Key Test Studio with live spring cutaway diagram and solid Light (#F6F6F3) / Dark (#232323) themes",
        },
      ],
    },
  ];

  const changelogListEl = document.getElementById("changelog-list");
  const changelogStatusEl = document.getElementById("changelog-sync-status");
  let loadedReleases = FALLBACK_RELEASES.slice();
  let activeChangeFilter = "all";

  function parseGitHubMarkdown(body) {
    let kind = "added";
    const summary = [];
    const changes = [];
    for (const rawLine of (body || "").split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line) continue;
      const lower = line.toLowerCase();
      if (lower.startsWith("#")) {
        if (lower.includes("fix")) kind = "fixed";
        else if (lower.includes("improv") || lower.includes("chang") || lower.includes("updat")) kind = "improved";
        else if (lower.includes("add") || lower.includes("new") || lower.includes("featur")) kind = "added";
        continue;
      }
      if (line.startsWith("- ") || line.startsWith("* ")) {
        const text = line.slice(2).replace(/\*\*/g, "").trim();
        if (text) changes.push({ kind, text });
      } else if (changes.length === 0 && !line.startsWith("```") && !line.startsWith(">")) {
        summary.push(line.replace(/\*\*/g, ""));
      }
    }
    return { summary: summary.join(" "), changes };
  }

  function mergeReleases(remote, base) {
    const map = new Map();
    base.forEach((r) => map.set(r.version, r));
    remote.forEach((r) => {
      const existing = map.get(r.version);
      if (existing) {
        map.set(r.version, {
          ...existing,
          ...r,
          summary: r.summary || existing.summary,
          changes: r.changes && r.changes.length ? r.changes : existing.changes,
          downloadURL: r.downloadURL || existing.downloadURL,
          releaseURL: r.releaseURL || existing.releaseURL,
        });
      } else {
        map.set(r.version, r);
      }
    });
    return Array.from(map.values()).sort((a, b) =>
      b.version.localeCompare(a.version, undefined, { numeric: true })
    );
  }

  function renderChangelog() {
    if (!changelogListEl) return;
    changelogListEl.innerHTML = "";

    loadedReleases.forEach((release, idx) => {
      const visibleChanges = (release.changes || []).filter(
        (c) => activeChangeFilter === "all" || c.kind === activeChangeFilter
      );
      if (activeChangeFilter !== "all" && visibleChanges.length === 0) return;

      const article = document.createElement("article");
      article.className = "release-entry";

      const head = document.createElement("div");
      head.className = "release-head";

      const left = document.createElement("div");
      left.className = "release-head-left";

      const ver = document.createElement("span");
      ver.className = "release-version";
      ver.textContent = `v${release.version}`;
      left.appendChild(ver);

      if (idx === 0) {
        const latestBadge = document.createElement("span");
        latestBadge.className = "release-badge-latest";
        latestBadge.textContent = "LATEST";
        left.appendChild(latestBadge);
      }

      if (release.date) {
        const dateEl = document.createElement("span");
        dateEl.className = "release-date";
        dateEl.textContent = release.date;
        left.appendChild(dateEl);
      }

      const actions = document.createElement("div");
      actions.className = "release-actions";

      if (release.downloadURL) {
        const dl = document.createElement("a");
        dl.href = release.downloadURL;
        dl.className = "btn btn-sm btn-ghost";
        dl.textContent = `VeloKeys-${release.version}.dmg ↓`;
        dl.setAttribute("download", "");
        actions.appendChild(dl);
      }

      if (release.releaseURL) {
        const gh = document.createElement("a");
        gh.href = release.releaseURL;
        gh.target = "_blank";
        gh.rel = "noopener noreferrer";
        gh.className = "btn btn-sm btn-ghost";
        gh.textContent = "Notes ↗";
        actions.appendChild(gh);
      }

      head.appendChild(left);
      head.appendChild(actions);
      article.appendChild(head);

      const title = document.createElement("h3");
      title.className = "release-title";
      title.textContent = release.title;
      article.appendChild(title);

      if (release.summary) {
        const summary = document.createElement("p");
        summary.className = "release-summary";
        summary.textContent = release.summary;
        article.appendChild(summary);
      }

      if (visibleChanges.length > 0) {
        const list = document.createElement("ul");
        list.className = "release-changes";
        visibleChanges.forEach((item) => {
          const li = document.createElement("li");
          li.className = "release-change-item";

          const pill = document.createElement("span");
          pill.className = `change-kind-pill change-kind-${item.kind}`;
          pill.textContent = item.kind;

          const text = document.createElement("span");
          text.textContent = item.text;

          li.appendChild(pill);
          li.appendChild(text);
          list.appendChild(li);
        });
        article.appendChild(list);
      }

      changelogListEl.appendChild(article);
    });
  }

  document.querySelectorAll(".changelog-filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeChangeFilter = btn.dataset.changeFilter || "all";
      document.querySelectorAll(".changelog-filter-btn").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      renderChangelog();
    });
  });

  async function hydrateChangelog() {
    renderChangelog();
    try {
      const localRes = await fetch("/releases.json");
      if (localRes.ok) {
        const manifest = await localRes.json();
        if (Array.isArray(manifest.releases) && manifest.releases.length) {
          loadedReleases = mergeReleases(manifest.releases, loadedReleases);
          if (changelogStatusEl) changelogStatusEl.textContent = "WEB FEED · SYNCED";
          renderChangelog();
        }
      }
    } catch {
      // Static fallback stays rendered on file:// previews
    }

    try {
      const ghRes = await fetch("https://api.github.com/repos/sanskardrolia/Velokey/releases?per_page=10", {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (ghRes.ok) {
        const ghReleases = await ghRes.json();
        const normalized = ghReleases
          .filter((r) => !r.draft && !r.prerelease)
          .map((r) => {
            const version = String(r.tag_name || "").replace(/^v/i, "");
            const dmg = (r.assets || []).find((a) => a.name.toLowerCase().endsWith(".dmg"));
            const parsed = parseGitHubMarkdown(r.body || "");
            return {
              version,
              title: r.name || `VeloKeys ${version}`,
              date: (r.published_at || "").slice(0, 10),
              summary: parsed.summary,
              downloadURL: dmg ? dmg.browser_download_url : null,
              releaseURL: r.html_url,
              changes: parsed.changes,
            };
          });
        if (normalized.length) {
          loadedReleases = mergeReleases(normalized, loadedReleases);
          if (changelogStatusEl) changelogStatusEl.textContent = "GITHUB RELEASES · LIVE";
          renderChangelog();
        }
      }
    } catch {
      // Offline / rate-limited silently keeps /releases.json data
    }
  }

  hydrateChangelog();
})();

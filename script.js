/* =========================================================
   CELESTIAL AUDIO ENGINE (Guaranteed Gesture Start + Echo + Comedy Twists)
   ========================================================= */
const SoundEngine = (() => {
  let ctx = null;
  let masterGain = null;
  let echoInput = null;
  let noiseBuffer = null;
  let unlocked = false;
  let twistTimer = null;
  let twistCallback = null;
  let muted = false;
  let celebrating = false;
  let audioPaused = false;
  const backgroundMusic = new Audio("Nhạc Free Fire Remix  Hưng Hack  Nhạc Game Sống Dai Là Huyền Thoại Cực Hot Tik Tok 2024 - Hưng Hack Official.mp3");
  backgroundMusic.loop = true;
  backgroundMusic.preload = 'none';
  backgroundMusic.volume = 0.55;

  function playBackground() {
    if (!unlocked || muted || audioPaused) return;
    backgroundMusic.play().catch((error) => {
      if (error.name === 'AbortError') return;
      document.dispatchEvent(new Event('music-unavailable'));
    });
  }

  function setupGraph() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) {
      ctx = new AC();
      masterGain = ctx.createGain();
      masterGain.gain.value = muted ? 0 : 0.55;
      masterGain.connect(ctx.destination);

      const delay = ctx.createDelay(1.0);
      delay.delayTime.value = 0.28;
      const feedback = ctx.createGain();
      feedback.gain.value = 0.34;
      const damp = ctx.createBiquadFilter();
      damp.type = 'lowpass';
      damp.frequency.value = 2100;

      echoInput = ctx.createGain();
      echoInput.gain.value = 0.4;
      echoInput.connect(delay);
      delay.connect(damp);
      damp.connect(feedback);
      feedback.connect(delay);
      damp.connect(masterGain);

      const sr = ctx.sampleRate;
      noiseBuffer = ctx.createBuffer(1, sr * 1.2, sr);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }
    return ctx;
  }

  function igniteAudio() {
    const firstStart = !unlocked;
    unlocked = true;
    audioPaused = false;
    playBackground();
    setupGraph();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    if (firstStart) {
      playCrystalSparkleChord();
      scheduleTwist();
    }
  }

  function celestaNote(freq, dur = 0.38, vol = 0.058, delay = 0) {
    if (!ctx) return;
    const now = ctx.currentTime + delay;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const g2 = ctx.createGain();
    g2.gain.value = 0.22;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc1.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    gain.connect(masterGain);
    gain.connect(echoInput);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + dur + 0.04);
    osc2.stop(now + dur + 0.04);
  }

  function playCrystalSparkleChord() {
    if (!ctx) return;
    [523.25, 659.25, 783.99, 987.77, 1318.5, 1567.98].forEach((f, idx) => {
      celestaNote(f, 0.85, 0.05, idx * 0.075);
    });
  }

  function playFireworkBoom() {
    if (!ctx || !noiseBuffer) return;
    const now = ctx.currentTime;

    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(118, now);
    sub.frequency.exponentialRampToValueAtTime(32, now + 0.3);
    subGain.gain.setValueAtTime(0.085, now);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
    sub.connect(subGain);
    subGain.connect(masterGain);
    sub.start(now);
    sub.stop(now + 0.34);

    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1650, now);
    bp.Q.value = 0.8;
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.045, now);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.58);
    src.connect(bp);
    bp.connect(nGain);
    nGain.connect(echoInput);
    src.start(now);
    src.stop(now + 0.62);
  }

  function playPowerOutageSfx() {
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.55);
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.62);

    const bNow = now + 1.45;
    const boing = ctx.createOscillator();
    const bGain = ctx.createGain();
    boing.type = 'sine';
    boing.frequency.setValueAtTime(175, bNow);
    boing.frequency.exponentialRampToValueAtTime(720, bNow + 0.14);
    boing.frequency.exponentialRampToValueAtTime(290, bNow + 0.28);
    boing.frequency.exponentialRampToValueAtTime(560, bNow + 0.42);
    bGain.gain.setValueAtTime(0.09, bNow);
    bGain.gain.exponentialRampToValueAtTime(0.0001, bNow + 0.48);
    boing.connect(bGain);
    bGain.connect(masterGain);
    boing.start(bNow);
    boing.stop(bNow + 0.5);
  }

  function playSneezeSfx() {
    if (!ctx) return;
    const now = ctx.currentTime;
    celestaNote(1180, 0.09, 0.055, 0);
    celestaNote(1480, 0.09, 0.055, 0.12);

    if (noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 1200;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now + 0.34);
      g.gain.linearRampToValueAtTime(0.11, now + 0.37);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);
      src.connect(hp);
      hp.connect(g);
      g.connect(masterGain);
      src.start(now + 0.34);
      src.stop(now + 0.66);
    }
  }

  function playSlideWahSfx() {
    if (!ctx) return;
    const now = ctx.currentTime;
    const slide = ctx.createOscillator();
    const sGain = ctx.createGain();
    slide.type = 'sine';
    slide.frequency.setValueAtTime(980, now);
    slide.frequency.exponentialRampToValueAtTime(190, now + 0.45);
    sGain.gain.setValueAtTime(0.065, now);
    sGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);
    slide.connect(sGain);
    sGain.connect(masterGain);
    slide.start(now);
    slide.stop(now + 0.5);

    [
      [392.0, 0.17, 0.52],
      [369.99, 0.17, 0.72],
      [349.23, 0.17, 0.92]
    ].forEach(([f, d, del]) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(f, now + del);
      g.gain.setValueAtTime(0.042, now + del);
      g.gain.exponentialRampToValueAtTime(0.0001, now + del + d);
      o.connect(g);
      g.connect(masterGain);
      o.start(now + del);
      o.stop(now + del + d + 0.02);
    });

    const last = ctx.createOscillator();
    const lGain = ctx.createGain();
    last.type = 'sawtooth';
    last.frequency.setValueAtTime(329.63, now + 1.12);
    last.frequency.linearRampToValueAtTime(261.63, now + 1.75);
    lGain.gain.setValueAtTime(0.044, now + 1.12);
    lGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
    last.connect(lGain);
    lGain.connect(masterGain);
    last.start(now + 1.12);
    last.stop(now + 1.84);
  }

  function playDudFireworkSfx() {
    if (!ctx) return;
    const now = ctx.currentTime;
    const dud = ctx.createOscillator();
    const dGain = ctx.createGain();
    dud.type = 'triangle';
    dud.frequency.setValueAtTime(340, now);
    dud.frequency.exponentialRampToValueAtTime(95, now + 0.24);
    dGain.gain.setValueAtTime(0.07, now);
    dGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
    dud.connect(dGain);
    dGain.connect(masterGain);
    dud.start(now);
    dud.stop(now + 0.28);

    setTimeout(() => playFireworkBoom(), 1150);
  }

  function scheduleTwist() {
    clearTimeout(twistTimer);
    if (audioPaused) return;
    const delayMs = 20000 + Math.random() * 6000;
    twistTimer = setTimeout(() => {
      if (!celebrating || document.hidden || ctx?.state !== 'running') {
        scheduleTwist();
        return;
      }
      const twistId = Math.floor(Math.random() * 4);
      if (twistId === 0) playPowerOutageSfx();
      else if (twistId === 1) playSneezeSfx();
      else if (twistId === 2) playSlideWahSfx();
      else playDudFireworkSfx();

      if (twistCallback) twistCallback(twistId);

      setTimeout(() => {
        scheduleTwist();
      }, 2900);
    }, delayMs);
  }

  function onTwist(cb) {
    twistCallback = cb;
  }

  return {
    igniteAudio,
    playFireworkBoom,
    celestaNote,
    onTwist,
    setCelebrating: (value) => { celebrating = value; },
    setMuted: (value) => {
      muted = value;
      backgroundMusic.muted = value;
      if (value) backgroundMusic.pause();
      else playBackground();
      if (masterGain) masterGain.gain.setTargetAtTime(muted ? 0 : 0.55, ctx.currentTime, 0.04);
    },
    setPaused: (value) => {
      audioPaused = value;
      if (value) {
        backgroundMusic.pause();
        clearTimeout(twistTimer);
        if (ctx) ctx.suspend().catch(() => {});
      } else {
        playBackground();
        if (ctx) ctx.resume().catch(() => {});
        if (unlocked) scheduleTwist();
      }
    },
    isUnlocked: () => unlocked
  };
})();

/* =========================================================
   PRE-RENDERED OPTICAL BLOOM SPRITE FACTORY
   ========================================================= */
function createGlowSprite(innerRgba, midRgba) {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const gCtx = c.getContext('2d');
  const g = gCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, innerRgba);
  g.addColorStop(0.28, midRgba);
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  gCtx.fillStyle = g;
  gCtx.fillRect(0, 0, 64, 64);
  return c;
}

// Preserve the original scene choreography while giving each chapter room to breathe.
const CHAPTERS = [
  { start: 0, scene: -1, name: 'Đánh thức vì sao' },
  { start: 4, scene: 0, name: 'Mở lối ngân hà' },
  { start: 8, scene: 2.5, name: 'Vũ điệu pha lê' },
  { start: 12, scene: 5.1, name: 'Khu rừng ngủ quên' },
  { start: 17, scene: 5.1, name: 'Ngôi làng dưới trăng' },
  { start: 21, scene: 8.1, name: 'Điều ước thức giấc' },
  { start: 24, scene: 10.1, name: 'Thắp sáng mùa đông' },
  { start: 29, scene: 13.65, name: 'Một mùa an lành' }
];

function getChapterTime(seconds) {
  const index = CHAPTERS.findLastIndex((chapter) => seconds >= chapter.start);
  const chapter = CHAPTERS[Math.max(0, index)];
  const next = CHAPTERS[index + 1];
  const progress = next ? Math.max(0, Math.min(1, (seconds - chapter.start) / (next.start - chapter.start))) : 1;
  const scene = next ? chapter.scene + (next.scene - chapter.scene) * progress : chapter.scene + (seconds - chapter.start);
  return { index: Math.max(0, index), progress, scene };
}

const WinterWorld = (() => {
  const canvas = document.getElementById('world-canvas');
  const ctx = canvas.getContext('2d');

  const SPRITES = {
    gold: createGlowSprite('rgba(255, 250, 232, 1)', 'rgba(240, 192, 102, 0.55)'),
    cyan: createGlowSprite('rgba(232, 255, 252, 1)', 'rgba(84, 224, 200, 0.45)'),
    crimson: createGlowSprite('rgba(255, 224, 224, 1)', 'rgba(224, 72, 82, 0.5)'),
    emerald: createGlowSprite('rgba(220, 255, 236, 1)', 'rgba(54, 204, 138, 0.45)'),
    white: createGlowSprite('rgba(255, 255, 255, 1)', 'rgba(230, 240, 255, 0.4)')
  };

  let w = 0;
  let h = 0;
  let dpr = 1;
  let started = false;
  let showStartTime = 0;
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = motionPreference.matches;
  let suspendedAt = null;
  let animationId = null;
  let lastFrameTime = 0;
  let activeChapter = -1;
  let lastAmbientFirework = 29;
  let pointer = { x: 0, y: 0 };
  let gesture = null;
  let rotationVelocity = 0;
  let wishPulse = 0;
  const lightWaves = [];
  const ribbonTrail = [];
  const celebrationBursts = [];
  const startButton = document.getElementById('start-button');
  const stage = document.getElementById('stage-overlay');
  const controls = document.getElementById('playback-controls');

  let blackoutFactor = 1.0;
  let windGust = 0;
  let wobbleDecay = 0;
  let sleighTumble = 0;

  const warpStars = [];
  const CONSTELLATION_PTS = [
    [0, -0.32],
    [-0.1, -0.14], [0.1, -0.14],
    [-0.18, 0.04], [0.18, 0.04],
    [-0.26, 0.24], [0.26, 0.24],
    [0, 0.24]
  ];
  const CONSTELLATION_EDGES = [
    [0, 1], [0, 2], [1, 2],
    [1, 3], [2, 4], [3, 4],
    [3, 5], [4, 6], [5, 7], [6, 7]
  ];

  const clouds = [];
  const bgStars = [];
  const snow = [];
  const cabins = [];
  const smokePuffs = [];
  const skyLanterns = [];
  const iceCracks = [];
  const pineMass = [];
  const spiralRibbons = [];
  const jewelOrnaments = [];
  const fireworks = [];
  const fairyDust = [];
  const shootingStars = [];
  const shockwaves = [];

  let flakeShattered = false;
  let cometStruck = false;
  let apexFlashAlpha = 0;
  let apexBurstDone = false;

  const sleigh = { x: -180, yRatio: 0.21, speed: 1.18 };

  const FW_KEYS = ['gold', 'crimson', 'emerald', 'cyan', 'white'];
  const FW_COLORS = ['#ffecb8', '#ff7582', '#6ef0b8', '#8cf2ea', '#ffffff'];
  const JEWEL_COLORS = ['#b52940', '#e8bc68', '#2e9479', '#f4ebd2', '#c54b35'];
  const JEWEL_SPRITES = JEWEL_COLORS.map((color) => {
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 48;
    const paint = sprite.getContext('2d');
    const glass = paint.createRadialGradient(17, 15, 1, 24, 24, 22);
    glass.addColorStop(0, '#fff7de');
    glass.addColorStop(0.18, color);
    glass.addColorStop(0.68, color);
    glass.addColorStop(1, '#152724');
    paint.fillStyle = glass;
    paint.beginPath();
    paint.arc(24, 24, 22, 0, Math.PI * 2);
    paint.fill();
    paint.strokeStyle = 'rgba(255, 246, 216, .6)';
    paint.lineWidth = 1.5;
    paint.beginPath();
    paint.arc(23, 23, 18, 3.7, 4.65);
    paint.stroke();
    return sprite;
  });

  function getLayout() {
    const isLandscape = w >= 860 || (w >= 600 && h < 520);
    if (isLandscape) {
      const treeH = Math.min(h * 0.61, 570);
      return {
        isLandscape,
        treeX: w * 0.30,
        horizonY: h * 0.76,
        treeH,
        treeR: treeH * 0.37
      };
    }
    const treeH = Math.min(h * (h <= 620 ? 0.28 : 0.35), 350);
    return {
      isLandscape: false,
      treeX: w * 0.5,
      horizonY: h * (h <= 620 ? 0.40 : h <= 740 ? 0.47 : 0.51),
      treeH,
      treeR: Math.min(w * 0.31, treeH * 0.38)
    };
  }

  function buildWorld() {
    warpStars.length = 0;
    clouds.length = 0;
    bgStars.length = 0;
    snow.length = 0;
    cabins.length = 0;
    skyLanterns.length = 0;
    iceCracks.length = 0;
    pineMass.length = 0;
    spiralRibbons.length = 0;
    jewelOrnaments.length = 0;

    for (let i = 0; i < 230; i++) {
      warpStars.push({
        x: (Math.random() - 0.5) * 2.2,
        y: (Math.random() - 0.5) * 2.2,
        z: Math.random() * 1.6 + 0.1
      });
    }

    for (let i = 0; i < 16; i++) {
      clouds.push({
        x: Math.random() * w,
        y: (i / 16) * h * 1.1,
        rx: 140 + Math.random() * 200,
        ry: 36 + Math.random() * 40,
        alpha: 0.06 + Math.random() * 0.08
      });
    }

    const starCount = Math.min(190, Math.floor((w * h) / 7000));
    for (let i = 0; i < starCount; i++) {
      bgStars.push({
        x: Math.random() * w,
        y: Math.random() * h * 0.72,
        r: Math.random() * 1.6 + 0.35,
        phase: Math.random() * Math.PI * 2,
        speed: 0.01 + Math.random() * 0.025
      });
    }

    const snowCount = Math.min(175, Math.floor((w * h) / 8500));
    for (let i = 0; i < snowCount; i++) {
      const depth = Math.random();
      snow.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: depth > 0.87 ? 2.5 + Math.random() * 2.5 : 0.8 + Math.random() * 1.8,
        vy: 0.45 + depth * 1.25,
        vx: (Math.random() - 0.5) * 0.35,
        phase: Math.random() * Math.PI * 2,
        alpha: depth > 0.87 ? 0.34 : 0.25 + Math.random() * 0.55,
        bokeh: depth > 0.88
      });
    }

    const cabinCount = Math.max(5, Math.floor(w / 170));
    for (let i = 0; i < cabinCount; i++) {
      cabins.push({
        xNorm: 0.07 + (i / cabinCount) * 0.86 + (Math.random() - 0.5) * 0.04,
        w: 15 + Math.random() * 10,
        h: 12 + Math.random() * 7,
        phase: Math.random() * Math.PI * 2
      });
    }

    for (let i = 0; i < 16; i++) {
      skyLanterns.push({
        x: Math.random() * w,
        y: Math.random() * h * 0.72,
        vy: 0.16 + Math.random() * 0.22,
        sway: Math.random() * Math.PI * 2,
        size: 3.4 + Math.random() * 3.0
      });
    }

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + (Math.random() - 0.5) * 0.22;
      iceCracks.push({
        angle: a,
        len: 0.65 + Math.random() * 0.8,
        kink: (Math.random() - 0.5) * 0.35
      });
    }

    const PINE_COLS = ['#22654e', '#348466', '#4f9e79', '#123e32', '#c9e2d7'];
    for (let i = 0; i < 2100; i++) {
      const p = Math.random();
      const tierWave = 0.78 + 0.22 * Math.sin(p * Math.PI * 5.2);
      const maxR = (0.04 + Math.pow(p, 0.92) * 0.96) * tierWave;
      const r = maxR * (0.34 + Math.random() * 0.68);
      const angle = Math.random() * Math.PI * 2;
      const isSnowTip = r > maxR * 0.86 && Math.random() > 0.65;
      pineMass.push({
        p,
        r,
        angle,
        swirlAngle: angle + (1 - p) * 11,
        size: isSnowTip ? 0.8 + Math.random() : 1.2 + Math.random() * 1.2,
        needleAngle: angle,
        color: isSnowTip ? PINE_COLS[4] : PINE_COLS[i % 4],
        delay: (1 - p) * 0.48
      });
    }

    for (let strand = 0; strand < 2; strand++) {
      const strandPts = [];
      for (let i = 0; i < 130; i++) {
        const p = i / 129;
        const angle = p * Math.PI * 2 * 4.5 + strand * Math.PI;
        const r = 0.03 + Math.pow(p, 0.93) * 0.98;
        strandPts.push({
          p,
          r,
          angle,
          size: 1.3 + (i % 3) * 0.45,
          phase: i * 0.3,
          delay: (1 - p) * 0.52,
          spriteKey: i % 5 === 0 ? 'white' : 'gold'
        });
      }
      spiralRibbons.push(strandPts);
    }

    for (let i = 0; i < 30; i++) {
      const p = 0.16 + (i / 30) * 0.78;
      const tierWave = 0.8 + 0.2 * Math.sin(p * Math.PI * 5.2);
      const r = (0.04 + Math.pow(p, 0.92) * 0.96) * tierWave;
      const cIdx = i % JEWEL_COLORS.length;
      jewelOrnaments.push({
        p,
        r,
        angle: i * 2.39996,
        size: 4.6 + (i % 3) * 1.2,
        color: JEWEL_COLORS[cIdx],
        texture: JEWEL_SPRITES[cIdx],
        spriteKey: cIdx === 0 ? 'crimson' : cIdx === 2 ? 'emerald' : 'gold',
        delay: 0.35 + (1 - p) * 0.42,
        isSurvivorBulb: i === 7
      });
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildWorld();
    if (reducedMotion || suspendedAt !== null) render(suspendedAt ?? performance.now(), true);
  }

  function launchFirework(originX, originY, silent = false, particleCount = 62) {
    if (reducedMotion || document.hidden || fireworks.length > 700) return;
    const layout = getLayout();
    const cx = originX ?? w * (0.14 + Math.random() * 0.72);
    const cy = originY ?? layout.horizonY * (0.17 + Math.random() * 0.42);
    const pick = Math.floor(Math.random() * FW_COLORS.length);
    const color = FW_COLORS[pick];
    const spriteKey = FW_KEYS[pick];
    const isWillow = particleCount > 20 && Math.random() > 0.45;

    for (let i = 0; i < particleCount; i++) {
      const a = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.14;
      const spd = particleCount < 10 ? 0.9 + Math.random() * 1.1 : (isWillow ? 2.2 + Math.random() * 3.4 : 2.0 + Math.random() * 5.0);
      fireworks.push({
        x: cx,
        y: cy,
        px: cx,
        py: cy,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        life: 1,
        decay: particleCount < 10 ? 0.025 : (isWillow ? 0.0085 + Math.random() * 0.006 : 0.012 + Math.random() * 0.01),
        gravity: isWillow ? 0.055 : 0.04,
        drag: isWillow ? 0.972 : 0.982,
        size: particleCount < 10 ? 1.5 : 1.5 + Math.random() * 1.8,
        color: i % 4 === 0 ? '#ffffff' : color,
        spriteKey: i % 4 === 0 ? 'white' : spriteKey
      });
    }
    if (!silent) SoundEngine.playFireworkBoom();
  }

  function spawnShootingStar(sx, sy, vx, vy) {
    shootingStars.push({
      x: sx ?? w * (0.1 + Math.random() * 0.65),
      y: sy ?? h * (0.06 + Math.random() * 0.18),
      vx: vx ?? (8 + Math.random() * 4),
      vy: vy ?? (3.2 + Math.random() * 2),
      len: 95 + Math.random() * 55,
      life: 1
    });
  }

  function easeOutCubic(v) {
    return 1 - Math.pow(1 - Math.max(0, Math.min(1, v)), 3);
  }

  function drawStar(cx, cy, outerR, innerR, alpha, anamorphicFlare = 0) {
    if (alpha <= 0.02) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = alpha;

    const haloSize = outerR * 5.5;
    ctx.drawImage(SPRITES.gold, cx - haloSize, cy - haloSize, haloSize * 2, haloSize * 2);

    if (anamorphicFlare > 0.02) {
      const flW = w * 0.48 * anamorphicFlare;
      const fg = ctx.createLinearGradient(cx - flW, cy, cx + flW, cy);
      fg.addColorStop(0, 'transparent');
      fg.addColorStop(0.5, `rgba(255, 246, 212, ${0.9 * anamorphicFlare})`);
      fg.addColorStop(1, 'transparent');
      ctx.fillStyle = fg;
      ctx.fillRect(cx - flW, cy - 2.2, flW * 2, 4.4);
    }

    ctx.strokeStyle = `rgba(255, 245, 212, ${0.6 * alpha})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx - outerR * 3.2, cy);
    ctx.lineTo(cx + outerR * 3.2, cy);
    ctx.moveTo(cx, cy - outerR * 3.2);
    ctx.lineTo(cx, cy + outerR * 3.2);
    ctx.stroke();

    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = `rgba(255, 240, 186, ${alpha})`;
    ctx.fill();
    ctx.restore();
  }

  function drawSculptedPineTree(tx, topY, baseLineY, treeH, treeR, alpha, power) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    const tiers = 5;
    const bodyBottom = baseLineY - treeH * 0.08;
    const totalSpan = bodyBottom - (topY + treeH * 0.04);

    for (let i = tiers - 1; i >= 0; i--) {
      const tTopFrac = i / tiers;
      const tBotFrac = (i + 1.15) / tiers;
      const yApex = topY + treeH * 0.04 + tTopFrac * totalSpan * 0.82;
      const yRim = Math.min(bodyBottom, topY + treeH * 0.04 + tBotFrac * totalSpan);
      const halfW = treeR * (0.28 + (i / (tiers - 1)) * 0.66);

      const g = ctx.createLinearGradient(tx, yApex, tx, yRim);
      g.addColorStop(0, `rgba(18, 86, 62, ${0.72 * (0.35 + 0.65 * power)})`);
      g.addColorStop(1, `rgba(6, 32, 24, ${0.85 * (0.35 + 0.65 * power)})`);

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(tx, yApex);
      ctx.quadraticCurveTo(tx - halfW * 0.55, (yApex + yRim) * 0.55, tx - halfW, yRim - 4);
      ctx.quadraticCurveTo(tx - halfW * 0.5, yRim + 10, tx, yRim + 6);
      ctx.quadraticCurveTo(tx + halfW * 0.5, yRim + 10, tx + halfW, yRim - 4);
      ctx.quadraticCurveTo(tx + halfW * 0.55, (yApex + yRim) * 0.55, tx, yApex);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = `rgba(198, 240, 232, ${0.18 * (0.3 + 0.7 * power)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(tx - halfW, yRim - 4);
      ctx.quadraticCurveTo(tx - halfW * 0.5, yRim + 10, tx, yRim + 6);
      ctx.quadraticCurveTo(tx + halfW * 0.5, yRim + 10, tx + halfW, yRim - 4);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawAuroraCurtains(layout, sweepFrac, t, blackout) {
    if (sweepFrac <= 0.01) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = sweepFrac * (0.35 + 0.65 * blackout);
    const maxW = w * sweepFrac;

    for (let band = 0; band < 2; band++) {
      const baseY = layout.horizonY * (0.25 + band * 0.13);
      const step = 20;
      for (let x = 0; x <= maxW; x += step) {
        const wave = Math.sin(x * 0.005 + t * (0.65 + band * 0.25) + band) * 32
          + Math.cos(x * 0.011 - t * 0.4) * 16;
        const yBot = baseY + wave;
        const rayH = 70 + Math.sin(x * 0.02 + t * 1.4) * 26;
        const rayAlpha = 0.04 + 0.06 * (0.5 + 0.5 * Math.sin(x * 0.018 - t * 1.8));

        const rg = ctx.createLinearGradient(x, yBot - rayH, x, yBot + 18);
        rg.addColorStop(0, 'transparent');
        rg.addColorStop(0.55, band === 0
          ? `rgba(60, 224, 174, ${rayAlpha})`
          : `rgba(128, 176, 255, ${rayAlpha * 0.8})`);
        rg.addColorStop(1, 'transparent');

        ctx.fillStyle = rg;
        ctx.fillRect(x, yBot - rayH, step + 1, rayH + 18);
      }
    }
    ctx.restore();
  }

  function drawMoonAndPondPath(layout, alpha, t, blackout) {
    if (alpha <= 0.01) return;
    const moonX = layout.isLandscape ? w * 0.16 : w * 0.21;
    const moonY = layout.horizonY * 0.23;
    const moonR = Math.max(16, Math.min(w, h) * 0.028);

    ctx.save();
    ctx.globalAlpha = alpha * (0.35 + 0.65 * blackout);

    const corona = ctx.createRadialGradient(moonX, moonY, moonR * 0.8, moonX, moonY, moonR * 6.5);
    corona.addColorStop(0, 'rgba(255, 248, 224, 0.45)');
    corona.addColorStop(0.35, 'rgba(210, 232, 240, 0.12)');
    corona.addColorStop(1, 'transparent');
    ctx.fillStyle = corona;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR * 6.5, 0, Math.PI * 2);
    ctx.fill();

    const disc = ctx.createRadialGradient(moonX - moonR * 0.25, moonY - moonR * 0.25, 2, moonX, moonY, moonR);
    disc.addColorStop(0, '#fffdf5');
    disc.addColorStop(1, '#e8dec2');
    ctx.fillStyle = disc;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
    ctx.fill();

    const pondH = h - layout.horizonY;
    for (let i = 0; i < 16; i++) {
      const frac = i / 16;
      const ry = layout.horizonY + 8 + frac * pondH * 0.72;
      const rippleW = (moonR * 1.4) + frac * moonR * 2.2 + Math.sin(t * 3 + i) * 6;
      const rx = moonX + Math.sin(t * 2.4 + i * 0.8) * 5;
      ctx.fillStyle = `rgba(255, 246, 214, ${(1 - frac) * 0.14})`;
      ctx.fillRect(rx - rippleW * 0.5, ry, rippleW, 2.2);
    }
    ctx.restore();
  }

  function drawCelestialAstrolabe(cx, cy, radius, rot, alpha) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = `rgba(255, 232, 168, ${0.46 * alpha})`;
    ctx.lineWidth = 1.3;

    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.setLineDash([4, 8]);
    ctx.arc(0, 0, radius * 0.72, rot, rot + Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    for (let i = 0; i < 8; i++) {
      const a = rot + (i * Math.PI) / 4;
      const r1 = radius * 0.76;
      const r2 = radius * (i % 2 === 0 ? 1.1 : 0.92);
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
      ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawGeometricSnowflake(cx, cy, radius, rot, alpha) {
    if (alpha <= 0.01 || radius <= 2) return;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = `rgba(220, 248, 245, ${0.84 * alpha})`;
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';

    for (let arm = 0; arm < 6; arm++) {
      ctx.save();
      ctx.rotate((arm * Math.PI) / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -radius);
      const b1 = -radius * 0.42;
      const b2 = -radius * 0.7;
      ctx.moveTo(0, b1);
      ctx.lineTo(-radius * 0.18, b1 - radius * 0.14);
      ctx.moveTo(0, b1);
      ctx.lineTo(radius * 0.18, b1 - radius * 0.14);
      ctx.moveTo(0, b2);
      ctx.lineTo(-radius * 0.14, b2 - radius * 0.11);
      ctx.moveTo(0, b2);
      ctx.lineTo(radius * 0.14, b2 - radius * 0.11);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawSleighAt(sx, sy, t, scale = 1, alpha = 0.78) {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale(scale, scale);
    if (sleighTumble > 0.02) {
      ctx.rotate(Math.sin(t * 18) * 0.45 * sleighTumble);
      sleighTumble *= 0.965;
    }
    ctx.fillStyle = `rgba(255, 238, 194, ${alpha})`;

    ctx.beginPath();
    ctx.moveTo(-26, 4);
    ctx.quadraticCurveTo(-18, 12, 0, 10);
    ctx.lineTo(8, 2);
    ctx.lineTo(-18, 2);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = `rgba(255, 238, 194, ${alpha})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-28, 12);
    ctx.quadraticCurveTo(-10, 14, 12, 11);
    ctx.stroke();

    for (let r = 1; r <= 3; r++) {
      const rx = 18 + r * 18;
      const ry = Math.sin(t * 7 + r) * 2.5;
      ctx.beginPath();
      ctx.ellipse(rx, ry + 3, 5.5, 2.8, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(8, 5);
      ctx.lineTo(rx, ry + 3);
      ctx.strokeStyle = `rgba(255, 238, 194, ${alpha * 0.5})`;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawVillageAndMountains(layout, panOffset, revealAlpha, flashBright, t) {
    if (revealAlpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = revealAlpha;
    const hy = layout.horizonY;

    ctx.fillStyle = '#071522';
    ctx.beginPath();
    ctx.moveTo(0, hy);
    for (let x = 0; x <= w; x += w / 12) {
      const peak = Math.sin((x + panOffset * 0.4) * 0.0045 + 1.2) * 38 + Math.cos((x + panOffset * 0.4) * 0.011) * 18;
      ctx.lineTo(x, hy - 30 - Math.abs(peak));
    }
    ctx.lineTo(w, hy);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#041017';
    ctx.beginPath();
    ctx.moveTo(0, hy);
    for (let x = 0; x <= w; x += 26) {
      const px = x + panOffset * 0.8;
      const treeSpire = (Math.sin(px * 0.14) > 0.3 ? 16 : 5) + Math.sin(px * 0.008) * 12;
      ctx.lineTo(x, hy - treeSpire);
    }
    ctx.lineTo(w, hy);
    ctx.closePath();
    ctx.fill();

    for (const c of cabins) {
      const cx = ((c.xNorm * w - panOffset * 0.9) % w + w) % w;
      if (Math.abs(cx - layout.treeX) < layout.treeR * 0.78) continue;
      const cy = hy - c.h;

      ctx.fillStyle = '#08131b';
      ctx.fillRect(cx, cy, c.w, c.h);
      ctx.beginPath();
      ctx.moveTo(cx - 3, cy);
      ctx.lineTo(cx + c.w / 2, cy - 8);
      ctx.lineTo(cx + c.w + 3, cy);
      ctx.closePath();
      ctx.fill();

      if (frame % 26 === 0 && Math.random() > 0.4) {
        smokePuffs.push({
          x: cx + c.w * 0.72,
          y: cy - 8,
          vx: 0.18 + Math.random() * 0.2,
          vy: -0.35 - Math.random() * 0.2,
          r: 2.2,
          life: 0.7
        });
      }

      const flicker = (0.65 + 0.35 * Math.sin(t * 3 + c.phase)) * blackoutFactor;
      ctx.fillStyle = `rgba(255, 206, 118, ${0.9 * flicker})`;
      ctx.fillRect(cx + 3, cy + 3, 4, 4);
      if (c.w > 17) ctx.fillRect(cx + c.w - 7, cy + 3, 4, 4);

      ctx.fillStyle = `rgba(255, 206, 118, ${0.14 * flicker})`;
      ctx.fillRect(cx + 2, hy + 4, c.w - 4, 14);
    }

    const mist = ctx.createLinearGradient(0, hy - 22, 0, hy + 20);
    mist.addColorStop(0, 'transparent');
    mist.addColorStop(0.5, `rgba(120, 200, 195, ${0.12 + 0.08 * flashBright})`);
    mist.addColorStop(1, 'transparent');
    ctx.fillStyle = mist;
    ctx.fillRect(0, hy - 22, w, 42);

    ctx.restore();
  }

  function applyComedyTwist(twistId) {
    if (twistId === 0) {
      blackoutFactor = 0.06;
      document.body.classList.add('is-blackout');
      setTimeout(() => {
        blackoutFactor = 1.0;
        document.body.classList.remove('is-blackout');
        launchFirework(undefined, undefined, true);
      }, 1450);
    } else if (twistId === 1) {
      wobbleDecay = 1;
      windGust = 5.2;
      const layout = getLayout();
      for (let i = 0; i < 28; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 1.8 + Math.random() * 3.8;
        fairyDust.push({
          x: layout.treeX,
          y: layout.horizonY - layout.treeH - 12,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          size: 2 + Math.random() * 2,
          life: 1
        });
      }
    } else if (twistId === 2) {
      sleighTumble = 1.0;
      const layout = getLayout();
      const sy = layout.horizonY * sleigh.yRatio;
      for (let i = 0; i < 20; i++) {
        fairyDust.push({
          x: Math.max(40, Math.min(w - 40, sleigh.x)),
          y: sy,
          vx: (Math.random() - 0.5) * 4,
          vy: (Math.random() - 0.5) * 4,
          size: 2.2,
          life: 1
        });
      }
    } else {
      const fx = w * (0.28 + Math.random() * 0.44);
      const fy = h * 0.24;
      launchFirework(fx, fy, true, 5);
      setTimeout(() => launchFirework(fx, fy - 35, true, 90), 1150);
    }
  }

  function drawNight(t) {
    const sky = ctx.createLinearGradient(0, 0, w * 0.6, h);
    sky.addColorStop(0, '#02090e');
    sky.addColorStop(0.55, '#09232b');
    sky.addColorStop(1, '#030c12');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    const haze = ctx.createRadialGradient(w * 0.5, h * 0.55, 0, w * 0.5, h * 0.55, w * 0.65);
    haze.addColorStop(0, 'rgba(43, 103, 101, .18)');
    haze.addColorStop(1, 'transparent');
    ctx.fillStyle = haze;
    ctx.fillRect(0, 0, w, h);
    for (const star of bgStars) {
      const alpha = 0.25 + (Math.sin(t * 0.5 + star.phase) + 1) * 0.22;
      ctx.fillStyle = `rgba(223, 237, 228, ${alpha})`;
      ctx.beginPath();
      ctx.arc(star.x + pointer.x * 3, star.y, star.r * 0.65, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawForestLayer(baseline, height, color, travel, count, snowAlpha = 0) {
    ctx.fillStyle = color;
    for (let i = -1; i <= count; i++) {
      const seed = Math.sin(i * 127.1 + height) * 0.5 + 0.5;
      const x = ((i * w / count + travel) % (w + w / count) + w + w / count) % (w + w / count) - w / count / 2;
      const treeH = height * (0.55 + seed * 0.65);
      const halfW = treeH * 0.24;
      ctx.fillRect(x - treeH * 0.025, baseline - treeH * 0.3, treeH * 0.05, treeH * 0.3);
      for (let tier = 0; tier < 6; tier++) {
        const y = baseline - treeH + tier * treeH * 0.14;
        const width = halfW * (0.25 + tier * 0.15);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x - width * 0.25, y + treeH * 0.14, x - width, y + treeH * 0.26);
        ctx.quadraticCurveTo(x, y + treeH * 0.23, x + width, y + treeH * 0.26);
        ctx.quadraticCurveTo(x + width * 0.25, y + treeH * 0.14, x, y);
        ctx.fill();
        if (snowAlpha) {
          ctx.strokeStyle = `rgba(177, 217, 210, ${snowAlpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x - width * 0.92, y + treeH * 0.25);
          ctx.quadraticCurveTo(x - width * 0.35, y + treeH * 0.21, x, y + treeH * 0.23);
          ctx.stroke();
        }
      }
    }
  }

  function drawOpening(t, progress = 0) {
    drawNight(t);
    const cx = w * 0.5;
    const cy = h * 0.48 - progress * h * 0.04;
    const radius = Math.min(w, h) * (0.18 + progress * 0.13);
    drawAuroraCurtains({ horizonY: h * 0.9 }, 1, t * 0.2, 0.6);
    drawForestLayer(h * 0.96, h * 0.18, '#0b242b', pointer.x * 7, 23);
    drawForestLayer(h * 1.05, h * 0.21, '#031218', pointer.x * 14, 15);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.globalCompositeOperation = 'lighter';
    for (let ring = 0; ring < 3; ring++) {
      ctx.save();
      ctx.rotate(t * (0.025 + ring * 0.015) + ring * 0.9);
      ctx.strokeStyle = `rgba(218, 189, 127, ${0.18 + ring * 0.06})`;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * (1 + ring * 0.24), radius * (0.65 + ring * 0.18), 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    for (let i = 0; i < 64; i++) {
      const a = i * 2.39996 + t * 0.08;
      const r = radius * (0.4 + (i % 13) / 10) * (1 - progress * 0.45);
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r * 0.65;
      const size = i % 7 === 0 ? 7 : 3;
      ctx.globalAlpha = 0.3 + (Math.sin(i + t) + 1) * 0.18;
      ctx.drawImage(SPRITES.gold, x - size, y - size, size * 2, size * 2);
    }
    ctx.restore();
    drawCelestialAstrolabe(cx, cy, radius * 0.78, -t * 0.08, 0.65);
    drawStar(cx, cy, (15 + progress * 12) * (1 + Math.sin(t * 1.3) * 0.04), 6, 0.95, 0.12 + progress * 0.25);
    if (progress > 0.65) {
      const fade = (progress - 0.65) / 0.35;
      ctx.fillStyle = `rgba(2, 9, 14, ${fade})`;
      ctx.fillRect(0, 0, w, h);
    }
  }

  function drawForestJourney(progress, t) {
    ctx.save();
    const alpha = Math.min(1, progress / 0.14, (1 - progress) / 0.18);
    ctx.globalAlpha = Math.max(0, alpha);
    drawNight(t);
    const horizon = h * 0.65;
    drawAuroraCurtains({ horizonY: horizon }, 1, t * 0.25, 1);
    drawMoonAndPondPath({ horizonY: horizon, isLandscape: true }, 0.6, t, 1);
    const snowGround = ctx.createLinearGradient(0, horizon - 40, 0, h);
    snowGround.addColorStop(0, '#315354');
    snowGround.addColorStop(1, '#07151c');
    ctx.fillStyle = snowGround;
    ctx.beginPath();
    ctx.moveTo(0, horizon);
    ctx.quadraticCurveTo(w * 0.5, horizon - 60, w, horizon + 20);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.fill();
    drawForestLayer(horizon, h * 0.22, '#183b40', -progress * w * 0.06, 22, 0.18);
    drawForestLayer(horizon + h * 0.1, h * 0.42, '#0b272e', -progress * w * 0.18, 11, 0.26);
    drawForestLayer(h * 1.15, h * 0.75, '#04151d', -progress * w * 0.5, 5, 0.25);
    // A single light leads the eye through the foreground trees to the village.
    const leadX = w * (0.3 + progress * 0.4);
    const leadY = horizon - h * 0.12 - Math.sin(progress * Math.PI * 2) * h * 0.06;
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 50; i++) {
      const tail = i / 50;
      const x = leadX - tail * w * 0.28;
      const y = leadY + Math.sin(t * 1.5 - tail * 5) * 18 * tail;
      const size = (1 - tail) * 12 + 2;
      ctx.globalAlpha = alpha * (1 - tail) * 0.5;
      ctx.drawImage(SPRITES.gold, x - size, y - size, size * 2, size * 2);
    }
    ctx.globalAlpha = alpha;
    drawStar(leadX, leadY, 8, 3, 1, 0.08);
    ctx.restore();
  }

  function updateChapter(seconds) {
    const state = getChapterTime(seconds);
    if (state.index !== activeChapter) {
      activeChapter = state.index;
      if (activeChapter === CHAPTERS.length - 1) {
        stage.hidden = false;
        controls.hidden = false;
        document.body.classList.add('is-revealed');
        SoundEngine.setCelebrating(!reducedMotion);
        canvas.tabIndex = 0;
        canvas.setAttribute('aria-label', 'Cây thông tương tác: chạm cây để thắp đèn, chạm sao để gửi điều ước, vuốt để xoay. Phím mũi tên để xoay, Enter để gửi điều ước, M để tắt bật nhạc.');
      }
    }
    return state;
  }

  function queueFrame() {
    if (!reducedMotion && suspendedAt === null) animationId = requestAnimationFrame(render);
  }

  function lightBoost(p) {
    let boost = wishPulse * 0.45;
    for (const wave of lightWaves) {
      const distance = Math.abs(p - (wave.origin - wave.age * 0.75));
      boost += Math.max(0, 1 - distance / 0.16) * Math.max(0, 1 - wave.age / 2);
    }
    return Math.min(1, boost);
  }

  function drawWishCanopy(layout, t) {
    if (wishPulse < 0.015) return;
    const top = layout.horizonY - layout.treeH;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 72; i++) {
      const phase = i / 72;
      const angle = phase * Math.PI * 2 + t * 0.3;
      const spread = (1 - wishPulse) * 2 + 0.2;
      const radius = layout.treeR * spread * (0.4 + (i % 5) * 0.15);
      const x = layout.treeX + Math.cos(angle) * radius;
      const y = top + Math.sin(angle) * radius * 0.5 + (1 - wishPulse) * layout.treeH * phase;
      const size = (i % 4 === 0 ? 11 : 5) * wishPulse;
      ctx.globalAlpha = wishPulse * 0.65;
      ctx.drawImage(i % 3 ? SPRITES.gold : SPRITES.cyan, x - size, y - size, size * 2, size * 2);
    }
    ctx.restore();
  }

  function illuminateTree(x, y, star = false) {
    const layout = getLayout();
    const origin = Math.max(0.1, Math.min(1, (y - layout.horizonY + layout.treeH) / layout.treeH));
    if (lightWaves.length >= 4) lightWaves.shift();
    lightWaves.push({ origin: star ? 1 : origin, age: 0 });
    SoundEngine.celestaNote([523.25, 659.25, 783.99, 1046.5][Math.min(3, Math.floor((1 - origin) * 4))], 0.8, 0.045);
    if (star) {
      wishPulse = 1;
      apexFlashAlpha = 0.45;
      if (!reducedMotion && celebrationBursts.length < 6) {
        const now = (performance.now() - showStartTime) / 1000;
        [-1, 1, 0].forEach((side, i) => celebrationBursts.push({
          at: now + 0.25 + i * 0.45,
          x: layout.treeX + side * Math.min(w * 0.22, layout.treeR * 1.6),
          y: Math.max(50, layout.horizonY - layout.treeH * (0.75 + i * 0.06))
        }));
      }
      [659.25, 783.99, 1046.5, 1318.5].forEach((note, i) => SoundEngine.celestaNote(note, 1.1, 0.035, i * 0.1));
    }
    if (!reducedMotion) {
      shockwaves.push({ r: 6, alpha: 0.65 });
      for (let i = 0; i < 22 && fairyDust.length < 200; i++) {
        const angle = i / 22 * Math.PI * 2;
        fairyDust.push({ x, y, vx: Math.cos(angle) * 2, vy: Math.sin(angle) * 2 - 1, size: 1.5, life: 1 });
      }
    } else render(performance.now(), true);
  }

  function interactAt(x, y) {
    const layout = getLayout();
    const top = layout.horizonY + 4 - layout.treeH;
    if (Math.hypot(x - layout.treeX, y - top) < Math.max(30, layout.treeR * 0.23)) {
      illuminateTree(x, y, true);
    } else if (y > top && y < layout.horizonY + 24 && Math.abs(x - layout.treeX) < layout.treeR * Math.max(0.2, (y - top) / layout.treeH) + 18) {
      illuminateTree(x, y);
    } else launchFirework(x, Math.min(y, layout.horizonY - 25), false, 90);
  }

  let frame = 0;
  let rotation = 0;

  function render(now, force = false) {
    if (!force && now - lastFrameTime < 1000 / 60 - 1) {
      queueFrame();
      return;
    }
    lastFrameTime = now;
    frame += 1;
    const layout = getLayout();

    // =========================================================
    // SCENE 0 (WAITING FOR TOUCH): Pulsing Celestial Star Orb
    // =========================================================
    if (!started) {
      drawOpening(reducedMotion ? 0 : now / 1000);
      queueFrame();
      return;
    }

    const seconds = reducedMotion ? 30 : (now - showStartTime) / 1000;
    const chapter = updateChapter(seconds);
    if (chapter.index === 0) {
      drawOpening(seconds, chapter.progress);
      queueFrame();
      return;
    }
    const elapsed = chapter.scene;
    const t = reducedMotion ? 14 : elapsed;

    windGust *= 0.965;
    if (wobbleDecay > 0.005) wobbleDecay *= 0.93;
    else wobbleDecay = 0;
    const wobbleX = Math.sin(frame * 0.7) * 14 * wobbleDecay;
    if (apexFlashAlpha > 0.005) apexFlashAlpha *= 0.92;
    else apexFlashAlpha = 0;

    if (!reducedMotion) {
      rotation += gesture ? 0 : 0.0015 + rotationVelocity;
      rotationVelocity *= 0.95;
      wishPulse *= 0.991;
      for (let i = lightWaves.length - 1; i >= 0; i--) {
        lightWaves[i].age += 1 / 60;
        if (lightWaves[i].age > 2) lightWaves.splice(i, 1);
      }
    }

    ctx.fillStyle = '#02050b';
    ctx.fillRect(0, 0, w, h);

    // SCENE 1 (0.0s -> 2.75s): 3D Starfield Warp + Polar Constellation
    if (elapsed < 2.8) {
      const warpPhase = elapsed > 1.9 ? (elapsed - 1.9) / 0.85 : 0;
      const warpSpeed = 0.008 + warpPhase * warpPhase * 0.085;
      const sceneFadeOut = elapsed > 2.35 ? 1 - easeOutCubic((elapsed - 2.35) / 0.45) : 1;

      ctx.save();
      ctx.globalAlpha = sceneFadeOut;
      const cx = w * 0.5;
      const cy = h * 0.46;
      const scale = Math.min(w, h);

      const neb = ctx.createRadialGradient(cx, cy, 20, cx, cy, scale * 0.48);
      neb.addColorStop(0, 'rgba(32, 92, 118, 0.28)');
      neb.addColorStop(0.55, 'rgba(18, 42, 74, 0.14)');
      neb.addColorStop(1, 'transparent');
      ctx.fillStyle = neb;
      ctx.fillRect(0, 0, w, h);

      for (const st of warpStars) {
        st.z -= warpSpeed;
        if (st.z <= 0.05) {
          st.z = 1.6;
          st.x = (Math.random() - 0.5) * 2.2;
          st.y = (Math.random() - 0.5) * 2.2;
        }
        const px = cx + (st.x / st.z) * scale * 0.55;
        const py = cy + (st.y / st.z) * scale * 0.55;
        const prevZ = st.z + warpSpeed * (1 + warpPhase * 4);
        const ox = cx + (st.x / prevZ) * scale * 0.55;
        const oy = cy + (st.y / prevZ) * scale * 0.55;

        const bright = Math.min(1, 1.6 - st.z);
        ctx.strokeStyle = `rgba(255, 244, 214, ${bright * 0.88})`;
        ctx.lineWidth = Math.max(0.8, (1.6 - st.z) * 1.4);
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(px, py);
        ctx.stroke();
      }

      const constProgress = easeOutCubic((elapsed - 0.35) / 1.5);
      const constZoom = 1 + warpPhase * 1.8;
      if (constProgress > 0.02) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(constZoom, constZoom);
        ctx.globalCompositeOperation = 'lighter';

        const edgeCount = CONSTELLATION_EDGES.length;
        const drawnFloat = constProgress * edgeCount;
        ctx.strokeStyle = 'rgba(240, 197, 116, 0.6)';
        ctx.lineWidth = 1.4;
        for (let i = 0; i < edgeCount; i++) {
          const segFrac = Math.max(0, Math.min(1, drawnFloat - i));
          if (segFrac <= 0) continue;
          const [aIdx, bIdx] = CONSTELLATION_EDGES[i];
          const [ax, ay] = CONSTELLATION_PTS[aIdx];
          const [bx, by] = CONSTELLATION_PTS[bIdx];
          ctx.beginPath();
          ctx.moveTo(ax * scale, ay * scale);
          ctx.lineTo((ax + (bx - ax) * segFrac) * scale, (ay + (by - ay) * segFrac) * scale);
          ctx.stroke();
        }

        CONSTELLATION_PTS.forEach(([px, py], idx) => {
          if (constProgress < idx / CONSTELLATION_PTS.length) return;
          drawStar(px * scale, py * scale, idx === 0 ? 9 : 4.5, idx === 0 ? 4 : 2, 0.95);
        });
        ctx.restore();
      }
      ctx.restore();
    }

    if (elapsed >= 2.35 && elapsed <= 2.95) {
      const fAlpha = elapsed < 2.6
        ? easeOutCubic((elapsed - 2.35) / 0.25) * 0.55
        : (1 - easeOutCubic((elapsed - 2.6) / 0.35)) * 0.55;
      ctx.fillStyle = `rgba(255, 245, 218, ${fAlpha})`;
      ctx.fillRect(0, 0, w, h);
    }

    // SCENE 2+ (2.5s onward): Arctic Sky, Vertical-Ray Aurora & Clouds
    if (elapsed >= 2.5) {
      const skyReveal = easeOutCubic((elapsed - 2.5) / 1.4);
      const auroraSweep = easeOutCubic((elapsed - 2.7) / 1.8);

      ctx.save();
      ctx.globalAlpha = skyReveal;
      const sky = ctx.createLinearGradient(0, 0, 0, layout.horizonY);
      sky.addColorStop(0, '#02060e');
      sky.addColorStop(0.55, '#07141f');
      sky.addColorStop(1, '#0d2226');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, layout.horizonY);
      ctx.restore();

      drawAuroraCurtains(layout, auroraSweep, t, blackoutFactor);

      if (elapsed < 5.5) {
        const s2Alpha = elapsed > 4.9 ? 1 - easeOutCubic((elapsed - 4.9) / 0.55) : skyReveal;
        ctx.save();
        ctx.globalAlpha = s2Alpha;

        for (const cl of clouds) {
          cl.y -= 1.6;
          if (cl.y < -80) cl.y = h + 80;
          const cg = ctx.createRadialGradient(cl.x, cl.y, 10, cl.x, cl.y, cl.rx);
          cg.addColorStop(0, `rgba(190, 226, 236, ${cl.alpha})`);
          cg.addColorStop(1, 'transparent');
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.ellipse(cl.x, cl.y, cl.rx, cl.ry, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        const cX = w * 0.5;
        const cY = h * 0.45;
        const flakeIn = easeOutCubic((elapsed - 2.65) / 1.2);
        const astroR = Math.min(w, h) * 0.2 * flakeIn;
        drawCelestialAstrolabe(cX, cY, astroR, t * 0.5, s2Alpha);
        drawGeometricSnowflake(cX, cY, astroR * 0.85, -t * 0.35, s2Alpha);
        ctx.restore();

        if (elapsed >= 4.9 && !flakeShattered) {
          flakeShattered = true;
          for (let i = 0; i < 90; i++) {
            const a = Math.random() * Math.PI * 2;
            const spd = 2 + Math.random() * 6;
            fairyDust.push({
              x: cX,
              y: cY,
              vx: Math.cos(a) * spd,
              vy: Math.sin(a) * spd,
              size: 1.8 + Math.random() * 2.2,
              life: 1.15
            });
          }
        }
      }

      for (const s of bgStars) {
        if (s.y > layout.horizonY - 12) continue;
        s.phase += s.speed;
        const alpha = (0.22 + (Math.sin(s.phase) * 0.5 + 0.5) * 0.72) * skyReveal;
        ctx.fillStyle = `rgba(255, 250, 236, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // SCENE 3+ (5.1s onward): Frozen Lake, Moon Column, Cabins & Comet Dive
    if (elapsed >= 5.1) {
      const s3Alpha = easeOutCubic((elapsed - 5.1) / 1.1);
      const panProgress = Math.min(1, Math.max(0, (elapsed - 5.1) / 3.0));
      const panOffset = easeOutCubic(panProgress) * 320;

      ctx.save();
      ctx.globalAlpha = s3Alpha;
      const iceGrad = ctx.createLinearGradient(0, layout.horizonY, 0, h);
      iceGrad.addColorStop(0, '#081b25');
      iceGrad.addColorStop(0.45, '#040e16');
      iceGrad.addColorStop(1, '#02060c');
      ctx.fillStyle = iceGrad;
      ctx.fillRect(0, layout.horizonY, w, h - layout.horizonY);

      ctx.strokeStyle = 'rgba(186, 230, 224, 0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, layout.horizonY);
      ctx.lineTo(w, layout.horizonY);
      ctx.stroke();
      ctx.restore();

      drawMoonAndPondPath(layout, s3Alpha, t, blackoutFactor);

      if (elapsed >= 5.3 && elapsed <= 7.85) {
        const sp = (elapsed - 5.3) / 2.4;
        const sx = -80 + (w + 180) * easeOutCubic(sp);
        const sy = h * 0.27 - Math.sin(sp * Math.PI) * (h * 0.11);
        drawSleighAt(sx, sy, t, 1.35, Math.sin(sp * Math.PI));
        fairyDust.push({
          x: sx - 20,
          y: sy + 8,
          vx: -1.6,
          vy: (Math.random() - 0.5) * 1.2,
          size: 2.0,
          life: 0.9
        });
      }

      if (elapsed >= 6.5 && elapsed <= 8.3) {
        const cp = easeOutCubic((elapsed - 6.5) / 1.65);
        const startX = layout.treeX + w * 0.28;
        const startY = -30;
        const cx = startX + (layout.treeX - startX) * cp;
        const cy = startY + (layout.horizonY - 6 - startY) * (cp * cp);

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.drawImage(SPRITES.gold, cx - 44, cy - 44, 88, 88);
        ctx.restore();

        for (let k = 0; k < 2; k++) {
          fairyDust.push({
            x: cx + (Math.random() - 0.5) * 10,
            y: cy + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * 1.6,
            vy: -Math.random() * 1.6,
            size: 1.9 + Math.random() * 1.8,
            life: 0.95
          });
        }

        if (cp >= 0.99 && !cometStruck) {
          cometStruck = true;
          shockwaves.push({ r: 6, maxR: layout.treeR * 2.5, alpha: 1.0 });
          shockwaves.push({ r: 2, maxR: layout.treeR * 1.8, alpha: 0.78 });
        }
      }

      drawVillageAndMountains(layout, panOffset, s3Alpha, fireworks.length > 0 ? 0.85 : 0, t);

      for (let i = smokePuffs.length - 1; i >= 0; i--) {
        const sm = smokePuffs[i];
        sm.x += sm.vx;
        sm.y += sm.vy;
        sm.r += 0.04;
        sm.life -= 0.006;
        if (sm.life <= 0) {
          smokePuffs.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(210, 224, 232, ${sm.life * 0.14})`;
        ctx.beginPath();
        ctx.arc(sm.x, sm.y, sm.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (elapsed >= 4.95 && elapsed <= 5.75) {
      const ip = easeOutCubic((elapsed - 4.95) / 0.75);
      const ir = ip * Math.hypot(w, h) * 0.65;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = `rgba(210, 248, 244, ${(1 - ip) * 0.75})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.45, ir, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // SCENE 4 (8.1s+): Ice Crystal Fractures + Cathedral Light Beams
    if (elapsed >= 8.1) {
      const crackGrow = easeOutCubic((elapsed - 8.1) / 1.2);
      const crackFade = elapsed > 10.8 ? Math.max(0.18, 1 - (elapsed - 10.8) / 2.2) : 1;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = `rgba(116, 235, 224, ${0.4 * crackFade})`;
      ctx.lineWidth = 1.4;
      for (const cr of iceCracks) {
        const len = cr.len * layout.treeR * 1.4 * crackGrow;
        const mx = layout.treeX + Math.cos(cr.angle + cr.kink) * (len * 0.5);
        const my = layout.horizonY + 6 + Math.sin(cr.angle + cr.kink) * (len * 0.12);
        const ex = layout.treeX + Math.cos(cr.angle) * len;
        const ey = layout.horizonY + 6 + Math.sin(cr.angle) * (len * 0.24);
        ctx.beginPath();
        ctx.moveTo(layout.treeX, layout.horizonY + 6);
        ctx.lineTo(mx, my);
        ctx.lineTo(ex, ey);
        ctx.stroke();
      }
      ctx.restore();
    }

    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.r += 3.5;
      sw.alpha *= 0.95;
      if (sw.alpha < 0.03) {
        shockwaves.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = `rgba(255, 232, 168, ${sw.alpha})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(layout.treeX, layout.horizonY + 4, sw.r, sw.r * 0.16, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (elapsed >= 8.15 && elapsed <= 11.6) {
      const pAlpha = elapsed < 9.4
        ? easeOutCubic((elapsed - 8.15) / 0.65)
        : 1 - easeOutCubic((elapsed - 9.8) / 1.7);
      if (pAlpha > 0.01) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const pg = ctx.createLinearGradient(layout.treeX - 60, 0, layout.treeX + 60, 0);
        pg.addColorStop(0, 'transparent');
        pg.addColorStop(0.5, `rgba(255, 232, 168, ${0.28 * pAlpha})`);
        pg.addColorStop(1, 'transparent');
        ctx.fillStyle = pg;
        ctx.fillRect(layout.treeX - 60, layout.horizonY - layout.treeH * 1.25, 120, layout.treeH * 1.28);
        ctx.restore();
      }
    }

    // SCENE 5 & 6: Sky Lanterns, Ambient Sleigh, Sculpted 3D Tree & Fireworks
    if (elapsed > 10.3) {
      const lAlpha = easeOutCubic((elapsed - 10.3) / 2.0) * (0.2 + 0.8 * blackoutFactor);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = lAlpha;
      for (const ln of skyLanterns) {
        ln.y -= ln.vy;
        ln.sway += 0.018;
        ln.x += Math.sin(ln.sway) * 0.25;
        if (ln.y < -20) {
          ln.y = layout.horizonY - 10;
          ln.x = Math.random() * w;
        }
        const sz = ln.size * 3.4;
        ctx.drawImage(SPRITES.gold, ln.x - sz, ln.y - sz, sz * 2, sz * 2);
      }
      ctx.restore();
    }

    if (elapsed > 13.8) {
      sleigh.x += sleigh.speed;
      if (sleigh.x > w + 220) sleigh.x = -220;
      drawSleighAt(sleigh.x, layout.horizonY * sleigh.yRatio + Math.sin(t * 2.2) * 10, t, 1, 0.72);
    }

    if (elapsed > 5.5 && frame % 290 === 140 && Math.random() > 0.25) spawnShootingStar();
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const st = shootingStars[i];
      st.x += st.vx;
      st.y += st.vy;
      st.life -= 0.022;
      if (st.life <= 0 || st.y > layout.horizonY) {
        shootingStars.splice(i, 1);
        continue;
      }
      const g = ctx.createLinearGradient(st.x, st.y, st.x - st.len, st.y - st.len * 0.4);
      g.addColorStop(0, `rgba(255, 248, 224, ${st.life})`);
      g.addColorStop(1, 'rgba(255, 248, 224, 0)');
      ctx.strokeStyle = g;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(st.x - st.len, st.y - st.len * 0.4);
      ctx.stroke();
    }

    for (let i = fireworks.length - 1; i >= 0; i--) {
      const fw = fireworks[i];
      fw.px = fw.x;
      fw.py = fw.y;
      fw.x += fw.vx;
      fw.y += fw.vy;
      fw.vx *= fw.drag;
      fw.vy = fw.vy * fw.drag + fw.gravity;
      fw.life -= fw.decay;
      if (fw.life <= 0) {
        fireworks.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = Math.max(0, fw.life);
      ctx.strokeStyle = fw.color;
      ctx.lineWidth = fw.size;
      ctx.beginPath();
      ctx.moveTo(fw.px, fw.py);
      ctx.lineTo(fw.x, fw.y);
      ctx.stroke();

      const bloom = fw.size * 3.8;
      ctx.drawImage(SPRITES[fw.spriteKey], fw.x - bloom, fw.y - bloom, bloom * 2, bloom * 2);

      if (fw.y < layout.horizonY) {
        const refY = layout.horizonY + (layout.horizonY - fw.y) * 0.42;
        if (refY < h) {
          ctx.globalAlpha = fw.life * 0.2;
          ctx.drawImage(SPRITES[fw.spriteKey], fw.x - bloom * 1.1, refY - bloom * 0.6, bloom * 2.2, bloom * 1.2);
        }
      }
      ctx.restore();
    }

    const treeElapsed = Math.max(0, elapsed - 10.1);
    const treeGrowth = Math.min(1, treeElapsed / 2.75);
    drawWishCanopy(layout, t);
    for (let i = celebrationBursts.length - 1; i >= 0; i--) {
      if (seconds >= celebrationBursts[i].at) {
        const burst = celebrationBursts.splice(i, 1)[0];
        launchFirework(burst.x, burst.y, i !== 0, 95);
      }
    }

    if (treeGrowth > 0.01) {
      const tx = layout.treeX + wobbleX;
      const baseLineY = layout.horizonY + 4;
      const topY = baseLineY - layout.treeH;

      const poolGlow = ctx.createRadialGradient(tx, baseLineY, 6, tx, baseLineY, layout.treeR * 1.65);
      poolGlow.addColorStop(0, `rgba(240, 197, 116, ${0.38 * treeGrowth * blackoutFactor})`);
      poolGlow.addColorStop(0.55, `rgba(40, 175, 130, ${0.15 * treeGrowth * blackoutFactor})`);
      poolGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = poolGlow;
      ctx.beginPath();
      ctx.ellipse(tx, baseLineY + 6, layout.treeR * 1.65, layout.treeR * 0.24, 0, 0, Math.PI * 2);
      ctx.fill();

      const trunkAlpha = easeOutCubic(treeGrowth / 0.5);
      ctx.globalAlpha = trunkAlpha;
      ctx.fillStyle = '#331d13';
      const trunkW = Math.max(14, layout.treeR * 0.14);
      ctx.fillRect(tx - trunkW / 2, baseLineY - layout.treeH * 0.08, trunkW, layout.treeH * 0.085);

      const boxAlpha = easeOutCubic((treeGrowth - 0.5) / 0.5) * (0.35 + 0.65 * blackoutFactor);
      if (boxAlpha > 0.02) {
        ctx.globalAlpha = boxAlpha;
        const bScale = layout.treeR / 150;
        ctx.fillStyle = '#99262b';
        ctx.fillRect(tx - 48 * bScale, baseLineY - 22 * bScale, 28 * bScale, 22 * bScale);
        ctx.fillStyle = '#f2c777';
        ctx.fillRect(tx - 36 * bScale, baseLineY - 22 * bScale, 4 * bScale, 22 * bScale);
        ctx.fillRect(tx - 48 * bScale, baseLineY - 13 * bScale, 28 * bScale, 3.5 * bScale);

        ctx.fillStyle = '#185946';
        ctx.fillRect(tx + 20 * bScale, baseLineY - 27 * bScale, 32 * bScale, 27 * bScale);
        ctx.fillStyle = '#ffeaaf';
        ctx.fillRect(tx + 34 * bScale, baseLineY - 27 * bScale, 4 * bScale, 27 * bScale);
        ctx.fillRect(tx + 20 * bScale, baseLineY - 15 * bScale, 32 * bScale, 3.5 * bScale);
      }
      ctx.globalAlpha = 1;

      const sculptedAlpha = easeOutCubic((treeGrowth - 0.12) / 0.85);
      drawSculptedPineTree(tx, topY, baseLineY, layout.treeH, layout.treeR, sculptedAlpha, blackoutFactor);

      const projList = [];

      for (const n of pineMass) {
        const localT = easeOutCubic((treeGrowth - n.delay * 0.65) / 0.55);
        if (localT <= 0.02) continue;
        const currR = (1.35 * (1 - localT) + n.r * localT) * layout.treeR;
        const currA = n.swirlAngle * (1 - localT) + (n.angle + rotation) * localT;
        const sinA = Math.sin(currA);
        const cosA = Math.cos(currA);
        const yPos = topY + n.p * layout.treeH * 0.92 + sinA * currR * 0.14;
        const xPos = tx + cosA * currR;
        const depth = (sinA + 1) * 0.5;

        projList.push({
          kind: 'pine',
          x: xPos,
          y: yPos,
          z: sinA,
          size: n.size * (0.72 + depth * 0.45),
          angle: n.needleAngle + rotation,
          alpha: localT * (0.35 + depth * 0.65) * (0.25 + 0.75 * blackoutFactor),
          color: localT < 0.45 || lightBoost(n.p) > 0.6 ? '#e9d39d' : n.color
        });
      }

      const ribbonScreens = [[], []];
      spiralRibbons.forEach((strand, sIdx) => {
        for (const l of strand) {
          const localT = easeOutCubic((treeGrowth - l.delay * 0.65) / 0.55);
          if (localT <= 0.02) {
            ribbonScreens[sIdx].push(null);
            continue;
          }
          const currR = (1.35 * (1 - localT) + l.r * localT) * layout.treeR;
          const currA = l.angle + (1 - localT) * 7 + rotation;
          const sinA = Math.sin(currA);
          const cosA = Math.cos(currA);
          const yPos = topY + l.p * layout.treeH * 0.92 + sinA * currR * 0.14;
          const xPos = tx + cosA * currR;
          const depth = (sinA + 1) * 0.5;
          const boost = lightBoost(l.p);
          const twinkle = 0.72 + 0.28 * Math.sin(frame * 0.035 + l.phase);
          const alpha = Math.min(1, localT * (0.4 + depth * 0.6) * (twinkle + boost) * blackoutFactor);

          const node = {
            kind: 'light',
            x: xPos,
            y: yPos,
            z: sinA + 0.04,
            size: l.size * (0.7 + depth * 0.55) * (1 + boost * 0.65),
            alpha,
            spriteKey: l.spriteKey
          };
          ribbonScreens[sIdx].push(node);
          projList.push(node);
        }
      });

      for (const b of jewelOrnaments) {
        const localT = easeOutCubic((treeGrowth - b.delay * 0.65) / 0.48);
        if (localT <= 0.05) continue;
        const a = b.angle + rotation;
        const sinA = Math.sin(a);
        const cosA = Math.cos(a);
        const currR = b.r * layout.treeR;
        const yPos = topY + b.p * layout.treeH * 0.92 + sinA * currR * 0.14;
        const xPos = tx + cosA * currR;
        const depth = (sinA + 1) * 0.5;
        const bulbPower = b.isSurvivorBulb ? 1.0 : blackoutFactor;

        projList.push({
          kind: 'jewel',
          x: xPos,
          y: yPos,
          z: sinA + 0.08,
          size: b.size * (0.7 + depth * 0.45) * localT * (1 + lightBoost(b.p) * 0.18),
          alpha: (0.42 + depth * 0.58) * localT * (0.22 + 0.78 * bulbPower),
          color: b.color,
          texture: b.texture,
          spriteKey: b.spriteKey,
          glowing: bulbPower > 0.5
        });
      }

      projList.sort((a, b) => a.z - b.z);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const item of projList) {
        if (item.kind === 'pine' && item.z < 0) continue;
        const distAbove = baseLineY - item.y;
        if (distAbove <= 0) continue;
        const refY = baseLineY + distAbove * 0.34;
        if (refY >= h) continue;
        const rippleX = item.x + Math.sin(t * 4.5 + refY * 0.14) * 3.8;
        if (item.kind === 'light' || item.kind === 'jewel') {
          ctx.globalAlpha = item.alpha * 0.24;
          const rSz = item.size * 3.4;
          ctx.drawImage(SPRITES[item.spriteKey], rippleX - rSz, refY - rSz * 0.6, rSz * 2, rSz * 1.2);
        } else {
          ctx.globalAlpha = item.alpha * 0.06;
          ctx.fillStyle = item.color;
          ctx.beginPath();
          ctx.arc(rippleX, refY, item.size * 1.15, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const strand of ribbonScreens) {
        for (let i = 1; i < strand.length; i++) {
          const prev = strand[i - 1];
          const curr = strand[i];
          if (!prev || !curr) continue;
          const frontFactor = curr.z > -0.05 ? 0.42 : 0.1;
          ctx.strokeStyle = `rgba(255, 224, 148, ${frontFactor * blackoutFactor * treeGrowth})`;
          ctx.lineWidth = curr.z > 0 ? 2.1 : 1.0;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();
        }
      }
      ctx.restore();

      for (const item of projList) {
        if (item.kind === 'light') {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = item.alpha;
          const sprSz = item.size * 4.2;
          ctx.drawImage(SPRITES[item.spriteKey], item.x - sprSz, item.y - sprSz, sprSz * 2, sprSz * 2);
          ctx.restore();
        } else if (item.kind === 'jewel') {
          if (item.glowing) {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            ctx.globalAlpha = item.alpha * 0.65;
            const gSz = item.size * 3.0;
            ctx.drawImage(SPRITES[item.spriteKey], item.x - gSz, item.y - gSz, gSz * 2, gSz * 2);
            ctx.restore();
          }
          ctx.globalAlpha = item.alpha;
          ctx.fillStyle = '#f5d285';
          ctx.fillRect(item.x - item.size * 0.25, item.y - item.size * 1.25, item.size * 0.5, item.size * 0.35);
          ctx.drawImage(item.texture, item.x - item.size, item.y - item.size, item.size * 2, item.size * 2);
        } else {
          ctx.globalAlpha = item.alpha;
          ctx.strokeStyle = item.color;
          ctx.lineWidth = Math.max(0.65, item.size * 0.65);
          const direction = Math.cos(item.angle);
          const length = item.size * 3.8;
          ctx.beginPath();
          ctx.moveTo(item.x, item.y);
          ctx.lineTo(item.x + direction * length, item.y + length * 0.35);
          ctx.moveTo(item.x + direction * length * 0.25, item.y + length * 0.1);
          ctx.lineTo(item.x + direction * length * 0.35, item.y - length * 0.3);
          ctx.moveTo(item.x + direction * length * 0.55, item.y + length * 0.2);
          ctx.lineTo(item.x + direction * length * 0.65, item.y - length * 0.15);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;

      const starAlpha = easeOutCubic((treeGrowth - 0.65) / 0.35) * (0.25 + 0.75 * blackoutFactor);
      const starPulse = 1 + Math.sin(frame * 0.035) * 0.05 + wishPulse * 0.25;
      const starR = Math.max(15, layout.treeR * 0.15) * starPulse;
      drawStar(tx, topY - starR * 0.4, starR, starR * 0.42, starAlpha, apexFlashAlpha);

      if (!reducedMotion && treeGrowth >= 0.95 && !apexBurstDone) {
        apexBurstDone = true;
        apexFlashAlpha = 1.0;
        launchFirework(tx, topY - 24, false);
      }
    }

    for (let i = fairyDust.length - 1; i >= 0; i--) {
      const fd = fairyDust[i];
      fd.x += fd.vx + windGust * 0.2;
      fd.y += fd.vy;
      fd.vy += 0.03;
      fd.life -= 0.018;
      if (fd.life <= 0) {
        fairyDust.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = Math.min(1, fd.life);
      const spr = fd.size * 3.2;
      ctx.drawImage(SPRITES.gold, fd.x - spr, fd.y - spr, spr * 2, spr * 2);
      ctx.restore();
    }

    if (chapter.index === 3) drawForestJourney(chapter.progress, seconds);

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = ribbonTrail.length - 1; i >= 0; i--) {
      const point = ribbonTrail[i];
      point.life -= 0.025;
      if (point.life <= 0) { ribbonTrail.splice(i, 1); continue; }
      const previous = ribbonTrail[i - 1];
      if (!previous) continue;
      ctx.strokeStyle = `rgba(248, 213, 141, ${point.life * 0.8})`;
      ctx.lineWidth = point.life * 2;
      ctx.beginPath();
      ctx.moveTo(previous.x, previous.y);
      ctx.quadraticCurveTo(previous.x, point.y, point.x, point.y);
      ctx.stroke();
    }
    ctx.restore();

    if (elapsed > 2.4) {
      const snowGate = Math.min(1, (elapsed - 2.4) / 2.2);
      for (const f of snow) {
        f.phase += 0.022;
        f.x += f.vx + Math.sin(f.phase) * 0.3 + windGust;
        f.y += f.vy;
        if (f.y > h + 12) {
          f.y = -12;
          f.x = Math.random() * w;
        }
        if (f.x > w + 12) f.x = -12;
        if (f.x < -12) f.x = w + 12;

        const a = f.alpha * snowGate;
        if (a <= 0.01) continue;
        if (f.bokeh) {
          ctx.globalAlpha = a * 0.75;
          const bSz = f.r * 3.0;
          ctx.drawImage(SPRITES.white, f.x - bSz, f.y - bSz, bSz * 2, bSz * 2);
          ctx.globalAlpha = 1;
        } else {
          ctx.fillStyle = `rgba(248, 241, 228, ${a})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    if (seconds >= 29 && seconds - lastAmbientFirework > 4.8) {
      launchFirework();
      lastAmbientFirework = seconds;
    }
    queueFrame();
  }

  function resetShow(skip = false) {
    cancelAnimationFrame(animationId);
    started = true;
    suspendedAt = document.hidden ? performance.now() : null;
    showStartTime = performance.now() - (skip || reducedMotion ? 30000 : 0);
    activeChapter = -1;
    lastAmbientFirework = 29;
    flakeShattered = false;
    cometStruck = false;
    apexBurstDone = skip || reducedMotion;
    apexFlashAlpha = 0;
    blackoutFactor = 1;
    windGust = 0;
    wobbleDecay = 0;
    sleighTumble = 0;
    rotation = 0;
    rotationVelocity = 0;
    wishPulse = 0;
    gesture = null;
    lightWaves.length = ribbonTrail.length = celebrationBursts.length = 0;
    frame = 0;
    sleigh.x = -180;
    [fireworks, fairyDust, shootingStars, shockwaves, smokePuffs].forEach((items) => { items.length = 0; });
    buildWorld();
    document.body.classList.remove('is-revealed', 'is-blackout');
    document.body.classList.add('is-started');
    startButton.hidden = true;
    controls.hidden = true;
    stage.hidden = true;
    document.getElementById('sub-greeting').textContent = 'Giáng Sinh An Lành';
    SoundEngine.setCelebrating(false);
    SoundEngine.igniteAudio();
    SoundEngine.setPaused(document.hidden);
    render(performance.now(), true);
    if (skip || reducedMotion) document.getElementById('greeting-title').focus();
    else canvas.focus({ preventScroll: true });
  }

  function triggerStart() {
    if (!started) resetShow();
  }

  function syncPlayback() {
    const shouldSuspend = document.hidden;
    if (shouldSuspend && gesture) {
      const id = gesture.id;
      gesture = null;
      canvas.classList.remove('is-dragging');
      if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
    }
    if (shouldSuspend && suspendedAt === null) {
      suspendedAt = performance.now();
      cancelAnimationFrame(animationId);
    } else if (!shouldSuspend && suspendedAt !== null) {
      showStartTime += performance.now() - suspendedAt;
      suspendedAt = null;
      lastFrameTime = 0;
      queueFrame();
    }
    SoundEngine.setPaused(shouldSuspend);
    SoundEngine.setCelebrating(started && activeChapter === 7 && !shouldSuspend && !reducedMotion);
    document.getAnimations().forEach((animation) => shouldSuspend ? animation.pause() : animation.play());
  }

  document.getElementById('start-button').addEventListener('click', triggerStart);

  let muted = false;
  document.addEventListener('music-unavailable', () => {
    muted = true;
    SoundEngine.setMuted(true);
    document.getElementById('sound-button').setAttribute('aria-pressed', 'false');
    document.getElementById('sound-button').setAttribute('aria-label', 'Thử phát lại nhạc');
    document.getElementById('sound-label').textContent = 'Thử phát lại nhạc';
  });
  document.getElementById('sound-button').addEventListener('click', (event) => {
    muted = !muted;
    SoundEngine.setMuted(muted);
    event.currentTarget.setAttribute('aria-pressed', String(!muted));
    event.currentTarget.setAttribute('aria-label', muted ? 'Bật âm thanh' : 'Tắt âm thanh');
    document.getElementById('sound-label').textContent = muted ? 'Âm thanh tắt' : 'Âm thanh bật';
  });

  canvas.addEventListener('pointermove', (event) => {
    if (document.hidden) return;
    pointer = { x: (event.clientX / w - 0.5) * 2, y: (event.clientY / h - 0.5) * 2 };
    if (!gesture || gesture.id !== event.pointerId || activeChapter !== 7) return;
    const dx = event.clientX - gesture.x;
    gesture.distance += Math.hypot(dx, event.clientY - gesture.y);
    gesture.x = event.clientX;
    gesture.y = event.clientY;
    if (gesture.distance < 8) return;
    rotationVelocity = Math.max(-0.06, Math.min(0.06, dx * 0.004));
    rotation += dx * 0.008;
    if (reducedMotion) { render(performance.now(), true); return; }
    windGust = Math.max(-2, Math.min(2, dx * 0.08));
    if (ribbonTrail.length > 48) ribbonTrail.shift();
    ribbonTrail.push({ x: event.clientX, y: event.clientY, life: 1 });
    for (let i = 0; i < 3 && fairyDust.length < 200; i++) {
      fairyDust.push({ x: event.clientX, y: event.clientY, vx: (Math.random() - 0.5) * 1.5, vy: -0.5 - Math.random(), size: 1.2 + Math.random(), life: 0.8 });
    }
  }, { passive: true });

  canvas.addEventListener('pointerdown', (event) => {
    if (!started) { triggerStart(); return; }
    if (activeChapter !== 7 || gesture || !event.isPrimary || event.button !== 0) return;
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, distance: 0 };
    canvas.setPointerCapture(event.pointerId);
    canvas.classList.add('is-dragging');
  });

  function endGesture(event) {
    if (!gesture || gesture.id !== event.pointerId) return;
    const wasTap = gesture.distance < 8 && event.type === 'pointerup';
    gesture = null;
    canvas.classList.remove('is-dragging');
    if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    if (wasTap) interactAt(event.clientX, event.clientY);
  }
  canvas.addEventListener('pointerup', endGesture);
  canvas.addEventListener('pointercancel', endGesture);
  canvas.addEventListener('lostpointercapture', endGesture);

  document.addEventListener('keydown', (event) => {
    if (event.target.closest('button, a') || event.repeat) return;
    if (event.code === 'Escape' && started && activeChapter < 7) {
      resetShow(true);
    } else if (activeChapter === 7 && ['ArrowLeft', 'ArrowRight', 'Enter'].includes(event.code)) {
      event.preventDefault();
      if (event.code === 'Enter') {
        const layout = getLayout();
        illuminateTree(layout.treeX, layout.horizonY - layout.treeH, true);
      } else {
        rotation += event.code === 'ArrowLeft' ? -0.15 : 0.15;
        if (reducedMotion) render(performance.now(), true);
      }
    } else if (event.code === 'KeyM') {
      document.getElementById('sound-button').click();
    }
  });
  document.addEventListener('visibilitychange', syncPlayback);
  motionPreference.addEventListener('change', (event) => {
    reducedMotion = event.matches;
    cancelAnimationFrame(animationId);
    if (started) resetShow(true);
    else render(performance.now(), true);
  });
  window.addEventListener('resize', resize);
  resize();
  if (!reducedMotion) queueFrame();

  return {
    applyComedyTwist,
    canCelebrate: () => activeChapter === 7 && !document.hidden && !reducedMotion
  };
})();

// The playful surprises are reserved for the finale, after the cinematic journey.
SoundEngine.onTwist((twistId) => {
  if (!WinterWorld.canCelebrate()) return;
  WinterWorld.applyComedyTwist(twistId);
});

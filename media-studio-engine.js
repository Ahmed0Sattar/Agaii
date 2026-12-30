// Agaii Studio-Grade Acoustic Audio & 60fps 16:9 HD Visual Video Engine
// Warm stereo-reverb acoustic soundscapes + felt-piano harmonics + 8 animated visual scenes + WebM video export
(()=>{
'use strict';

/* ==================== 1. STUDIO-MASTERED ACOUSTIC SOUND ENGINE ==================== */
const CHORDS = {
  warmPad:     [[220, 277.18, 329.63, 415.3], [196, 246.94, 293.66, 369.99], [174.61, 220, 261.63, 329.63], [164.81, 196, 246.94, 329.63]],
  rainChords:  [[174.61, 220, 261.63, 329.63], [146.83, 174.61, 220, 261.63], [196, 246.94, 293.66, 349.23], [130.81, 164.81, 196, 246.94]],
  oceanLullaby:[[130.81, 196, 246.94, 329.63], [146.83, 220, 261.63, 329.63], [164.81, 246.94, 293.66, 392], [130.81, 196, 261.63, 329.63]],
  forestDrift: [[196, 246.94, 293.66, 392], [164.81, 246.94, 293.66, 329.63], [146.83, 220, 293.66, 369.99], [196, 246.94, 329.63, 392]],
  focusPulse:  [[261.63, 329.63, 392, 493.88], [220, 261.63, 329.63, 392], [174.61, 220, 261.63, 349.23], [196, 246.94, 293.66, 392]]
};

function makeReverbImpulse(ctx, seconds = 2.6, decay = 2.8) {
  const rate = ctx.sampleRate, len = Math.floor(rate * seconds);
  const buf = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const env = Math.pow(1 - i / len, decay);
      const raw = (Math.random() * 2 - 1) * env;
      lp += 0.14 * (raw - lp);
      d[i] = lp * 0.7;
    }
  }
  return buf;
}

function makeMasteredNoise(ctx, kind) {
  const rate = ctx.sampleRate, len = rate * 10;
  const buf = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    let b0 = 0, b1 = 0, b2 = 0, brown = 0, slow = 0;
    const phaseShift = ch * 1.4;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1, s = i / rate;
      // Paul Kellet pink-noise approximation for warm, silky texture (zero harsh hiss)
      b0 = 0.99765 * b0 + w * 0.099046;
      b1 = 0.96300 * b1 + w * 0.2965164;
      b2 = 0.57000 * b2 + w * 1.0526913;
      const pink = (b0 + b1 + b2 + w * 0.1848) * 0.11;
      brown = (brown + 0.022 * w) / 1.022;
      slow += 0.008 * (pink - slow);
      if (kind === 'rain') {
        const drop = Math.sin(s * 0.7 + phaseShift) * 0.12 + 0.88;
        d[i] = Math.max(-1, Math.min(1, (pink * 0.72 + brown * 1.2) * drop));
      } else if (kind === 'ocean') {
        const swell = 0.42 + 0.36 * Math.sin(s * Math.PI * 0.2 + phaseShift * 0.3) + 0.16 * Math.sin(s * Math.PI * 0.4);
        d[i] = Math.max(-1, Math.min(1, (pink * 0.45 + brown * 2.1) * swell));
      } else if (kind === 'forest') {
        const breeze = 0.55 + 0.35 * Math.sin(s * Math.PI * 0.25 + phaseShift);
        d[i] = Math.max(-1, Math.min(1, (slow * 2.4 + pink * 0.32) * breeze));
      } else {
        // Velvet Brown Noise
        d[i] = Math.max(-1, Math.min(1, brown * 2.9));
      }
    }
    // Seamless 0.2s crossfade loop edges to avoid any click
    const fade = Math.floor(rate * 0.2);
    for (let i = 0; i < fade; i++) {
      const k = i / fade;
      d[i] = d[i] * k + d[len - fade + i] * (1 - k);
    }
  }
  return buf;
}

class StudioAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.comp = null;
    this.voiceGain = null;
    this.voiceMap = new WeakMap();
    this.reverb = null;
    this.dry = null;
    this.wet = null;
    this.analyser = null;
    this.recDest = null;
    this.bedSrc = null;
    this.bedGain = null;
    this.chordTimer = null;
    this.chordStep = 0;
    this.activePreset = 'off';
    this.volume = 0.35;
    this.voiceVol = 1.0;
    this.ducked = false;
    this.mixer = null;
  }

  ensureCtx() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return this.ctx;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    const ctx = new Ctx();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 18;
    comp.ratio.value = 4;
    comp.attack.value = 0.01;
    comp.release.value = 0.25;

    const eq = ctx.createBiquadFilter();
    eq.type = 'lowpass';
    eq.frequency.value = 5200;
    eq.Q.value = 0.5;

    const master = ctx.createGain();
    master.gain.value = this.volume * (this.ducked ? 0.24 : 1);

    const voiceGain = ctx.createGain();
    voiceGain.gain.value = this.voiceVol;

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.85;

    const dry = ctx.createGain();
    dry.gain.value = 0.68;
    const wet = ctx.createGain();
    wet.gain.value = 0.42;

    const reverb = ctx.createConvolver();
    reverb.buffer = makeReverbImpulse(ctx);

    dry.connect(eq);
    reverb.connect(wet);
    wet.connect(eq);
    eq.connect(master);
    master.connect(comp);
    voiceGain.connect(comp);
    comp.connect(analyser);
    analyser.connect(ctx.destination);

    try {
      this.recDest = ctx.createMediaStreamDestination();
      comp.connect(this.recDest);
    } catch {}

    this.ctx = ctx;
    this.comp = comp;
    this.master = master;
    this.voiceGain = voiceGain;
    this.reverb = reverb;
    this.dry = dry;
    this.wet = wet;
    this.analyser = analyser;
    return ctx;
  }

  connectVoice(audioEl) {
    const ctx = this.ensureCtx();
    if (!ctx || !audioEl || this.voiceMap.has(audioEl)) return;
    try {
      const src = ctx.createMediaElementSource(audioEl);
      src.connect(this.voiceGain);
      this.voiceMap.set(audioEl, src);
    } catch {}
  }

  setVoiceVolume(v01) {
    this.voiceVol = Math.max(0, Math.min(1.25, v01));
    if (this.voiceGain && this.ctx) {
      this.voiceGain.gain.setTargetAtTime(this.voiceVol, this.ctx.currentTime, 0.05);
    }
  }

  setDucking(isDucked) {
    this.ducked = !!isDucked;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.volume * (this.ducked ? 0.24 : 1), this.ctx.currentTime, 0.14);
    }
  }

  setVolume(v01) {
    this.volume = Math.max(0, Math.min(1, v01));
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.volume * (this.ducked ? 0.24 : 1), this.ctx.currentTime, 0.08);
    }
  }

  // Play one lush felt-piano / warm Rhodes chord
  playChord(freqs, dur = 5.4) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const over = ctx.createOscillator();
      const g = ctx.createGain();
      const og = ctx.createGain();
      osc.type = 'sine';
      over.type = 'triangle';
      osc.frequency.setValueAtTime(f, now);
      over.frequency.setValueAtTime(f * 2, now);
      og.gain.value = 0.09;

      const peak = 0.075 / Math.sqrt(freqs.length);
      const offset = idx * 0.06;
      g.gain.setValueAtTime(0.0001, now + offset);
      g.gain.linearRampToValueAtTime(peak, now + offset + 0.65);
      g.gain.exponentialRampToValueAtTime(peak * 0.45, now + offset + dur * 0.65);
      g.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);

      osc.connect(g);
      over.connect(og);
      og.connect(g);
      g.connect(this.dry);
      g.connect(this.reverb);
      osc.start(now + offset);
      over.start(now + offset);
      osc.stop(now + offset + dur + 0.1);
      over.stop(now + offset + dur + 0.1);
    });
  }

  // Soft Tibetan singing-bowl scene transition chime
  playChime(baseHz = 528) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [1, 1.5, 2.02].forEach((mult, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseHz * mult, now);
      const peak = idx === 0 ? 0.09 : idx === 1 ? 0.032 : 0.015;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(peak, now + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, now + (idx === 0 ? 2.4 : 1.5));
      osc.connect(g);
      g.connect(this.dry);
      g.connect(this.reverb);
      osc.start(now);
      osc.stop(now + 2.5);
    });
  }

  startSoundscape(preset = 'warmPad', vol01 = this.volume) {
    this.stopSoundscape();
    if (preset === 'off' || vol01 <= 0) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    this.activePreset = preset;
    this.setVolume(vol01);

    const natureMap = {
      warmPad: 'brown',
      rainChords: 'rain',
      oceanLullaby: 'ocean',
      forestDrift: 'forest',
      focusPulse: 'brown'
    };
    const nKind = natureMap[preset] || 'rain';
    const src = ctx.createBufferSource();
    src.buffer = makeMasteredNoise(ctx, nKind);
    src.loop = true;
    const bg = ctx.createGain();
    bg.gain.setValueAtTime(0.001, ctx.currentTime);
    bg.gain.linearRampToValueAtTime(preset === 'rainChords' ? 0.34 : 0.24, ctx.currentTime + 1.2);
    src.connect(bg);
    bg.connect(this.dry);
    bg.connect(this.reverb);
    src.start();
    this.bedSrc = src;
    this.bedGain = bg;

    const prog = CHORDS[preset] || CHORDS.warmPad;
    this.chordStep = 0;
    this.playChord(prog[0], 5.6);
    this.chordTimer = setInterval(() => {
      this.chordStep = (this.chordStep + 1) % prog.length;
      this.playChord(prog[this.chordStep], 5.6);
    }, 5200);
  }

  stopSoundscape() {
    clearInterval(this.chordTimer);
    this.chordTimer = null;
    if (this.bedSrc) {
      try {
        if (this.bedGain && this.ctx) {
          this.bedGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.08);
        }
        const s = this.bedSrc;
        setTimeout(() => { try { s.stop(); } catch {} }, 250);
      } catch {}
      this.bedSrc = null;
      this.bedGain = null;
    }
    this.activePreset = 'off';
  }

  // 5-Layer Studio Mixer (Rain, Ocean, Forest, Velvet Brown, Soft Felt Piano)
  setMixerLevels(levels) {
    const anyOn = levels.some(v => v > 0);
    if (!anyOn) { this.stopMixer(); return; }
    const ctx = this.ensureCtx();
    if (!ctx) return;
    if (!this.mixer) {
      const kinds = ['rain', 'ocean', 'forest', 'brown'];
      const gains = kinds.map(k => {
        const g = ctx.createGain(); g.gain.value = 0;
        g.connect(this.dry); g.connect(this.reverb);
        const src = ctx.createBufferSource();
        src.buffer = makeMasteredNoise(ctx, k);
        src.loop = true; src.connect(g); src.start();
        return { g, src };
      });
      this.mixer = { gains, padTimer: null, padLevel: 0, step: 0 };
    }
    this.setVolume(0.75);
    this.mixer.gains.forEach((n, idx) => {
      n.g.gain.setTargetAtTime((levels[idx] || 0) / 140, ctx.currentTime, 0.1);
    });
    const padLv = levels[4] || 0;
    this.mixer.padLevel = padLv;
    if (padLv > 0 && !this.mixer.padTimer) {
      const prog = CHORDS.warmPad;
      this.playChord(prog[0], 5.6);
      this.mixer.padTimer = setInterval(() => {
        if (!this.mixer || this.mixer.padLevel <= 0) return;
        this.mixer.step = (this.mixer.step + 1) % prog.length;
        this.playChord(prog[this.mixer.step], 5.6);
      }, 5400);
    } else if (padLv <= 0 && this.mixer.padTimer) {
      clearInterval(this.mixer.padTimer);
      this.mixer.padTimer = null;
    }
  }

  stopMixer() {
    if (!this.mixer) return;
    clearInterval(this.mixer.padTimer);
    this.mixer.gains.forEach(n => { try { n.src.stop(); } catch {} });
    this.mixer = null;
  }

  getSpectrum() {
    if (!this.analyser) return null;
    const arr = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(arr);
    return arr;
  }

  getRecordStream() {
    this.ensureCtx();
    return this.recDest?.stream || null;
  }
}

window.AgaiiStudioAudio = new StudioAudio();

/* ==================== 2. 60FPS 16:9 HD VISUAL VIDEO RENDERER ==================== */
function wrapLines(ctx, text, maxW, maxLines = 3) {
  const words = String(text || '').split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? cur + ' ' + w : w;
    if (ctx.measureText(next).width > maxW && cur) {
      lines.push(cur);
      cur = w;
      if (lines.length >= maxLines) break;
    } else {
      cur = next;
    }
  }
  if (cur && lines.length < maxLines) lines.push(cur);
  return lines;
}

function drawVisualBackground(ctx, W, H, theme, palette, time, reduced) {
  const [c1, c2, accent] = palette || ['#072636', '#0e4d5e', '#5be3d4'];
  const t = reduced ? 0.2 : time;

  // Deep cinema gradient
  const grad = ctx.createLinearGradient(0, 0, W * 0.4, H);
  grad.addColorStop(0, c1);
  grad.addColorStop(0.6, c2);
  grad.addColorStop(1, '#07111a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  if (theme === 'horizon') {
    // Soft breathing aurora waves + expanding calm halo
    const breath = 0.5 + 0.5 * Math.sin(t * 0.65);
    const halo = ctx.createRadialGradient(W * 0.5, H * 0.36, 10, W * 0.5, H * 0.36, 180 + breath * 110);
    halo.addColorStop(0, accent + '66');
    halo.addColorStop(0.5, accent + '22');
    halo.addColorStop(1, 'transparent');
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.arc(W * 0.5, H * 0.36, 300, 0, Math.PI * 2); ctx.fill();

    for (let layer = 0; layer < 3; layer++) {
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 24) {
        const y = H * (0.56 + layer * 0.11) + Math.sin(x * 0.0045 + t * (0.4 + layer * 0.18) + layer) * (28 - layer * 5);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.fillStyle = layer === 0 ? accent + '1a' : layer === 1 ? '#0a2f4266' : '#06192699';
      ctx.fill();
    }
  } else if (theme === 'night') {
    // Starlit night sanctuary + crescent moon + slow rain particles
    const moonG = ctx.createRadialGradient(W * 0.78, H * 0.22, 8, W * 0.78, H * 0.22, 170);
    moonG.addColorStop(0, '#ffe3b3cc');
    moonG.addColorStop(0.35, accent + '44');
    moonG.addColorStop(1, 'transparent');
    ctx.fillStyle = moonG;
    ctx.beginPath(); ctx.arc(W * 0.78, H * 0.22, 170, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff0d4';
    ctx.beginPath(); ctx.arc(W * 0.78, H * 0.22, 34, 0, Math.PI * 2); ctx.fill();

    for (let i = 0; i < 42; i++) {
      const sx = (i * 197.3) % W;
      const sy = (i * 83.7) % (H * 0.62);
      const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.9 + i));
      ctx.fillStyle = `rgba(255,236,204,${tw.toFixed(2)})`;
      ctx.beginPath(); ctx.arc(sx, sy, 1.3 + (i % 3) * 0.7, 0, Math.PI * 2); ctx.fill();
    }
    // Gentle diagonal rain streaks
    ctx.strokeStyle = 'rgba(240,188,125,0.16)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 28; i++) {
      const rx = ((i * 67 + t * 90) % (W + 100)) - 50;
      const ry = ((i * 113 + t * 240) % (H + 100)) - 50;
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 10, ry + 34); ctx.stroke();
    }
  } else if (theme === 'neural') {
    // Glowing interconnected neural constellation
    const pts = [];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2 + t * 0.12;
      const r = 130 + (i % 3) * 95 + Math.sin(t * 0.7 + i) * 24;
      pts.push([W * 0.5 + Math.cos(a) * r * 1.45, H * 0.42 + Math.sin(a) * r * 0.72]);
    }
    ctx.strokeStyle = accent + '38';
    ctx.lineWidth = 1.8;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dist = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
        if (dist < 230) {
          ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[j][0], pts[j][1]); ctx.stroke();
        }
      }
    }
    pts.forEach(([x, y], i) => {
      const p = 5 + 3 * Math.sin(t * 1.5 + i);
      ctx.fillStyle = accent + 'cc';
      ctx.beginPath(); ctx.arc(x, y, p, 0, Math.PI * 2); ctx.fill();
    });
  } else if (theme === 'lanterns') {
    // Twin orbiting warm lanterns + flowing harmony ribbon
    const lx1 = W * 0.36 + Math.sin(t * 0.45) * 40;
    const ly1 = H * 0.36 + Math.cos(t * 0.55) * 22;
    const lx2 = W * 0.64 - Math.sin(t * 0.45) * 40;
    const ly2 = H * 0.38 - Math.cos(t * 0.55) * 22;
    [[lx1, ly1, accent], [lx2, ly2, '#7ce2ec']].forEach(([x, y, col]) => {
      const g = ctx.createRadialGradient(x, y, 6, x, y, 160);
      g.addColorStop(0, col + 'bb'); g.addColorStop(0.45, col + '33'); g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, 160, 0, Math.PI * 2); ctx.fill();
    });
    ctx.strokeStyle = 'rgba(255,232,190,0.34)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(lx1, ly1);
    ctx.quadraticCurveTo(W * 0.5, H * 0.24 + Math.sin(t) * 25, lx2, ly2);
    ctx.stroke();
  } else if (theme === 'sunrise') {
    // Golden sunrise over Kurdistan mountain silhouettes
    const sunY = H * 0.44 - Math.sin(t * 0.25) * 26;
    const sunG = ctx.createRadialGradient(W * 0.5, sunY, 12, W * 0.5, sunY, 270);
    sunG.addColorStop(0, '#ffe4b5ee'); sunG.addColorStop(0.35, accent + '66'); sunG.addColorStop(1, 'transparent');
    ctx.fillStyle = sunG;
    ctx.beginPath(); ctx.arc(W * 0.5, sunY, 270, 0, Math.PI * 2); ctx.fill();
    // Layered mountain ridges
    ctx.fillStyle = 'rgba(13,34,48,0.55)';
    ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, H * 0.62); ctx.lineTo(W * 0.24, H * 0.44); ctx.lineTo(W * 0.48, H * 0.58); ctx.lineTo(W * 0.76, H * 0.40); ctx.lineTo(W, H * 0.55); ctx.lineTo(W, H); ctx.fill();
    ctx.fillStyle = 'rgba(8,21,32,0.82)';
    ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, H * 0.72); ctx.lineTo(W * 0.34, H * 0.58); ctx.lineTo(W * 0.65, H * 0.68); ctx.lineTo(W, H * 0.56); ctx.lineTo(W, H); ctx.fill();
  } else if (theme === 'ripples') {
    // Expanding serene water ripples
    for (let i = 0; i < 6; i++) {
      const p = ((t * 0.22 + i / 6) % 1);
      const r = 30 + p * 360;
      ctx.strokeStyle = accent + Math.floor((1 - p) * 140).toString(16).padStart(2, '0');
      ctx.lineWidth = 3 * (1 - p) + 1;
      ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.42, r * 1.45, r * 0.68, 0, 0, Math.PI * 2); ctx.stroke();
    }
  } else if (theme === 'geometry') {
    // Focus rings & steady geometric cadence
    ctx.translate(W * 0.5, H * 0.4);
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.rotate(t * (0.14 * (i % 2 ? 1 : -1)) + i * 0.5);
      ctx.strokeStyle = accent + (i === 0 ? '88' : '38');
      ctx.lineWidth = 2.5;
      const sz = 110 + i * 52;
      ctx.strokeRect(-sz, -sz, sz * 2, sz * 2);
      ctx.restore();
    }
  } else {
    // Compass equilibrium rings (Psychiatry & Balance)
    ctx.translate(W * 0.5, H * 0.4);
    for (let i = 0; i < 3; i++) {
      ctx.strokeStyle = accent + (i === 0 ? '88' : '44');
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(0, 0, 90 + i * 62, t * 0.3 + i, t * 0.3 + i + Math.PI * 1.45); ctx.stroke();
    }
    ctx.rotate(Math.sin(t * 0.5) * 0.35);
    ctx.fillStyle = accent + 'bb';
    ctx.beginPath(); ctx.moveTo(0, -68); ctx.lineTo(14, 0); ctx.lineTo(0, 68); ctx.lineTo(-14, 0); ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  // Floating subtle light dust across all scenes
  for (let i = 0; i < 16; i++) {
    const px = ((i * 119 + t * (12 + (i % 4) * 5)) % W);
    const py = ((i * 73 - t * (8 + (i % 3) * 4)) % H + H) % H;
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.beginPath(); ctx.arc(px, py, 2 + (i % 3), 0, Math.PI * 2); ctx.fill();
  }
}

window.AgaiiVisualVideo = {
  renderFrame(canvas, opts) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const W = canvas.width, H = canvas.height;
    const { theme, palette, time, progress, playing, captionsOn, isRtl, badge, title, sceneTitle, caption1, caption2, reduced } = opts;

    drawVisualBackground(ctx, W, H, theme, palette, time, reduced);
    if (opts.bare) return; // the page writes its own words, large enough for a phone

    // Cinema bottom vignette for razor-sharp subtitle legibility
    const vig = ctx.createLinearGradient(0, H * 0.38, 0, H);
    vig.addColorStop(0, 'rgba(6,16,24,0)');
    vig.addColorStop(0.55, 'rgba(6,16,24,0.58)');
    vig.addColorStop(1, 'rgba(4,12,20,0.92)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.direction = isRtl ? 'rtl' : 'ltr';
    ctx.textAlign = isRtl ? 'right' : 'left';
    const xPad = 56, anchorX = isRtl ? W - xPad : xPad;

    // Top studio badge + episode title
    ctx.fillStyle = 'rgba(8,22,34,0.68)';
    ctx.beginPath(); ctx.roundRect(44, 30, W - 88, 66, 20); ctx.fill();
    ctx.fillStyle = (palette && palette[2]) || '#5be3d4';
    ctx.font = '700 22px Agaii,system-ui,sans-serif';
    ctx.fillText(badge || '🎬 AGAII VISUAL STUDIO', anchorX, 58);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 24px Agaii,system-ui,sans-serif';
    const shortTitle = String(title || '').slice(0, 68);
    ctx.fillText(shortTitle, anchorX, 85);

    // Synced Kinetic Subtitles / Scene Captions
    if (captionsOn) {
      const boxY = H - 255, boxH = 186;
      ctx.fillStyle = 'rgba(7,19,29,0.78)';
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(44, boxY, W - 88, boxH, 24); ctx.fill(); ctx.stroke();

      ctx.fillStyle = (palette && palette[2]) || '#5be3d4';
      ctx.font = '700 23px Agaii,system-ui,sans-serif';
      ctx.fillText(sceneTitle || '', anchorX, boxY + 42);

      ctx.fillStyle = '#ffffff';
      ctx.font = '700 30px Agaii,system-ui,sans-serif';
      let cy = boxY + 86;
      wrapLines(ctx, caption1, W - 136, 2).forEach(ln => {
        ctx.fillText(ln, anchorX, cy);
        cy += 40;
      });
      if (caption2) {
        ctx.fillStyle = 'rgba(232,246,248,0.88)';
        ctx.font = '400 24px Agaii,system-ui,sans-serif';
        wrapLines(ctx, caption2, W - 136, 2).forEach(ln => {
          ctx.fillText(ln, anchorX, cy + 4);
          cy += 34;
        });
      }
    }
    ctx.restore();

    // Live harmonic waveform strip at bottom above timeline
    const spec = window.AgaiiStudioAudio.getSpectrum();
    const bars = 40, barGap = (W - 96) / bars;
    for (let k = 0; k < bars; k++) {
      const v = playing
        ? (spec ? Math.max(0.14, spec[k % spec.length] / 255) : (reduced ? 0.35 : 0.18 + 0.55 * Math.abs(Math.sin(time * 2.4 + k * 0.35))))
        : 0.1;
      const bh = Math.max(4, v * 28);
      ctx.fillStyle = playing ? ((palette && palette[2]) || '#5be3d4') + 'cc' : 'rgba(255,255,255,0.25)';
      ctx.fillRect(48 + k * barGap, H - 30 - bh, Math.max(4, barGap - 6), bh);
    }

    // Bottom cinema timeline bar
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(48, H - 18, W - 96, 6);
    ctx.fillStyle = (palette && palette[2]) || '#5be3d4';
    ctx.fillRect(48, H - 18, (W - 96) * Math.max(0, Math.min(1, progress || 0)), 6);
  },

  async exportClipWebm(canvas, filename, durationMs = 8000) {
    if (typeof MediaRecorder === 'undefined' || !canvas.captureStream) return false;
    try {
      const vStream = canvas.captureStream(30);
      const aStream = window.AgaiiStudioAudio.getRecordStream();
      const tracks = [...vStream.getVideoTracks()];
      if (aStream) tracks.push(...aStream.getAudioTracks());
      const combined = new MediaStream(tracks);
      const mime = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].find(m => MediaRecorder.isTypeSupported(m)) || '';
      const rec = new MediaRecorder(combined, mime ? { mimeType: mime, videoBitsPerSecond: 2500000 } : undefined);
      const chunks = [];
      rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      const done = new Promise(resolve => {
        rec.onstop = () => {
          const blob = new Blob(chunks, { type: rec.mimeType || 'video/webm' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url; a.download = filename;
          document.body.append(a); a.click(); a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 5000);
          resolve(true);
        };
      });
      rec.start(250);
      await new Promise(r => setTimeout(r, durationMs));
      if (rec.state !== 'inactive') rec.stop();
      return await done;
    } catch {
      return false;
    }
  }
};
})();

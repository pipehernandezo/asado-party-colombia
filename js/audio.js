/* ==========================================================================
   ASADO PARTY — Edición Colombia | Motor de Audio Web Audio API (100% Local)
   Cero archivos externos. Compatible con iOS Safari (desbloqueo al primer toque).
   ========================================================================== */

(function () {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  // Unlock iOS Safari audio on first user gesture
  function unlock() {
    const c = ensureContext();
    if (!c) return;
    try {
      const buf = c.createBuffer(1, 1, 22050);
      const src = c.createBufferSource();
      src.buffer = buf;
      src.connect(c.destination);
      src.start(0);
    } catch (_) {}
  }

  ['pointerdown', 'touchstart', 'keydown'].forEach((evt) => {
    window.addEventListener(evt, unlock, { once: true, passive: true });
  });

  function isMuted() {
    return muted;
  }

  function setMuted(val) {
    muted = Boolean(val);
  }

  function chime() {
    if (muted) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    notes.forEach((freq, i) => {
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.065);
      gain.gain.setValueAtTime(0.001, now + i * 0.065);
      gain.gain.exponentialRampToValueAtTime(0.22, now + i * 0.065 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.065 + 0.32);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now + i * 0.065);
      osc.stop(now + i * 0.065 + 0.35);
    });
  }

  function buzzer() {
    if (muted) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    [155, 118].forEach((freq) => {
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.linearRampToValueAtTime(freq * 0.78, now + 0.38);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + 0.42);
    });
  }

  function beep(freq = 660, duration = 0.11, volume = 0.18) {
    if (muted) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function countdownGo() {
    if (muted) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    [784, 1046.5].forEach((freq, idx) => {
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.04);
      gain.gain.setValueAtTime(0.24, now + idx * 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.42);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now + idx * 0.04);
      osc.stop(now + idx * 0.04 + 0.45);
    });
  }

  function bombTick(urgency = 0) {
    if (muted) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = urgency > 0.65 ? 'square' : 'triangle';
    const baseFreq = 520 + urgency * 560;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.55, now + 0.06);
    gain.gain.setValueAtTime(0.15 + urgency * 0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.085);
  }

  function explosion() {
    if (muted) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;

    // 1. Filtered noise burst
    const duration = 1.15;
    const bufferSize = Math.floor(c.sampleRate * duration);
    const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 1.4);
    }
    const noise = c.createBufferSource();
    noise.buffer = buffer;

    const filter = c.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(90, now + duration);

    const nGain = c.createGain();
    nGain.gain.setValueAtTime(0.65, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(c.destination);
    noise.start(now);

    // 2. Sub-bass punch
    const sub = c.createOscillator();
    const sGain = c.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(145, now);
    sub.frequency.exponentialRampToValueAtTime(28, now + 0.75);
    sGain.gain.setValueAtTime(0.55, now);
    sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
    sub.connect(sGain);
    sGain.connect(c.destination);
    sub.start(now);
    sub.stop(now + 0.82);
  }

  function rouletteTick() {
    if (muted) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(920, now);
    osc.frequency.exponentialRampToValueAtTime(310, now + 0.032);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.038);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.042);
  }

  function fanfare() {
    if (muted) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    const seq = [
      { f: 523.25, t: 0, d: 0.14 },
      { f: 659.25, t: 0.11, d: 0.14 },
      { f: 783.99, t: 0.22, d: 0.16 },
      { f: 1046.5, t: 0.34, d: 0.45 }
    ];
    seq.forEach((n) => {
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.f, now + n.t);
      gain.gain.setValueAtTime(0.2, now + n.t);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now + n.t);
      osc.stop(now + n.t + n.d + 0.03);
    });
  }

  function click() {
    if (muted) return;
    beep(480, 0.045, 0.08);
  }

  window.ASADO_AUDIO = {
    isMuted,
    setMuted,
    chime,
    buzzer,
    beep,
    countdownGo,
    bombTick,
    explosion,
    rouletteTick,
    fanfare,
    click
  };
})();

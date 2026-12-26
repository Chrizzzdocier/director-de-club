/* R15.4.5 · Motor de audio procedural 100% offline (Web Audio API, iOS Safari-safe) */
(() => {
  'use strict';
  const STORAGE_KEY = 'ct.reflectores.audio1545.v1';
  const AudioCtx = globalThis.AudioContext || globalThis.webkitAudioContext;

  let ctx = null;
  let enabled = true;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === '0' || saved === 'false') enabled = false;
  } catch {}

  let pinkBuf = null;
  let crowdNode = null;
  let crowdFilter = null;
  let crowdGain = null;
  let crowdActive = false;
  let crowdTarget = 0.0;
  let lastClickAt = 0;
  let lastKickAt = 0;

  function ensureCtx() {
    if (!AudioCtx) return null;
    if (!ctx) {
      try { ctx = new AudioCtx(); } catch { return null; }
    }
    if (ctx.state === 'suspended') {
      try { ctx.resume().catch(() => {}); } catch {}
    }
    return ctx;
  }

  function getPinkBuffer(c) {
    if (pinkBuf && pinkBuf.sampleRate === c.sampleRate) return pinkBuf;
    const len = c.sampleRate * 3;
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.055;
      b6 = white * 0.115926;
    }
    pinkBuf = buf;
    return buf;
  }

  function startCrowd() {
    if (!enabled) return;
    const c = ensureCtx();
    if (!c || c.state !== 'running') return;
    if (crowdActive && crowdNode) return;
    try {
      const src = c.createBufferSource();
      src.buffer = getPinkBuffer(c);
      src.loop = true;
      const bp = c.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 540;
      bp.Q.value = 0.72;
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, c.currentTime);
      g.gain.linearRampToValueAtTime(0.065, c.currentTime + 0.6);
      src.connect(bp);
      bp.connect(g);
      g.connect(c.destination);
      src.start();
      crowdNode = src;
      crowdFilter = bp;
      crowdGain = g;
      crowdActive = true;
      crowdTarget = 0.065;
    } catch {}
  }

  function stopCrowd() {
    if (!crowdActive) return;
    try {
      if (crowdGain && ctx) {
        crowdGain.gain.cancelScheduledValues(ctx.currentTime);
        crowdGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.14);
      }
      const n = crowdNode;
      setTimeout(() => { try { n?.stop(); n?.disconnect(); } catch {} }, 450);
    } catch {}
    crowdNode = null;
    crowdFilter = null;
    crowdGain = null;
    crowdActive = false;
  }

  function setCrowdEnergy(level) {
    if (!enabled) return;
    if (!crowdActive) startCrowd();
    if (!crowdGain || !crowdFilter || !ctx || ctx.state !== 'running') return;
    const clamped = Math.max(0, Math.min(1, Number(level) || 0));
    const targetGain = 0.048 + clamped * 0.09;
    const targetFreq = 460 + clamped * 440;
    if (Math.abs(targetGain - crowdTarget) < 0.004) return;
    crowdTarget = targetGain;
    try {
      const t = ctx.currentTime;
      crowdGain.gain.setTargetAtTime(targetGain, t, 0.25);
      crowdFilter.frequency.setTargetAtTime(targetFreq, t, 0.3);
    } catch {}
  }

  function playGoalRoar(visitor = false) {
    if (!enabled) return;
    const c = ensureCtx();
    if (!c || c.state !== 'running') return;
    try {
      const now = c.currentTime;
      const dur = visitor ? 1.45 : 2.35;
      const src = c.createBufferSource();
      src.buffer = getPinkBuffer(c);
      src.loop = true;
      const f1 = c.createBiquadFilter();
      f1.type = 'bandpass';
      f1.frequency.setValueAtTime(520, now);
      f1.frequency.exponentialRampToValueAtTime(visitor ? 820 : 1180, now + 0.35);
      f1.frequency.exponentialRampToValueAtTime(580, now + dur);
      f1.Q.value = 0.85;
      const g = c.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(visitor ? 0.14 : 0.24, now + 0.18);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      src.connect(f1); f1.connect(g); g.connect(c.destination);
      src.start(now); src.stop(now + dur + 0.05);

      // Subtle warm stadium horn / chord swell for home goal
      if (!visitor) {
        const osc = c.createOscillator();
        const og = c.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(293.66, now + 0.22);
        og.gain.setValueAtTime(0.0001, now);
        og.gain.linearRampToValueAtTime(0.042, now + 0.12);
        og.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
        osc.connect(og); og.connect(c.destination);
        osc.start(now); osc.stop(now + 0.95);
      }
    } catch {}
  }

  function playWhistle(kind = 'kickoff') {
    if (!enabled) return;
    const c = ensureCtx();
    if (!c || c.state !== 'running') return;
    const blast = (offset, dur, freq = 2780) => {
      try {
        const t0 = c.currentTime + offset;
        const o1 = c.createOscillator();
        const o2 = c.createOscillator();
        const lfo = c.createOscillator();
        const lfoGain = c.createGain();
        const g = c.createGain();
        o1.type = 'sine'; o1.frequency.setValueAtTime(freq, t0);
        o2.type = 'sine'; o2.frequency.setValueAtTime(freq * 1.075, t0);
        lfo.type = 'sine'; lfo.frequency.setValueAtTime(38, t0);
        lfoGain.gain.setValueAtTime(42, t0);
        lfo.connect(lfoGain); lfoGain.connect(o1.frequency);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.068, t0 + 0.025);
        g.gain.setValueAtTime(0.062, t0 + Math.max(0.03, dur - 0.04));
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o1.connect(g); o2.connect(g); g.connect(c.destination);
        o1.start(t0); o2.start(t0); lfo.start(t0);
        o1.stop(t0 + dur + 0.02); o2.stop(t0 + dur + 0.02); lfo.stop(t0 + dur + 0.02);
      } catch {}
    };
    if (kind === 'fulltime') {
      blast(0, 0.22, 2760); blast(0.30, 0.22, 2760); blast(0.62, 0.52, 2820);
    } else if (kind === 'halftime') {
      blast(0, 0.22, 2760); blast(0.32, 0.36, 2800);
    } else if (kind === 'foul') {
      blast(0, 0.26, 2900);
    } else {
      blast(0, 0.34, 2780);
    }
  }

  function playKick(strong = false) {
    if (!enabled) return;
    const nowMs = performance.now();
    if (nowMs - lastKickAt < 180) return;
    lastKickAt = nowMs;
    const c = ensureCtx();
    if (!c || c.state !== 'running') return;
    try {
      const t = c.currentTime;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(strong ? 155 : 128, t);
      osc.frequency.exponentialRampToValueAtTime(42, t + 0.075);
      g.gain.setValueAtTime(strong ? 0.13 : 0.075, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.085);
      osc.connect(g); g.connect(c.destination);
      osc.start(t); osc.stop(t + 0.09);
    } catch {}
  }

  function playClick() {
    if (!enabled) return;
    const nowMs = performance.now();
    if (nowMs - lastClickAt < 55) return;
    lastClickAt = nowMs;
    const c = ensureCtx();
    if (!c || c.state !== 'running') return;
    try {
      const t = c.currentTime;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(640, t);
      osc.frequency.exponentialRampToValueAtTime(320, t + 0.028);
      g.gain.setValueAtTime(0.032, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.032);
      osc.connect(g); g.connect(c.destination);
      osc.start(t); osc.stop(t + 0.035);
    } catch {}
  }

  function playConfirm() {
    if (!enabled) return;
    const c = ensureCtx();
    if (!c || c.state !== 'running') return;
    try {
      const t = c.currentTime;
      [440, 554.37, 659.25].forEach((freq, i) => {
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, t + i * 0.045);
        g.gain.setValueAtTime(0.0001, t + i * 0.045);
        g.gain.linearRampToValueAtTime(0.036, t + i * 0.045 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.045 + 0.22);
        o.connect(g); g.connect(c.destination);
        o.start(t + i * 0.045); o.stop(t + i * 0.045 + 0.24);
      });
    } catch {}
  }

  function playNotify() {
    if (!enabled) return;
    const c = ensureCtx();
    if (!c || c.state !== 'running') return;
    try {
      const t = c.currentTime;
      [587.33, 880].forEach((freq, i) => {
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, t + i * 0.075);
        g.gain.setValueAtTime(0.0001, t + i * 0.075);
        g.gain.linearRampToValueAtTime(0.034, t + i * 0.075 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.075 + 0.20);
        o.connect(g); g.connect(c.destination);
        o.start(t + i * 0.075); o.stop(t + i * 0.075 + 0.22);
      });
    } catch {}
  }

  function syncButtons() {
    document.querySelectorAll('[data-live42="sound27"], [data-ct1545-audio-toggle]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(enabled));
      if (btn.hasAttribute('data-ct1545-audio-toggle')) {
        btn.textContent = enabled ? 'Sonido: Activado' : 'Sonido: Silenciado';
      }
    });
  }

  function setEnabled(next) {
    enabled = !!next;
    try { localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0'); } catch {}
    if (enabled) {
      ensureCtx();
      playClick();
      if (document.querySelector('#host04.est-live')) startCrowd();
    } else {
      stopCrowd();
    }
    syncButtons();
    return enabled;
  }

  function toggle() { return setEnabled(!enabled); }

  // Unlock AudioContext on first user gesture (iOS Safari requirement)
  const unlock = () => {
    if (enabled) {
      ensureCtx();
      if (document.querySelector('#host04.est-live') && !crowdActive) startCrowd();
    }
  };
  ['pointerdown', 'touchstart', 'keydown'].forEach(ev => {
    window.addEventListener(ev, unlock, { passive: true });
  });

  // Subtle UI clicks on navigation/tabs/buttons
  document.addEventListener('click', (e) => {
    if (!enabled) return;
    const btn = e.target?.closest?.('button, [role="tab"], summary');
    if (!btn || btn.disabled) return;
    if (btn.matches('[data-live42="sound27"], [data-ct1545-audio-toggle]')) return;
    if (btn.matches('[data-ct-confirm], [value="save-use"], [value="save"], .ct1545-xi-start, .ct1545-welcome-btn')) {
      playConfirm();
    } else {
      playClick();
    }
  }, true);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopCrowd();
    else if (enabled && document.querySelector('#host04.est-live')) startCrowd();
  });

  globalThis.CT1545Audio = Object.freeze({
    isEnabled: () => enabled,
    setEnabled,
    toggle,
    startCrowd,
    stopCrowd,
    setCrowdEnergy,
    playGoalRoar,
    playWhistle,
    playKick,
    playClick,
    playConfirm,
    playNotify,
    syncButtons,
  });
})();

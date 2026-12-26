/* R15.4.6 · Motor de audio de estadio 100% offline (Web Audio API, cero estática, iOS Safari-safe) */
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

  let brownBuf = null;
  let cheerBuf = null;
  let crowdGraph = null;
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

  // Deep warm brown noise (-6 dB/oct rolloff, seamless 6s crossfaded loop — zero high-frequency hiss)
  function getBrownBuffer(c) {
    if (brownBuf && brownBuf.sampleRate === c.sampleRate) return brownBuf;
    const sr = c.sampleRate;
    const len = sr * 6;
    const buf = c.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let last = 0, prev = 0;
      let seed = ch === 0 ? 133791 : 482719;
      const rand = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return (seed / 2147483648) - 1;
      };
      for (let i = 0; i < len; i++) {
        const w = rand();
        last = (last + 0.028 * w) / 1.028;
        // Second gentle smoothing stage to suppress >2 kHz static
        prev = prev * 0.72 + last * 0.28;
        d[i] = prev * 2.6;
      }
      // Seamless loop crossfade over last 0.25s
      const fade = Math.floor(sr * 0.25);
      for (let i = 0; i < fade; i++) {
        const t = i / fade;
        const idx = len - fade + i;
        d[idx] = d[idx] * (1 - t) + d[i] * t;
      }
    }
    brownBuf = buf;
    return buf;
  }

  // Modulated crowd texture buffer (4s loop with subtle organic density clusters for goal eruption)
  function getCheerBuffer(c) {
    if (cheerBuf && cheerBuf.sampleRate === c.sampleRate) return cheerBuf;
    const sr = c.sampleRate;
    const len = sr * 4;
    const buf = c.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, lp = 0;
      let seed = ch === 0 ? 918273 : 519283;
      const rand = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return (seed / 2147483648) - 1;
      };
      for (let i = 0; i < len; i++) {
        const t = i / sr;
        const w = rand();
        b0 = 0.96 * b0 + 0.04 * w;
        b1 = 0.85 * b1 + 0.15 * b0;
        // Organic crowd swell envelope baked in so it sounds like thousands of voices, not steady static
        const swell = 0.76
          + 0.14 * Math.sin(2 * Math.PI * 0.75 * t + ch * 1.1)
          + 0.10 * Math.sin(2 * Math.PI * 1.85 * t + ch * 2.3);
        lp = lp * 0.55 + (b1 * swell) * 0.45;
        d[i] = lp * 3.8;
      }
    }
    cheerBuf = buf;
    return buf;
  }

  function startCrowd() {
    if (!enabled) return;
    const c = ensureCtx();
    if (!c || c.state !== 'running') return;
    if (crowdActive && crowdGraph) return;
    try {
      const t = c.currentTime;
      const src = c.createBufferSource();
      src.buffer = getBrownBuffer(c);
      src.loop = true;

      // Steep 2-stage lowpass ceiling (-24 dB/oct at 1150 Hz) -> kills white-noise hiss completely
      const ceil1 = c.createBiquadFilter();
      ceil1.type = 'lowpass';
      ceil1.frequency.setValueAtTime(1150, t);
      ceil1.Q.value = 0.65;

      const ceil2 = c.createBiquadFilter();
      ceil2.type = 'lowpass';
      ceil2.frequency.setValueAtTime(1280, t);
      ceil2.Q.value = 0.6;

      // 3 vocal formant resonators + 1 deep stadium bowl rumble
      const rumble = c.createBiquadFilter();
      rumble.type = 'lowpass';
      rumble.frequency.setValueAtTime(135, t);
      const rumbleGain = c.createGain();
      rumbleGain.gain.setValueAtTime(0.45, t);

      const fLow = c.createBiquadFilter();
      fLow.type = 'bandpass';
      fLow.frequency.setValueAtTime(260, t);
      fLow.Q.value = 2.1;
      const gLow = c.createGain();
      gLow.gain.setValueAtTime(0.75, t);

      const fMid = c.createBiquadFilter();
      fMid.type = 'bandpass';
      fMid.frequency.setValueAtTime(510, t);
      fMid.Q.value = 2.4;
      const gMid = c.createGain();
      gMid.gain.setValueAtTime(0.68, t);

      const fTop = c.createBiquadFilter();
      fTop.type = 'bandpass';
      fTop.frequency.setValueAtTime(840, t);
      fTop.Q.value = 2.6;
      const gTop = c.createGain();
      gTop.gain.setValueAtTime(0.32, t);

      // Slow organic LFOs so the crowd breathes and surges in natural stadium waves
      const lfo1 = c.createOscillator();
      lfo1.type = 'sine';
      lfo1.frequency.setValueAtTime(0.14, t);
      const lfo1G = c.createGain();
      lfo1G.gain.setValueAtTime(0.16, t);
      lfo1.connect(lfo1G);
      lfo1G.connect(gMid.gain);

      const lfo2 = c.createOscillator();
      lfo2.type = 'sine';
      lfo2.frequency.setValueAtTime(0.23, t);
      const lfo2G = c.createGain();
      lfo2G.gain.setValueAtTime(65, t);
      lfo2.connect(lfo2G);
      lfo2G.connect(fMid.frequency);

      const master = c.createGain();
      master.gain.setValueAtTime(0.0001, t);
      master.gain.linearRampToValueAtTime(0.11, t + 0.7);

      src.connect(ceil1);
      ceil1.connect(ceil2);
      ceil2.connect(rumble); rumble.connect(rumbleGain); rumbleGain.connect(master);
      ceil2.connect(fLow); fLow.connect(gLow); gLow.connect(master);
      ceil2.connect(fMid); fMid.connect(gMid); gMid.connect(master);
      ceil2.connect(fTop); fTop.connect(gTop); gTop.connect(master);
      master.connect(c.destination);

      src.start(t);
      lfo1.start(t);
      lfo2.start(t);

      crowdGraph = { src, lfo1, lfo2, ceil1, ceil2, fMid, fTop, gTop, master };
      crowdActive = true;
      crowdTarget = 0.11;
    } catch {}
  }

  function stopCrowd() {
    if (!crowdActive || !crowdGraph) return;
    const g = crowdGraph;
    crowdGraph = null;
    crowdActive = false;
    try {
      if (ctx) {
        g.master.gain.cancelScheduledValues(ctx.currentTime);
        g.master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
      }
      setTimeout(() => {
        try { g.src.stop(); g.src.disconnect(); } catch {}
        try { g.lfo1.stop(); g.lfo2.stop(); } catch {}
        try { g.master.disconnect(); } catch {}
      }, 480);
    } catch {}
  }

  function setCrowdEnergy(level) {
    if (!enabled) return;
    if (!crowdActive) startCrowd();
    if (!crowdGraph || !ctx || ctx.state !== 'running') return;
    const clamped = Math.max(0, Math.min(1, Number(level) || 0));
    const targetGain = 0.085 + clamped * 0.12;
    if (Math.abs(targetGain - crowdTarget) < 0.005) return;
    crowdTarget = targetGain;
    try {
      const t = ctx.currentTime;
      crowdGraph.master.gain.setTargetAtTime(targetGain, t, 0.28);
      crowdGraph.ceil1.frequency.setTargetAtTime(980 + clamped * 480, t, 0.35);
      crowdGraph.fMid.frequency.setTargetAtTime(470 + clamped * 210, t, 0.35);
      crowdGraph.gTop.gain.setTargetAtTime(0.22 + clamped * 0.38, t, 0.35);
    } catch {}
  }

  function playGoalRoar(visitor = false) {
    if (!enabled) return;
    const c = ensureCtx();
    if (!c || c.state !== 'running') return;
    try {
      const now = c.currentTime;
      const dur = visitor ? 2.1 : 3.9;
      const peak = visitor ? 0.20 : 0.42;

      // 1. Multi-formant stadium crowd eruption ("OOOOH / GOOOOL!") with double wave
      const src = c.createBufferSource();
      src.buffer = getCheerBuffer(c);
      src.loop = true;

      const ceil = c.createBiquadFilter();
      ceil.type = 'lowpass';
      ceil.frequency.setValueAtTime(1650, now);
      ceil.frequency.exponentialRampToValueAtTime(visitor ? 1200 : 1950, now + 0.35);
      ceil.frequency.exponentialRampToValueAtTime(950, now + dur);
      ceil.Q.value = 0.7;

      // Three vocal formant bands (vowel O -> A -> O)
      const formants = [
        { f0: 320, f1: 440, q: 2.2, g: 0.95 },
        { f0: 620, f1: visitor ? 760 : 920, q: 2.5, g: 0.85 },
        { f0: 980, f1: visitor ? 1120 : 1380, q: 2.8, g: 0.48 },
      ];

      const roarBus = c.createGain();
      roarBus.gain.setValueAtTime(0.0005, now);
      // Fast eruption attack
      roarBus.gain.linearRampToValueAtTime(peak, now + 0.16);
      // First sustain + slight dip
      roarBus.gain.linearRampToValueAtTime(peak * 0.78, now + 0.95);
      // Second stadium celebration wave!
      if (!visitor) {
        roarBus.gain.linearRampToValueAtTime(peak * 0.96, now + 1.45);
        roarBus.gain.linearRampToValueAtTime(peak * 0.62, now + 2.35);
      }
      roarBus.gain.exponentialRampToValueAtTime(0.0008, now + dur);

      src.connect(ceil);
      for (const fm of formants) {
        const bp = c.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(fm.f0, now);
        bp.frequency.exponentialRampToValueAtTime(fm.f1, now + 0.32);
        bp.frequency.exponentialRampToValueAtTime(fm.f0 * 0.95, now + dur);
        bp.Q.value = fm.q;
        const fg = c.createGain();
        fg.gain.setValueAtTime(fm.g, now);
        ceil.connect(bp);
        bp.connect(fg);
        fg.connect(roarBus);
      }
      roarBus.connect(c.destination);
      src.start(now);
      src.stop(now + dur + 0.08);

      // 2. Deep stadium bass thump / crowd foot-stomp resonance
      const boom = c.createOscillator();
      const boomG = c.createGain();
      boom.type = 'sine';
      boom.frequency.setValueAtTime(108, now);
      boom.frequency.exponentialRampToValueAtTime(52, now + 0.42);
      boomG.gain.setValueAtTime(0.0001, now);
      boomG.gain.linearRampToValueAtTime(visitor ? 0.08 : 0.16, now + 0.05);
      boomG.gain.exponentialRampToValueAtTime(0.0005, now + 0.55);
      boom.connect(boomG);
      boomG.connect(c.destination);
      boom.start(now);
      boom.stop(now + 0.6);

      // 3. Subtle distant stadium brass swell for home goal (warm lowpass <= 750 Hz, never kazoo-like)
      if (!visitor) {
        const notes = [196.0, 293.66, 392.0]; // G3 - D4 - G4 warm stadium fifths
        const brassLp = c.createBiquadFilter();
        brassLp.type = 'lowpass';
        brassLp.frequency.setValueAtTime(720, now);
        const brassG = c.createGain();
        brassG.gain.setValueAtTime(0.0001, now);
        brassG.gain.linearRampToValueAtTime(0.032, now + 0.22);
        brassG.gain.setValueAtTime(0.028, now + 0.85);
        brassG.gain.exponentialRampToValueAtTime(0.0002, now + 1.85);
        brassLp.connect(brassG);
        brassG.connect(c.destination);
        for (const freq of notes) {
          const osc = c.createOscillator();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now);
          osc.connect(brassLp);
          osc.start(now);
          osc.stop(now + 1.9);
        }
      }
    } catch {}
  }

  function playWhistle(kind = 'kickoff') {
    if (!enabled) return;
    const c = ensureCtx();
    if (!c || c.state !== 'running') return;
    const blast = (offset, dur, freq = 2680) => {
      try {
        const t0 = c.currentTime + offset;
        const o1 = c.createOscillator();
        const o2 = c.createOscillator();
        const lfo = c.createOscillator();
        const lfoFreq = c.createGain();
        const amLfo = c.createOscillator();
        const amGain = c.createGain();
        const env = c.createGain();
        const lp = c.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(3800, t0);

        o1.type = 'sine'; o1.frequency.setValueAtTime(freq, t0);
        o2.type = 'sine'; o2.frequency.setValueAtTime(freq * 1.055, t0);
        // Classic pea-whistle 34 Hz trill
        lfo.type = 'sine'; lfo.frequency.setValueAtTime(34, t0);
        lfoFreq.gain.setValueAtTime(58, t0);
        lfo.connect(lfoFreq);
        lfoFreq.connect(o1.frequency);

        amLfo.type = 'sine'; amLfo.frequency.setValueAtTime(34, t0);
        amGain.gain.setValueAtTime(0.018, t0);
        amLfo.connect(amGain);
        amGain.connect(env.gain);

        env.gain.setValueAtTime(0.0001, t0);
        env.gain.linearRampToValueAtTime(0.062, t0 + 0.022);
        env.gain.setValueAtTime(0.056, t0 + Math.max(0.03, dur - 0.04));
        env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        o1.connect(lp); o2.connect(lp); lp.connect(env); env.connect(c.destination);
        o1.start(t0); o2.start(t0); lfo.start(t0); amLfo.start(t0);
        o1.stop(t0 + dur + 0.02); o2.stop(t0 + dur + 0.02);
        lfo.stop(t0 + dur + 0.02); amLfo.stop(t0 + dur + 0.02);
      } catch {}
    };
    if (kind === 'fulltime') {
      blast(0, 0.22, 2660); blast(0.30, 0.22, 2660); blast(0.62, 0.56, 2720);
    } else if (kind === 'halftime') {
      blast(0, 0.22, 2660); blast(0.32, 0.38, 2700);
    } else if (kind === 'foul') {
      blast(0, 0.26, 2780);
    } else {
      blast(0, 0.34, 2680);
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
      // Punchy leather ball thump (148 -> 48 Hz, zero high-frequency hiss)
      const osc = c.createOscillator();
      const lp = c.createBiquadFilter();
      const g = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(strong ? 158 : 134, t);
      osc.frequency.exponentialRampToValueAtTime(46, t + 0.068);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(strong ? 360 : 280, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(strong ? 0.14 : 0.075, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.085);
      osc.connect(lp); lp.connect(g); g.connect(c.destination);
      osc.start(t); osc.stop(t + 0.095);
    } catch {}
  }

  function playClick() {
    if (!enabled) return;
    const nowMs = performance.now();
    if (nowMs - lastClickAt < 70) return;
    lastClickAt = nowMs;
    const c = ensureCtx();
    if (!c || c.state !== 'running') return;
    try {
      const t = c.currentTime;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, t);
      osc.frequency.exponentialRampToValueAtTime(240, t + 0.028);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.028, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.032);
      osc.connect(g); g.connect(c.destination);
      osc.start(t); osc.stop(t + 0.04);
    } catch {}
  }

  function playConfirm() {
    if (!enabled) return;
    const c = ensureCtx();
    if (!c || c.state !== 'running') return;
    try {
      const t = c.currentTime;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(392, t);
      osc.frequency.setValueAtTime(523.25, t + 0.055);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.036, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      osc.connect(g); g.connect(c.destination);
      osc.start(t); osc.stop(t + 0.17);
    } catch {}
  }

  function isEnabled() { return enabled; }

  function setEnabled(next) {
    enabled = !!next;
    try { localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0'); } catch {}
    if (!enabled) stopCrowd();
    else {
      ensureCtx();
      if (document.querySelector('#host04.est-live')) startCrowd();
    }
    syncButtons();
    return enabled;
  }

  function toggle() {
    return setEnabled(!enabled);
  }

  function syncButtons() {
    document.querySelectorAll('[data-live42="sound27"], .est-sound, [data-ct1545-audio-toggle]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(enabled));
      if (btn.classList.contains('est-sound') || btn.dataset.live42 === 'sound27') {
        btn.setAttribute('aria-label', enabled ? 'Silenciar sonido' : 'Activar sonido');
        btn.title = enabled ? 'Sonido activado' : 'Sonido silenciado';
      } else if (btn.hasAttribute('data-ct1545-audio-toggle')) {
        btn.textContent = enabled ? 'Sonido: Activado' : 'Sonido: Silenciado';
      }
    });
  }

  function unlock() {
    ensureCtx();
    if (enabled && document.querySelector('#host04.est-live') && !crowdActive) {
      startCrowd();
    }
    syncButtons();
  }
  ['pointerdown', 'touchstart', 'keydown'].forEach(ev => {
    document.addEventListener(ev, unlock, { passive: true, capture: true });
  });

  document.addEventListener('click', e => {
    const t = e.target?.closest?.('button, [role="button"], .ct1545-chip');
    if (!t || t.disabled) return;
    if (t.matches('[data-live42="sound27"], .est-sound, [data-ct1545-audio-toggle]')) return;
    if (t.matches('.primary04, .ct1545-xi-start, .ct1545-welcome-btn, .ct152-primary-btn')) playConfirm();
    else playClick();
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopCrowd();
    else if (enabled && document.querySelector('#host04.est-live')) startCrowd();
  });

  globalThis.CT1545Audio = Object.freeze({
    isEnabled,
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
    syncButtons,
  });
})();

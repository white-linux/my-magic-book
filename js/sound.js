/* Procedural sound effects (Web Audio) — no audio files needed */
window.SFX = (function () {
  let ctx = null, master = null, noiseBuf = null;
  let muted = false;
  try { muted = localStorage.getItem('bw-muted') === '1'; } catch (e) {}
  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = muted ? 0 : 0.9; master.connect(ctx.destination);
    const len = ctx.sampleRate * 2; noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); let b = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; b = 0.97 * b + 0.03 * w; d[i] = w * 0.6 + b * 2.2; } // paper-ish (pinkened) noise
  }
  const now = () => ctx.currentTime;
  function noise(t0, dur, f0, f1, q, vol, type = 'bandpass') {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.playbackRate.value = 0.8 + Math.random() * 0.4;
    const f = ctx.createBiquadFilter(); f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t0); f.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + dur * 0.18); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f); f.connect(g); g.connect(master); src.start(t0, Math.random() * 1.5); src.stop(t0 + dur + 0.05);
  }
  function tone(t0, dur, f0, f1, vol, type = 'sine') {
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t0); o.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  const api = {
    init,
    get muted() { return muted; },
    setMuted(m) { muted = m; try { localStorage.setItem('bw-muted', m ? '1' : '0'); } catch (e) {} if (master) master.gain.setTargetAtTime(m ? 0 : 0.9, now(), 0.02); },
    flip(speed = 1) {
      if (!ctx || muted) return; const t = now() + 0.01, k = 1 / speed;
      noise(t, 0.30 * k, 2600 + Math.random() * 800, 700, 0.9, 0.55);           // swish
      noise(t + 0.05 * k, 0.22 * k, 5200, 2400, 1.4, 0.18, 'highpass');           // paper crinkle
      for (let i = 0; i < 3; i++) noise(t + (0.04 + Math.random() * 0.16) * k, 0.03, 3000 + Math.random() * 2500, 1800, 3, 0.12); // tiny crackles
      noise(t + 0.30 * k, 0.09, 900, 300, 0.8, 0.35, 'lowpass');                  // landing slap
    },
    riffle(n) { if (!ctx || muted) return; for (let i = 0; i < Math.min(n, 14); i++) { const t = now() + i * 0.045; noise(t, 0.08, 3200 + Math.random() * 1500, 1200, 1.2, 0.22); } },
    open() {
      if (!ctx || muted) return; const t = now() + 0.01;
      tone(t, 0.5, 170, 120, 0.05, 'sawtooth');                                    // spine creak
      noise(t, 0.5, 400, 900, 6, 0.12);
      noise(t + 0.15, 0.55, 2200, 600, 0.8, 0.5);                                  // cover swish
      tone(t + 0.62, 0.28, 110, 48, 0.55);                                         // thump on the table
      noise(t + 0.62, 0.12, 600, 200, 0.7, 0.35, 'lowpass');
    },
    close() {
      if (!ctx || muted) return; const t = now() + 0.01;
      noise(t, 0.35, 1800, 500, 0.8, 0.4);
      tone(t + 0.3, 0.3, 95, 40, 0.7); noise(t + 0.3, 0.14, 500, 150, 0.7, 0.45, 'lowpass');
    },
    tick() { if (!ctx || muted) return; tone(now() + 0.005, 0.05, 1500, 1100, 0.06, 'triangle'); },
    pop() { if (!ctx || muted) return; tone(now() + 0.005, 0.12, 520, 880, 0.08, 'sine'); },
    whoosh(v) { if (!ctx || muted) return; noise(now() + 0.005, 0.35, 300 + v * 900, 200, 0.7, Math.min(0.25, 0.05 + v * 0.12)); }
  };
  return api;
})();

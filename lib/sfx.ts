/**
 * Âm thanh hiệu ứng tạo bằng Web Audio (không cần file mp3).
 * Trình duyệt chỉ cho phát tiếng sau khi người dùng chạm/bấm, nên gọi unlock() trong sự kiện chạm.
 */

let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;
let master: GainNode | null = null;
let lastTick = 0;

function getNoise(ac: AudioContext) {
  if (noise) return noise;
  noise = ac.createBuffer(1, ac.sampleRate * 1.5, ac.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return noise;
}

export function unlock() {
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.55;
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") void ctx.resume();
  } catch {
    ctx = null;
  }
}

const ready = () => (ctx && master && ctx.state === "running" ? ctx : null);

/** Tiếng "tách" nhẹ khi kéo qua mỗi nấc. */
export function tick() {
  const ac = ready(); if (!ac || !master) return;
  const now = ac.currentTime;
  if (now - lastTick < 0.045) return;
  lastTick = now;
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = "triangle";
  o.frequency.setValueAtTime(1500, now);
  o.frequency.exponentialRampToValueAtTime(900, now + 0.03);
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(0.12, now + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
  o.connect(g).connect(master);
  o.start(now); o.stop(now + 0.05);
}

/** Tiếng "phụt" khi phóng + tiếng rú của pháo thăng bay lên (dài ~durSec). */
export function whistle(durSec = 0.45) {
  const ac = ready(); if (!ac || !master) return;
  const now = ac.currentTime;

  // phụt lúc phóng
  const p = ac.createBufferSource();
  p.buffer = getNoise(ac);
  const plp = ac.createBiquadFilter();
  plp.type = "lowpass"; plp.frequency.value = 1400;
  const pg = ac.createGain();
  pg.gain.setValueAtTime(0.0001, now);
  pg.gain.exponentialRampToValueAtTime(0.45, now + 0.01);
  pg.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
  p.connect(plp).connect(pg).connect(master);
  p.start(now, Math.random()); p.stop(now + 0.15);

  // tiếng rú: âm cao trượt lên, có rung
  const o = ac.createOscillator();
  o.type = "sine";
  o.frequency.setValueAtTime(700, now);
  o.frequency.exponentialRampToValueAtTime(2600, now + durSec);
  const lfo = ac.createOscillator();
  const lfoGain = ac.createGain();
  lfo.frequency.value = 32; lfoGain.gain.value = 60;
  lfo.connect(lfoGain).connect(o.frequency);
  const og = ac.createGain();
  og.gain.setValueAtTime(0.0001, now);
  og.gain.exponentialRampToValueAtTime(0.12, now + 0.06);
  og.gain.setValueAtTime(0.12, now + durSec * 0.8);
  og.gain.exponentialRampToValueAtTime(0.0001, now + durSec);
  o.connect(og).connect(master);
  o.start(now); lfo.start(now);
  o.stop(now + durSec + 0.05); lfo.stop(now + durSec + 0.05);

  // tiếng xì của lửa đuôi
  const src = ac.createBufferSource();
  src.buffer = getNoise(ac);
  const bp = ac.createBiquadFilter();
  bp.type = "bandpass"; bp.Q.value = 6;
  bp.frequency.setValueAtTime(1500, now);
  bp.frequency.exponentialRampToValueAtTime(4000, now + durSec);
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(0.18, now + 0.05);
  g.gain.exponentialRampToValueAtTime(0.0001, now + durSec);
  src.connect(bp).connect(g).connect(master);
  src.start(now, Math.random() * 0.5); src.stop(now + durSec + 0.05);
}

/** Tiếng nổ "bụp" + lách tách tàn pháo. */
export function boom() {
  const ac = ready(); if (!ac || !master) return;
  const now = ac.currentTime;

  // tiếng bụp trầm
  const o = ac.createOscillator();
  const og = ac.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(140, now);
  o.frequency.exponentialRampToValueAtTime(45, now + 0.25);
  og.gain.setValueAtTime(0.0001, now);
  og.gain.exponentialRampToValueAtTime(0.7, now + 0.008);
  og.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
  o.connect(og).connect(master);
  o.start(now); o.stop(now + 0.4);

  // tiếng nổ tung (nhiễu lọc thấp)
  const n = ac.createBufferSource();
  n.buffer = getNoise(ac);
  const lp = ac.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.setValueAtTime(2200, now);
  lp.frequency.exponentialRampToValueAtTime(300, now + 0.5);
  const ng = ac.createGain();
  ng.gain.setValueAtTime(0.0001, now);
  ng.gain.exponentialRampToValueAtTime(0.5, now + 0.01);
  ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
  n.connect(lp).connect(ng).connect(master);
  n.start(now, Math.random() * 0.5); n.stop(now + 0.65);

  // lách tách
  const hp = ac.createBiquadFilter();
  hp.type = "highpass"; hp.frequency.value = 3500;
  hp.connect(master);
  for (let i = 0; i < 40; i++) {
    const t = now + 0.15 + Math.random() * 1.3;
    const c = ac.createBufferSource();
    c.buffer = getNoise(ac);
    const cg = ac.createGain();
    cg.gain.setValueAtTime(0.0001, t);
    cg.gain.exponentialRampToValueAtTime(0.25 * Math.random() + 0.05, t + 0.002);
    cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.02 + Math.random() * 0.02);
    c.connect(cg).connect(hp);
    c.start(t, Math.random()); c.stop(t + 0.05);
  }
}

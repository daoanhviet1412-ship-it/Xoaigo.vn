/**
 * Âm thanh hiệu ứng tạo bằng Web Audio (không cần file mp3).
 * Trình duyệt chỉ cho phát tiếng sau khi người dùng chạm/bấm, nên gọi unlock() trong sự kiện chạm.
 */

let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;
let master: GainNode | null = null;
let lastTick = 0;
let keepAlive: HTMLAudioElement | null = null;
let keepAliveTimer = 0;

/** File WAV im lặng rất nhỏ (tạo trong code) để giữ iPhone ở chế độ "đang phát". */
function silentWavUrl() {
  const rate = 8000, samples = 800; // 0,1 giây
  const buf = new ArrayBuffer(44 + samples);
  const v = new DataView(buf);
  const w = (o: number, str: string) => { for (let i = 0; i < str.length; i++) v.setUint8(o + i, str.charCodeAt(i)); };
  w(0, "RIFF"); v.setUint32(4, 36 + samples, true); w(8, "WAVE");
  w(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, rate, true); v.setUint32(28, rate, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true);
  w(36, "data"); v.setUint32(40, samples, true);
  for (let i = 0; i < samples; i++) v.setUint8(44 + i, 128);
  return URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
}

/**
 * Cho phép phát tiếng kể cả khi iPhone gạt im lặng (khách đã tự kéo thanh trượt).
 * - iOS 17+: navigator.audioSession.type = "playback".
 * - iOS cũ: phát lặp 1 đoạn im lặng bằng <audio> trong lúc có hiệu ứng, tự dừng sau `ms`.
 */
export function keepAwake(ms = 6000) {
  try {
    const session = (navigator as unknown as { audioSession?: { type: string } }).audioSession;
    if (session) session.type = "playback";
  } catch {}
  try {
    if (!keepAlive) {
      keepAlive = new Audio(silentWavUrl());
      keepAlive.loop = true;
      keepAlive.setAttribute("playsinline", "");
      keepAlive.volume = 0.01;
    }
    void keepAlive.play().catch(() => {});
    window.clearTimeout(keepAliveTimer);
    keepAliveTimer = window.setTimeout(() => keepAlive?.pause(), ms);
  } catch {}
}

export function sleep() {
  window.clearTimeout(keepAliveTimer);
  keepAlive?.pause();
}

function getNoise(ac: AudioContext) {
  if (noise) return noise;
  noise = ac.createBuffer(1, ac.sampleRate * 1.5, ac.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return noise;
}

export function unlock() {
  keepAwake();
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      ctx = new AC({ latencyHint: "interactive" });
      // Bộ nén chống vỡ/rè tiếng khi nhiều tiếng nổ chồng lên nhau
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14; comp.knee.value = 10; comp.ratio.value = 6;
      comp.attack.value = 0.003; comp.release.value = 0.2;
      comp.connect(ctx.destination);
      master = ctx.createGain();
      master.gain.value = 0.6;
      master.connect(comp);
      getNoise(ctx); // chuẩn bị sẵn, tránh khựng ở tiếng đầu tiên
    }
    if (ctx.state !== "running") void ctx.resume();
    // iOS: phát 1 mẫu im lặng trong lúc chạm để "mở khóa" loa
    const silent = ctx.createBufferSource();
    silent.buffer = ctx.createBuffer(1, 1, 22050);
    silent.connect(ctx.destination);
    silent.start(0);
  } catch {
    ctx = null;
  }
}

/** Trả về AudioContext để lên lịch phát; nếu máy đang "ngủ" bộ âm thanh thì đánh thức. */
function ready() {
  if (!ctx || !master || ctx.state === "closed") return null;
  if (ctx.state !== "running") void ctx.resume();
  return ctx;
}

/** Tiếng "tách" nhẹ khi kéo qua mỗi nấc. */
export function tick() {
  const ac = ready(); if (!ac || !master) return;
  const now = ac.currentTime;
  if (now - lastTick < 0.03) return;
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

/** Tiếng "chíu" khi một quả pháo bay lên: âm cao vút lên nhanh rồi tắt. */
export function chiu(delay = 0) {
  const ac = ready(); if (!ac || !master) return;
  const now = ac.currentTime + delay;
  const dur = 0.24 + Math.random() * 0.06;
  const base = 800 + Math.random() * 250;

  const o = ac.createOscillator();
  o.type = "sine";
  o.frequency.setValueAtTime(base, now);
  o.frequency.exponentialRampToValueAtTime(base * 3.4, now + dur);
  const og = ac.createGain();
  og.gain.setValueAtTime(0.0001, now);
  og.gain.exponentialRampToValueAtTime(0.16, now + 0.02);
  og.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  o.connect(og).connect(master);
  o.start(now); o.stop(now + dur + 0.03);

  // chút tiếng xì để nghe như lửa đuôi
  const n = ac.createBufferSource();
  n.buffer = getNoise(ac);
  const bp = ac.createBiquadFilter();
  bp.type = "bandpass"; bp.Q.value = 4;
  bp.frequency.setValueAtTime(2500, now);
  bp.frequency.exponentialRampToValueAtTime(6000, now + dur);
  const ng = ac.createGain();
  ng.gain.setValueAtTime(0.0001, now);
  ng.gain.exponentialRampToValueAtTime(0.05, now + 0.02);
  ng.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  n.connect(bp).connect(ng).connect(master);
  n.start(now, Math.random()); n.stop(now + dur + 0.03);
}

/** Tiếng "bùm" êm, có độ vang, kèm lách tách nhẹ của tàn pháo. */
export function boom(delay = 0) {
  const ac = ready(); if (!ac || !master) return;
  const now = ac.currentTime + delay;

  // thân tiếng nổ: nhiễu lọc thấp, mở chậm hơn để không bị chát
  const n = ac.createBufferSource();
  n.buffer = getNoise(ac);
  const lp = ac.createBiquadFilter();
  lp.type = "lowpass"; lp.Q.value = 0.7;
  lp.frequency.setValueAtTime(1100, now);
  lp.frequency.exponentialRampToValueAtTime(120, now + 1.1);
  const ng = ac.createGain();
  ng.gain.setValueAtTime(0.0001, now);
  ng.gain.exponentialRampToValueAtTime(0.42, now + 0.025);
  ng.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
  n.connect(lp).connect(ng).connect(master);
  n.start(now, Math.random() * 0.3); n.stop(now + 1.25);

  // tiếng trầm "ùm" phía sau, vào êm
  const o = ac.createOscillator();
  o.type = "sine";
  o.frequency.setValueAtTime(85, now);
  o.frequency.exponentialRampToValueAtTime(42, now + 0.7);
  const og = ac.createGain();
  og.gain.setValueAtTime(0.0001, now);
  og.gain.exponentialRampToValueAtTime(0.28, now + 0.03);
  og.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
  o.connect(og).connect(master);
  o.start(now); o.stop(now + 0.85);

  // lách tách nhẹ
  const hp = ac.createBiquadFilter();
  hp.type = "highpass"; hp.frequency.value = 4000;
  hp.connect(master);
  for (let i = 0; i < 18; i++) {
    const t = now + 0.35 + Math.random() * 1.0;
    const c = ac.createBufferSource();
    c.buffer = getNoise(ac);
    const cg = ac.createGain();
    cg.gain.setValueAtTime(0.0001, t);
    cg.gain.exponentialRampToValueAtTime(0.06 + Math.random() * 0.08, t + 0.002);
    cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.02);
    c.connect(cg).connect(hp);
    c.start(t, Math.random()); c.stop(t + 0.04);
  }
}

/**
 * Pháo hoa vẽ trên <canvas>: pháo thăng bay lên → nổ bung hạt → hạt rơi theo trọng lực,
 * để lại vệt sáng và lấp lánh rồi tắt dần. Không dùng thư viện ngoài.
 */

type Particle = {
  x: number; y: number; px: number; py: number;
  vx: number; vy: number;
  life: number; maxLife: number;
  color: string; size: number;
  glitter: boolean;
};
type Rocket = {
  x: number; y: number; px: number; py: number;
  tx: number; ty: number; t: number; dur: number;
  sx: number; sy: number;
  palette: string[];
  onBurst?: () => void;
};

const PALETTES = [
  ["#ffd84d", "#ffc928", "#fff3b0"], // vàng xoài
  ["#ff9a3c", "#f58220", "#ffd0a1"], // cam
  ["#3ddc84", "#00b14f", "#c9f7dc"], // xanh Xoài Go
  ["#ffc928", "#f58220", "#00b14f", "#ffffff"], // trộn
];

const GRAVITY = 0.045;
const DRAG = 0.975;

export type Fireworks = {
  launch: (from: { x: number; y: number }, to: { x: number; y: number }, onBurst?: () => void) => void;
  clear: () => void;
  destroy: () => void;
};

export function createFireworks(canvas: HTMLCanvasElement): Fireworks {
  const ctx = canvas.getContext("2d")!;
  let particles: Particle[] = [];
  let rockets: Rocket[] = [];
  let raf = 0;
  let last = 0;
  let dpr = 1;

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);

  const burst = (x: number, y: number, palette: string[]) => {
    const scale = Math.min(1, canvas.width / dpr / 420) * 0.35 + 0.75; // nhỏ hơn chút trên điện thoại
    const count = 70;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.15;
      const speed = (Math.random() * 2.4 + 1.2) * scale;
      const maxLife = 55 + Math.random() * 45;
      particles.push({
        x, y, px: x, py: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: maxLife, maxLife,
        color: palette[(Math.random() * palette.length) | 0],
        size: Math.random() * 1.2 + 1.1,
        glitter: Math.random() < 0.35,
      });
    }
    // lõi sáng lúc nổ
    for (let i = 0; i < 14; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = Math.random() * 0.9;
      particles.push({ x, y, px: x, py: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 18, maxLife: 18, color: "#ffffff", size: 2.2, glitter: false });
    }
  };

  const tick = (now: number) => {
    const dt = last ? Math.min((now - last) / 16.67, 3) : 1;
    last = now;
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;

    // mờ dần khung trước để tạo vệt đuôi (canvas trong suốt)
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = `rgba(0,0,0,${0.22 * dt})`;
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";

    // pháo thăng
    rockets = rockets.filter((r) => {
      r.t += dt;
      const k = Math.min(r.t / r.dur, 1);
      const ease = 1 - Math.pow(1 - k, 2);
      r.px = r.x; r.py = r.y;
      r.x = r.sx + (r.tx - r.sx) * ease;
      r.y = r.sy + (r.ty - r.sy) * ease;
      ctx.strokeStyle = "rgba(255,220,140,0.9)";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(r.px, r.py); ctx.lineTo(r.x, r.y); ctx.stroke();
      // tàn lửa rơi theo đuôi pháo thăng
      if (Math.random() < 0.6) {
        particles.push({ x: r.x, y: r.y, px: r.x, py: r.y, vx: (Math.random() - 0.5) * 0.4, vy: Math.random() * 0.4, life: 16, maxLife: 16, color: "#ffcf7a", size: 1, glitter: false });
      }
      if (k >= 1) {
        burst(r.x, r.y, r.palette);
        r.onBurst?.();
        return false;
      }
      return true;
    });

    // hạt pháo
    particles = particles.filter((p) => {
      p.px = p.x; p.py = p.y;
      p.vx *= Math.pow(DRAG, dt);
      p.vy = p.vy * Math.pow(DRAG, dt) + GRAVITY * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) return false;
      const fade = p.life / p.maxLife;
      // lấp lánh: hạt "glitter" nhấp nháy ở cuối đời
      const flicker = p.glitter && fade < 0.55 ? (Math.random() < 0.5 ? 0.15 : 1) : 1;
      ctx.globalAlpha = Math.min(1, fade * 1.4) * flicker;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = p.size * (0.6 + fade * 0.6);
      ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke();
      return true;
    });
    ctx.globalAlpha = 1;

    if (particles.length || rockets.length) {
      raf = requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, w, h);
      raf = 0; last = 0;
    }
  };

  const start = () => { if (!raf) raf = requestAnimationFrame(tick); };

  return {
    launch(from, to, onBurst) {
      resize();
      rockets.push({
        sx: from.x, sy: from.y, x: from.x, y: from.y, px: from.x, py: from.y,
        tx: to.x, ty: to.y, t: 0, dur: 20 + Math.random() * 6,
        palette: PALETTES[(Math.random() * PALETTES.length) | 0],
        onBurst,
      });
      start();
    },
    clear() { particles = []; rockets = []; },
    destroy() {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    },
  };
}

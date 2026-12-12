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
  split?: boolean; // nổ tiếp lần 2 giữa chừng (tung tóe)
};
type Rocket = {
  x: number; y: number; px: number; py: number;
  tx: number; ty: number; t: number; dur: number;
  sx: number; sy: number;
  palette: string[];
  onBurst?: () => void;
};

/** Bảng màu pháo: đủ sắc cầu vồng; mỗi quả chọn 1 bảng, có quả trộn nhiều màu. */
const RAINBOW = ["#ff3b3b", "#ff8a00", "#ffd400", "#3ddc84", "#00c2ff", "#3d7bff", "#a259ff", "#ff4fd8", "#ffffff"];
const PALETTES = [
  ["#ff3b3b", "#ff7a7a", "#ffd0d0"], // đỏ
  ["#ff8a00", "#ffb347", "#ffe0b0"], // cam
  ["#ffd400", "#fff06a", "#fffbe0"], // vàng
  ["#3ddc84", "#00b14f", "#c9f7dc"], // xanh lá
  ["#00c2ff", "#7fe3ff", "#e0f9ff"], // xanh ngọc
  ["#3d7bff", "#8fb0ff", "#dfe8ff"], // xanh dương
  ["#a259ff", "#c99bff", "#f0e4ff"], // tím
  ["#ff4fd8", "#ff9be9", "#ffe0f7"], // hồng
  RAINBOW, RAINBOW, RAINBOW, // trộn cầu vồng (xuất hiện nhiều hơn)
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
    const count = 95;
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
        glitter: Math.random() < 0.4,
        split: Math.random() < 0.14,
      });
    }
    // lõi sáng lúc nổ
    for (let i = 0; i < 14; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = Math.random() * 0.9;
      particles.push({ x, y, px: x, py: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 18, maxLife: 18, color: "#ffffff", size: 2.2, glitter: false });
    }
  };

  /** Chùm tia lửa nhỏ: dùng khi pháo vừa phóng (tóe ở gốc) và khi hạt nổ lần 2. */
  const spray = (x: number, y: number, n: number, speed: number, colors: string[], up = false) => {
    for (let i = 0; i < n; i++) {
      const a = up ? -Math.PI / 2 + (Math.random() - 0.5) * 1.6 : Math.random() * Math.PI * 2;
      const v = Math.random() * speed + speed * 0.4;
      const life = 22 + Math.random() * 22;
      particles.push({
        x, y, px: x, py: y,
        vx: Math.cos(a) * v, vy: Math.sin(a) * v,
        life, maxLife: life,
        color: colors[(Math.random() * colors.length) | 0],
        size: Math.random() * 0.8 + 0.8,
        glitter: true,
      });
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
      for (let k2 = 0; k2 < 3; k2++) {
        particles.push({
          x: r.x, y: r.y, px: r.x, py: r.y,
          vx: (Math.random() - 0.5) * 1.4, vy: Math.random() * 1.2,
          life: 18 + Math.random() * 10, maxLife: 28,
          color: Math.random() < 0.5 ? "#ffcf7a" : r.palette[(Math.random() * r.palette.length) | 0],
          size: 1, glitter: true,
        });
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
      if (p.split && p.life < p.maxLife * 0.5) {
        p.split = false;
        spray(p.x, p.y, 7, 1.3, [p.color, "#ffffff", RAINBOW[(Math.random() * RAINBOW.length) | 0]]);
      }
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
      spray(from.x, from.y, 26, 2.6, ["#ffd400", "#ff8a00", "#ffffff", RAINBOW[(Math.random() * RAINBOW.length) | 0]], true);
      rockets.push({
        sx: from.x, sy: from.y, x: from.x, y: from.y, px: from.x, py: from.y,
        tx: to.x, ty: to.y, t: 0, dur: 15 + Math.random() * 3,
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

import { useEffect, useRef } from "react";

const LINE_GAP = 22;
const STEP = 34;
const FRAME_MS = 1000 / 30;

interface Knot {
  x: number;
  y: number;
  r: number;
}

/** Wood grain that drifts slowly behind every page and parts around the pointer. */
export function LivingBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gold = getComputedStyle(document.documentElement).getPropertyValue("--primary").trim();
    const pointer = { x: -999, y: -999, r: 0, target: 0 };
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = -Infinity;

    const grainX = (x0: number, y: number, t: number, knots: Knot[]) => {
      let x = x0 + Math.sin(y * 0.0042 + x0 * 0.006 + t * 0.22) * 16;
      x += Math.sin(y * 0.011 - x0 * 0.013 - t * 0.15) * 5;
      for (const knot of knots) {
        const dx = x0 - knot.x;
        const dy = (y - knot.y) / (knot.r * 1.7);
        x +=
          (dx < 0 ? -1 : 1) *
          knot.r *
          Math.exp(-dy * dy) *
          Math.exp(-Math.abs(dx) / (knot.r * 1.6));
      }
      return x;
    };

    const draw = (ms: number) => {
      const t = ms / 1000;
      const scroll = window.scrollY * 0.12;
      const wrapY = (y: number) =>
        ((((y - scroll) % (height + 500)) + height + 500) % (height + 500)) - 250;
      pointer.r += (pointer.target - pointer.r) * 0.08;
      const knots: Knot[] = [
        { x: width * 0.14 + Math.sin(t * 0.11) * 40, y: wrapY(height * 0.72), r: 62 },
        { x: width * 0.58 + Math.cos(t * 0.09) * 50, y: wrapY(height * 0.3), r: 84 },
        { x: width * 0.9 + Math.sin(t * 0.13) * 30, y: wrapY(height * 1.1), r: 54 },
      ];
      if (pointer.r > 1) knots.push(pointer);

      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = gold;
      const count = Math.ceil(width / LINE_GAP) + 4;
      for (let i = -2; i < count; i++) {
        const x0 = i * LINE_GAP;
        ctx.globalAlpha = 0.07 + 0.07 * Math.abs(Math.sin(i * 1.7));
        ctx.lineWidth = i % 4 === 0 ? 1.6 : 0.8;
        ctx.beginPath();
        for (let y = -STEP; y <= height + STEP; y += STEP) {
          ctx.lineTo(grainX(x0, y, t, knots), y);
        }
        ctx.stroke();

        // A glint of light runs down every seventh line.
        if (i % 7 === 0 && !still) {
          const span = height + 700;
          const head = ((t * 90 + Math.abs(i) * 211) % span) - 200;
          ctx.lineWidth = 1.8;
          for (let k = 0; k < 9; k++) {
            ctx.globalAlpha = 0.5 * Math.sin(((k + 1) / 10) * Math.PI);
            ctx.beginPath();
            ctx.moveTo(grainX(x0, head + k * 18, t, knots), head + k * 18);
            ctx.lineTo(grainX(x0, head + k * 18 + 18, t, knots), head + k * 18 + 18);
            ctx.stroke();
          }
        }
      }
    };

    const loop = (ms: number) => {
      frame = requestAnimationFrame(loop);
      if (ms - last < FRAME_MS) return;
      last = ms;
      draw(ms);
    };
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      draw(performance.now());
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.target = 70;
    };
    const leave = () => {
      pointer.target = 0;
    };

    resize();
    window.addEventListener("resize", resize);
    if (!still) {
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      frame = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 size-full" />
  );
}

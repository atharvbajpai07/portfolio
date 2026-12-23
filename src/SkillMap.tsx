import { useEffect, useRef } from "react";
import { mappedSkills, roles, roleUses, skillGroups } from "./data";

const COLORS = ["#ffb224", "#5ee6c5", "#ff6f61", "#9db4ff"];
const colorOf = (skill: string) => COLORS[skillGroups.findIndex(([, l]) => l.includes(skill))];

// Two skills are linked when the same job used both.
const links: [number, number, number][] = [];
mappedSkills.forEach((a, i) =>
  mappedSkills.slice(i + 1).forEach((b, k) => {
    const shared = roles.filter((r) => roleUses(r, a) && roleUses(r, b)).length;
    if (shared) links.push([i, i + 1 + k, shared]);
  }),
);
const weight = mappedSkills.map((s) => roles.filter((r) => roleUses(r, s)).length);

/** A small force-directed graph on a 2D canvas: no chart or physics library. */
export default function SkillMap({ active, onPick }: { active: string; onPick: (skill: string) => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const state = useRef({ active, onPick, redraw: () => {} });

  useEffect(() => {
    state.current.active = active;
    state.current.onPick = onPick;
    state.current.redraw();
  }, [active, onPick]);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, frame = 0, heat = 1, visible = true;
    let drag: number | null = null, hover: number | null = null, moved = false;
    const nodes = mappedSkills.map((_, i) => {
      const t = (i / mappedSkills.length) * Math.PI * 2;
      return { x: Math.cos(t), y: Math.sin(t), vx: 0, vy: 0 };
    });
    const radius = (i: number) => (w < 500 ? 3 + weight[i] : 4 + weight[i] * 2);

    const step = () => {
      for (const a of nodes) {
        for (const b of nodes) {
          if (a === b) continue;
          const dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy + 0.01;
          a.vx += (dx / d2) * 0.00042;
          a.vy += (dy / d2) * 0.00042;
        }
        a.vx -= a.x * 0.0035;
        a.vy -= a.y * 0.0035;
      }
      for (const [i, j, s] of links) {
        const a = nodes[i], b = nodes[j], k = 0.0004 * s;
        const dx = b.x - a.x, dy = b.y - a.y;
        a.vx += dx * k; a.vy += dy * k; b.vx -= dx * k; b.vy -= dy * k;
      }
      nodes.forEach((n, i) => {
        if (i === drag) return;
        n.x += n.vx *= 0.86;
        n.y += n.vy *= 0.86;
      });
    };

    // Fit the simulation's coordinates into whatever size the canvas is.
    let box = { minX: -1, minY: -1, sx: 1, sy: 1 };
    const fit = () => {
      const xs = nodes.map((n) => n.x), ys = nodes.map((n) => n.y);
      const minX = Math.min(...xs), minY = Math.min(...ys);
      box = { minX, minY, sx: (w - 110) / (Math.max(...xs) - minX || 1), sy: (h - 48) / (Math.max(...ys) - minY || 1) };
    };
    const at = (i: number) => ({ x: 55 + (nodes[i].x - box.minX) * box.sx, y: 24 + (nodes[i].y - box.minY) * box.sy });

    const draw = () => {
      const picked = mappedSkills.indexOf(state.current.active);
      const focus = hover ?? (picked >= 0 ? picked : null);
      const near = new Set(focus === null ? [] : [focus]);
      for (const [i, j] of links) {
        if (i === focus) near.add(j);
        if (j === focus) near.add(i);
      }
      ctx.clearRect(0, 0, w, h);
      for (const [i, j] of links) {
        const lit = i === focus || j === focus;
        ctx.strokeStyle = lit ? "rgba(255,255,255,.45)" : "rgba(157,180,255,.09)";
        const a = at(i), b = at(j);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      mappedSkills.forEach((skill, i) => {
        const p = at(i), dim = focus !== null && !near.has(i);
        ctx.globalAlpha = dim ? 0.25 : 1;
        ctx.fillStyle = colorOf(skill);
        ctx.beginPath(); ctx.arc(p.x, p.y, radius(i) * (i === focus ? 1.5 : 1), 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#eef1ff";
        ctx.font = `${i === focus ? 700 : 500} ${w < 500 ? 10 : 12}px Archivo, system-ui, sans-serif`;
        ctx.textAlign = "center";
        // Small screens only label the focused and most-used skills, so names do not collide.
        if (w >= 500 || i === focus || weight[i] >= 3) ctx.fillText(skill, p.x, p.y - radius(i) - 5);
        ctx.globalAlpha = 1;
      });
    };

    const tick = () => {
      if (visible && heat > 0.02) {
        step();
        heat *= 0.994;
        if (drag === null) fit();
        draw();
      }
      frame = requestAnimationFrame(tick);
    };
    const resize = () => {
      const dpr = devicePixelRatio || 1;
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fit(); draw();
    };
    const nearest = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      let best: number | null = null, dist = 26;
      nodes.forEach((_, i) => {
        const p = at(i), d = Math.hypot(p.x - (e.clientX - r.left), p.y - (e.clientY - r.top));
        if (d < dist) { dist = d; best = i; }
      });
      return best;
    };
    const down = (e: PointerEvent) => { drag = nearest(e); moved = false; };
    const move = (e: PointerEvent) => {
      if (drag !== null) {
        const r = canvas.getBoundingClientRect();
        moved = moved || Math.abs(e.movementX) + Math.abs(e.movementY) > 2;
        nodes[drag].x = box.minX + (e.clientX - r.left - 55) / box.sx;
        nodes[drag].y = box.minY + (e.clientY - r.top - 24) / box.sy;
        heat = Math.max(heat, 0.4);
      }
      hover = nearest(e);
      canvas.style.cursor = hover === null ? "default" : "pointer";
      draw();
    };
    const up = () => {
      if (drag !== null && !moved) state.current.onPick(mappedSkills[drag]);
      drag = null;
    };
    const leave = () => { hover = null; drag = null; draw(); };

    if (still) { for (let i = 0; i < 600; i++) step(); heat = 0; }
    state.current.redraw = draw;
    const seen = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    const sized = new ResizeObserver(resize);
    seen.observe(canvas); sized.observe(canvas);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointerleave", leave);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame); seen.disconnect(); sized.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={ref} className="skillmap" role="img" aria-label="Map of skills linked by the jobs that used them. The buttons below do the same filtering." />;
}

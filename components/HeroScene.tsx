"use client";

import { useEffect, useRef } from "react";

/**
 * Hero 3D scene: a slowly turning mesh of connected nodes, with gold hubs
 * (agents) and cobalt nodes (the systems they work with), and small packets
 * travelling along the links. It leans toward the cursor and tilts with scroll.
 *
 * Plain Canvas 2D with a hand-written perspective projection, so there is no
 * 3D library to download. It starts once the browser is idle, pauses when off
 * screen or in a background tab, and draws one still frame for visitors who
 * prefer reduced motion.
 */

type Node = { x: number; y: number; z: number; hub: boolean };

/** Deterministic random numbers, so the mesh looks the same on every visit. */
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

function buildMesh() {
  const rand = rng(7);
  const nodes: Node[] = [];
  // Hubs spread evenly over a sphere (golden spiral), then smaller nodes clustered around them.
  const HUBS = 7;
  for (let i = 0; i < HUBS; i++) {
    const y = 1 - (i / (HUBS - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.399963;
    nodes.push({ x: Math.cos(a) * r * 0.78, y: y * 0.78, z: Math.sin(a) * r * 0.78, hub: true });
  }
  for (let h = 0; h < HUBS; h++) {
    const c = nodes[h];
    for (let k = 0; k < 11; k++) {
      const u = rand() * Math.PI * 2;
      const v = Math.acos(2 * rand() - 1);
      const d = 0.18 + rand() * 0.3;
      nodes.push({
        x: c.x + Math.sin(v) * Math.cos(u) * d,
        y: c.y + Math.sin(v) * Math.sin(u) * d,
        z: c.z + Math.cos(v) * d,
        hub: false,
      });
    }
  }
  // Links: every node to its two nearest neighbours, and every hub to its two nearest hubs.
  const edges: [number, number][] = [];
  const seen = new Set<string>();
  const link = (a: number, b: number) => {
    const key = a < b ? `${a}-${b}` : `${b}-${a}`;
    if (a !== b && !seen.has(key)) {
      seen.add(key);
      edges.push([a, b]);
    }
  };
  const dist = (a: Node, b: Node) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2;
  nodes.forEach((n, i) => {
    const pool = nodes
      .map((m, j) => ({ j, d: dist(n, m) }))
      .filter((p) => p.j !== i && (n.hub ? nodes[p.j].hub : true))
      .sort((p, q) => p.d - q.d)
      .slice(0, 2);
    pool.forEach((p) => link(i, p.j));
  });
  return { nodes, edges };
}

function cssColour(name: string, fallback: string) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

export function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const gold = cssColour("--accent-primary", "#d8b46a");
    const cobalt = cssColour("--accent-secondary", "#7d9cff");
    const ink = cssColour("--text-primary", "#f4f1ea");
    const { nodes, edges } = buildMesh();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const packets = Array.from({ length: 14 }, (_, i) => ({ e: (i * 7) % edges.length, t: i / 14, speed: 0.12 + (i % 5) * 0.03 }));

    let w = 0;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Pointer and scroll targets, eased every frame so nothing snaps.
    const goal = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      goal.x = (e.clientX / window.innerWidth) * 2 - 1;
      goal.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const project = (n: Node, yaw: number, pitch: number) => {
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const x1 = n.x * cy - n.z * sy;
      const z1 = n.x * sy + n.z * cy;
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const y2 = n.y * cp - z1 * sp;
      const z2 = n.y * sp + z1 * cp;
      const depth = 2.6 - z2; // camera distance
      const s = (Math.min(w, h) * 1.2) / depth;
      return { x: w / 2 + x1 * s, y: h / 2 + y2 * s, z: z2, s };
    };

    let raf = 0;
    let running = false;
    let last = performance.now();
    let clock = 0;

    const draw = () => {
      const t = performance.now();
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      if (!reduced) clock += dt;
      now.x += (goal.x - now.x) * 0.05;
      now.y += (goal.y - now.y) * 0.05;
      const scrolled = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);

      const yaw = clock * 0.12 + now.x * 0.45;
      const pitch = 0.32 + now.y * 0.18 + scrolled * 0.35;
      const p = nodes.map((n) => project(n, yaw, pitch));

      ctx.clearRect(0, 0, w, h);

      // Links, fainter at the back.
      ctx.lineWidth = 1;
      for (const [a, b] of edges) {
        const pa = p[a];
        const pb = p[b];
        const depth = ((pa.z + pb.z) / 2 + 1.1) / 2.2; // 0 back … 1 front
        const hubLink = nodes[a].hub && nodes[b].hub;
        ctx.strokeStyle = hubLink ? gold : cobalt;
        ctx.globalAlpha = (hubLink ? 0.35 : 0.16) + depth * (hubLink ? 0.35 : 0.3);
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }

      // Packets of data moving along links.
      for (const k of packets) {
        if (!reduced) k.t += dt * k.speed * 2;
        if (k.t > 1) {
          k.t = 0;
          k.e = (k.e + 11) % edges.length;
        }
        const [a, b] = edges[k.e];
        const x = p[a].x + (p[b].x - p[a].x) * k.t;
        const y = p[a].y + (p[b].y - p[a].y) * k.t;
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = gold;
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Nodes, back to front.
      const order = p.map((_, i) => i).sort((i, j) => p[i].z - p[j].z);
      for (const i of order) {
        const q = p[i];
        const depth = (q.z + 1.1) / 2.2;
        if (nodes[i].hub) {
          const r = q.s * 0.028;
          ctx.globalAlpha = 0.18 + depth * 0.15;
          ctx.fillStyle = gold;
          ctx.beginPath();
          ctx.arc(q.x, q.y, r * 2.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
          ctx.beginPath();
          ctx.arc(q.x, q.y, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = ink;
          ctx.beginPath();
          ctx.arc(q.x, q.y, r * 0.38, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.globalAlpha = 0.35 + depth * 0.6;
          ctx.fillStyle = depth > 0.6 ? ink : cobalt;
          ctx.beginPath();
          ctx.arc(q.x, q.y, Math.max(q.s * 0.009, 1.2), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      draw();
      raf = running ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      if (running || reduced) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
      raf = 0;
    };

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !document.hidden) start();
      else stop();
    });
    const onVisibility = () => (document.hidden || !visible ? stop() : start());
    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });

    // Wait for the browser to be idle, so the scene never competes with the first paint.
    const idle = (cb: () => void) =>
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(cb, { timeout: 1200 })
        : setTimeout(cb, 300);
    let cancelled = false;
    idle(() => {
      if (cancelled) return;
      resize();
      draw();
      canvas.dataset.ready = "";
      ro.observe(canvas);
      io.observe(canvas);
      document.addEventListener("visibilitychange", onVisibility);
      if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });
    });

    return () => {
      cancelled = true;
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}

"use client";

import { useEffect, useRef } from "react";
import { useAmbientPaused } from "./ambient";

/**
 * Interactive 3D particle terrain for the hero.
 * Hand-written WebGL (no three.js): ~26k points in one draw call, heights
 * computed in the vertex shader.
 *  - On load the terrain rises out of a flat plane (u_intro).
 *  - The surface swells under the pointer and the camera leans with it.
 *  - Colours are read from --accent-secondary (valleys) and --accent-primary
 *    (peaks), so the terrain follows the theme in globals.css.
 *  - Pauses off-screen and with the page's pause button; reduced-motion users
 *    get one still frame.
 */

const VERT = `
attribute vec2 a_pos;
uniform float u_time;
uniform float u_aspect;
uniform float u_dpr;
uniform float u_intro;
uniform vec2 u_pointer;   // -1..1, smoothed
uniform float u_hover;    // 0..1
varying float v_glow;
varying float v_mix;

void main() {
  float x = a_pos.x * 10.0;
  float z = a_pos.y * 7.5 - 3.0;

  float swell = sin(x * 0.55 + u_time * 0.55) * 0.22
              + sin(z * 0.9 - u_time * 0.4) * 0.18
              + sin((x + z) * 0.35 + u_time * 0.28) * 0.2;
  float ridge = smoothstep(1.0, 6.5, abs(x)) * (1.9 + 0.55 * sin(z * 0.8 + u_time * 0.45 + x * 0.25));

  // Swell that follows the pointer across the surface.
  vec2 target = vec2(u_pointer.x * 6.5, -1.5 - u_pointer.y * 3.0);
  float d = distance(vec2(x, z), target);
  float touch = u_hover * 0.85 * exp(-d * d * 0.28) * (1.0 + 0.25 * sin(d * 3.0 - u_time * 3.0));

  float y = (swell + ridge) * u_intro + touch;

  vec3 p = vec3(x - u_pointer.x * 0.45, y - 1.25, z - 4.6);
  float pitch = 0.12 + u_pointer.y * 0.035;
  float c = cos(pitch), s = sin(pitch);
  p = vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);

  float depth = -p.z;
  float f = 1.75;
  gl_Position = vec4(p.x * f / u_aspect, p.y * f, 0.0, depth);
  gl_PointSize = clamp(u_dpr * 15.0 / depth, 1.2 * u_dpr, 6.0 * u_dpr);

  float fade = smoothstep(13.5, 3.0, depth) * smoothstep(0.4, 1.4, depth);
  float centre = exp(-x * x * 0.3) * exp(-(z + 1.5) * (z + 1.5) * 0.06);
  v_glow = fade * (0.5 + 0.75 * clamp(y * 0.5 + 0.35, 0.0, 1.0) + centre * 1.1 + touch * 1.4) * (0.25 + 0.75 * u_intro);
  v_mix = clamp(y * 0.42 + 0.1 + touch, 0.0, 1.0);
}
`;

const FRAG = `
precision mediump float;
uniform vec3 u_low;
uniform vec3 u_high;
varying float v_glow;
varying float v_mix;

void main() {
  vec2 d = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.12, length(d));
  vec3 col = mix(u_low, u_high, v_mix) + vec3(0.3) * max(v_glow - 1.0, 0.0);
  gl_FragColor = vec4(col * v_glow * a, v_glow * a);
}
`;

/** Resolves a CSS colour (any syntax, including a variable's value) to 0..1 RGB. */
function readColour(variable: string, fallback: [number, number, number]): [number, number, number] {
  const value = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!value || !ctx) return fallback;
  ctx.fillStyle = value;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

export function HeroWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paused = useAmbientPaused();
  const pausedRef = useRef(paused);
  const resume = useRef<() => void>(() => {});

  useEffect(() => {
    pausedRef.current = paused;
    if (!paused) resume.current();
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: true });
    if (!gl) return; // The CSS gradient behind the canvas remains as the fallback.

    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      return shader;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const small = window.innerWidth < 640;
    const cols = small ? 120 : 230;
    const rows = small ? 70 : 112;
    const pts = new Float32Array(cols * rows * 2);
    let i = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        pts[i++] = (c / (cols - 1)) * 2 - 1;
        pts[i++] = (r / (rows - 1)) * 2 - 1;
      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, pts, gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(program, name);
    const uTime = u("u_time");
    const uAspect = u("u_aspect");
    const uDpr = u("u_dpr");
    const uIntro = u("u_intro");
    const uPointer = u("u_pointer");
    const uHover = u("u_hover");

    // Lift the secondary accent a little: deep blues go muddy as additive dots.
    const low = readColour("--accent-secondary", [0.18, 0.29, 1]);
    const high = readColour("--accent-primary", [0.24, 1, 0.77]);
    gl.uniform3f(u("u_low"), low[0] * 0.8 + 0.1, low[1] * 0.8 + 0.1, low[2] * 0.8 + 0.2);
    gl.uniform3f(u("u_high"), high[0], high[1], high[2]);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE); // additive: overlapping dots glow
    gl.clearColor(0, 0, 0, 0);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    const start = performance.now();

    // Pointer state, eased every frame so the surface never snaps.
    const goal = { x: 0, y: 0, hover: 0 };
    const now = { x: 0, y: 0, hover: 0 };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const inside = e.clientY >= r.top && e.clientY <= r.bottom && e.clientX >= r.left && e.clientX <= r.right;
      goal.hover = inside ? 1 : 0;
      if (!inside) return;
      goal.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      goal.y = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    const onLeave = () => {
      goal.hover = 0;
    };

    const draw = () => {
      const t = (performance.now() - start) / 1000;
      const intro = reduced ? 1 : 1 - Math.pow(1 - Math.min(t / 2.2, 1), 3);
      now.x += (goal.x - now.x) * 0.06;
      now.y += (goal.y - now.y) * 0.06;
      now.hover += (goal.hover - now.hover) * 0.05;
      gl.uniform1f(uTime, reduced ? 4 : t);
      gl.uniform1f(uIntro, intro);
      gl.uniform2f(uPointer, now.x, now.y);
      gl.uniform1f(uHover, now.hover);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, cols * rows);
    };
    const loop = () => {
      draw();
      raf = visible && !reduced && !pausedRef.current ? requestAnimationFrame(loop) : 0;
    };
    resume.current = () => {
      if (!raf && visible && !reduced) raf = requestAnimationFrame(loop);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { clientWidth: w, clientHeight: h } = canvas;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uAspect, w / Math.max(h, 1));
      gl.uniform1f(uDpr, dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      raf = 0;
      resume.current();
    });
    io.observe(canvas);

    if (!reduced) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      resume.current = () => {};
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
